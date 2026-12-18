import { Router } from 'express';
import Attempt from '../models/Attempt.js';
import Question from '../models/Question.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router=Router();
router.get('/',protect,async(req,res)=>{try{const filter=req.user.role==='admin'?{}:{user:req.user._id};const rows=await Attempt.find(filter).populate('user','name email').sort({createdAt:-1});res.json(rows);}catch(e){res.status(500).json({message:'Could not load attempts.'});}});
router.post('/',protect,async(req,res)=>{
 try{
  const {title,answers}=req.body;if(!Array.isArray(answers)||!answers.length)return res.status(400).json({message:'No quiz answers received.'});
  const ids=answers.map(x=>x.questionId);const qs=await Question.find({_id:{$in:ids}});const map=new Map(qs.map(q=>[String(q._id),q]));
  if(qs.length!==answers.length)return res.status(400).json({message:'Some quiz questions are no longer available.'});
  let correct=0;const details=answers.map(x=>{const q=map.get(x.questionId);const selected=x.selected===null?null:Number(x.selected);if(selected===q.a)correct++;return {q:q.q,selected,answer:q.a,ex:q.ex,options:q.o};});
  const total=details.length;const attempt=await Attempt.create({user:req.user._id,title:title||'Practice quiz',correct,total,percent:Math.round(correct/total*100),details});res.status(201).json(attempt);
 }catch(e){res.status(400).json({message:'Could not save quiz result.',error:e.message});}
});
router.get('/leaderboard',protect,async(req,res)=>{try{const rows=await Attempt.aggregate([{$group:{_id:'$user',best:{$max:'$percent'},attempts:{$sum:1}}},{$sort:{best:-1}},{$limit:10},{$lookup:{from:'users',localField:'_id',foreignField:'_id',as:'profile'}},{$unwind:'$profile'},{$project:{name:'$profile.name',best:1,attempts:1}}]);res.json(rows);}catch(e){res.status(500).json({message:'Could not load leaderboard.'});}});
export default router;

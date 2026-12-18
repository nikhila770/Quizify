import { Router } from 'express';
import Question from '../models/Question.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.get('/', protect, async (req,res) => {
  try { const {subject,difficulty,search} = req.query; const filter={}; if(subject && subject!=='All') filter.subject=subject; if(difficulty && difficulty!=='All') filter.difficulty=difficulty; if(search) filter.q={$regex:search,$options:'i'}; res.json(await Question.find(filter).sort({createdAt:1})); }
  catch(e){res.status(500).json({message:'Could not load questions.',error:e.message});}
});
router.post('/', protect, adminOnly, async(req,res)=>{
  try { const {subject,category,q,o,a,difficulty,ex}=req.body; if(!subject||!q||!Array.isArray(o)||o.length!==4||o.some(x=>!String(x).trim())||![0,1,2,3].includes(Number(a))) return res.status(400).json({message:'Enter a question, subject, four options and correct answer.'}); const item=await Question.create({subject,category,q,o,a:Number(a),difficulty,ex,createdBy:req.user._id}); res.status(201).json(item); }
  catch(e){res.status(400).json({message:'Could not create question.',error:e.message});}
});
router.delete('/:id', protect, adminOnly, async(req,res)=>{try{const item=await Question.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Question not found.'});res.json({message:'Question deleted.'});}catch(e){res.status(400).json({message:'Invalid question ID.'});}});
export default router;

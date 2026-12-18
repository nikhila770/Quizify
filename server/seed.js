import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import Question from './models/Question.js';
import User from './models/User.js';
const seed=[
{subject:'Programming',category:'Java',difficulty:'easy',q:'Which keyword is used to inherit a class in Java?',o:['implements','extends','inherits','super'],a:1,ex:'The extends keyword allows one class to inherit another class.'},
{subject:'Programming',category:'Java',difficulty:'medium',q:'Which collection stores key-value pairs in Java?',o:['ArrayList','HashSet','HashMap','LinkedList'],a:2,ex:'HashMap stores data as key-value pairs.'},
{subject:'Programming',category:'Python',difficulty:'easy',q:'Which symbol is used for comments in Python?',o:['//','#','<!--','**'],a:1,ex:'A hash (#) begins a single-line comment in Python.'},
{subject:'Programming',category:'Python',difficulty:'medium',q:'What is the output type of type([1, 2, 3])?',o:['tuple','dict','list','set'],a:2,ex:'Square brackets create a Python list.'},
{subject:'Databases',category:'SQL',difficulty:'easy',q:'Which SQL command is used to retrieve data?',o:['GET','OPEN','SELECT','FETCH ALL'],a:2,ex:'SELECT retrieves rows from one or more tables.'},
{subject:'Databases',category:'SQL',difficulty:'medium',q:'Which clause is used to filter grouped records?',o:['WHERE','ORDER BY','HAVING','DISTINCT'],a:2,ex:'HAVING filters groups after GROUP BY.'},
{subject:'Aptitude',category:'Quantitative Aptitude',difficulty:'easy',q:'What is 20% of 250?',o:['25','40','50','60'],a:2,ex:'250 × 20/100 = 50.'},
{subject:'Aptitude',category:'Logical Reasoning',difficulty:'medium',q:'Find the next number: 2, 6, 12, 20, 30, __',o:['36','40','42','44'],a:2,ex:'The differences are 4, 6, 8, 10, then 12. The answer is 42.'},
{subject:'General Knowledge',category:'Technology',difficulty:'easy',q:'What does CPU stand for?',o:['Central Processing Unit','Computer Personal Unit','Central Program Utility','Core Processing User'],a:0,ex:'CPU stands for Central Processing Unit.'},
{subject:'Programming',category:'DSA',difficulty:'hard',q:'What is the average time complexity of binary search on a sorted array?',o:['O(n)','O(log n)','O(n log n)','O(1)'],a:1,ex:'Binary search halves the search space at each step, giving O(log n) time.'}
];
try{
 await connectDB();
 if(await Question.countDocuments()===0){await Question.insertMany(seed);console.log('Demo questions inserted.');}else console.log('Questions already exist; seed skipped.');
 if(process.env.ADMIN_EMAIL&&process.env.ADMIN_PASSWORD){let admin=await User.findOne({email:process.env.ADMIN_EMAIL.toLowerCase()});if(!admin){admin=await User.create({name:process.env.ADMIN_NAME||'Quizify Admin',email:process.env.ADMIN_EMAIL,password:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'});console.log('Admin account created:',admin.email);}else console.log('Admin account already exists.');}
 console.log('Seed complete.');
}catch(e){console.error(e);process.exitCode=1;}finally{await mongoose.disconnect();}

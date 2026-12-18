import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = Router();
const makeToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
router.post('/register', async (req,res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email || !password) return res.status(400).json({message:'Name, email and password are required.'});
    if (password.length < 6) return res.status(400).json({message:'Password must contain at least 6 characters.'});
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({message:'An account with this email already exists.'});
    const user = await User.create({ name: name.trim(), email, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: makeToken(user._id), user: { id:user._id, name:user.name, email:user.email, role:user.role } });
  } catch (e) { res.status(500).json({message:'Registration failed.', error:e.message}); }
});
router.post('/login', async (req,res) => {
  try {
    const user = await User.findOne({email:req.body.email?.toLowerCase()});
    if (!user || !await bcrypt.compare(req.body.password || '', user.password)) return res.status(401).json({message:'Incorrect email or password.'});
    res.json({ token:makeToken(user._id), user:{id:user._id,name:user.name,email:user.email,role:user.role} });
  } catch (e) { res.status(500).json({message:'Login failed.',error:e.message}); }
});
router.get('/me', protect, (req,res) => res.json({user:req.user}));
router.put('/profile', protect, async (req,res) => {
  try {
    const name = req.body.name?.trim();
    if (!name) return res.status(400).json({message:'Name is required.'});
    const user = await User.findByIdAndUpdate(req.user._id,{name},{new:true}).select('-password');
    res.json({user});
  } catch(e) { res.status(500).json({message:'Could not update profile.',error:e.message}); }
});
export default router;

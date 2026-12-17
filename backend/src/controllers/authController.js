import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

function authResponse(user) {
  return {
    token: generateToken(user._id.toString()),
    user: { id: user._id, name: user.name, email: user.email }
  };
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }
    const user = await User.create({ name, email, password });
    return res.status(201).json(authResponse(user));
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const user = await User.findOne({ email: req.body.email }).select('+password');
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ message: 'Email or password is incorrect' });
    }
    return res.json(authResponse(user));
  } catch (error) {
    return next(error);
  }
}

export function getCurrentUser(req, res) {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email } });
}

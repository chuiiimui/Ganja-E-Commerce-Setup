import bcrypt from 'bcryptjs';
import User from '../models/User.js';

/**
 * Register new user
 * Stores user in MongoDB with hashed password.
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Name, email and password are required',
      });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({
        status: 'error',
        message: 'Email is already registered',
      });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
    });

    // Do not return password
    const { password: _, ...safeUser } = user.toObject();

    res.status(201).json({
      status: 'success',
      data: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Login user
 * Verifies password and returns basic user data.
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required',
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password',
      });
    }

    const { password: _, ...safeUser } = user.toObject();

    res.status(200).json({
      status: 'success',
      data: safeUser,
    });
  } catch (error) {
    next(error);
  }
};



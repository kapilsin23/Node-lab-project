const bcrypt = require('bcrypt');
const User = require('../models/User');

exports.showRegister = (req, res) => {
  res.render('auth/register', { error: null });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, gender, number } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('auth/register', { error: 'Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = new User({
      name, email, password: hashedPassword, gender, number
    });
    
    await newUser.save();
    res.redirect('/login');
  } catch (error) {
    console.error(error);
    res.render('auth/register', { error: 'Registration failed. Try again.' });
  }
};

exports.showLogin = (req, res) => {
  res.render('auth/login', { error: null });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (user && await bcrypt.compare(password, user.password)) {
      req.session.user = user;
      res.redirect('/courses');
    } else {
      res.render('auth/login', { error: 'Invalid email or password.' });
    }
  } catch (error) {
    console.error(error);
    res.render('auth/login', { error: 'Login failed. Try again.' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

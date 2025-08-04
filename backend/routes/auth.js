const express = require('express');
const router = express.Router();

// Static mock user
const mockUser = {
  email: 'sornammal22@netflix.com',
  password: 'D@ddy@1708'
};

router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // Check credentials
    if (email === mockUser.email && password === mockUser.password) {
      return res.json({ success: true });
    } else {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

module.exports = router;

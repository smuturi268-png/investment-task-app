// Input validation middleware
exports.validateRegister = (req, res, next) => {
  const { email, password, firstName, lastName } = req.body;
  
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ error: 'Please provide all required fields' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  next();
};

exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password' });
  }

  next();
};

exports.validateTask = (req, res, next) => {
  const { title, description, category, minLevel, maxLevel, paymentAmount, totalSlots } = req.body;

  if (!title || !description || !category || minLevel === undefined || maxLevel === undefined || !paymentAmount || !totalSlots) {
    return res.status(400).json({ error: 'Please provide all required fields' });
  }

  if (minLevel > maxLevel) {
    return res.status(400).json({ error: 'Minimum level cannot be greater than maximum level' });
  }

  if (paymentAmount <= 0 || totalSlots <= 0) {
    return res.status(400).json({ error: 'Payment amount and total slots must be greater than 0' });
  }

  next();
};

exports.validateLevelUpgrade = (req, res, next) => {
  const { levelNumber } = req.body;

  if (levelNumber === undefined || levelNumber < 1 || levelNumber > 9) {
    return res.status(400).json({ error: 'Level must be between 1 and 9' });
  }

  next();
};

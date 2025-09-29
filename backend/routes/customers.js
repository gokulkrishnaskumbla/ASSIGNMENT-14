const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/authMiddleware');
const Customer = require('../models/Customer');

// Create customer
router.post(
  '/',
  [ auth, check('name','Name required').notEmpty(), check('email','Valid email').isEmail() ],
  async (req, res) => {
    const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array()});
    try {
      const newCustomer = new Customer({ ...req.body, owner: req.user.id });
      const customer = await newCustomer.save();
      res.json(customer);
    } catch (err) { console.error(err.message); res.status(500).send('Server error'); }
  }
);

// Read all (for this user)
router.get('/', auth, async (req, res) => {
  try {
    const customers = await Customer.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) { console.error(err.message); res.status(500).send('Server error'); }
});

// Read one
router.get('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: 'Not found' });
    if (customer.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });
    res.json(customer);
  } catch (err) { console.error(err.message); res.status(500).send('Server error'); }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: 'Not found' });
    if (customer.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    Object.assign(customer, req.body);
    await customer.save();
    res.json(customer);
  } catch (err) { console.error(err.message); res.status(500).send('Server error'); }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: 'Not found' });
    if (customer.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    await customer.remove();
    res.json({ msg: 'Customer removed' });
  } catch (err) { console.error(err.message); res.status(500).send('Server error'); }
});

module.exports = router;

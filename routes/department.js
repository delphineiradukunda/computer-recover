const express = require('express');
const { body, validationResult } = require('express-validator');
const departmentController = require('../controllers/departmentController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET api/departments
router.get('/', [auth, adminAuth], departmentController.getDepartments);

// @route   GET api/departments/:id
router.get('/:id', [auth, adminAuth], departmentController.getDepartment);

// @route   POST api/departments
router.post('/', [auth, adminAuth, [
  body('name', 'Name required').notEmpty(),
]], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  departmentController.createDepartment(req, res);
});

// @route   PUT api/departments/:id
router.put('/:id', [auth, adminAuth], departmentController.updateDepartment);

// @route   DELETE api/departments/:id
router.delete('/:id', [auth, adminAuth], departmentController.deleteDepartment);

module.exports = router;

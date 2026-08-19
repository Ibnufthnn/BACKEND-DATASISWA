const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { validateSiswaCreate, validateSiswaUpdate } = require('../middleware/validation');
const siswaController = require('../controller/siswaController');

// Public routes
router.get('/', siswaController.getAll);
router.get('/:id', siswaController.getById);

// Protected routes (memerlukan JWT auth token)
router.post('/', auth, validateSiswaCreate, siswaController.create);
router.put('/:id', auth, validateSiswaUpdate, siswaController.update);
router.delete('/:id', auth, siswaController.remove);

module.exports = router;

const express = require('express');
const router = express.Router();

const categoryController = require('../controller/categoryController');
const auth = require('../middleware/auth');
const {validateCategoryCreate, validateCategoryUpdate} = require('../middleware/validation');

//public - tidak perlu token
router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);

//protected - perlu token, melewati middleware auth dulu
router.post('/',auth, validateCategoryCreate, categoryController.create);
router.put('/:id',auth, validateCategoryUpdate, categoryController.update);
router.delete('/:id', auth, categoryController.remove);

module.exports = router;
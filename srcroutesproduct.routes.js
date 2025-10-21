
const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product.controller');
const { checkProductExists } = require('../middlewares/route.middleware');
router.get('/export/json', ProductController.exportJSON);
router.get('/', ProductController.getAll);
router.get('/:id', ProductController.getById);
router.post('/', ProductController.create);
router.put('/:id', checkProductExists, ProductController.update);
router.delete('/:id', checkProductExists, ProductController.delete);

module.exports = router;

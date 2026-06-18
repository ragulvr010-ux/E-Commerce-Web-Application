const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
	destination: function (req, file, cb) { cb(null, path.join(__dirname, '..', '..', 'uploads')); },
	filename: function (req, file, cb) { cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`); }
});
const upload = multer({ storage });

const { uploadImage } = require('../controllers/uploadController');

router.get('/', productController.getProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProduct);
router.post('/', protect, admin, productController.createProduct);
router.post('/upload', protect, admin, upload.single('image'), uploadImage);
router.put('/:id', protect, admin, productController.updateProduct);
router.delete('/:id', protect, admin, productController.deleteProduct);

module.exports = router;

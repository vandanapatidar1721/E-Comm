const router = require('express').Router();
const auth = require('../Middleware/authMiddleware');
const productController = require('../controller/productController');

// Public routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

// Admin-only routes (protected by auth middleware)
router.post('/', auth, (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ message: 'Access Denied: Admin only' });
  }
  next();
}, productController.createProduct);

router.put('/:id', auth, (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ message: 'Access Denied: Admin only' });
  }
  next();
}, productController.updateProduct);

router.delete('/:id', auth, (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ message: 'Access Denied: Admin only' });
  }
  next();
}, productController.deleteProduct);

module.exports = router;
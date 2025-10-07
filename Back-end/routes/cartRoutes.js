const router = require('express').Router();
const Cart = require('../Models/Cart');
const auth = require('../Middleware/authMiddleware');

// Get user's cart
router.get('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
    res.send(cart || { userId: req.user.id, items: [] });
  } catch (error) {
    res.status(500).send('Server error');
  }
});

// Add item to cart
router.post('/', auth, async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  try {
    let cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      cart = new Cart({ userId: req.user.id, items: [{ productId, quantity }] });
    } else {
      const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }
    }
    await cart.save();
    res.send(cart);
  } catch (error) {
    res.status(400).send('Error adding to cart');
  }
});

// Remove item from cart
router.delete('/:productId', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.status(404).send('Cart not found');

    cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);
    await cart.save();
    res.send(cart);
  } catch (error) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
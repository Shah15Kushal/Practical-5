let cart = [];

exports.getCart = (req, res) => {
  res.json(cart);
};

exports.addToCart = (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return res.status(400).json({ message: "ProductId and quantity required" });
  }

  const item = {
    id: cart.length + 1,
    productId,
    quantity
  };

  cart.push(item);
  res.status(201).json(item);
};
let orders = [];
let cart = []; // simple local cart

exports.getOrders = (req, res) => {
  res.json(orders);
};

exports.createOrder = (req, res) => {
  if (cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const newOrder = {
    id: orders.length + 1,
    items: cart,
    date: new Date()
  };

  orders.push(newOrder);
  cart = [];

  res.status(201).json(newOrder);
};
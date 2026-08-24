const Order = require('../models/Order');

const createOrder = async (req, res, next) => {
  try {
    const { restaurantId, items, totalAmount, status } = req.body;

    // customerId is extracted securely from the verified JWT payload
    const customerId = req.customer.id;

    if (!restaurantId || !items || totalAmount === undefined) {
      return res.status(400).json({
        success: false,
        message: 'restaurantId, items, and totalAmount are required'
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item in items array'
      });
    }

    const orderData = {
      customerId,
      restaurantId,
      items,
      totalAmount
    };

    if (status) {
      orderData.status = status;
    }

    const order = await Order.create(orderData);
    const populatedOrder = await Order.findById(order._id)
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine');

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order: populatedOrder || order
    });
  } catch (error) {
    next(error);
  }
};

const getOrders = async (req, res, next) => {
  try {
    const customerId = req.customer.id;

    const orders = await Order.find({ customerId })
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      'pending',
      'preparing',
      'out-for-delivery',
      'delivered',
      'cancelled'
    ];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status value. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Verify ownership (unless admin)
    if (order.customerId.toString() !== req.customer.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this order'
      });
    }

    order.status = status;
    await order.save();

    const updatedOrder = await Order.findById(order._id)
      .populate('customerId', 'name email')
      .populate('restaurantId', 'name cuisine');

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order: updatedOrder
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus
};

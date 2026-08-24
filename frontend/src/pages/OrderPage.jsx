import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const OrderPage = () => {
  const { customer, token } = useContext(AuthContext);

  // Available restaurants for dropdown
  const [restaurants, setRestaurants] = useState([]);
  const [loadingRestaurants, setLoadingRestaurants] = useState(true);

  // Controlled Form States (meaningful multiple useStates)
  const [selectedRestaurantId, setSelectedRestaurantId] = useState('');
  const [itemName, setItemName] = useState('Margherita Pizza');
  const [quantity, setQuantity] = useState(2);
  const [deliveryAddress, setDeliveryAddress] = useState(
    customer?.address || '123 Foodie Lane, Tech City'
  );

  // Submission States
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  // Past Orders State
  const [pastOrders, setPastOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Fetch restaurants for the select dropdown
  useEffect(() => {
    const fetchRestaurantList = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/v1/restaurants');
        const data = await res.json();
        if (data.restaurants && data.restaurants.length > 0) {
          setRestaurants(data.restaurants);
          setSelectedRestaurantId(data.restaurants[0]._id);
        }
      } catch (err) {
        console.error('Error loading restaurants for order dropdown:', err);
      } finally {
        setLoadingRestaurants(false);
      }
    };

    fetchRestaurantList();
  }, []);

  // Fetch past orders for logged in customer
  const fetchCustomerOrders = async () => {
    if (!token) return;
    setLoadingOrders(true);
    try {
      const res = await fetch('http://localhost:5000/api/v1/orders', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (data.success) {
        setPastOrders(data.orders || []);
      }
    } catch (err) {
      console.error('Error fetching customer orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchCustomerOrders();
  }, [token]);

  // Derived price calculation for demo purposes ($12 per item)
  const unitPrice = 12;
  const calculatedTotal = Number(quantity) * unitPrice;

  // Selected restaurant name helper
  const selectedRestaurantObj = restaurants.find(
    (r) => r._id === selectedRestaurantId
  );
  const selectedRestaurantName = selectedRestaurantObj
    ? selectedRestaurantObj.name
    : 'None Selected';

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    setSubmitSuccess('');

    if (!selectedRestaurantId) {
      setSubmitError('Please select a restaurant');
      setSubmitting(false);
      return;
    }

    if (!itemName.trim()) {
      setSubmitError('Please specify an item name');
      setSubmitting(false);
      return;
    }

    if (quantity < 1) {
      setSubmitError('Quantity must be at least 1');
      setSubmitting(false);
      return;
    }

    const payload = {
      restaurantId: selectedRestaurantId,
      items: [
        {
          name: itemName.trim(),
          quantity: Number(quantity),
          price: unitPrice
        }
      ],
      totalAmount: calculatedTotal,
      status: 'pending'
    };

    try {
      const response = await fetch('http://localhost:5000/api/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to place order');
      }

      setSubmitSuccess(
        `Order placed successfully! Order ID: ${data.order._id} (Status: ${data.order.status})`
      );
      fetchCustomerOrders();
    } catch (err) {
      setSubmitError(err.message || 'Error submitting order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="order-page-container">
      <div className="page-header">
        <h1>Place an Order</h1>
        <p>
          Logged in as: <strong>{customer?.name}</strong> ({customer?.email})
        </p>
      </div>

      <div className="order-layout">
        {/* Controlled Form */}
        <div className="card order-form-card">
          <h2>Order Form</h2>

          {submitError && <div className="alert alert-error">{submitError}</div>}
          {submitSuccess && (
            <div className="alert alert-success">{submitSuccess}</div>
          )}

          <form onSubmit={handleOrderSubmit} className="order-form">
            <div className="form-group">
              <label htmlFor="restaurant-select">Select Restaurant</label>
              {loadingRestaurants ? (
                <p>Loading restaurant list...</p>
              ) : (
                <select
                  id="restaurant-select"
                  value={selectedRestaurantId}
                  onChange={(e) => setSelectedRestaurantId(e.target.value)}
                  required
                >
                  {restaurants.map((r) => (
                    <option key={r._id} value={r._id}>
                      {r.name} ({r.cuisine}) {r.isOpen ? '🟢 Open' : '🔴 Closed'}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="item-name">Item Name</label>
              <input
                id="item-name"
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="e.g. Margherita Pizza, Cheeseburger"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="item-quantity">Quantity</label>
              <input
                id="item-quantity"
                type="number"
                min="1"
                max="50"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="delivery-address">Delivery Address</label>
              <input
                id="delivery-address"
                type="text"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Enter delivery address"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={submitting}
            >
              {submitting ? 'Submitting order...' : `Place Order ($${calculatedTotal})`}
            </button>
          </form>
        </div>

        {/* Live Entered Information Display Card */}
        <div className="card live-summary-card">
          <h2>📋 Live Order Summary</h2>
          <p className="helper-text">
            This card updates in real-time as you type into the form:
          </p>

          <div className="summary-list">
            <div className="summary-item">
              <span className="summary-label">Selected Restaurant:</span>
              <span className="summary-value highlight">
                {selectedRestaurantName}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Item:</span>
              <span className="summary-value">{itemName || '(none)'}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Quantity:</span>
              <span className="summary-value">{quantity}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Estimated Total:</span>
              <span className="summary-value total-price">
                ${calculatedTotal} (${unitPrice} each)
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Delivery Address:</span>
              <span className="summary-value">{deliveryAddress || '(none)'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Past Orders Section */}
      <div className="card past-orders-card">
        <h2>Your Order History</h2>
        {loadingOrders ? (
          <p>Loading your past orders...</p>
        ) : pastOrders.length === 0 ? (
          <p className="empty-state-text">No previous orders found. Place your first order above!</p>
        ) : (
          <div className="orders-table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Restaurant</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {pastOrders.map((ord) => (
                  <tr key={ord._id}>
                    <td><code>{ord._id.slice(-6)}</code></td>
                    <td>{ord.restaurantId?.name || 'Restaurant'}</td>
                    <td>
                      {ord.items?.map((it, idx) => (
                        <span key={idx}>
                          {it.name} (x{it.quantity})
                        </span>
                      ))}
                    </td>
                    <td><strong>${ord.totalAmount}</strong></td>
                    <td>
                      <span className={`status-pill status-${ord.status}`}>
                        {ord.status}
                      </span>
                    </td>
                    <td>{new Date(ord.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderPage;

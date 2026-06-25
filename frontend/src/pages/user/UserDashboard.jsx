import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { orderAPI } from '../../services/api';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();
  const [showBooking, setShowBooking] = useState(false);
  const [formData, setFormData] = useState({
    pickupLat: '',
    pickupLong: '',
    pickupAddress: '',
    dropLat: '',
    dropLong: '',
    dropAddress: '',
    fare: ''
  });
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/user/login');
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookRide = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        pickupLocation: {
          coordinates: [parseFloat(formData.pickupLong), parseFloat(formData.pickupLat)],
          address: formData.pickupAddress
        },
        dropoffLocation: {
          coordinates: [parseFloat(formData.dropLong), parseFloat(formData.dropLat)],
          address: formData.dropAddress
        },
        fare: parseFloat(formData.fare)
      };

      const response = await orderAPI.createOrder(orderData);
      setOrder(response.data.data);
      alert('Ride booked successfully! Order ID: ' + response.data.data._id);
      setShowBooking(false);
    } catch (error) {
      alert('Failed to book ride: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'var(--light-bg)'}}>
      {/* Header */}
      <div className="navbar">
        <div className="navbar-brand">🚗 RideShare</div>
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <span style={{color: 'var(--text-secondary)'}}>Welcome, {user?.fullName || 'User'}!</span>
          <button onClick={handleLogout} className="btn btn-danger" style={{padding: '0.5rem 1rem'}}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{paddingTop: '2rem'}}>
        <h2 className="mb-4">User Dashboard</h2>

        {/* Map Placeholder */}
        <div className="map-container">
          📍 Map View (Integrate Google Maps Here)
        </div>

        {/* Book Ride Button */}
        {!showBooking && (
          <button 
            onClick={() => setShowBooking(true)} 
            className="btn btn-primary btn-block"
            style={{fontSize: '1.1rem', padding: '1rem'}}
          >
            📍 Book a New Ride
          </button>
        )}

        {/* Booking Form */}
        {showBooking && (
          <div className="card">
            <h3 className="card-header">Book Your Ride</h3>
            <form onSubmit={handleBookRide}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div className="form-group">
                  <label className="form-label">Pickup Latitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="pickupLat"
                    className="form-input"
                    value={formData.pickupLat}
                    onChange={handleChange}
                    required
                    placeholder="12.9716"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Pickup Longitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="pickupLong"
                    className="form-input"
                    value={formData.pickupLong}
                    onChange={handleChange}
                    required
                    placeholder="77.5946"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Pickup Address</label>
                <input
                  type="text"
                  name="pickupAddress"
                  className="form-input"
                  value={formData.pickupAddress}
                  onChange={handleChange}
                  placeholder="MG Road, Bangalore"
                />
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div className="form-group">
                  <label className="form-label">Drop Latitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="dropLat"
                    className="form-input"
                    value={formData.dropLat}
                    onChange={handleChange}
                    required
                    placeholder="12.9698"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Drop Longitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="dropLong"
                    className="form-input"
                    value={formData.dropLong}
                    onChange={handleChange}
                    required
                    placeholder="77.6408"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Drop Address</label>
                <input
                  type="text"
                  name="dropAddress"
                  className="form-input"
                  value={formData.dropAddress}
                  onChange={handleChange}
                  placeholder="Whitefield, Bangalore"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Fare (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  name="fare"
                  className="form-input"
                  value={formData.fare}
                  onChange={handleChange}
                  required
                  placeholder="250"
                />
              </div>

              <div style={{display: 'flex', gap: '1rem'}}>
                <button type="submit" className="btn btn-success" disabled={loading} style={{flex: 1}}>
                  {loading ? 'Booking...' : 'Confirm Booking'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowBooking(false)} 
                  className="btn btn-outline"
                  style={{flex: 1}}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Current Ride */}
        {order && (
          <div className="card">
            <h3 className="card-header">Current Ride</h3>
            <div style={{display: 'grid', gap: '0.5rem'}}>
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Status:</strong> <span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span></p>
              <p><strong>Pickup:</strong> {order.pickupLocation.address}</p>
              <p><strong>Drop:</strong> {order.dropLocation.address}</p>
              <p><strong>Fare:</strong> <span style={{fontSize: '1.5rem', color: 'var(--success-color)', fontWeight: 'bold'}}>₹{order.fare}</span></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

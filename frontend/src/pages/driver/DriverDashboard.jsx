import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { driverAPI } from '../../services/api';

export default function DriverDashboard() {
  const navigate = useNavigate();
  const { driver, logoutDriver } = useAuth();
  const [location, setLocation] = useState({ lat: '', long: '' });
  const [pendingOrders, setPendingOrders] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!driver) {
      navigate('/driver/login');
    }
  }, [driver, navigate]);

  const handleLocationUpdate = async () => {
    if (!location.lat || !location.long) {
      alert('Please enter your location');
      return;
    }

    try {
      await driverAPI.updateLocation(location.lat, location.long);
      alert('Location updated! Status: ONLINE');
      fetchPendingOrders();
    } catch (error) {
      alert('Failed to update location: ' + (error.response?.data?.message || error.message));
    }
  };

  const fetchPendingOrders = async () => {
    if (!location.lat || !location.long) return;

    setLoading(true);
    try {
      const response = await driverAPI.getPendingOrders(location.lat, location.long);
      setPendingOrders(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptOrder = async (orderId) => {
    try {
      const response = await driverAPI.acceptOrder(orderId);
      setActiveOrder(response.data.data);
      alert('Order accepted!');
      setPendingOrders(pendingOrders.filter(o => o._id !== orderId));
    } catch (error) {
      alert('Failed to accept order: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleUpdateStatus = async (status) => {
    if (!activeOrder) return;

    try {
      await driverAPI.updateRideStatus(activeOrder._id, status);
      if (status === 'COMPLETED') {
        alert('Ride completed!');
        setActiveOrder(null);
      } else {
        setActiveOrder({...activeOrder, status});
        alert(`Status updated to ${status}`);
      }
    } catch (error) {
      alert('Failed to update status: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleLogout = async () => {
    await logoutDriver();
    navigate('/');
  };

  return (
    <div style={{minHeight: '100vh', background: 'var(--light-bg)'}}>
      {/* Header */}
      <div className="navbar" style={{background: 'linear-gradient(135deg, var(--secondary-color), #d97706)'}}>
        <div className="navbar-brand" style={{color: 'white'}}>🚗 RideShare Driver</div>
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <span style={{color: 'white'}}>Welcome, {driver?.name || 'Driver'}!</span>
          <button onClick={handleLogout} className="btn btn-danger" style={{padding: '0.5rem 1rem'}}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{paddingTop: '2rem'}}>
        <h2 className="mb-4">Driver Dashboard</h2>

        {/* Location Update */}
        <div className="card">
          <h3 className="card-header">📍 Update Your Location</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem'}}>
            <input
              type="number"
              step="0.0001"
              className="form-input"
              placeholder="Latitude (e.g., 12.9716)"
              value={location.lat}
              onChange={(e) => setLocation({...location, lat: e.target.value})}
            />
            <input
              type="number"
              step="0.0001"
              className="form-input"
              placeholder="Longitude (e.g., 77.5946)"
              value={location.long}
              onChange={(e) => setLocation({...location, long: e.target.value})}
            />
            <button onClick={handleLocationUpdate} className="btn btn-success">
              Go Online
            </button>
          </div>
        </div>

        {/* Active Order */}
        {activeOrder && (
          <div className="card" style={{background: '#f0fdf4', border: '2px solid var(--success-color)'}}>
            <h3 className="card-header" style={{color: 'var(--success-color)'}}>🚀 Active Ride</h3>
            <div style={{marginBottom: '1rem'}}>
              <p><strong>Order ID:</strong> {activeOrder._id}</p>
              <p><strong>Customer:</strong> {activeOrder.customer?.fullName || 'N/A'}</p>
              <p><strong>Pickup:</strong> {activeOrder.pickupLocation.address || 'N/A'}</p>
              <p><strong>Drop:</strong> {activeOrder.dropLocation.address || 'N/A'}</p>
              <p><strong>Fare:</strong> <span style={{fontSize: '1.5rem', color: 'var(--success-color)', fontWeight: 'bold'}}>₹{activeOrder.fare}</span></p>
              <p><strong>Status:</strong> <span className={`status-badge status-${activeOrder.status.toLowerCase().replace('_', '-')}`}>{activeOrder.status}</span></p>
            </div>
            <div style={{display: 'flex', gap: '1rem'}}>
              {activeOrder.status === 'ACCEPTED' && (
                <button onClick={() => handleUpdateStatus('ON_WAY')} className="btn btn-primary">
                  Start Ride (On Way)
                </button>
              )}
              {activeOrder.status === 'ON_WAY' && (
                <button onClick={() => handleUpdateStatus('COMPLETED')} className="btn btn-success">
                  Complete Ride
                </button>
              )}
            </div>
          </div>
        )}

        {/* Pending Orders */}
        <div className="card">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
            <h3 className="card-header" style={{marginBottom: 0}}>📋 Pending Orders</h3>
            <button onClick={fetchPendingOrders} className="btn btn-outline" style={{padding: '0.5rem 1rem'}} disabled={loading}>
              {loading ? '⏳ Loading...' : '🔄 Refresh'}
            </button>
          </div>

          {pendingOrders.length === 0 ? (
            <p style={{textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem'}}>
              No pending orders nearby. Click "Refresh" to check again.
            </p>
          ) : (
            <div className="order-list">
              {pendingOrders.map((order) => (
                <div key={order._id} className="order-item">
                  <div className="order-details">
                    <h3>Order #{order._id.slice(-6)}</h3>
                    <p className="order-info">📍 Pickup: {order.pickupLocation.address || 'Address not provided'}</p>
                    <p className="order-info">📍 Drop: {order.dropLocation.address || 'Address not provided'}</p>
                    <p className="order-info">👤 Customer: {order.customer?.fullName || 'N/A'}</p>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem'}}>
                    <div className="order-fare">₹{order.fare}</div>
                    <button onClick={() => handleAcceptOrder(order._id)} className="btn btn-success">
                      Accept
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="app-container">
      <div className="hero">
        <h1>🚗 RideShare</h1>
        <p>Your Reliable Ride-Hailing Service</p>
        <div className="hero-buttons">
          <Link to="/user/login" className="btn btn-primary" style={{fontSize: '1.1rem', padding: '1rem 2rem'}}>
            Book a Ride
          </Link>
          <Link to="/driver/login" className="btn btn-secondary" style={{fontSize: '1.1rem', padding: '1rem 2rem'}}>
            Drive with Us
          </Link>
        </div>
      </div>
      
      <div className="container" style={{padding: '4rem 2rem'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
          <div className="card">
            <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>🎯</div>
            <h3>Easy Booking</h3>
            <p style={{color: 'var(--text-secondary)'}}>Book your ride in seconds with our simple interface</p>
          </div>
          <div className="card">
            <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>📍</div>
            <h3>Track in Real-Time</h3>
            <p style={{color: 'var(--text-secondary)'}}>See your driver's location and estimated arrival time</p>
          </div>
          <div className="card">
            <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>💰</div>
            <h3>Fair Pricing</h3>
            <p style={{color: 'var(--text-secondary)'}}>Transparent pricing with no hidden costs</p>
          </div>
        </div>
      </div>
    </div>
  );
}

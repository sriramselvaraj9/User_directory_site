import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles.css';

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        if (!response.ok) throw new Error('Failed to fetch user');
        const data = await response.json();
        setUser(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching user:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return <div className="container"><p className="loading">Loading user details...</p></div>;
  }

  if (error) {
    return <div className="container"><p className="error">Error: {error}</p></div>;
  }

  if (!user) {
    return <div className="container"><p className="error">User not found</p></div>;
  }

  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Dashboard
      </button>

      <h1>User Details</h1>

      <div className="detail-card">
        <div className="detail-section">
          <h2>{user.name}</h2>
          <p className="username">@{user.username}</p>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <label>Email:</label>
            <p>{user.email}</p>
          </div>

          <div className="detail-item">
            <label>Phone:</label>
            <p>{user.phone}</p>
          </div>

          <div className="detail-item">
            <label>Website:</label>
            <p>
              <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
                {user.website}
              </a>
            </p>
          </div>

          <div className="detail-item">
            <label>Company:</label>
            <p>{user.company.name}</p>
          </div>

          <div className="detail-item">
            <label>Company Catch Phrase:</label>
            <p>{user.company.catchPhrase}</p>
          </div>

          <div className="detail-item">
            <label>Company BS:</label>
            <p>{user.company.bs}</p>
          </div>
        </div>

        <div className="detail-section address-section">
          <h3>Address</h3>
          <div className="address-detail">
            <p>
              <strong>Street:</strong> {user.address.street} {user.address.suite}
            </p>
            <p>
              <strong>City:</strong> {user.address.city}
            </p>
            <p>
              <strong>Zipcode:</strong> {user.address.zipcode}
            </p>
            <p>
              <strong>Coordinates:</strong> Lat: {user.address.geo.lat}, Lng:{' '}
              {user.address.geo.lng}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;

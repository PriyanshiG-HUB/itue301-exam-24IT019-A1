import React, { useState, useEffect } from 'react';
import RestaurantCard from '../components/RestaurantCard';

const RestaurantsPage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchRestaurants = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/v1/restaurants');
      if (!response.ok) {
        throw new Error(`Failed to fetch restaurants (status ${response.status})`);
      }
      const data = await response.json();
      setRestaurants(data.restaurants || []);
    } catch (err) {
      setError(err.message || 'Error fetching restaurant list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  // Filter ONLY already-fetched restaurants by name or cuisine without another API call
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const term = searchTerm.toLowerCase();
    const matchesName = restaurant.name?.toLowerCase().includes(term);
    const matchesCuisine = restaurant.cuisine?.toLowerCase().includes(term);
    return matchesName || matchesCuisine;
  });

  return (
    <div className="restaurants-page-container">
      <div className="page-header">
        <h1>Explore Restaurants</h1>
        <p>Browse our list of available restaurants and filter by name or cuisine.</p>
      </div>

      <div className="search-bar-container">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by restaurant name or cuisine..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading && (
        <div className="status-message loading-state">
          <p>Loading restaurants...</p>
        </div>
      )}

      {error && (
        <div className="status-message error-state">
          <p>{error}</p>
          <button onClick={fetchRestaurants} className="btn btn-secondary btn-sm">
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {filteredRestaurants.length === 0 ? (
            <div className="status-message empty-state">
              <p>No restaurants found matching "{searchTerm}".</p>
            </div>
          ) : (
            <div className="restaurant-grid">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant._id}
                  name={restaurant.name}
                  cuisine={restaurant.cuisine}
                  rating={restaurant.rating}
                  isOpen={restaurant.isOpen}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RestaurantsPage;

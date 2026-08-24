import React from 'react';

const RestaurantCard = ({ name, cuisine, rating, isOpen }) => {
  return (
    <div className="restaurant-card">
      <div className="restaurant-header">
        <h3 className="restaurant-name">{name}</h3>
        <span
          className={`status-badge ${isOpen ? 'status-open' : 'status-closed'}`}
        >
          {isOpen ? 'Open Now' : 'Closed'}
        </span>
      </div>
      <div className="restaurant-details">
        <p className="restaurant-cuisine">
          <strong>Cuisine:</strong> {cuisine}
        </p>
        <p className="restaurant-rating">
          <strong>Rating:</strong> ⭐ {rating !== undefined && rating !== null ? rating : 'N/A'} / 5
        </p>
      </div>
    </div>
  );
};

export default RestaurantCard;

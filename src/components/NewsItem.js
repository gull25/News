import React from 'react';

const NewsItem = ({ title, description, imageUrl, newsUrl }) => {
  return (
    <div className="my-3">
      <div className="card">
        <img src={imageUrl ? imageUrl : "https://via.placeholder.com/400x200"} className="card-img-top" alt="News" />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark">Read More</a>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;

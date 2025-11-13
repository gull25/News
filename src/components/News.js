import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';

const News = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const updateNews = async () => {
    setLoading(true);
    const apiKey = "a7cde728aba242a88078f99792d4c945"; // ✅ Your API key
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    setArticles(data.articles || []);
    setLoading(false);
  };

  useEffect(() => {
    updateNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">
        Monkey News - Top {category.charAt(0).toUpperCase() + category.slice(1)} Headlines
      </h2>
      {loading && <Spinner />}
      <div className="row">
        {!loading && articles.map((article) => (
          <div className="col-md-4 mb-4" key={article.url}>
            <NewsItem
              title={article.title ? article.title.slice(0, 45) : ""}
              description={article.description ? article.description.slice(0, 88) : ""}
              imageUrl={article.urlToImage}
              newsUrl={article.url}
              author={article.author}
              date={article.publishedAt}
              source={article.source.name}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;

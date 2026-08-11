import { useEffect, useState } from "react";

function News() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(
      "https://newsapi.org/v2/everything?q=JNU&apiKey=YOUR_API_KEY"
    )
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles);
      });
  }, []);

  return (
    <div>
      <h1>JNU News</h1>

      {articles.map((news, index) => (
        <div key={index}>
          <h3>{news.title}</h3>
          <p>{news.description}</p>
        </div>
      ))}
    </div>
  );
}

export default News;
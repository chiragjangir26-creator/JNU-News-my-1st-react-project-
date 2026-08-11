function NewsCard({ article }) {
  return (
    <div className="card">
      <img
        src={article.image}
        alt={article.title}
      />

      <div className="card-content">
        <span>{article.category}</span>

        <h3>{article.title}</h3>

        <p>{article.description}</p>

        <small>{article.date}</small>

        <br />
        <br />

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}

export default NewsCard;
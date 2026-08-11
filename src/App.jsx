import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import NewsCard from "./components/NewsCard";
import CategoryFilter from "./components/CategoryFilter";
import "./App.css";

function App() {
  const [newsData, setNewsData] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  console.log(import.meta.env);
  console.log("API KEY:", import.meta.env.VITE_NEWS_API_KEY);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://newsapi.org/v2/everything?q=Jawaharlal%20Nehru%20University&language=en&sortBy=publishedAt&pageSize=20&apiKey=${API_KEY}`
        );

        const data = await response.json();

        if (data.status !== "ok") {
          throw new Error(data.message || "Failed to fetch news");
        }

        const formattedNews = data.articles.map((article, index) => ({
          id: index + 1,
          category: ["Admissions", "Campus", "Research", "Events"][
            index % 4
          ],
          title: article.title || "No Title Available",
          description:
            article.description || "No description available.",
          image:
            article.urlToImage ||
            "https://via.placeholder.com/400x250?text=JNU+News",
          url: article.url,
          date: article.publishedAt
            ? new Date(article.publishedAt).toLocaleDateString()
            : "N/A",
        }));

        setNewsData(formattedNews);
      } catch (err) {
        console.error(err);

        setError(
          "Unable to fetch live news. Check API key or NewsAPI restrictions."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, );

  const filteredNews = newsData.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <div className="container">
        <h1>📰 Latest News </h1>
        <p> welcome to our news portal </p>

        <input
          className="search"
          type="text"
          placeholder="Search News..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <CategoryFilter
          selected={category}
          setSelected={setCategory}
        />

        {loading && <h3>Loading News...</h3>}

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {error}
          </p>
        )}

        {!loading && (
          <div className="grid">
            {filteredNews.length > 0 ? (
              filteredNews.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                />
              ))
            ) : (
              <h3>No News Found</h3>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
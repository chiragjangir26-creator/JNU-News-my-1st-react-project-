function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar">
      <h2>📰 JNU News</h2>

      <button onClick={toggleDarkMode}>
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default Navbar;


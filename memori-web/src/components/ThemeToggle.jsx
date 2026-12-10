function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label="Change theme"
      title="Change theme"
    >
      {theme === "light" ? "☾" : "☀"}
    </button>
  );
}

export default ThemeToggle;
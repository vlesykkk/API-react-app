const Header = ({ title, subtitle }) => {
  return (
    <header className="header">
      <span className="sparkle left">✨</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <span className="sparkle right">✨</span>
    </header>
  );
};

export default Header;

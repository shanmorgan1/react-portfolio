function Header() {
  return (
    <header className="header">
    <div className="header-text">
      <h1>Shannon Morgan</h1>
      <h2>Web Developer</h2>
    </div>

      <nav>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
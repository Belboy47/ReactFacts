import logo from "../assets/react-logo.png";

export default function Header() {
  return (
    <header className="header">
      <nav>
          <img src={logo} alt="react-logo" className="img" />
          <span>ReactFacts</span>
      </nav>
    </header>
  );
}

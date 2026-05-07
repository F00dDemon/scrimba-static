import reactLogo from "../assets/react.svg";

function NavBar() {
  return (
    <header>
      <nav>
        <img src={reactLogo} alt="React logo" width={40} />
        <span>ReactFacts</span>
      </nav>
    </header>
  );
}

export default NavBar;

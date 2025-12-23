import { IoSearch } from "react-icons/io5";

function Navbar() {
  return (
    <div>
      <h2>Quizgame</h2>

      <button>
        <IoSearch />
      </button>

      <button className="signin-btn">Sign in</button>
    </div>
  );
}

export default Navbar;

import { Link, useLocation, useNavigate } from "react-router-dom";
import { BsSearch, BsMoon, BsSun } from "react-icons/bs";
import { FaBars } from "react-icons/fa";
import { useContext, useState } from "react";
import Menu from "./Menu";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const [prompt, setPrompt] = useState("");
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();
  const path = useLocation().pathname;

  const showMenu = () => {
    setMenu(!menu);
  };

  const { user } = useContext(UserContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className='flex flex-col md:flex-row items-center justify-between px-6 md:px-[200px] py-4 bg-gray-100 dark:bg-gray-800 shadow-md transition-colors duration-300'>
      {/* Logo */}
      <h1 className='text-lg md:text-xl font-extrabold'>
        <Link to='/' className='text-gray-800 dark:text-white hover:text-red-500 dark:hover:text-red-400'>
          BLOGGER
        </Link>
      </h1>

      {/* Search Bar */}
      {path === "/" && (
        <div className='flex items-center space-x-2 md:space-x-4 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 shadow-sm'>
          <input
            onChange={(e) => setPrompt(e.target.value)}
            className='outline-none px-3 py-1 w-48 md:w-64 bg-transparent text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400'
            placeholder='Search a post'
            type='text'
            aria-label='Search'
          />
          <button
            onClick={() => navigate(prompt ? `?search=${prompt}` : "/")}
            className='bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600 flex items-center'
            aria-label='Search'
          >
            <BsSearch />
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <div className='hidden md:flex items-center space-x-4'>
        <button onClick={toggleTheme} className="text-xl text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 focus:outline-none">
          {theme === 'light' ? <BsMoon /> : <BsSun />}
        </button>
        {user ? (
          <>
            <Link to='/' className='font-bold text-gray-800 dark:text-gray-200 hover:text-red-500 dark:hover:text-red-400'>
              HOME
            </Link>
            <Link
              to='/write'
              className='font-bold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400'
            >
              WRITE
            </Link>
            <Link
              to={`/profile/${user._id}`}
              className='font-bold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400'
            >
              PROFILE
            </Link>
            <div className='relative'>
              <button
                onClick={showMenu}
                className='font-bold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400'
              >
                MORE OPTIONS
              </button>
              {menu && <Menu />}
            </div>
          </>
        ) : (
          <>
            <Link
              to='/login'
              className='font-bold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400'
            >
              Login
            </Link>
            <Link
              to='/register'
              className='font-bold text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400'
            >
              Register
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className='md:hidden flex items-center space-x-4 text-lg'>
        <button onClick={toggleTheme} className="text-xl text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 focus:outline-none">
          {theme === 'light' ? <BsMoon /> : <BsSun />}
        </button>
        <div onClick={showMenu} className="relative">
          <button className='flex items-center text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400'>
            <FaBars />
          </button>
          {menu && <Menu />}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

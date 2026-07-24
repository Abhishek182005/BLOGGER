import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RiLoginBoxFill, RiLogoutBoxRFill } from "react-icons/ri";
import { FaRegRegistered, FaPenFancy } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { UserContext } from "../context/UserContext";
import axios from "axios";
import { URL } from "../url";

const Navbar = () => {
  const { user, setUser } = useContext(UserContext);
  const [prompt, setPrompt] = useState("");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(`${URL}/api/auth/logout`, {}, { withCredentials: true });
      setUser(null);
      navigate("/", { replace: true });
    } catch (error) {
      console.error(
        "Logout failed:",
        error.response ? error.response.data : error.message
      );
    }
  };

  const handleSearch = () => {
    if (prompt.trim()) {
      navigate(`/?query=${encodeURIComponent(prompt.trim())}`);
    }
  };

  return (
    <div className='flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-4 bg-blue-800 text-white'>
      <h1 className='text-lg md:text-xl font-extrabold'>
        <Link to='/'>Blogger</Link>
      </h1>
      <div className='flex items-center space-x-2 mb-4 md:mb-0'>
        <input
          className='outline-none px-3 py-1 border rounded-md text-black'
          placeholder='Search by title...'
          type='text'
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          onClick={handleSearch}
          className='bg-blue-500 text-white px-4 py-1 rounded-md'
        >
          Search
        </button>
      </div>
      <div className='flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 mt-4 md:mt-0'>
        {user ? (
          <>
            <Link
              to='/write'
              className='flex items-center space-x-2 hover:text-red-400'
            >
              <FaPenFancy className='text-xl' />
              <h3>Write</h3>
            </Link>
            <Link
              to={`/profile/${user.id}`}
              className='flex items-center space-x-2 hover:text-red-400'
            >
              <CgProfile className='text-xl' />
              <h3>Profile</h3>
            </Link>
            <button
              onClick={handleLogout}
              className='flex items-center space-x-2 hover:text-red-400 bg-transparent border-none cursor-pointer'
            >
              <RiLogoutBoxRFill className='text-xl' />
              <h3>Logout</h3>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/login")}
              className='flex items-center space-x-2 hover:text-red-400 bg-transparent border-none cursor-pointer'
            >
              <RiLoginBoxFill className='text-xl' />
              <h3>Login</h3>
            </button>
            <button
              onClick={() => navigate("/register")}
              className='flex items-center space-x-2 hover:text-red-400 bg-transparent border-none cursor-pointer'
            >
              <FaRegRegistered className='text-xl' />
              <h3>Register</h3>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;

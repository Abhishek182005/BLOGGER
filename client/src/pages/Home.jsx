import axios from "axios";
import Footer from "../components/Footer";
import HomePosts from "../components/HomePosts";
import Navbar from "../components/Navbar";
import { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Loader from "../components/Loader";
import { UserContext } from "../context/UserContext";
import { URL } from "../url";

const Home = () => {
  const { search } = useLocation();
  const [posts, setPosts] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [loader, setLoader] = useState(false);
  const { user } = useContext(UserContext);

  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");

  const fetchPosts = async () => {
    setLoader(true);
    try {
      const params = new URLSearchParams(search);
      if (selectedCat) params.set("cat", selectedCat);
      
      const query = params.toString() ? `?${params.toString()}` : "";
      const res = await axios.get(`${URL}/api/posts${query}`);
      setPosts(res.data);
      setNoResults(res.data.length === 0);
    } catch (err) {
      console.error(err);
      setNoResults(true); // Set to true in case of error
    } finally {
      setLoader(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${URL}/api/posts/categories/all`);
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [search, selectedCat]);

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="bg-transparent transition-colors duration-300 min-h-screen flex flex-col">
      <Navbar />
      
      {/* Categories Filter Bar */}
      {categories.length > 0 && (
        <div className="w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-3 px-4 md:px-8 overflow-x-auto whitespace-nowrap shadow-sm">
           <div className="flex space-x-4 max-w-7xl mx-auto">
             <button
                onClick={() => setSelectedCat("")}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCat === "" ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"}`}
             >
               All
             </button>
             {categories.map((c, i) => (
               <button
                 key={i}
                 onClick={() => setSelectedCat(c)}
                 className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCat === c ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"}`}
               >
                 {c}
               </button>
             ))}
           </div>
        </div>
      )}

      <div className='px-4 md:px-8 lg:px-16 xl:px-32 py-8 flex-grow'>
        {loader ? (
          <div className='h-[40vh] flex justify-center items-center'>
            <Loader />
          </div>
        ) : !noResults ? (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {posts.map((post) => (
              <Link
                key={post._id}
                to={user ? `/posts/post/${post._id}` : "/login"}
                className='block h-full shadow-sm hover:shadow-2xl dark:hover:shadow-blue-900/20 rounded-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2'
              >
                <HomePosts post={post} />
              </Link>
            ))}
          </div>
        ) : (
          <h3 className='text-center font-bold text-xl mt-16 text-gray-500 dark:text-gray-400'>
            No posts available
          </h3>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Home;

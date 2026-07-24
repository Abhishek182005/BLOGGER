import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../components/Footer";
import Navbar from "../components/Navbaar";
import { BiEdit } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";

const PostDetail = () => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null); // Assuming a method to get logged-in user details
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch the post details
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${URL}/api/posts/${id}`, {
          withCredentials: true,
        });
        setPost(res.data);
        setError(null);
      } catch (error) {
        setError("An error occurred while fetching the post.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  useEffect(() => {
    // Fetch logged-in user details
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${URL}/api/users/me`, {
          withCredentials: true,
        });
        setUser(res.data);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    fetchUser();
  }, []);

  const handleEdit = () => {
    navigate(`${URL}/edit/${post._id}`);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${URL}/api/posts/${post._id}`, {
        withCredentials: true,
      });
      navigate("/");
    } catch (error) {
      console.error(
        "Delete failed:",
        error.response ? error.response.data : error.message
      );
    }
  };

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;
  if (!post) return <p>No post found.</p>;

  return (
    <div>
      <Navbar />
      <div className='px-8 md:px-[200px] mt-8'>
        <div className='flex justify-center items-center'>
          <h1 className='text-2xl font-bold text-black md:text-3xl'>
            {post.title}
          </h1>
          {user && user._id === post.userId && (
            <div className='flex items-center justify-center space-x-2 ml-4'>
              <p onClick={handleEdit}>
                <BiEdit className='text-xl cursor-pointer' />
              </p>
              <p onClick={handleDelete}>
                <MdDelete className='text-xl cursor-pointer' />
              </p>
            </div>
          )}
        </div>
        <div className='flex items-between justify-between mt-2 md:mt-4'>
          <p>@{post.author}</p>
          <div className='flex space-x-2'>
            <p>{new Date(post.createdAt).toLocaleDateString()}</p>
            <p>{new Date(post.createdAt).toLocaleTimeString()}</p>
          </div>
        </div>
        <img
          src={post.imageUrl || "/default-image.jpg"}
          className='w-full mx-auto mt-8'
          alt={post.title}
        />
        <p className='mx-auto mt-8'>{post.content}</p>
        <div className='flex items-center mt-8 space-x-4 font-semibold'>
          <p>Categories:</p>
          <div className='flex space-x-2'>
            {post.categories.map((category) => (
              <div key={category} className='bg-gray-300 rounded-lg px-3 py-1'>
                {category}
              </div>
            ))}
          </div>
        </div>
        <div className='flex flex-col mt-4'>
          <h3 className='mt-6 mb-4 font-semibold'>Comments:</h3>
          {post.comments.map((comment) => (
            <div
              key={comment._id}
              className='px-2 py-2 bg-gray-200 rounded-lg my-2'
            >
              <div className='flex items-center justify-between'>
                <h3 className='font-bold text-gray-600'>{comment.author}</h3>
                <p className='text-sm text-gray-400'>
                  {new Date(comment.createdAt).toLocaleString()}
                </p>
              </div>
              <p>{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PostDetail;

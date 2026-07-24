import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ImCross } from "react-icons/im";
import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { URL } from "../url";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);
  const { user } = useContext(UserContext);
  const [cat, setCat] = useState("");
  const [cats, setCats] = useState([]);
  const navigate = useNavigate();

  const deleteCategory = (i) => {
    let updatedCats = [...cats];
    updatedCats.splice(i, 1);
    setCats(updatedCats);
  };

  const addCategory = () => {
    if (cat.trim() !== "") {
      let updatedCats = [...cats];
      updatedCats.push(cat);
      setCat("");
      setCats(updatedCats);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const post = {
      title,
      desc,
      username: user.username,
      userId: user._id,
      categories: cats,
    };

    if (file) {
      const data = new FormData();
      const filename = Date.now() + file.name;
      data.append("img", filename);
      data.append("file", file);
      post.photo = filename;

      try {
        await axios.post(`${URL}/api/upload`, data);
      } catch (err) {
        console.log(err);
      }
    }

    try {
      const res = await axios.post(`${URL}/api/posts/create`, post, {
        withCredentials: true,
      });
      navigate(`/posts/post/${res.data._id}`);
    } catch (err) {
      console.log(err);
    }
  };

  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const res = await axios.post(`${URL}/api/posts/ai-assist`, { prompt: aiPrompt }, { withCredentials: true });
      setDesc((prev) => prev + (prev ? "\n\n" : "") + res.data.text);
      setAiPrompt("");
    } catch (err) {
      console.log(err);
      alert("Failed to generate content with AI");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className='px-6 md:px-12 py-8 bg-white dark:bg-gray-900 transition-colors duration-300 min-h-screen'>
        <h1 className='text-2xl md:text-3xl font-bold mb-8 text-black dark:text-white'>Create a Post</h1>
        <div className='bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-6'>
          <form className='space-y-6' onSubmit={handleCreate}>
            <div className='flex flex-col space-y-4'>
              <input
                onChange={(e) => setTitle(e.target.value)}
                type='text'
                placeholder='Enter post title'
                className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md outline-none focus:border-blue-500 bg-transparent text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400'
                required
              />
              <input
                onChange={(e) => setFile(e.target.files[0])}
                type='file'
                className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 cursor-pointer text-black dark:text-white'
              />
              <div className='flex flex-col space-y-4'>
                <div className='flex items-center space-x-4'>
                  <input
                    value={cat}
                    onChange={(e) => setCat(e.target.value)}
                    className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md outline-none focus:border-blue-500 bg-transparent text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400'
                    placeholder='Enter post category'
                    type='text'
                  />
                  <button
                    type='button'
                    onClick={addCategory}
                    className='bg-black dark:bg-gray-200 text-white dark:text-black px-4 py-2 rounded-md font-semibold hover:bg-gray-700 dark:hover:bg-gray-300 transition-colors'
                  >
                    Add
                  </button>
                </div>

                {/* Categories */}
                <div className='flex flex-wrap gap-2'>
                  {cats.map((c, i) => (
                    <div
                      key={i}
                      className='flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 text-black dark:text-white px-3 py-1 rounded-full'
                    >
                      <p>{c}</p>
                      <button
                        onClick={() => deleteCategory(i)}
                        className='text-red-500 hover:text-red-700 rounded-full p-1 text-sm'
                        aria-label='Delete category'
                      >
                        <ImCross />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* AI Co-Author */}
              <div className="flex flex-col md:flex-row gap-2 border border-blue-200 dark:border-blue-800 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                 <input
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    type="text"
                    placeholder="Ask AI to write something..."
                    className="flex-grow px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-transparent text-black dark:text-white outline-none focus:border-blue-500"
                 />
                 <button
                    type="button"
                    onClick={handleAIGenerate}
                    disabled={isGenerating}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium disabled:opacity-50"
                 >
                    {isGenerating ? "Generating..." : "✨ AI Co-Author"}
                 </button>
              </div>

              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={10}
                className='w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md outline-none focus:border-blue-500 bg-transparent text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400'
                placeholder='Enter post description'
                required
              />
              <button
                type='submit'
                className='bg-black dark:bg-gray-200 text-white dark:text-black w-full md:w-1/4 py-3 font-semibold rounded-md hover:bg-gray-700 dark:hover:bg-gray-300 transition-colors'
              >
                Create Post
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CreatePost;

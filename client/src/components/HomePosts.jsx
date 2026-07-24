/* eslint-disable react/prop-types */
import { IF } from "../url";

const HomePosts = ({ post }) => {
  return (
    <div className="flex flex-col w-full h-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden transition-colors duration-300 group">
      {/* Top: Image */}
      <div className="w-full h-48 sm:h-56 relative overflow-hidden">
        <img
          src={IF + post.photo}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Categories Overlay */}
        {post.categories && post.categories.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="bg-blue-600/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
              {post.categories[0]}
            </span>
          </div>
        )}
      </div>
      
      {/* Bottom: Content */}
      <div className="flex flex-col flex-grow p-5 space-y-3">
        {/* Title */}
        <h1 className="text-xl font-extrabold text-gray-900 dark:text-white line-clamp-2 transition-colors">
          {post.title}
        </h1>
        
        {/* Meta info */}
        <div className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 justify-between">
          <p className="truncate text-blue-600 dark:text-blue-400">@{post.username}</p>
          <div className="flex items-center space-x-2 text-xs">
            <p>{new Date(post.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
        
        {/* Description */}
        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3 flex-grow leading-relaxed">
          {post.desc}
        </p>
        
        {/* Read More button or stats */}
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
           <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold">👀 {post.views || 0}</span>
           <span className="text-sm text-blue-500 font-bold group-hover:translate-x-1 transition-transform duration-300">Read more →</span>
        </div>
      </div>
    </div>
  );
};

export default HomePosts;

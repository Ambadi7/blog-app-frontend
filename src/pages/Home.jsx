import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

const Home = () => {
  const API = import.meta.env.VITE_API_URL;
  const [blogs, setBlogs] = useState([]);

  // Fetch all blogs
  const getAllBlogs = async () => {
    try {
      const { data } = await axios.get(`${API}/api/blogs/all-blogs`);
      if (data && data.success) {
        setBlogs(data.blogs);
        
      }
    } catch (error) {
      console.error(error);
      toast.error(`Error in fetching all blogs: ${error.message}`);
    }
  };

  useEffect(() => {
    getAllBlogs();
    console.log(blogs)
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Latest Blog Posts
      </h1>

      {blogs.length === 0 ? (
        <p className="text-center text-gray-500">No blogs available</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* Blog Image */}
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={`${API}/api/blogs/cover-image/${blog._id}`}
                  alt={blog.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Blog Content */}
              <div className="p-5 flex-1 flex flex-col">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                  {blog.title}
                </h2>

                {/* Category below title */}
                <p className="text-indigo-600 font-medium text-sm mb-2">
                  {blog.category}
                </p>

                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  {blog.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

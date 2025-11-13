import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import AuthContext from "../../context/AuthContext";

const MyBlogs = () => {
  const API = import.meta.env.VITE_API_URL;
  const { auth } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [myBlogs, setMyBlogs] = useState([]);

  // Fetch all blogs from API
  const getAllBlogs = async () => {
    try {
      const { data } = await axios.get(`${API}/api/blogs/all-blogs`);
      if (data && data.success) {
        setBlogs(data.blogs);
        console.log("All blogs from API:", data.blogs);
      }
    } catch (error) {
      console.error("Error fetching all blogs:", error);
      toast.error(`Error fetching all blogs: ${error.message}`);
    }
  };

  // Delete a blog
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const { data } = await axios.delete(`${API}/api/blogs/delete-blog/${id}`);

      if (data.success) {
        setMyBlogs((prev) => prev.filter((blog) => blog._id !== id));
        toast.success(data.message || "Blog deleted successfully");
      } else {
        toast.error(data.message || "Failed to delete blog");
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error(`Error deleting blog: ${error.message}`);
    }
  };

  // Fetch blogs on mount
  useEffect(() => {
    getAllBlogs();
  }, []);

  // Filter blogs for logged-in user whenever blogs or auth changes
  useEffect(() => {
    if (blogs.length && auth?.user?.id) {
      const filtered = blogs.filter((blog) => blog.userName === auth.user.id);
      setMyBlogs(filtered);
      console.log("Filtered my blogs:", filtered);
    }
  }, [blogs, auth]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="flex items-center justify-between max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Blogs</h1>
        <Link
          to={"/create-blog"}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition"
        >
          + Add New Blog
        </Link>
      </div>

      {myBlogs.length === 0 ? (
        <p className="text-center text-gray-500">You haven't created any blogs yet.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {myBlogs.map((blog) => (
            <Link to={`/single-blog/${blog.slug}`}
              key={blog._id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={`${API}/api/blogs/cover-image/${blog._id}`}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">{blog.title}</h2>
                <p className="text-sm text-indigo-600 font-medium mb-3">{blog.category}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{blog.description}</p>
                <div className="flex gap-2">
                  <Link
                    to={`/update-blog/${blog.slug}`}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-1.5 rounded-lg transition"
                  >
                    Update
                  </Link>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-1.5 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;

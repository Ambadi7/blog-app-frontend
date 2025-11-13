import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import AuthContext from "../../context/AuthContext";

const SingleBlog = () => {
  const API = import.meta.env.VITE_API_URL;
  const { slug } = useParams();
  const [blog, setBlog] = useState({});
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(
          `${API}/api/blogs/blog/${slug}`,
          {
            headers: { Authorization: `Bearer ${auth?.token}` },
          }
        );
        if (data.success) setBlog(data.blog);
        else toast.error("Failed to load blog");
      } catch (error) {
        console.error(error);
        toast.error("Error fetching blog");
      }
    };

    fetchBlog();
  }, [slug, auth?.token]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const { data } = await axios.delete(
        `${API}/api/blogs/delete-blog/${blog._id}`,
        {
          headers: { Authorization: `Bearer ${auth?.token}` },
        }
      );
      if (data.success) {
        toast.success("Blog deleted successfully!");
        navigate("/my-blogs");
      } else {
        toast.error(data.message || "Failed to delete blog");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error deleting blog");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5 flex justify-center">
      <div className="bg-white max-w-3xl w-full rounded-2xl shadow-md overflow-hidden border border-gray-100">
        {/* Blog Image */}
        {blog._id  && (
          <img
            src={`${API}/api/blogs/cover-image/${blog._id}`}
            alt={blog.title}
            className="w-full h-80 object-cover"
          />
        )}

        {/* Blog Content */}
        <div className="p-8">
          <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            {blog.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{blog.title}</h1>
          <p className="text-gray-700 leading-relaxed">{blog.description}</p>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <Link to={`/update-blog/${blog.slug}`}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;

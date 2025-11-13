import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";
import AuthContext from "../../context/AuthContext";

const UpdateBlog = () => {
  const API = import.meta.env.VITE_API_URL;
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const { slug } = useParams(); // Blog ID from route

  // Fetch existing blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(`${API}/api/blogs/blog/${slug}`, {
          headers: { Authorization: `Bearer ${auth?.token}` },
        });
        if (data.success) {
          setTitle(data.blog.title);
          setCategory(data.blog.category);
          setDescription(data.blog.description);
        } else {
          toast.error("Failed to load blog data");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error fetching blog data");
      }
    };

    fetchBlog();
  }, [slug, auth?.token]);

  // Update Blog Handler
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const blogData = new FormData();
      blogData.append("title", title);
      blogData.append("description", description);
      blogData.append("category", category);
      if (image) blogData.append("coverImage", image);

      const { data } = await axios.put(`${API}/api/blogs/update-blog/${slug}`, blogData);

      if (data.success) {
        toast.success("✅ Blog Updated Successfully!");
        navigate("/my-blogs");
      } else {
        toast.error(data.message || "Failed to update blog");
      }
    } catch (error) {
      console.error("❌ Error while updating blog:", error);
      toast.error("Error while updating blog");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg border border-gray-100 p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          ✏️ Update Blog
        </h2>

        <form className="space-y-6" onSubmit={handleUpdate}>
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Title
            </label>
            <input
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Image
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-indigo-400 transition cursor-pointer bg-gray-50">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="hidden"
                id="imageUpload"
              />
              <label
                htmlFor="imageUpload"
                className="cursor-pointer text-gray-500 hover:text-indigo-600"
              >
                <span className="text-indigo-600 font-medium">Click to upload</span> or drag & drop
              </label>
              <p className="text-xs text-gray-400 mt-2">
                PNG, JPG, or JPEG up to 5MB
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              placeholder="Enter a short description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <input
              type="text"
              placeholder="Enter blog category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-sm transition-all"
            >
              Update Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateBlog;

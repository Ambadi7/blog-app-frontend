import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import AuthContext from "./AuthContext";

const BlogsContext = createContext();

export const BlogsProvider = ({ children }) => {
  const { auth } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);

  const fetchMyBlogs = async () => {
    if (!auth?.token) return;
    try {
      const { data } = await axios.get("/api/blogs/my-blogs", {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      if (data.success) setBlogs(data.blogs);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch your blogs");
    }
  };

  useEffect(() => {
    fetchMyBlogs();
  }, [auth?.token]);

  return (
    <BlogsContext.Provider value={{ blogs, setBlogs, fetchMyBlogs }}>
      {children}
    </BlogsContext.Provider>
  );
};

export const useBlogs = () => useContext(BlogsContext);

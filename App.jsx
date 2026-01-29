import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import CreateBlog from "./pages/createblog";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";

function App() {
  const [blogs, setBlogs] = useState([]);

  return (
    <Routes>

      <Route path="/" element={<Navigate to="/createblog" />} />

      <Route
        path="/createblog"
        element={<CreateBlog blogs={blogs} setBlogs={setBlogs} />}
      />

      <Route path="/blogs" element={<Blog blogs={blogs} />} />

      <Route path="/blogs/:id" element={<BlogDetails blogs={blogs} />} />
    </Routes>
  );
}

export default App;

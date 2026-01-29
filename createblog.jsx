import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    setBlogs([
      ...blogs,
      { id: Date.now(), title, body }
    ]);
    navigate("/blogs");
  };

  return (
    <>
      <h2>Create Blog</h2>

      <input
        placeholder="Blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Blog body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Publish</button>
    </>
  );
}

export default CreateBlog;

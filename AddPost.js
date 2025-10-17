import { useState } from "react";
import axios from "axios";

export default function AddPost() {
  const [data, setData] = useState({ title: "", body: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://jsonplaceholder.typicode.com/posts", data);
      console.log(res.data);
      setMsg("✅ Post added!");
    } catch {
      setMsg("❌ Error adding post!");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: 300, margin: "50px auto", textAlign: "center" }}>
      <h3>Add Post</h3>
      <input name="title" value={data.title} onChange={handleChange} placeholder="Title" required />
      <br /><br />
      <textarea name="body" value={data.body} onChange={handleChange} placeholder="Body" required />
      <br /><br />
      <button type="submit">Submit</button>
      <p>{msg}</p>
    </form>
  );
}

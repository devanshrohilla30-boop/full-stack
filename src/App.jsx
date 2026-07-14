import { useState } from "react";
import "./App.css";

function App() {
  const limits = {
    Twitter: 280,
    Instagram: 2200,
    LinkedIn: 3000,
  };

  const [platform, setPlatform] = useState("Twitter");
  const [post, setPost] = useState("");

  const remaining = limits[platform] - post.length;
  const valid = remaining >= 0;

  const publishPost = () => {
    alert(`Post published successfully on ${platform}!`);
    setPost("");
  };

  return (
    <div className="container">
      <h1>📱 Multi-Platform Post Composer</h1>

      <label>Select Platform</label>

      <select
        value={platform}
        onChange={(e) => {
          setPlatform(e.target.value);
          setPost("");
        }}
      >
        <option value="Twitter">Twitter (280 Characters)</option>
        <option value="Instagram">Instagram (2200 Characters)</option>
        <option value="LinkedIn">LinkedIn (3000 Characters)</option>
      </select>

      <label>Write your post</label>

      <textarea
        rows="8"
        placeholder="Write something amazing..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <div className="counter">
        <p className={valid ? "green" : "red"}>
          Characters: {post.length}/{limits[platform]}
        </p>

        <p className={valid ? "green" : "red"}>
          Remaining: {remaining}
        </p>

        {!valid && (
          <p className="red">
            ❌ Character limit exceeded!
          </p>
        )}
      </div>

      <div className="preview">
        <h2>{platform} Preview</h2>

        <hr />

        <p>
          {post || "Your post will appear here..."}
        </p>
      </div>

      <button
        disabled={!valid || post.length === 0}
        onClick={publishPost}
      >
        Publish Post
      </button>
    </div>
  );
}

export default App;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { request } from "../api/axios";

interface Post {
  _id: string;
  title: string;
  content: string;
  author: { username: string };
}

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await request<Post[]>(api.get("/posts"));
        setPosts(data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="border p-4 rounded-lg mb-3">
            <Link to={`/posts/${post._id}`}>
              <h2 className="text-xl font-semibold">{post.title}</h2>
            </Link>
            <p className="text-gray-600">
              by {post.author?.username ?? "Unknown"}
            </p>
            <p>{post.content.substring(0, 100)}...</p>
          </div>
        ))
      )}
    </div>
  );
}

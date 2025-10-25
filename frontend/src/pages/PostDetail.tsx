import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import React from 'react'; // 👈 Added standard React import for TSX files
import api from "../api/axios"; 
import { useAuth } from "../context/AuthContext";
import CommentsSection from "../components/CommentsSection"; 

interface Post {
  _id: string;
  title: string;
  content: string;
  author: {
    username: string;
  };
  createdAt: string;
}

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  // Access the entire auth object for safety
  const auth = useAuth(); 
  
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🟢 Fetch post details
  useEffect(() => {
    const fetchPost = async () => {
      if (!id) {
        setLoading(false);
        setError("Invalid post ID.");
        return;
      }
      try {
        const res = await api.get<Post>(`/posts/${id}`);
        setPost(res.data);
      } catch (e: any) {
        setError(e.response?.data?.message || "Failed to load post.");
        console.error("Failed to load post:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  // Consolidated loading and error handling
  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  // This handles the case where loading is done, no error, but the post is null (e.g., 404 handled gracefully)
  if (!post) return <p className="text-center mt-10 text-red-500">Post not found.</p>;

  // Check if user is defined for passing to CommentsSection (safe access)
  const currentUser = auth?.user || null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* 📰 Post Details */}
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      {/* Added whitespace-pre-wrap to handle multi-line content */}
      <p className="text-gray-700 whitespace-pre-wrap mb-4">{post.content}</p> 
      <p className="text-sm text-gray-500">
        Posted by <strong>{post.author.username}</strong> on{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      <hr className="my-6 border-gray-300" />

      {/* 💬 Comments Section */}
      <CommentsSection postId={post._id} user={currentUser} />
    </div>
  );
}
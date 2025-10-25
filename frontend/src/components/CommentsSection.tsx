import { useEffect, useState } from "react";
import api from "../api/api";

interface Comment {
  _id: string;
  content: string;
  author: {
    username: string;
    _id: string;
  };
  createdAt: string;
}

interface CommentsSectionProps {
  postId: string;
  user: { userId: string; username: string } | null;
}

export default function CommentsSection({ postId, user }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  // 🟢 Fetch comments for this post
  const fetchComments = async () => {
    try {
      const res = await api.get<Comment[]>(`/comments/${postId}`);
      setComments(res.data);
    } catch (error) {
      console.error("Failed to load comments:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) fetchComments();
  }, [postId]);

  // 🟡 Add new comment
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      const res = await api.post<Comment>(`/comments/${postId}`, { content });
      setComments([res.data, ...comments]); // instantly update list
      setContent("");
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  // 🔴 Delete comment (only your own)
  const handleDelete = async (commentId: string) => {
    try {
      await api.delete(`/comments/${commentId}`);
      setComments(comments.filter((c) => c._id !== commentId));
    } catch (error) {
      console.error("Failed to delete comment:", error);
    }
  };

  if (loading) return <p>Loading comments...</p>;

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4">Comments</h2>

      {/* ✏️ Comment form (only visible when logged in) */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            className="w-full border rounded p-2"
            rows={3}
          />
          <button
            type="submit"
            className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Post Comment
          </button>
        </form>
      ) : (
        <p className="text-gray-500 mb-4">Login to post a comment.</p>
      )}

      {/* 💬 Comment list */}
      {comments.length === 0 ? (
        <p className="text-gray-500">No comments yet.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li key={comment._id} className="border-b pb-2">
              <p className="text-gray-800">{comment.content}</p>
              <p className="text-sm text-gray-500">
                by <strong>{comment.author.username}</strong> —{" "}
                {new Date(comment.createdAt).toLocaleString()}
              </p>

              {/* 🗑️ Delete button if current user is the author */}
              {user && user.userId === comment.author._id && (
                <button
                  onClick={() => handleDelete(comment._id)}
                  className="text-red-500 text-sm mt-1 hover:underline"
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

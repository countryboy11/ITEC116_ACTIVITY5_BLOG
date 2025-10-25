import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import React from 'react'; // Added explicit React import for TSX
import api, { request } from "../api/axios";
import { useAuth } from "../context/AuthContext";

// Define the expected structure for post data returned from the API
interface PostData {
    title: string;
    content: string;
    author: { _id: string }; 
}

// Define the structure for the AuthContext user object (for safety)
interface AuthUser {
    _id: string; // The user ID key used for comparison
    token: string;
}

// Update the useAuth hook return type (used for casting)
interface AuthContextType {
    user: AuthUser | null;
    login: (user: AuthUser, token: string) => void;
    logout: () => void;
}

export default function EditPost() {
    const { id } = useParams<{ id: string }>(); 
    const navigate = useNavigate();
    
    // Safely access user details from useAuth.
    const auth = useAuth() as AuthContextType;
    
    const [form, setForm] = useState({ title: "", content: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    // Fetch post data on load
    useEffect(() => {
        const fetchPost = async () => {
            // 🚨 IMPROVEMENT: Use a cleaner single check for required values
            if (!id || !auth.user) {
                setLoading(false);
                // If user is null, ProtectedRoute should ideally redirect, but this guards against direct access
                if (!auth.user) setError("Authentication required."); 
                return;
            }

            try {
                const data = await request<PostData>(
                    api.get(`/posts/${id}`)
                );

                // Check logged-in user's ID against post author's ID
                if (data.author._id !== auth.user._id) { 
                    setError("You can only edit your own posts.");
                    setLoading(false);
                    return;
                }

                setForm({ title: data.title, content: data.content });
            } catch (err: any) {
                setError(err.response?.data?.message || "Failed to fetch post");
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    // 🚨 CLEANUP: Removed 'navigate' from dependencies. Navigate is stable.
    }, [id, auth]); 

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            await request(api.put(`/posts/${id}`, form)); 
            navigate(`/posts/${id}`);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to update post");
        }
    };

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    
    if (error)
        return (
            <p className="text-center mt-10 text-red-500 font-semibold">{error}</p>
        );

    return (
        <div className="max-w-2xl mx-auto mt-10 border p-6 rounded-lg shadow">
            <h1 className="text-2xl font-bold mb-4">Edit Post</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full p-2 border rounded mb-3"
                    required
                />
                <textarea
                    placeholder="Update your content..."
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    className="w-full p-2 border rounded mb-3 h-40"
                    required
                />
                <button
                    type="submit"
                    className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
                >
                    Save Changes
                </button>
            </form>
        </div>
    );
}
import api, { request } from "./axios";

export interface Comment {
  _id: string;
  text: string;
  userId: {
    _id: string;
    username: string;
  };
  postId?: string;
  createdAt: string;
  updatedAt?: string;
}

// ✅ Get all comments for a post
export const getComments = async (postId: string): Promise<Comment[]> => {
  return request<Comment[]>(api.get(`/comments/${postId}`));
};

// ✅ Add a new comment
export const addComment = async (
  postId: string,
  text: string,
  token: string
): Promise<Comment> => {
  return request<Comment>(
    api.post(
      `/comments/${postId}`,
      { text },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    )
  );
};

// ✅ Delete a comment
export const deleteComment = async (
  commentId: string,
  token: string
): Promise<void> => {
  await request(api.delete(`/comments/${commentId}`, {
    headers: { Authorization: `Bearer ${token}` },
  }));
};

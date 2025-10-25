import axios from "./axios";

export interface Post {
  _id: string;
  title: string;
  content: string;
  author?: {
    _id: string;
    username: string;
  };
  createdAt?: string;
}

interface PostsResponse {
  items: Post[];
  total: number;
}

export const getPosts = async (): Promise<PostsResponse> => {
  const res = await axios.get<PostsResponse>("/posts");
  return res.data;
};

export const getPostById = async (id: string): Promise<Post> => {
  const res = await axios.get<Post>(`/posts/${id}`);
  return res.data;
};

export const createPost = async (
  title: string,
  content: string,
  token: string
): Promise<Post> => {
  const res = await axios.post<Post>(
    "/posts",
    { title, content },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
}
export const deletePost = async (id: string, token: string): Promise<void> => {
  await axios.delete(`/posts/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

};
export const updatePost = async (
  id: string,
  postData: { title: string; content: string },
  token: string
) => {
  const res = await axios.put(`/posts/${id}`, postData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
  


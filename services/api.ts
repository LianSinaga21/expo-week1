import axios from "axios";

const ENV =
  process.env.EXPO_PUBLIC_API_URL || "https://jsonplaceholder.typicode.com/";

export const getPosts = () => {
  return axios.get(ENV + "posts");
};

export const getPostDetail = (id: number) => {
  return axios.get(ENV + "posts/" + id);
};

export const getUserDetail = (userId: number) => {
  return axios.get(ENV + "users/" + userId);
};

export const getCommentsByPostId = (postId: number) => {
  return axios.get(ENV + "posts/" + postId + "/comments");
};

export const postData = (data: {
  title: string;
  body: string;
  userId: number;
}) => {
  return axios.post(ENV + "posts", data);
};
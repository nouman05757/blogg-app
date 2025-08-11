import React from "react";
import { useDispatch } from "react-redux";
import { deletePost } from "../features/posts/postsSlice";
import "../styles/post.css";

export default function PostCard({ id, title, content }) {
  const dispatch = useDispatch();

  return (
    <div className="post-card">
      <h2>{title}</h2>
      <p>{content}</p>
      <button onClick={() => dispatch(deletePost(id))}>Delete</button>
    </div>
  );
}

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import PostCard from "../components/PostCard";
import { deletePost } from "../features/posts/postsSlice";

const Home = () => {
  const posts = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  return (
    <div className="posts-list">
      {posts.length === 0 ? (
        <p>No posts yet!</p>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            title={post.title}
            content={post.content}
            imageUrl={post.imageUrl}
            onDelete={() => dispatch(deletePost(post.id))}
          />
        ))
      )}
    </div>
  );
};

export default Home;

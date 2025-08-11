import { createSlice } from "@reduxjs/toolkit";

const postsSlice = createSlice({
  name: "posts",
  initialState: [],
  reducers: {
    addPost: (state, action) => {
      state.push({
        id: Date.now(),
        title: action.payload.title,
        content: action.payload.content,
        imageUrl: action.payload.imageUrl || ""
      });
    },
    deletePost: (state, action) => {
      return state.filter(post => post.id !== action.payload);
    }
  }
});

export const { addPost, deletePost } = postsSlice.actions;
export default postsSlice.reducer;

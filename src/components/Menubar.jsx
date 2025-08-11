import React from "react";
import { Link } from "react-router-dom";
import "../styles/menu.css";

export default function MenuBar() {
  return (
    <nav className="menu">
      <Link to="/">Home</Link>
      <Link to="/create">Create Post</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}

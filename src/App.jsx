import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MenuBar from "./components/Menubar";
import Home from "./pages/Home";
import CreatePost from "./pages/Createpost";
import About from "./pages/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <MenuBar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

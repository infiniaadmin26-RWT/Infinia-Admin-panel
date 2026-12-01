
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./Dashboard.jsx";

import Home from "./Home/Home.jsx";
import Blog from "./Home/Blog.jsx";
import About from "./Home/About.jsx";
import Brand from "./Home/Brand.jsx";
import Event from "./Home/Event.jsx";
import Product from "./Home/Product.jsx";

export default function MainRoutes({darkMode}) {
  return (
    <Routes>
      <Route path="/" element={<Dashboard darkMode={darkMode}/>} />
      <Route path="/dashboard" element={<Dashboard darkMode={darkMode}/>} />

      <Route path="/home" element={<Home darkMode={darkMode}/>} />
      <Route path="/blog" element={<Blog darkMode={darkMode}/>} />
      <Route path="/about" element={<About darkMode={darkMode}/>} />
      <Route path="/brand" element={<Brand darkMode={darkMode}/>} />

      <Route path="/event" element={<Event darkMode={darkMode}/>} />
      <Route path="/events" element={<Event darkMode={darkMode}/>} />

      <Route path="/product" element={<Product darkMode={darkMode}/>} />
      <Route path="/products" element={<Product darkMode={darkMode}/>} />

      <Route path="*" element={<Navigate to="/" replace darkMode={darkMode}/>} />
    </Routes>
  );
}

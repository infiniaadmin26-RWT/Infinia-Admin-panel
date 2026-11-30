
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./Dashboard.jsx";

import Home from "./Home/Home.jsx";
import Blog from "./Home/Blog.jsx";
import About from "./Home/About.jsx";
import Brand from "./Home/Brand.jsx";
import Event from "./Home/Event.jsx";
import Product from "./Home/Product.jsx";

export default function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/home" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/about" element={<About />} />
      <Route path="/brand" element={<Brand />} />

      <Route path="/event" element={<Event />} />
      <Route path="/events" element={<Event />} />

      <Route path="/product" element={<Product />} />
      <Route path="/products" element={<Product />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

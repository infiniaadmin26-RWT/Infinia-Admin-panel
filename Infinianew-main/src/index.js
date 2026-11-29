import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { warmUpBackend } from './api';
warmUpBackend();
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <HelmetProvider>
  <BrowserRouter>
  <Routes>
    <Route path="/*" element={<App />}></Route>
  </Routes>
  </BrowserRouter>
  </HelmetProvider>
);

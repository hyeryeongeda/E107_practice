import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";

import Home from "./pages/Home.jsx";
import Gallery from "./pages/Gallery.jsx";
import Exhibition from "./pages/Exhibition.jsx";
import PhotoDetail from "./pages/photo/PhotoDetail.jsx";
import NotFound from "./pages/NotFound.jsx";
import Experience from "./pages/Experience.jsx";

import Login from "./pages/auth/Login.jsx";
import Signup from "./pages/auth/Signup.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/exhibition" element={<Exhibition />} />
        <Route path="/experience" element={<Experience />} />

        <Route path="/p/:id" element={<PhotoDetail />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

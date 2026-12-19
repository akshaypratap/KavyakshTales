import { NavLink, Route, Routes } from "react-router-dom";
import { site } from "./data/site";
import Home from "./pages/Home";
import Photos from "./pages/Photos";
import WeddingAddress from "./pages/WeddingAddress";
import HomeLocation from "./pages/HomeLocation";
import "./App.css";

export default function App() {
  return (
    <>
      <nav className="nav">
        <NavLink to="/" className="brand">{site.title}</NavLink>
        <div className="links">
          <NavLink to="/" end>🏠 <span>Home</span></NavLink>
    <NavLink to="/photos">📸 <span>Photos</span></NavLink>
    <NavLink to="/wedding-address">💍 <span>Wedding Address</span></NavLink>
    <NavLink to="/home-location">📍 <span>Home Location</span></NavLink>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/wedding-address" element={<WeddingAddress />} />
        <Route path="/home-location" element={<HomeLocation />} />
      </Routes>
    </>
  );
}
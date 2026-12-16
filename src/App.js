import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Capture from "./Pages/PhotoBooth/Capture";
import Gallery from "./Pages/PhotoBooth/Gallery";
import "./Assets/css/bootstrap.min.css";
import "./Assets/css/animation.css";
import "./Assets/css/reset.css";
import "./Assets/css/style.css";
import "./Assets/css/effectanimation.css";
import "./Assets/css/responsive.css";
import "./Assets/css/custom.css";
import NotFound from "./Pages/404";
import { galleryLink } from "./utils/fixers";

export default function App() {
  return (
    <BrowserRouter basename="/photobooth">
      <Routes>
        <Route path="/" element={<Capture />} />
        {galleryLink ? <Route path="/gallery" element={<Gallery />} /> : null}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

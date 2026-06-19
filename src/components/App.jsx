import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./1.Navbar";
import Footer from "./4.Footer";
import Home from "./Home";
import Contact from "./5.Contact";
import SpaceShowroom from "./6.SpaceShowroom";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/space-showroom" element={<SpaceShowroom />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

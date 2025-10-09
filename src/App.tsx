import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "../src/assets/components/Navbar";
import Footer from "../src/assets/components/Footer";
import Home from "../src/assets/Pages/Home";
import Apartments from "../src/assets/Pages/Apartments";

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-gray-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apartments" element={<Apartments />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UrlShortenerPage from "./components/UrlShortenerPage";
import UrlStatsPage from "./components/UrlStatsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UrlShortenerPage />} />
        <Route path="/stats" element={<UrlStatsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

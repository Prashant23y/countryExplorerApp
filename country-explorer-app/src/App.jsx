import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <div className="app">
      <Header />
    </div>
  );
}

export default App;
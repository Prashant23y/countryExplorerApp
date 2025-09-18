import React from "react";
import { useTheme } from "../context/ThemeContext";

function Header() {
    const {theme, toggle} = useTheme();

    return (
        <header className="header">
            <h1>Country Explorer App</h1>
            <button onClick={toggle} className="theme-btn"> {theme === "light" ? "Dark" : "Light"}Mode</button>
        </header>
    );
}

export default Header;
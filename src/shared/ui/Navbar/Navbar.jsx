import React from "react";
import { Button } from "../Button/Button";
import "./Navbar.css";

export const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar__logo">React</div>
            <ul className="navbar__links">
                <li>
                    <a href="#home">Home</a>
                </li>
                <li>
                    <a href="#about">About us</a>
                </li>
                <li>
                    <a href="#projects">Projects</a>
                </li>
                <li>
                    <a href="#contacts">Contacts</a>
                </li>
            </ul>
            <div className="navbar__actions">
                <Button variant="primary">Login</Button>
            </div>
        </nav>
    );
};

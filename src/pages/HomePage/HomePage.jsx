import React from "react";
import { Navbar } from "../../shared/ui/Navbar/Navbar";
import { Button } from "../../shared/ui/Button/Button";
import { Card } from "../../shared/ui/Card/Card";
import "./HomePage.css";

export const HomePage = () => {
    return (
        <div className="page-wrapper">
            <Navbar />

            <main className="hero-container">
                <section className="hero-section">
                    <h1 className="hero-section__title">Hello React</h1>
                    <p className="hero-section__subtitle">
                        Welcome to my modern, modular React application!
                    </p>
                    <div className="hero-section__action">
                        <Button variant="secondary">Get Started</Button>
                    </div>
                </section>

                <section className="features-section">
                    <Card
                        title="First Card"
                        description="Some text about the first card."
                    />
                    <Card
                        title="Second Card"
                        description="Some text about the second card."
                    />
                    <Card
                        title="Third Card"
                        description="Some text about the third card."
                    />
                </section>
            </main>
        </div>
    );
};

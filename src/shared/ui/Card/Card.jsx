import React from "react";
import "./Card.css";

export const Card = ({ title, description }) => {
    return (
        <div className="feature-card">
            <h3 className="feature-card__title">{title}</h3>
            <p className="feature-card__description">{description}</p>
        </div>
    );
};

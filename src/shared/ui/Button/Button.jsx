import React from "react";
import "./Button.css";

export const Button = ({
    children,
    onClick,
    variant = "primary",
    type = "button",
}) => {
    return (
        <button
            className={`shared-button shared-button--${variant}`}
            onClick={onClick}
            type={type}
        >
            {children}
        </button>
    );
};

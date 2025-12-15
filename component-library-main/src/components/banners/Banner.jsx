import React from "react";
import "./Banner.css";

export default function Banner({
  type = "success", // success | warning | error | neutral
  variant = "multiline", // multiline | singleline
  title,
  message
}) {
  const icons = {
    success: "✅",
    warning: "⚠️",
    error: "❌",
    neutral: "ℹ️"
  };

  return (
    <div className={`banner ${type} ${variant}`}>
      <div className="banner-icon">{icons[type]}</div>
      <div className="banner-text">
        <p className="banner-title">{title}</p>
        {variant === "multiline" && <p className="banner-message">{message}</p>}
      </div>
    </div>
  );
}

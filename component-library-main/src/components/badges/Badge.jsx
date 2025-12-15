import React from "react";
import "./Badge.css";

export default function Badge({ color = "gray", shape = "square", text = "Badge" }) {
  return (
    <span className={`badge ${color} ${shape}`}>
      {text}
    </span>
  );
}

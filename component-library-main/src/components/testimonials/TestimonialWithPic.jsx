import React from "react";
import "./TestimonialWithPic.css";

const TestimonialWithPic = ({ image, quote, name, title }) => {
  return (
    <div className="testimonial-with-pic">
      <div className="testimonial-image">
        <img src={image} alt={name} />
      </div>
      <div className="testimonial-content">
        <p className="quote">“{quote}”</p>
        <p className="name">{name}</p>
        <p className="title">{title}</p>
      </div>
    </div>
  );
};

export default TestimonialWithPic;

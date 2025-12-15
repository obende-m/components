import React from "react";
import "./TestimonialWithoutPic.css";

const TestimonialWithoutPic = ({ logo, quote, name, title }) => {
  return (
    <div className="testimonial-no-pic">
      {logo && <img src={logo} alt="logo" className="testimonial-logo" />}
      <p className="quote">“{quote}”</p>
      <p className="name">{name}</p>
      <p className="title">{title}</p>
    </div>
  );
};

export default TestimonialWithoutPic;

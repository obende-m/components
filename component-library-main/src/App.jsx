import React from "react";
import Badge from "./components/badges/Badge";
import Banner from "./components/banners/Banner";
import Card from "./components/cards/Card";
import TestimonialWithPic from "./components/testimonials/TestimonialWithPic";
import TestimonialWithoutPic from "./components/testimonials/TestimonialWithoutPic";
import userPic from "./components/testimonials/sabi.jpg";
// import logo from "./assets/workcation-logo.png";
import "./index.css";

function App() {
  const colors = ["gray", "red", "yellow", "green", "blue", "indigo", "purple", "pink"];

  return (
    <div className="App" style={{ background: "#e5e7eb", minHeight: "100vh", padding: "40px" }}>
      <h1>Component Library</h1>

      {/* --- Badges --- */}
      <div>
        <h2 style={{ fontFamily: "cursive", fontSize: "32px" }}>SQUARE</h2>
        <div>
          {colors.map((color) => (
            <Badge key={`${color}-square`} color={color} shape="square" />
          ))}
        </div>

        <h2 style={{ fontFamily: "cursive", fontSize: "32px", marginTop: "40px" }}>PILL</h2>
        <div>
          {colors.map((color) => (
            <Badge key={`${color}-pill`} color={color} shape="pill" />
          ))}
        </div>
      </div>

      {/* --- Banners --- */}
       <div style={{ background: "#e5e7eb", minHeight: "100vh", padding: "40px" }}>
      <h2 style={{ fontFamily: "cursive", fontSize: "32px" }}>MULTI LINE</h2>

      <Banner
        type="success"
        variant="multiline"
        title="Congratulations!"
        message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
      />
      <Banner
        type="warning"
        variant="multiline"
        title="Attention"
        message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam quo totam eius aperiam."
      />
      <Banner
        type="error"
        variant="multiline"
        title="There is a problem with your application"
        message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
      />
      <Banner
        type="neutral"
        variant="multiline"
        title="Update available"
        message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid pariatur, ipsum similique veniam."
      />

      <h2 style={{ fontFamily: "cursive", fontSize: "32px", marginTop: "40px" }}>SINGLE LINE</h2>

      <Banner type="success" variant="singleline" title="Congratulations!" />
      <Banner type="warning" variant="singleline" title="Attention" />
      <Banner type="error" variant="singleline" title="There is a problem with your application" />
      <Banner type="neutral" variant="singleline" title="Update available" />
    </div>

      {/* --- Cards --- */}
      <div style={{ background: "#e5e7eb", minHeight: "100vh", padding: "40px" }}>
      <h1 style={{ fontFamily: "cursive", fontSize: "48px", textAlign: "center", marginBottom: "40px" }}>
        CARDS
      </h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "40px" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#6b7280" }}>Card</p>
          <Card
            icon="☁️"
            title="Easy Deployment"
            description="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis."
          />
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#6b7280" }}>Card - hover</p>
          <Card
            icon="☁️"
            title="Easy Deployment"
            description="Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis."
          />
          <p
            style={{
              fontFamily: "cursive",
              fontSize: "24px",
              marginTop: "10px",
              transform: "rotate(-15deg)",
              display: "inline-block",
              color: "#374151"
            }}
          >
            HOVER
          </p>
        </div>
      </div>
    </div>

      {/* --- Testimonials --- */}
      <div>
      <h1>Testimonials</h1>
      <TestimonialWithPic
        image={userPic}
        quote="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed urna nulla vitae laoreet augue."
        name="May Anderson"
        title="Workcation, CTO"
      />
      <TestimonialWithoutPic
        // logo={logo}
        quote="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo expedita voluptas culpa sapiente alias."
        name="May Anderson"
        title="Workcation, CTO"
      />
    </div>
    </div>
  );
}

export default App;

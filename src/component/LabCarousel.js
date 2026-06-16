import React from "react";
import Slider from "react-slick";
import "./LabCarousel.css";

export default function LabCarousel() {
  const images = [
    "/labb.jpg",
    "/testtube.jpg",
    "/testtube.jpg",
    "/labb.jpg",
    "/microscope.jpg",
    "/urine.jpg",
    "/testtube.jpg",
  ];

  const settings = {
    centerMode: true,
    centerPadding: "0px",
    slidesToShow: 3,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 800,
    arrows: false,
    dots: true,
    responsive: [
      // {
      //   breakpoint: 768,
      //   settings: {
      //     slidesToShow: 1,
      //   },
      // },
    ],
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto py-12 overflow-hidden">
      <Slider {...settings}>
        {images.map((src, idx) => (
          <div key={idx} className=" py-5">
            <img
              src={src}
              alt={`Slide ${idx + 1}`}
              className="carousel-image overfloy rounded-2xl border-blue-900 border-2  shadow-xl transition-transform duration-500 ease-in-out"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}



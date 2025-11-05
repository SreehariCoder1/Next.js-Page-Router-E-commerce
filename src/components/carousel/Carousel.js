import React, { useEffect } from "react";
import Image from 'next/image';
import img1 from "../../assets/images/carousel_img_1.webp";
import img2 from "../../assets/images/carousel_img_2.webp";
import img3 from "../../assets/images/carousel_img_3.webp";
import Styles from "../../styles/Carousel.module.css";

const Carousel = () => {
  useEffect(() => {
    let cleanup;
    (async () => {
      try {
        const { default: BSCarousel } = await import('bootstrap/js/dist/carousel');
        const el = document.getElementById('carouselExampleIndicators');
        if (el) {
          const instance = new BSCarousel(el, { interval: 3000, ride: 'carousel' });
          cleanup = () => instance.dispose();
        }
      } catch (_) {}
    })();
    return () => {
      if (cleanup) cleanup();
    };
  }, []);
  return (
    <div
      id="carouselExampleIndicators"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="3000"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
      </div>

      {/* Carousel Images */}
      <div className="carousel-inner">
        <div className="carousel-item active">
          <Image src={img1} className={`d-block w-100 ${Styles.carousel_img}`} alt="Slide 1" priority width={1920} height={300} />
        </div>
        <div className="carousel-item">
          <Image src={img2} className={`d-block w-100 ${Styles.carousel_img}`} alt="Slide 2" width={1920} height={300} />
        </div>
        <div className="carousel-item">
          <Image src={img3} className={`d-block w-100 ${Styles.carousel_img}`} alt="Slide 3" width={1920} height={300} />
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;

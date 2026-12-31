import { useState, useEffect } from "react";
import Slider from "react-slick";

const Portfolio = () => {
  const [images, setImages] = useState([]);
  const [maxImageWidth, setMaxImageWidth] = useState(null);

  useEffect(() => {
    const importImages = async () => {
      const files = import.meta.glob("../../assets/portfolio/*.jpg", {
        eager: true,
        import: "default",
      });

      // Newest first: the highest-numbered picture (GalleryNN.jpg) opens the gallery
      const number = (path) => Number(path.match(/(\d+)\.jpg$/)?.[1] ?? 0);
      const images = Object.keys(files)
        .sort((a, b) => number(b) - number(a))
        .map((path) => files[path]);

      setImages(images);
    };

    const calculateMaxWidth = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (vw > vh && vw > 768) {
        const availableHeight = vh * 0.6;

        const calculatedMaxWidth = availableHeight / (1.5 * 1.05);

        setMaxImageWidth(calculatedMaxWidth);
      } else {
        setMaxImageWidth(null);
      }
    };

    importImages();

    calculateMaxWidth();
    window.addEventListener("resize", calculateMaxWidth);

    return () => window.removeEventListener("resize", calculateMaxWidth);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "30%",
    focusOnSelect: true,
    arrows: false,
    swipeToSlide: true,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
          centerPadding: "0px",
        },
      },
    ],
  };

  return (
    <div
      className="portfolio-carousel"
      style={{
        backgroundColor: "#141515",
        padding: "40px 0px",
      }}
    >
      <h2
        className="featured-title px-3"
        style={{ fontFamily: "Quicksand, sans-serif", letterSpacing: "0.1em" }}
      >
        FEATURED PORTFOLIO
      </h2>

      <style>{`
        .featured-title {
          text-align: center;
          color: #ffffff;
          font-size: 3rem;
          font-weight: 300;
          letter-spacing: 0.3em;
          margin-bottom: 80px;
          text-transform: uppercase;
        }

        @media (max-width: 900px) {
          .featured-title {
            font-size: 2.5rem;
            letter-spacing: 0.25em;
          }
        }

        @media (max-width: 768px) {
          .featured-title {
            font-size: 2rem;
            letter-spacing: 0.2em;
            margin-bottom: 0px;
          }
        }

        .portfolio-carousel .slick-slider {
          max-width: 1400px;
          margin: 0 auto;
          overflow: visible;
          padding-top: 50px;
          padding-bottom: 20px;
        }

        .portfolio-carousel .slick-list {
          overflow: visible !important;
          margin: 0 auto;
        }
        
        .portfolio-carousel .slick-track {
          display: flex !important;
          margin-left: 0 !important;
        }

        .portfolio-carousel .slick-slide {
          transition: all 0.3s ease;
          opacity: 0.5;
          transform: scale(0.85) translateY(40px);
          display: flex;
          align-items: center;
        }

        .portfolio-carousel .slick-slide.slick-center {
          opacity: 1;
          transform: scale(1.05) translateY(-20px);
          z-index: 10;
        }

        .portfolio-carousel .slick-slide > div {
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: visible;
          width: 100%;
        }

        .portfolio-carousel .image-container img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .portfolio-carousel .slick-dots {
          display: none !important;
        }

        .portfolio-carousel .image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 2 / 3;
          overflow: hidden;
          margin: 0 auto;
        }
        
        /* Mobile styles */
        @media (max-width: 768px) {
          .portfolio-carousel .slick-slide {
            opacity: 1;
            transform: scale(1);
            padding: 0;
            align-items: center;
          }

          .portfolio-carousel .slick-slide.slick-center {
            transform: scale(1) translateY(0);
          }

          .portfolio-carousel .image-container {
            width: 90vw;
            margin: 0 auto;
          }
        }
      `}</style>

      <div style={{ overflow: "hidden", width: "100%" }}>
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index}>
              <div
                className={`image-container ${
                  maxImageWidth ? "landscape-constrained" : ""
                }`}
                style={maxImageWidth ? { maxWidth: `${maxImageWidth}px` } : {}}
              >
                <img src={img} loading={index === 0 ? "eager" : "lazy"} alt={`Portfolio image number: ${index + 1}`} />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Portfolio;

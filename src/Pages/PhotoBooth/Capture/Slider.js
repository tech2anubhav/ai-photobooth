import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import arrow from "../../../Assets/img/arrow.png";

function SliderComponent({ activeItem, items, action, text, ac }) {
  const sliderRef = useRef(null);

  const sliderSettings = {
    infinite: true,
    speed: 300,
    slidesToShow: 2,
    slidesToScroll: 1,
    vertical: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 479,
        settings: {
          vertical: false,
          slidesToShow: 3,
        },
      },
    ],
  };

  return items?.length > 1 ? (
    <div className="frameSlide">
      <div className="addFrameTitle" style={{ backgroundColor: "#19062a" }}>
        {text}
      </div>

      {items.length > 2 && (
        <div
          className="arrowLeft"
          onClick={() => sliderRef.current.slickPrev()}
        >
          <img alt="arrowDown" src={arrow} height={24} width={24} />
        </div>
      )}

      <Slider {...sliderSettings} ref={sliderRef}>
        {items &&
          items?.map((item, index) => (
            <div
              key={index}
              className={`item${activeItem === item ? " active" : ""}`}
              onClick={() => {
                if (item === activeItem) action(null, index);
                else action(item, index);
              }}
            >
              <img src={item} alt="" />
            </div>
          ))}
      </Slider>
      <div className="arrowRight" onClick={() => sliderRef.current.slickNext()}>
        <img alt="arrowUp" src={arrow} height={24} width={24} />
      </div>
    </div>
  ) : null;
}

export default SliderComponent;

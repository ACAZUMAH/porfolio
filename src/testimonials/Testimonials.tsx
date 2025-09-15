import React, { useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { motion } from "framer-motion";
import "./scss/Testimonials.scss";
import { AppWrapper, MotionWrapper } from "../components/wrapper";
import type { Testimonial } from "./interface";
import { Conditional } from "../components/conditional/Conditional";
import { brands } from "./constants";

const Testimonial: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const handleClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <Conditional condition={Boolean(testimonials.length)}>
        <div className="app__testimonial-item app__flex">
          <img
            src={testimonials[currentIndex]?.imgUrl}
            alt={testimonials[currentIndex]?.name}
          />
          <div className="app__testimonial-content">
            <p className="p-text">{testimonials[currentIndex]?.feedback}</p>
            <div>
              <h4 className="bold-text">{testimonials[currentIndex]?.name}</h4>
              <h5 className="p-text">{testimonials[currentIndex]?.company}</h5>
            </div>
          </div>
        </div>

        <div className="app__testimonial-btns app__flex">
          <div
            className="app__flex"
            onClick={() =>
              handleClick(
                currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1
              )
            }
          >
            <HiChevronLeft />
          </div>

          <div
            className="app__flex"
            onClick={() =>
              handleClick(
                currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1
              )
            }
          >
            <HiChevronRight />
          </div>
        </div>
      </Conditional>

      <div className="app__testimonial-brands app__flex">
        {brands.map((brand, i) => (
          <motion.div
            whileInView={{ opacity: [0, 1] }}
            transition={{ duration: 0.5, type: "tween" }}
            key={i}
          >
            <img src={brand.imgUrl} alt={brand.name} />
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default AppWrapper({
  Component: MotionWrapper({
    Component: Testimonial,
    classNames: "app__testimonial",
  }),
  idName: "Testimonials",
  classNames: "app__primarybg",
});

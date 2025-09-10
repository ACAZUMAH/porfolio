import React from "react";
import "./scss/About.scss";
import { motion } from "framer-motion";
import { about } from ".";
import { AppWrapper } from "../components/wrapper";

const About: React.FC = () => {
  return (
    <>
      <h2 className="head-text">
        I Know that <span>Good Systems</span> <br /> means <span> Good Business</span>
      </h2>

      <div className="app__profiles">
        {about.map((aboutItem, index) => (
          <motion.div
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5, type: "tween" }}
            className="app__profile-item"
            key={aboutItem.title + index}
          >
            <img src={aboutItem.imgUrl} alt={aboutItem.title} />
            <h2 className="bold-text" style={{ marginTop: 20 }}>
              {aboutItem.title}
            </h2>
            <p className="p-text" style={{ marginTop: 10 }}>
              {aboutItem.description}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default AppWrapper({ Component: About, idName: "About" });

import React, { useState } from "react";
import "./NavBar.scss";
import { navItems, socialMediaLinks } from ".";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { motion } from "framer-motion";
import { Conditional } from "../conditional/Conditional";

export const NavBar: React.FC = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <nav className="app__navbar">
      <div className="app__navbar-logo">
        <a href="/">ACAZUMAH</a>
      </div>
      <ul className="app__navbar-links">
        {navItems.map((item) => (
          <li className="app__flex p-text" key={`link-${item}`}>
            <div />

            <a href={`#${item}`}>{item}</a>
          </li>
        ))}
      </ul>

      <div className="app__navbar-social">
        {socialMediaLinks.map((Item, index) => (
          <div key={index} className="app__flex">
            <a href={Item.link} target="_blank" rel="noreferrer">
              <Item.Icon />
            </a>
          </div>
        ))}
      </div>
      <div className="app__navbar-menu">
        <HiMenuAlt4 onClick={() => setToggle(true)} />

        <Conditional condition={toggle}>
          <motion.div
            whileInView={{ x: [300, 0] }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <HiX onClick={() => setToggle(false)} />
            <ul>
              {navItems.map((item) => (
                <li key={item}>
                  <a href={`#${item}`} onClick={() => setToggle(false)}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </Conditional>
      </div>
    </nav>
  );
};

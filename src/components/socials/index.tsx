import React from "react";
import { socialMediaLinks } from "./links";

export const Socials: React.FC = () => {
  return (
    <div className="app__social">
      {socialMediaLinks.map((Item, i) => (
        <div key={i}>
          <a href={Item.link} target="_blank" rel="noreferrer">
            <Item.Icon />
          </a>
        </div>
      ))}
    </div>
  );
};

import React from "react";
import { navItems } from "./navItems";

interface NavigationDotsProps {
  active?: string;
}

export const NavigationDots: React.FC<NavigationDotsProps> = ({ active }) => {
  return (
    <div className="app__navigation">
      {navItems.map((item, i) => (
        <a
          href={`#${item}`}
          key={item + i}
          className="app__navigation-dot"
          style={active === item ? { backgroundColor: "#313BAC" } : {}}
        />
      ))}
    </div>
  );
};

import React from "react";
import { Socials } from "../socials";
import { NavigationDots } from "../navDots";

interface WrapperProps {
  Component: React.FC;
  idName: string;
  classNames?: string;
}

export const AppWrapper = ({ Component, idName, classNames }: WrapperProps) =>
  function HOC() {
    return (
      <div id={idName} className={`app__container ${classNames}`}>
        <Socials />

        <div className="app__wrapper app__flex">
          <Component />

          <div className="copyright">
            <p className="p-text">@2024 DEVAZUMAH</p>
            <p className="p-text">All rights reserved</p>
          </div>
        </div>

        <NavigationDots active={idName} />
      </div>
    );
  };

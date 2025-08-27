import React from "react";
import { Header } from "./Header/Header";
import { Footer } from "./footer/Footer";
import { About } from "../about/About";
import { Works } from "../work/Works";
import { Skills } from "../skills/Skills";
import { Testimonials } from "../testimonials/Testimonials";
import { NavBar } from "../components";

export const MainLayout: React.FC = () => {
  return (
    <>
      <NavBar />
      <Header />
      <About />
      <Works />
      <Skills />
      <Testimonials />
      <Footer />
    </>
  );
};

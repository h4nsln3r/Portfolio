import * as React from "react";
import { useState } from "react";
import Page from "./components/Page/Page";
import ProjectSlider from "./components/ProjectSlider/Slider/Slider";

export interface AppProps {}

export default ({}: AppProps) => {
  const getWidth = () => window.innerWidth;
  console.log(getWidth());
  return (
    <div className="App">
      <Page title={"Test"} color="black" />
      <Page title={"Test"} color="yellow" />
      <ProjectSlider />
      <Page title={"Test"} color="blue" />
    </div>
  );
};

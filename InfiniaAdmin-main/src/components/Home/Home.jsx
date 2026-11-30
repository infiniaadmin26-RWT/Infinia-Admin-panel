import React from "react";

import Hero from "./Hero";
import Offering from "./Offering";
import Testimonal from "./Testimonal";

const Home = ({ darkMode }) => {

  return (
    <div>

      <Hero darkMode={darkMode} />

      <Offering darkMode={darkMode} />

      <Testimonal darkMode={darkMode}/>

    </div>
  );
};

export default Home;

import Steps from "@/components/Steps";
import CTA from "../components/CTA";
import Figures from "../components/Figures";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import LastProjects from "../components/LastProjects";

const Home = () => {
  return (
    <>
      <Hero />
      <Figures />
      <Intro />
      <Steps />
      {/* <LastProjects /> */}
      <CTA />
    </>
  );
};

export default Home;
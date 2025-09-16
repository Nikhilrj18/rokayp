import React from "react";
import img from "../assets/img/homeimg.jpg";
import Footer from "../components/Footer";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const About = () => {
  useGSAP(() => {
  gsap.from(".about", {
    duration: 1,
    x: -100,
    opacity: 0,
    ease: "power2.out",
    delay: 0.5,
  });
  });

  return (
    <div>
      <div className="flex justify-between mt-20 items-center w-full lg:h-[50vh] h-72 ">
        <div className="text-center w-3/6 font-bold uppercase">
          <h1 className="lg:text-[6vw] text-4xl ">
            rocky Yadav <br /> devloper{" "}
          </h1>
        </div>
        <div className="about lg:w-3/6 w-3xs justify-center items-center flex">
          <img className="max-w-2/5 rounded-full" src={img} alt="" srcset="" />
        </div>
      </div>

      <div>
        <h1 className="text-center text-4xl font-bold mt-10">About Me</h1>
        <p className="text-center mt-5 text-xl">
          I am a passionate web developer with a knack for creating dynamic and
          responsive websites. With a strong foundation in HTML, CSS, and
          JavaScript, I strive to build user-friendly interfaces that provide
          seamless experiences. My journey in web development has been fueled by
          curiosity and a desire to continuously learn and adapt to new
          technologies. I am excited to contribute my skills and creativity to
          innovative projects that make a difference.
        </p>
      </div>

      <div>
        <h1 className="text-center text-4xl font-bold mt-20">My Skills</h1>
        <p className="text-center mt-5 text-xl">
          HTML, CSS,Tellwin, JavaScript, React, Git,
          </p>
      </div>



      <Footer />
    </div>
  );
};

export default About;

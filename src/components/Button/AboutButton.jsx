
import { Link } from 'react-router-dom';


const AboutButton = () => {

  return (
    <div >
      <div className=" flex justify-center absolute w-full h-[87vh] items-end lg:gap-50 gap-5   z-40">
        <Link to="/about">
          <button className=" border-4 lg:w-[23vw] w-[140px] lg:mb-4  lg:text-4xl font-bold lg:h-[5vw] h-[60px]   border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300">
            About Me
          </button>
        </Link>
        <Link to="/contact">
          <button className=" border-4 lg:w-[23vw]  w-[140px]  lg:mb-4  lg:text-4xl font-bold lg:h-[5vw]  h-[60px]  border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300">
            Contact
          </button>
        </Link>
      </div>
    </div>
  );
};

export default AboutButton;

import AboutButton from "../components/Button/AboutButton";


const Home = () => {

 

  return (
    <div className="w-full h-[92vh]">
     
      <div className="flex justify-center text-center absolute z-40 w-full h-1/4 uppercase lg:leading-30">
        <h1 className="lg:text-[8vw]  text-[10vw] text-white lg:mt-23 mt-32 font-bold">
          Rocky yadav <br />
          portfolio
        </h1>
      </div>
      <div className="   absolute w-full h-screen">
        <AboutButton />
      </div>
      
      <div >
        <img
          className="relative top-0 left-0 w-full  h-screen object-cover"
          src="https://images.unsplash.com/photo-1757600797414-7a7997f64226?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>
      
      </div>
 
  );
};

export default Home;
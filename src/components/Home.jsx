import React from "react";
import Button from "./Button";
import bg from "../../public/images/bgEcommerce.jpg";
const Home = () => {
  return (
    <>
      <div
        className="h-screen  items-end justify-center flex bg-cover bg-center  gap-4 flex-col  "
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className=" flex gap-4 flex-col justify-center items-center text-right  m-30 ">
          <h2 className="font-bold text-white text-3xl mt-20 ">
            Hi,Welcome to Stripe shop
          </h2>
          <p className="text-xl  text-white font-medium">
            we are help you to buy a new technologies devices.
          </p>
          <Button className="bg-blue-100 text-l cursor-pointer text-black p-2 w-30 font-medium rounded-2xl   ">
            Shop Now
          </Button>
        </div>
      </div>
    </>
  );
};

export default Home;

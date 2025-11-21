import React, { useState } from "react";
import Card from "./Card";
import img1 from "../../public/images/mobile.jpg";
import img2 from "../../public/images/laptop.webp";
import Button from "./Button";
function Product() {
  const [counter, setCounter] = useState(0);
  const [user, setName] = useState({ first: "fla", last: "kdjfkls" });
  const products = [
    { title: "mobile", price: "300$", desc: "mobile Phone", img: img1 },
    { title: "laptop", price: "1000$", desc: " laptop HP", img: img2 },
  ];
  function print(name) {
    console.log(`welcome ${name}`);
  }
  return (
    <>
      <h1 className="font-extrabold text-3xl text-center text-blue-400 p-3">
        Our Products
      </h1>
      <div className="flex gap-20 justify-center items-center m-10 ">
        {products.map((prod, index) => {
          return <Card key={index} product={prod} />;
        })}
      </div>
      <div className="flex justify-center mb-9  ">
        <div className="flex justify-center gap-4  items-center">
          <Button
            className="text-l  bg-green-400 cursor-pointer text-white p-2 w-30 font-medium rounded-2xl   "
            onClick={() => {
              print("console 1");
            }}
          >
            button1
          </Button>
          <Button
            className=" text-l  bg-yellow-400  cursor-pointer text-white p-2 w-30 font-medium rounded-2xl   "
            onClick={() => {
              print("state");
            }}
          >
            button2
          </Button>
          <Button
            className=" text-l  bg-pink-400  cursor-pointer text-white p-2 w-30 font-medium rounded-2xl   "
            onClick={() => {
              console.log("old value:", counter);
              setCounter((prev) => {
                const newValue = prev + 3;
                console.log("new value:", newValue);
                return newValue;
              });
            }}
          >
            counter is : {counter}
          </Button>
          {/* <input placeholder="enter name"
          value={name}
           onChange={(e)=>{setName(e.target.value)

          }}></input> */}

          {/* <Button
            onClick={setName((prev) => {
              return {
                ...prev,
                last:"lkjk",
              };
            })}
          >
            click
          </Button>
          <p>
            the name is: {user.first} {user.last}
          </p> */}
        </div>
      </div>
    </>
  );
}

export default Product;

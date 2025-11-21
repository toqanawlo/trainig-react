import React, { useState } from "react";
import Study from "../Study";
import Button from "./Button";

function Books({ books }) {
  const [count,setCount]=useState(0);
  return (
    <>
      <h1
        className="text-center text-indigo-950 font-bold text-2xl mt-4
       "
      >
        Welcome to Library
      </h1>
      <div className="flex gap-10 justify-center items-center m-10 ">
        {books.map((book, index) => {
          return <Study key={index} book={book} />;
        })}
      
      </div>
        <Button
        onClick={() => {
          console.log("welcome in your Books");
        }}
      >
        On click
      </Button>
      {/* <p>count : {count}</p>
      <Button onClick={()=>{
        setCount((prev)=>{
          return prev +1
        })
      }}>
        Increment
      </Button> <Button onClick={()=>{
        setCount((prev)=>{
          return prev  -1
        })
      }}>
        Decrement
      </Button>
       <Button onClick={()=>{
      setCount(0)
      }}>
        Reset
      </Button> */}
    </>
  );
}

export default Books;

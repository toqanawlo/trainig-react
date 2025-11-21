import React from "react";
function Study({ book }) {
  return (
    <>
      <div className=" flex flex-col bg-indigo-100 shadow rounded-2xl  justify-center items-center gap-5 p-5">
        <img src={book.img} className="w-55 h-50 object-cover"></img>
        <h1 className="text-xl font-medium text-indigo-950">
          {" "}
          Title: {book.title}
        </h1>
        <p className="text-red-500 font-medium"> price: {book.price}</p>
        <p className="text-[15px] font-medium">description: {book.desc}</p>
      </div>
      
    </>
  );
}

export default Study;

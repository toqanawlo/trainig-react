import React from "react";

function Card({ product }) {
  return (
    <div className=" flex flex-col bg-white shadow-2xl border-t-12 rounded-l-2xl border-b-12 border-l-2 border-blue-400  justify-center items-center gap-5 p-3">
      <img
        src={product.img}
        className="w-55 h-50 object-cover border-b-2 p-3 border-blue-100 rounded-l-2xl"
      ></img>
      <h1 className="text-3xl font-bold text-blue-400 "> {product.title}</h1>
      <p className="text-red-400  font-bold">{product.price}</p>
      <p className="font-semibold">{product.desc}</p>
    </div>
  );
}

export default Card;

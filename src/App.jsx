import "./App.css";
import Navbar from "./components/Navbar";
// import Books from "./components/Books";
// import img1 from "../public/images/AI.jpg"
// import img2 from "../public/images/IT.jpg"
import Product from "./components/Product";
import Home from "./Components/Home";
import Login from "./components/Login";
import Top from "./components/Top";
import Api from "./components/Api";
import Products from "./components/Products";
import { createContext, useEffect, useState } from "react";
export const usernameContext = createContext();
const dummyData = [
  {
    id: 1,
    title: "labtop",
    price: 3900,
    insteadOf: 5000,
    rate: 3,
  },
  {
    id: 2,
    title: "labtop",
    price: 3900,
    insteadOf: 5000,
    rate: 3,
  },
  {
    id: 3,
    title: "labtop",
    price: 3900,
    insteadOf: 5000,
    rate: 3,
  },
];
function App() {
  const Username = "toqa";
const [products,setProducts]=useState([]);
const [isLoading,setIsLoading]=useState(false);
  // const books = [
  //   { title: "AI", price: "500$", desc: "AiBooks" ,img :img1 },
  //   { title: "IT", price: "600$", desc: "AboutIt",img:img2 },
  // ];
  useEffect(()=>{
const getData=async()=>{
  setIsLoading(true);
  await new Promise((resolve) =>
    setTimeout(resolve,Math.random() * 6000 + 500));
    setProducts(dummyData);
    setIsLoading(false)

  }

getData();
  },[])
  return (
    <>
      {/* <Books books={books} /> */}
      <Api/>
      {/* <usernameContext.Provider value={Username}>
        <Top />
      </usernameContext.Provider> */}
      {/* {isLoading && <p>Loading...</p>}
      {!isLoading && products && <Products products={products}/>} */}
    </>
  );
}

export default App;

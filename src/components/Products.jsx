import React from 'react'
import { FaUser } from "react-icons/fa6";
function Products({products}) {
  return (
    <>
    <ul className='flex'>
      {products.map((item) =>
      (
        <li key={item.id}>
            <p className='text-black'> title:{item.title}</p>
            <p
            >{item.price}</p>
            <p>{Number(item.price).toLocaleString}</p>
            <p className='line-through'>{item.insteadOf}</p>
            {Array(item.rate).fill(0).map((_,index)=>(
              <p key={index}> <FaUser/></p> ))
            }

        </li> 
    
      
      ))}
  </ul>
    </>
  )
}

export default Products

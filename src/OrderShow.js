import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Rating from '@mui/material/Rating';

const OrderShow = () => {

    const [item,setitem]=useState([]);
    const [element,setelement]=useState("")
    useEffect(()=>{
        axios.get(" http://localhost:8000/product")
        .then((res)=>{setitem(res.data)})
    },[])
    console.log(item.data)
    const filtered_data= item.filter((i)=>i.id.toString())

  return (
    <div>
      <h2>Available Product</h2>
     
      <div className='add_product_display'>
           {filtered_data.map((i)=>(
           <div key={i.id}>
            Product ID :{i.id}<br/>
            Name :{i.name}<br/>
            Price : ${i.price}<br/>
            Rating : {i.ratting}<br/>
        <Rating name="read-only" value={i.ratting} readOnly />
          </div>
          
        ))}</div>
      
      
    </div>
  )
}

export default OrderShow
// import React, { useState } from 'react';
// import axios from 'axios';

// const OrderAdd = () => {
//   const [add, setAdd] = useState({
//     id: '',
//     name: '',
//     date: '',
//     payment: '',
//     status: ''
//   })

//   const handleChange = (e) => {
//     setAdd({ ...add, [e.target.name]: e.target.value });
//   }
//   const handleSubmit = (e) => {
//     e.preventDefault()
//     axios.post("http://localhost:8000/order", add)
//       .then((res) => {
//         console.log("Order added:", res.data);
//         // Clear the form after a successful save
//         setAdd({
//           id: '',
//           name: '',
//           date: '',
//           payment: '',
//           status: '',
//         });
//       })
//       .catch((err) => console.log(err.message))
//   }

//   return (
//     <form onSubmit={handleSubmit}>
//       Name: <input type="text" name="name" value={add.name} onChange={handleChange} /><br />
//       Id: <input type="number" name="id" value={add.id} onChange={handleChange} /><br />
//       Date: <input type="text" name="date" value={add.date} onChange={handleChange} /><br />
//       Payment: <input type="text" name="payment" value={add.payment} onChange={handleChange} /><br />
//       Status: <input type="text" name="status" value={add.status} onChange={handleChange} /><br />
//       <button type="submit">ADD</button><br />
//     </form>
//   );
// };

// export default OrderAdd;

import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import './OrderAdd.css'

const OrderAdd = () => {
  const [products, setProducts] = useState([]);
  const [storage,setstorage]=useState({
        id:sessionStorage.getItem("id") || "" ,
        name: sessionStorage.getItem("name") || "",
        price: sessionStorage.getItem("price") || "",
        ratting: sessionStorage.getItem("ratting") || ""
      })
  const [addedProduct, setAddedProduct] = useState({
    id: '',
    name: '',
    price: '',
    ratting: ''
  })
  const handleInputChange = (e) => {
    setstorage({
      ...storage,
      [e.target.name]: e.target.value
    })
  }
  const post_data = (e)=>{
      e.preventDefault();
      axios.post("http://localhost:8000/product",storage)
    }

  useEffect(() => {
    axios.get("http://localhost:8000/product")
      .then((res) => {
        setProducts(res.data)
      })
  }, [])

  return (
    <div>
      <center>
      <h2>Add Product</h2>
        <form className='page'>
        ID : <input name='id' onChange={handleInputChange}/><br />
        Name : <input name='name' onChange={handleInputChange}/><br />
        Price : <input name='price' onChange={handleInputChange}/><br />
        Rating : <input name='ratting' onChange={handleInputChange}/> <br /><br/>
         
        <button onClick={post_data}>Post</button>
        
      </form>
      </center>
    </div>
  )
}

export default OrderAdd


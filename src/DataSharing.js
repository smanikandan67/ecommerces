// import React, { useEffect } from 'react'
// import { useState } from 'react'
// import axios from 'axios'
// const DataSharing    = () => {
//     const[storage,setStorage]=useState(
//         {
//             id: sessionStorage.getItem("id") || "",
//             name: sessionStorage.getItem("name") || "",
//             price: sessionStorage.getItem("price") || "",
//             status: sessionStorage.getItem("status") || ""
//         }
//         )
    
//     const handleChange=(e)=>{
//         // setName(e.target.value)
//         // sessionStorage.setItem("name",e.target.value)
//     setStorage({...storage, [e.target.name]:e.target.value})
//     sessionStorage.setItem(e.target.name, e.target.value  )
//     }

//     const add=()=>{
//         axios.post(`http://localhost:8000/addProduct/`,storage)
//     }
//     const update=()=>{
//         axios.put(`http://localhost:8000/addProduct/${storage.id}`,storage)
//     }
//     const Delete=()=>{
//         axios.delete(`http://localhost:8000/addProduct/${storage.id}`,storage)
//     }
//     useEffect(()=>{
//         axios.get('http://localhost:8000/addProduct')
//         .then(res=>{
//             console.log(res.data)
//         })
//     },[] )

//   return (
//     <div>
//         <form >
//         ID <input name="id" onChange={handleChange} value={storage.id}/><br/>
//            Name <input name="name" onChange={handleChange} value={storage.name}/><br/>
//            price <input name="price" onChange={handleChange} value={storage.price}/><br/>
//            Status<input name="status" onChange={handleChange} value={storage.status}/><br/>

//            <button type="submit" onClick={add}>ADD</button>
           
//            <button type="submit" onClick={update}>UPDATE</button>
//            <button type="submit" onClick={Delete}>DELETE</button>
//         </form>
//     </div>
//   )
// }

// export default DataSharing

import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const Datasharing = () => {
    const [storage,setstorage]=useState({
      id:sessionStorage.getItem("id") || "" ,
      name: sessionStorage.getItem("name") || "",
      price: sessionStorage.getItem("price") || "",
      ratting: sessionStorage.getItem("ratting") || ""
    })
    const [product,setproduct]=useState([]);


    const handle_name = (e)=>{
        setstorage({...storage ,[e.target.name]:e.target.value})
        // sessionStorage.setItem(e.target.name , e.target.value)
        
    }

    
    const put_data =(e)=>{
      e.preventDefault();
      axios.put(`http://localhost:8000/product/${storage.id}`,storage)
    }
     const delete_data =(e)=>{
      e.preventDefault();
      axios.delete(`http://localhost:8000/product/${storage.id}`,storage)
    }
    useEffect((req,res)=>{
      axios.get("http://localhost:8000/product")
      .then((res)=> setproduct(res.data))
    },[])
    console.log(product)
  return (
    <div>
      <form >
        ID : <input name='id' onChange={handle_name} value={storage.id} /><br />
        Name :  <input name='name' onChange={handle_name} value={storage.name} /><br />
        Price : <input name='price' onChange={handle_name} value={storage.price}/><br />
        Ratting :  <input name='ratting' onChange={handle_name} value={storage.ratting}/><br />
      
        <button onClick={put_data}>Update</button> &nbsp;
        <button onClick={delete_data}>Delete</button>
      </form>
      
    </div>
  )
}

export default Datasharing
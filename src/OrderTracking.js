// import {useEffect,useState} from 'react'
// import axios from 'axios'

//  const OrderTracking = () => {
//     const [order,setOrder]=useState([]);
//     const[search,setSearch]=useState("");
    
//  useEffect(()=>{
//     axios.get('http://localhost:8000/')
//       .then((res) => setOrder(res.data))

//  },[])

// const posting=()=>{
//   axios.post("http://localhost:8000/contact",
//     {
//       name:"mani",
//       class:"IT"
//     }
//   )
// }

//  const filtered = order.filter((item)=>item.orderID.toString().includes(search))
//  return (
//     <>
//    <input onChange={(e)=>setSearch(e.target.value)}/>
//     {filtered.map((x)=>{
//       return(
//         <>
//         <h1>{x.orderID}</h1>
//         <h1>{x.orderStatus}</h1>
// </>
//       )
//     })}
    
//    {/* <img src='https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1749625879005/49e80ba055dda839bb8f07d437c5f16d.png' ></img> */}
//    <button onClick={posting}>click</button>
//     </>
//   )
// }
// export default OrderTracking


// import React, { useState } from "react";
// import {
//   Search, Package, Truck, User, Phone,
//   MapPin, Calendar, Download, CheckCircle
// } from "lucide-react";

// import "./OrderTracking.css";

// function App() {
//   const [orderId, setOrderId] = useState("101");
//   const [order, setOrder] = useState(null);
//   const [error, setError] = useState("");

//   const searchOrder = async () => {
//     try {
//       setError("");
//       setOrder(null);

//       const response = await fetch(
//         `http://localhost:8080/order${orderId}`
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message);
//       }

//       setOrder(data);
//     } catch (err) {
//       setError(err.message || "Backend connection error");
//     }
//   };

//   const downloadInvoice = () => {
//     if (!order) return;

//     const invoice = `
// ORDER INVOICE
// Order ID: ${order.id}
// Customer: ${order.customer}
// Product: ${order.items.map(item => item.name).join(", ")}
// Destination: ${order.destination}
// Payment: ${order.paymentStatus}
// Total: Rs. ${order.items.reduce(
//       (sum, item) => sum + item.price * item.quantity, 0
//     )}
// `;

//     const blob = new Blob([invoice], {
//       type: "text/plain"
//     });

//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");

//     link.href = url;
//     link.download = `invoice-${order.id}.txt`;
//     link.click();

//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="container">

//       <form className="search-box"
//         onSubmit={(e) => {
//           e.preventDefault();
//           searchOrder();
//         }}>

//         <input
//           type="text"
//           placeholder="Enter Order ID"
//           value={orderId}
//           onChange={(e) => setOrderId(e.target.value)}
//         />

//         <button type="submit">
//           <Search size={18} /> Search
//         </button>
//       </form>

//       {error && <h3 className="error">{error}</h3>}

//       {order && (
//         <div className="order-card">

//           <div className="header">
//             <div>
//               <small>Dashboard / Order History / #{order.id}</small>
//               <h2>Order Details - #{order.id}</h2>
//               <p>Placed on {order.placedOn}</p>
//             </div>

//             <div>
//               <span className="status">{order.status}</span>
//               <button className="invoice" onClick={downloadInvoice}>
//                 <Download size={16} /> Download Invoice
//               </button>
//             </div>
//           </div>

//           <div className="main-grid">

//             {/* Shipment Tracking */}
//             <div className="card">
//               <h3>
//                 <Truck size={19} /> Shipment Tracking
//               </h3>

//               {order.tracking.map((step, index) => (
//                 <div className="tracking" key={index}>
//                   <div className="track-icon">
//                     <CheckCircle color={
//                       step.done ? "green" : "gray"
//                     } />
//                   </div>

//                   <div className={step.done ? "completed" : ""}>
//                     <h4>{step.title}</h4>
//                     <small>{step.date}</small>
//                     <p>{step.description}</p>
//                     {step.done && <span>Completed</span>}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Right Side */}
//             <div className="right-side">

//               {/* Product Details */}
//               <div className="card">
//                 <h3>Product Details</h3>

//                 {order.items.map((item, index) => (
//                   <div className="product" key={index}>
//                     <Package size={40} />

//                     <div>
//                       <h4>{item.name}</h4>
//                       <h4 className="price">
//                         ₹{item.price.toLocaleString("en-IN")}
//                       </h4>
//                       <p>Quantity: {item.quantity}</p>
//                       <p>Payment: {order.paymentStatus}</p>
//                     </div>
//                   </div>
//                 ))}

//               </div>

//               {/* Delivery Information */}
//               <div className="card">
//                 <h3>Delivery Information</h3>

//                 <div className="info">
//                   <User />
//                   <div>
//                     <small>Name</small>
//                     <p>{order.customer}</p>
//                   </div>
//                 </div>

//                 <div className="info">
//                   <Phone />
//                   <div>
//                     <small>Contact</small>
//                     <p>{order.contact}</p>
//                   </div>
//                 </div>

//                 <div className="info">
//                   <MapPin />
//                   <div>
//                     <small>Destination</small>
//                     <p>{order.destination}</p>
//                   </div>
//                 </div>

//                 <div className="info">
//                   <Truck />
//                   <div>
//                     <small>Delivery Status</small>
//                     <p>{order.status}</p>
//                   </div>
//                 </div>

//                 <div className="info">
//                   <Calendar />
//                   <div>
//                     <small>Estimated Delivery</small>
//                     <p>{order.estimatedDelivery}</p>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {!order && !error && (
//         <div className="welcome">
//           <Package size={45} />
//           <h2>Order Tracking System</h2>
//           <p>Enter your Order ID to track your product.</p>
//           <p>Sample IDs: 101, 102, 103, 104</p>
//         </div>
//       )}

//     </div>
//   );
// }

// export default App;


import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'

import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Rating from '@mui/material/Rating';


function OrderTracking() {
const steps = [
  'confirmed',
  'shipped',
  'delivered'
];

const [element,setelement]=useState([])
const [search,setsearch] = useState("")
const [display,setdisplay]=useState(false)

  useEffect (()=>{
    axios.get("http://localhost:8000/product")
    .then((res)=>{setelement(res.data)
      console.log(res.data)
    })
  },[])

  const posting = ()=>{
    axios.post("http://localhost:8000/product",{
      "name":"srinaveen",
      "dept":"IT"
    })
  }

  const filtered_data= element.filter((i)=>i.id.toString().includes(search))

  return (
    <div calassName='ordertrack'>
      
      <center><h1>Track Order</h1></center>
      Enter Id : <input onChange={(e)=>setsearch(e.target.value)}/>
      <button onClick={()=>setdisplay(true)}>Search</button>
      <div className='datadisplay'>

      {display && search !== "" && filtered_data.map((i)=>(
        <div key={i.id} >
          Product ID : {i.id}<br />
          Name : {i.name}<br/>
          Price : ${i.price}<br/>
          Ratting : {i.ratting}<br />
          <Rating name="read-only" value={i.ratting} readOnly />
          <Box sx={{ width: '130%' }}>
              <Stepper  alternativeLabel>
                {steps.map((label) => (
                <Step>
                  <StepLabel>{label}</StepLabel>
                </Step>
                ))}
              </Stepper>
          </Box>
        </div>
         
      ))}
      </div>
    </div>
  )
}

export default OrderTracking
import React from 'react'


const StudentCard = ({student}) => {
  return (
    <>
    <center>
    <h1>Student Details</h1><br/>
    <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>UserName</th>
                <th>Email</th>
                <th>Address</th>
            </tr>
        </thead>
        <tbody>
           
               {student.map((s)=>{
        return(
            <>
            <tr>
        <td>{s.name}</td>
        <td>{s.username}</td>
        <td>{s.email}</td>
        <td>{s.address.street}</td>
        </tr>
        </>
        )
    })}
          
        </tbody>
    
    </table>
       
    </center>
    </>
  )
}

export default StudentCard
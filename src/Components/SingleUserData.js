import React from 'react'
import { useState ,useEffect } from 'react'
import { useParams } from 'react-router-dom'
import DocumentTitle from './DocumentTitle'


const SingleUsrData = () => {
   
    const [currentUser, setcurrentUser] = useState([]);
const {id} =useParams()
    useEffect(() => {
        fetch(`https://dummyjson.com/users/${id}`)
.then(res => res.json())
.then((usr)=>{setcurrentUser(usr)});
}, [id]);

DocumentTitle(`${currentUser.firstName}/ E-Store`)

  return (
   <>
   <div className='container'>

   <div style={{ backgroundColor: "#3F69AA" , display:"flex", margin:"30px", color:"white" , padding:"30px" ,borderRadius:'20px',justifyContent:'space-around'}}>
              <div>
                <img src={currentUser.image} alt="" style={{height:'100%'}}/>
              </div>
              <div>
                <h3 style={{color:"white"}}>{currentUser.firstName + " " + currentUser.lastName}</h3>
                <p>Age : {currentUser.age}</p>
                <p>Gender : {currentUser.gender}</p>
                <p>Email : {currentUser.email}</p>
                <p>Phone-No : {currentUser.phone}</p>
                <p>Blood-Grp : {currentUser.bloodGroup}</p>
                <p>Height : {currentUser.height} cm</p>
                <p>Weight : {currentUser.weight} kg</p>
              </div>
            </div>


   </div>
   
   </>
  )
}

export default SingleUsrData

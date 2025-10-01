import React from 'react'
import { useNavigate } from 'react-router-dom'

const FailedPage = () => {
    const navigate = useNavigate()
  return (
    <div className='container d-flex flex-column justify-content-center align-items-center'>
     <div className='icon m-5 '>
        <img className='errorImg' src="./img/Error.png" alt="" height="200px" />
     </div>
     <div style={{height:'100px'}}>
        <button className='btn rounded btn-primary  tryAgainbtn ' onClick={()=>{navigate("/checkout")}}>Try Again</button></div>

    </div>
  )
}

export default FailedPage

import React, { useEffect, useState } from 'react'
import axios from 'axios'

const TestCors = () => {
    const [name, setname] = useState("myname");
    const [language, setlanguage] = useState("C++");

    useEffect(() => {
        fetch('http://localhost:1111/testCorsFetch').then(res=>res.json()).then(console.log)
    }, []);

   const  handleSubmit =async (e) =>{
    e.preventDefault();
    let res = await axios.post('http://localhost:1111/testCorsPost',{name,language})
      console.log(res.data);
   }
   
   const imageUrl = "http://localhost:1111/uploads/myimg123.png";

  return (
    <div>
        <img src={imageUrl} alt="not found" />
      <form action='' method='post' onSubmit={handleSubmit}> 
<input type="text" onChange={(e)=>{setname(e.target.value)}}/>
<input type="text" onChange={(e)=>{setlanguage(e.target.value)}} />
<input type="submit" />
      </form>
    </div>
  )
}

export default TestCors

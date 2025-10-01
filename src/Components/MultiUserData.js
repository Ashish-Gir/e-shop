import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DocumentTitle from "./DocumentTitle";
const MultiUserData = () => {
  const [multiUser, setmultiUser] = useState([]);
  const [sortUser, setsortUser] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/users${sortUser}`)
      .then((res) => res.json())
      .then((obj) => {
        setmultiUser(obj.users);
      });
  }, [sortUser]);

  DocumentTitle("MultiUser Data/ E-Store")
  return (
    <>
      {/* Breadcrumb Start */}
      <div className="breadcrumb-wrap">
        <div className="container"   >
          <ul className="breadcrumb"  style={{ position:"absolute" , top : 0 , right :0 ,}}>
            <li className="breadcrumb-item"> Sort By name :{" "}
              {/* <button className="btn" onClick={() => {   setsortUser("?sortBy=firstName&order=desc"); }}>
                Descending
              </button>{" "}
              <button
                className="btn"
                onClick={() => {
                  setsortUser("?sortBy=firstName&order=asc");
                }}
              >
                Ascending
              </button> */}
               
               <select className="btn btn-success" onChange={(e)=>{
               if(e.target.value==="nameASC"){
                setsortUser("?sortBy=firstName&order=asc")
               } else
               if(e.target.value==="nameDSC"){
                setsortUser("?sortBy=firstName&order=desc")
               } else
               if(e.target.value==="ageASC"){
                setsortUser("?sortBy=age&order=asc")
               } else
               if(e.target.value==="ageDSC"){
                setsortUser("?sortBy=age&order=desc")
              } else{
                setsortUser("")
               }
               }}>

                <option value="All" key="">All</option>
                <option value="nameASC" key="">Name Ascending</option>
                <option value="nameDSC" key="">Name Descending</option>
                <option value="ageASC" key="">Age Ascending</option>
                <option value="ageDSC" key="">Age Descending</option>
                
               </select>
               

            </li>
            {/* <li className="breadcrumb-item"><Link to={"/productsList"}>Products</Link></li> */}
            {/* <li className="breadcrumb-item active">
              Sort By Age :{" "}
              <button
                className="btn"
                onClick={() => {
                  setsortUser("?sortBy=age&order=desc");
                }}
              >
                Descending
              </button>{" "}
              <button
                className="btn"
                onClick={() => {
                  setsortUser("?sortBy=age&order=asc");
                }}
              >
                Ascending
              </button>
            </li> */}
          </ul>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* <div className="container" >
      Sort By name : <button onClick={()=>{setsortUser("?sortBy=firstName&order=desc")}}>Descending</button>
        <button onClick={()=>{setsortUser("?sortBy=firstName&order=asc")}}>Ascending</button>
        <span>{" "}</span> Sort By Age : <button onClick={()=>{setsortUser("?sortBy=age&order=desc")}}>Descending</button>
          <button onClick={()=>{setsortUser("?sortBy=age&order=asc")}}>Ascending</button> 
         </div>
   */}
      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {multiUser.map((usr) => (
          <>
            <Link to={`/singleUserData/${usr.id}`}>
              <div
                style={{
                  backgroundColor: "#3F69AA",
                  display: "flex",
                  margin: "30px",
                  color: "white",
                  padding: "30px",
                  borderRadius: "20px",
                  width: "400px",
                }}
              >
                <div>
                  <img src={usr.image} alt="" />
                </div>
                <div>
                  <h3 style={{ color: "white" }}>
                    {usr.firstName + " " + usr.lastName}
                  </h3>
                  <p>Age : {usr.age}</p>
                </div>
              </div>
            </Link>
          </>
        ))}
      </div>
    </>
  );
};

export default MultiUserData;

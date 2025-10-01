import React, { useRef } from "react";
import { useState } from "react";
import Slider from "react-slick";
import { Link, Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Header = () => {
  
  const location = useLocation();
  const navigate = useNavigate();
  const id = localStorage.getItem("data");
  const searchInputElement =useRef()

  
  const [search, setsearch] = useState("");
  const [cartDetails, setcartDetails] = useState(0);

  useEffect(() => {
    if (id != null ){
      fetch(`https://dummyjson.com/carts/user/${id}`)
        .then((res) => res.json())
        // .then(console.log)
        .then((obj) => {if (obj.carts.length>0) {
          setcartDetails(obj.carts[0].products.length)
        }else{
          setcartDetails(0)
        }});
      }
     
  }, [id]);


// useEffect(() => {
//   console.log(cartDetails);
// }, [cartDetails]);


  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1.7,
    slidesToScroll: 1,
  };

  return (
    <>
      <div>
        {/* Top Header Start */}
        <div className="top-header">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-3">
                <div className="logo">
                  <a href>
                    <img src="img/logo.png" alt="Logo" />
                  </a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="search">
                  <input
                  ref={searchInputElement}
                    type="text"
                    placeholder="Search"
                    onChange={(e) => setsearch(e.target.value)}
                    onKeyDown={(e)=> {
                      if(e.key == 'Enter' ){
                        navigate("/searchProducts", { state: { key: search } });
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                     {search.length>0 ? navigate("/searchProducts", { state: { key: search } }) : searchInputElement.current.focus()}
                    }}
                  >
                    <i className="fa fa-search" />
                  </button>
                </div>
              </div>
              <div className="col-md-3">
                <div className="user">
                  <div className="dropdown">
                    <Link
                     className="dropdown-toggle"
                      data-toggle="dropdown"
                    >
                      My Account
                    </Link>
                    <div className="dropdown-menu">
                      {localStorage.getItem("data") != undefined && (<>
                        <Link to={"/myAccount"} className="dropdown-item">
                          Dashboard
                        </Link>
                        <Link className="dropdown-item"
                      onClick={() => { localStorage.clear("data");
                        // localStorage.clear("sessionId") 
                        navigate("/login");
                        window.location.reload();
                      }} >
                      Logout
                    </Link>
                      </>
                        
                      )}
                      {localStorage.getItem("data") == undefined && (
                        <>
                         
                          <Link to={"/login"} className="dropdown-item">
                            Login
                          </Link>
                          <Link to={"login"} className="dropdown-item">
                            Register
                          </Link>
                          <Link to={"/multiUserData"} className="dropdown-item">
                            Users
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="cart">
                    <Link to={"/cart"}>
                      <i className="fa fa-cart-plus" />
                      <span>({cartDetails})</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Top Header End */}
        {/* Header Start */}
        <div className="header">
          <div className="container">
            <nav className="navbar navbar-expand-md bg-dark navbar-dark">
              <a href="#" className="navbar-brand">
                MENU
              </a>
              <button
                type="button"
                className="navbar-toggler"
                data-toggle="collapse"
                data-target="#navbarCollapse"
              >
                <span className="navbar-toggler-icon" />
              </button>
              <div
                className="collapse navbar-collapse justify-content-between"
                id="navbarCollapse"
              >
                <div className="navbar-nav m-auto">
                  <Link to={"/"} className="nav-item nav-link active">
                    Home
                  </Link>
                  <Link to={"/productsList"} className="nav-item nav-link">
                    Products
                  </Link>
                  <div className="nav-item dropdown">
                    <a
                      href="#"
                      className="nav-link dropdown-toggle"
                      data-toggle="dropdown"
                    >
                      Pages
                    </a>
                    <div className="dropdown-menu">
                      <Link to={"/productsList"} className="dropdown-item">
                        Product
                      </Link>
                      <Link to={"/ProductDetails"} className="dropdown-item">
                        Product Detail
                      </Link>
                      <Link to={"/cart"} className="dropdown-item">
                        Cart
                      </Link>
                      <Link to={"/wishList"} className="dropdown-item">
                        Wishlist
                      </Link>
                      <Link to={"/checkOut"} className="dropdown-item">
                        Checkout
                      </Link>
                      <Link to={"/login"} className="dropdown-item">
                        Login &amp; Register
                      </Link>
                      <Link to={"/myAccount"} className="dropdown-item">
                        My Account
                      </Link>
                    </div>
                  </div>
                  <Link to={"/contact"} className="nav-item nav-link">
                    Contact Us
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        </div>
        {/* Header End */}
        {location.pathname == "/" && (
          <Slider {...settings}>
            <div>
              <img src="img/slider-1.jpg" alt="Slider Image" />
            </div>
            <div>
              <img src="img/slider-2.jpg" alt="Slider Image" />
            </div>
            <div>
              <img src="img/slider-3.jpg" alt="Slider Image" />
            </div>
          </Slider>
        )}
      </div>
      <Outlet />
    </>
  );
};

export default Header;

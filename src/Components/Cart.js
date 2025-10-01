import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate ,Link} from "react-router-dom";
import DocumentTitle from "./DocumentTitle";
const Cart = () => {
  const navigate = useNavigate();
  const id = localStorage.getItem("data");
  const [userCart, setuserCart] = useState([]);
  const [userCartDetails, setuserCartDetails] = useState([]);
  const [error, seterror] = useState("");

  useEffect(() => {
    { id == null && navigate("/login")}
    if (id != undefined) {
      fetch(`https://dummyjson.com/carts/user/${id}`)
        .then((res) => res.json())
        .then((obj) => {
          if (obj.carts.length>0) {
            setuserCart(obj.carts[0].products);
            setuserCartDetails(obj.carts[0]);
          }else{
            seterror("Your cart is empty !")
          }
        });
    }
  }, [id]);

  // useEffect(() => {
  //   {id == null && navigate("/login")}
  //   if (id != undefined){
  //       fetch(`https://dummyjson.com/carts/user/${id}`)
  //   .then(res => res.json())
  //   .then((ty)=>{setuserCartDetails(ty.carts[0])})
  //   }
  // }, [id]);

  console.log(userCart);
  console.log(userCartDetails);
  //   console.log(localStorage.getItem("data"))
  DocumentTitle("Cart/ E-Store")
  return (
    <>
      {/* {id != undefined && ( */}
        <div className="cart-page">
          <div className="container">
        {error.length>0 ? <> 
          <h1 className="alert alert-danger">{error}</h1>
          <Link style={{backgroundColor:'#3F69AA', color:'white'}} className="btn w-100" to={"/productsList"} >Shop More</Link>

        </> : <>  
            <div className="row">
              <div className="col-md-12">
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="thead-dark">
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Remove</th>
                      </tr>
                    </thead>
                    <tbody className="align-middle">
            {userCart.map((obj) => ( <>
                        <tr>
                          <td>
                            <a href="#">
                              <img src={obj.thumbnail} alt="Image" />
                            </a>
                          </td>
                          <td>
                            <a href="#">{obj.title}</a>
                          </td>
                          <td>
                            $
                            {Math.floor(
                              obj.price -
                                obj.price * (0.01 * obj.discountPercentage)
                            ) + " "}
                            <span style={{ textDecoration: "line-through" }}>
                              ${obj.price}
                            </span>
                            <p style={{ color: "red", fontSize: "12px" }}>
                              {obj.discountPercentage}%off
                            </p>
                          </td>
                          <td>
                            <div className="qty">
                              <button className="btn-minus">
                                <i className="fa fa-minus" />
                              </button>
                              <input type="text" defaultValue={obj.quantity} />
                              <button className="btn-plus">
                                <i className="fa fa-plus" />
                              </button>
                            </div>
                          </td>
                          <td>
                            $
                            {Math.floor(
                              obj.price -
                                obj.price * (0.01 * obj.discountPercentage)
                            ) * obj.quantity}
                          </td>
                          <td>
                            <button>
                              <i className="fa fa-trash" />
                            </button>
                          </td>
                        </tr>
                            </> ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <div className="coupon">
                  <input type="text" placeholder="Coupon Code" />
                  <button>Apply Code</button>
                </div>
              </div>
              <div className="col-md-6">
                <div className="cart-summary">
                  <div className="cart-content">
                    <h3>Cart Summary</h3>
                    <p>
                      Sub Total<span>${userCartDetails.discountedTotal}</span>
                    </p>
                    <p>
                      Shipping Cost<span>$0</span>
                    </p>
                    <h4>
                      Grand Total<span>${userCartDetails.discountedTotal}</span>
                    </h4>
                  </div>
                  <div className="cart-btn">
                    <button>Update Cart</button>
                    <button onClick={()=>{navigate("/checkout")}}>Checkout</button>
                  </div>
                </div>
              </div>
            </div>
            </> }
          </div>
        </div>
      {/* )} */}
    </>
  );
};

export default Cart;

import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import DocumentTitle from "./DocumentTitle";

const CheckOut = () => {
  const navigate = useNavigate();
  const id = localStorage.getItem("data");
  const [userCart, setuserCart] = useState([]);
  const [userCartDetails, setuserCartDetails] = useState([]);
  const [error, seterror] = useState("");

  useEffect(() => {
    {
      id == null && navigate("/login");
    }
    if (id != undefined) {
      fetch(`https://dummyjson.com/carts/user/${id}`)
        .then((res) => res.json())
        .then((obj) => {
          if (obj.carts.length > 0) {
            setuserCart(obj.carts[0].products);
            setuserCartDetails(obj.carts[0]);
          } else {
            seterror("Your cart is empty !");
          }
        });
    }
  }, [id]);
  DocumentTitle("Checkout/ E-Store")
  return (
    <>
      <div>
        {/* Breadcrumb Start */}
        <div className="breadcrumb-wrap">
          <div className="container">
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to={"/"}>Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to={"/productsList"}>Products</Link>
              </li>
              <li className="breadcrumb-item active">Checkout</li>
            </ul>
          </div>
        </div>
        {/* Breadcrumb End */}
        {/* Checkout Start */}
        <div className="checkout">
          <div className="container">
            <div className="row">
              <div className="col-md-7">
                <div className="billing-address">
                  <h2>Billing Address</h2>
                  <div className="row">
                    <div className="col-md-6">
                      <label>First Name</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="First Name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>Last Name"</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Last Name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>E-mail</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="E-mail"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>Mobile No</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Mobile No"
                      />
                    </div>
                    <div className="col-md-12">
                      <label>Address</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Address"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>Country</label>
                      <select className="custom-select">
                        <option selected>United States</option>
                        <option>Afghanistan</option>
                        <option>Albania</option>
                        <option>Algeria</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label>City</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="City"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>State</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="State"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>ZIP Code</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="ZIP Code"
                      />
                    </div>
                    <div className="col-md-12">
                      <div className="custom-control custom-checkbox">
                        <input
                          type="checkbox"
                          className="custom-control-input"
                          id="newaccount"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="newaccount"
                        >
                          Create an account
                        </label>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="custom-control custom-checkbox">
                        <input
                          type="checkbox"
                          className="custom-control-input"
                          id="shipto"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="shipto"
                        >
                          Ship to different address
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="shipping-address">
                  <h2>Shipping Address</h2>
                  <div className="row">
                    <div className="col-md-6">
                      <label>First Name</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="First Name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>Last Name"</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Last Name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>E-mail</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="E-mail"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>Mobile No</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Mobile No"
                      />
                    </div>
                    <div className="col-md-12">
                      <label>Address</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Address"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>Country</label>
                      <select className="custom-select">
                        <option selected>United States</option>
                        <option>Afghanistan</option>
                        <option>Albania</option>
                        <option>Algeria</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label>City</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="City"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>State</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="State"
                      />
                    </div>
                    <div className="col-md-6">
                      <label>ZIP Code</label>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="ZIP Code"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-5">
                <div className="checkout-summary">
                  <h2>Cart Total</h2>
                  <div className="checkout-content">
                    <h3>Products</h3>
                    {userCart.map((obj) => (
                      <>
                        <p>
                          {obj.title}
                          <span>
                            ${Math.floor(obj.price - obj.price * (0.01 * obj.discountPercentage)) * obj.quantity}
                          </span>
                        </p>
                      </>
                    ))}
                    {/* <p>Product Name<span>$11</span></p>
              <p>Product Name<span>$11</span></p> */}
                    <p className="sub-total">
                      Sub Total<span>${userCartDetails.discountedTotal}</span>
                    </p>
                    <p className="ship-cost">
                      Shipping Cost<span>$0</span>
                    </p>
                    <h4>
                      Grand Total<span>${userCartDetails.discountedTotal}</span>
                    </h4>
                  </div>
                </div>
                <div className="checkout-payment">
                  <h2>Payment Methods</h2>
                  <div className="payment-methods">
                    <div className="payment-method">
                      <div className="custom-control custom-radio">
                        <input
                          type="radio"
                          className="custom-control-input"
                          id="payment-1"
                          name="payment"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="payment-1"
                        >
                          Paypal
                        </label>
                      </div>
                      <div className="payment-content" id="payment-1-show">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit. Cras tincidunt orci ac eros volutpat maximus
                          lacinia quis diam.
                        </p>
                      </div>
                    </div>
                    <div className="payment-method">
                      <div className="custom-control custom-radio">
                        <input
                          type="radio"
                          className="custom-control-input"
                          id="payment-2"
                          name="payment"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="payment-2"
                        >
                          Payoneer
                        </label>
                      </div>
                      <div className="payment-content" id="payment-2-show">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit. Cras tincidunt orci ac eros volutpat maximus
                          lacinia quis diam.
                        </p>
                      </div>
                    </div>
                    <div className="payment-method">
                      <div className="custom-control custom-radio">
                        <input
                          type="radio"
                          className="custom-control-input"
                          id="payment-3"
                          name="payment"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="payment-3"
                        >
                          Check Payment
                        </label>
                      </div>
                      <div className="payment-content" id="payment-3-show">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit. Cras tincidunt orci ac eros volutpat maximus
                          lacinia quis diam.
                        </p>
                      </div>
                    </div>
                    <div className="payment-method">
                      <div className="custom-control custom-radio">
                        <input
                          type="radio"
                          className="custom-control-input"
                          id="payment-4"
                          name="payment"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="payment-4"
                        >
                          Direct Bank Transfer
                        </label>
                      </div>
                      <div className="payment-content" id="payment-4-show">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit. Cras tincidunt orci ac eros volutpat maximus
                          lacinia quis diam.
                        </p>
                      </div>
                    </div>
                    <div className="payment-method">
                      <div className="custom-control custom-radio">
                        <input
                          type="radio"
                          className="custom-control-input"
                          id="payment-5"
                          name="payment"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="payment-5"
                        >
                          Cash on Delivery
                        </label>
                      </div>
                      <div className="payment-content" id="payment-5-show">
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit. Cras tincidunt orci ac eros volutpat maximus
                          lacinia quis diam.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="checkout-btn">
                    {/* <button>Place Order</button> */}
                  <form action="http://localhost:1111/create-checkout-session" method="POST">
                  <input name="cartDetails" type="text" value={JSON.stringify(userCartDetails)} hidden/>
      <button type="submit" className="checkout-btn">Checkout</button>
    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Checkout End */}
      </div>
    </>
  );
};

export default CheckOut;

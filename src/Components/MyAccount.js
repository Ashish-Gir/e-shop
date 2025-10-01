import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import DocumentTitle from "./DocumentTitle";

function getdate(obj) {
  var date = new Date(obj);
  var dateString = date.toGMTString();
  return dateString;
}
 
const MyAccount = () => {
  const stripe = require("stripe")(
    "sk_test_51PmsfFFoN3UtxkOD2nmADxM5HiPumJsnCnOrdZrJ3Hu2uCmJ9JSSZbVylp67YLXmN4nbki2ziNQU07R7VXiyZuNk004a75Xa84"
  );
  const navigate = useNavigate();
  const [currentUser, setcurrentUser] = useState([]);
  const [OrdersList, setOrdersList] = useState([]);

  const id = localStorage.getItem("data");
  const sessionId = localStorage.getItem("sessionId");

  const get_session_data = async () => {
    const lineItems = await stripe.checkout.sessions.listLineItems(
      `${sessionId}`
    );
    console.log(lineItems);
    setOrdersList(lineItems.data);
  };

  useEffect(() => {
    if (id == undefined || id == null) {
      navigate("/login");
    } else {
      fetch(`https://dummyjson.com/users/${id}`)
        .then((res) => res.json())
        .then((usr) => {
          setcurrentUser(usr);
        });

      if (sessionId != null || sessionId != undefined) {
        get_session_data();
      }
    }
  }, [id, sessionId]);

  DocumentTitle("My Account/ E-Store");

  console.log(OrdersList);

  return (
    <>
      {id == undefined ? (
        navigate("/login")
      ) : (
        <div>
          {/* Breadcrumb Start */}
          <div className="breadcrumb-wrap">
            <div className="container">
              <ul className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to={"/"}>Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <a href="#">User</a>
                </li>
                <li className="breadcrumb-item active">My Account</li>
              </ul>
            </div>
          </div>
          {/* Breadcrumb End */}
          {/* My Account Start */}
          <div className="my-account">
            <div className="container">
              <div className="row">
                <div className="col-md-3">
                  <div
                    className="nav flex-column nav-pills"
                    role="tablist"
                    aria-orientation="vertical"
                  >
                    <a
                      className="nav-link active"
                      id="dashboard-nav"
                      data-toggle="pill"
                      href="#dashboard-tab"
                      role="tab"
                    >
                      Dashboard
                    </a>
                    <a
                      className="nav-link"
                      id="orders-nav"
                      data-toggle="pill"
                      href="#orders-tab"
                      role="tab"
                    >
                      Orders
                    </a>
                    <a
                      className="nav-link"
                      id="payment-nav"
                      data-toggle="pill"
                      href="#payment-tab"
                      role="tab"
                    >
                      Payment Method
                    </a>
                    <a
                      className="nav-link"
                      id="address-nav"
                      data-toggle="pill"
                      href="#address-tab"
                      role="tab"
                    >
                      address
                    </a>
                    <a
                      className="nav-link"
                      id="account-nav"
                      data-toggle="pill"
                      href="#account-tab"
                      role="tab"
                    >
                      Account Details
                    </a>
                    <a
                      className="nav-link"
                      onClick={() => {
                        localStorage.clear("data");
                        localStorage.clear("sessionId");
                        navigate("/login");
                        window.location.reload();
                      }}
                    >
                      Logout
                    </a>
                  </div>
                </div>
                <div className="col-md-9">
                  <div className="tab-content">
                    <div
                      className="tab-pane fade show active"
                      id="dashboard-tab"
                      role="tabpanel"
                      aria-labelledby="dashboard-nav"
                    >
                      <h4>Dashboard</h4>
                      {/* <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. In condimentum quam ac mi viverra dictum. In efficitur ipsum diam, at dignissim lorem tempor in. Vivamus tempor hendrerit finibus. Nulla tristique viverra nisl, sit amet bibendum ante suscipit non. Praesent in faucibus tellus, sed gravida lacus. Vivamus eu diam eros. Aliquam et sapien eget arcu rhoncus scelerisque.
              </p>  */}
                      <div
                        style={{
                          backgroundColor: "#3F69AA",
                          display: "flex",
                          margin: "30px",
                          color: "white",
                          padding: "30px",
                          borderRadius: "20px",
                          justifyContent: "space-around",
                        }}
                      >
                        <div>
                          <img
                            src={currentUser.image}
                            alt=""
                            style={{ float: "right" }}
                          />
                        </div>
                        <div>
                          <h3 style={{ color: "white" }}>
                            {currentUser.firstName + " " + currentUser.lastName}
                          </h3>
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
                    <div
                      className="tab-pane fade"
                      id="orders-tab"
                      role="tabpanel"
                      aria-labelledby="orders-nav"
                    >
                      <div className="table-responsive">
                        <table className="table table-bordered">
                          <thead className="thead-dark">
                            <tr>
                              <th>No</th>
                              <th>Product</th>
                              <th>Date</th>
                              <th>Price</th>
                              <th>Status</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {OrdersList.map((obj) => {
                              
                              return (
                                <tr>
                                  <td>{OrdersList.indexOf(obj) + 1}</td>
                                  <td>{obj.description}</td>
                                  <td>{getdate(obj.price.created*1000)}</td>
                                  <td>${obj.price.unit_amount / 100}</td>
                                  <td>Approved</td>
                                  <td>
                                    <button>View</button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="payment-tab"
                      role="tabpanel"
                      aria-labelledby="payment-nav"
                    >
                      <h4>Payment Method</h4>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        In condimentum quam ac mi viverra dictum. In efficitur
                        ipsum diam, at dignissim lorem tempor in. Vivamus tempor
                        hendrerit finibus. Nulla tristique viverra nisl, sit
                        amet bibendum ante suscipit non. Praesent in faucibus
                        tellus, sed gravida lacus. Vivamus eu diam eros. Aliquam
                        et sapien eget arcu rhoncus scelerisque.
                      </p>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="address-tab"
                      role="tabpanel"
                      aria-labelledby="address-nav"
                    >
                      <h4>Address</h4>
                      <div className="row">
                        <div className="col-md-6">
                          <h5>Payment Address</h5>
                          <p>123 Payment Street, Los Angeles, CA</p>
                          <p>Mobile: 012-345-6789</p>
                          <button>Edit Address</button>
                        </div>
                        <div className="col-md-6">
                          <h5>Shipping Address</h5>
                          <p>123 Shipping Street, Los Angeles, CA</p>
                          <p>Mobile: 012-345-6789</p>
                          <button>Edit Address</button>
                        </div>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="account-tab"
                      role="tabpanel"
                      aria-labelledby="account-nav"
                    >
                      <h4>Account Details</h4>
                      <div className="row">
                        <div className="col-md-6">
                          <input type="text" placeholder="First Name" />
                        </div>
                        <div className="col-md-6">
                          <input type="text" placeholder="Last Name" />
                        </div>
                        <div className="col-md-6">
                          <input type="text" placeholder="Mobile" />
                        </div>
                        <div className="col-md-6">
                          <input type="text" placeholder="Email" />
                        </div>
                        <div className="col-md-12">
                          <input type="text" placeholder="Address" />
                        </div>
                        <div className="col-md-12">
                          <button>Update Account</button>
                          <br />
                          <br />
                        </div>
                      </div>
                      <h4>Password change</h4>
                      <div className="row">
                        <div className="col-md-12">
                          <input
                            type="password"
                            placeholder="Current Password"
                          />
                        </div>
                        <div className="col-md-6">
                          <input type="text" placeholder="New Password" />
                        </div>
                        <div className="col-md-6">
                          <input type="text" placeholder="Confirm Password" />
                        </div>
                        <div className="col-md-12">
                          <button>Save Changes</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* My Account End */}
        </div>
      )}
    </>
  );
};

export default MyAccount;

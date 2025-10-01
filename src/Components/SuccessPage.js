import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function getdate(obj) {
  var date = new Date(obj);
  var dateString = date.toGMTString();
  return dateString;
}

const SuccessPage = () => {
  const stripe = require("stripe")(
    "sk_test_51PmsfFFoN3UtxkOD2nmADxM5HiPumJsnCnOrdZrJ3Hu2uCmJ9JSSZbVylp67YLXmN4nbki2ziNQU07R7VXiyZuNk004a75Xa84"
  );

  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const token = query.get("session_id");

  if (token != null) {
    localStorage.setItem("sessionId", token);
  }

  const [OrdersList, setOrdersList] = useState([]);

  const get_session_data = async () => {
    // const session =  await stripe.checkout.sessions.retrieve(token);
    const lineItems = await stripe.checkout.sessions.listLineItems(
      `${localStorage.getItem("sessionId")}`
    );
    console.log(lineItems);
    setOrdersList(lineItems.data);
  };
  useEffect(() => {
    if (token == null || token == undefined) {
      navigate("/");
    } else {
      get_session_data();
    }
  }, []);

  console.log(localStorage.getItem("sessionId"));

  return (
    <div className="container" style={{ textAlign: "center" }}>
      {OrdersList.length > 0 && (
        <>
          <h3 className="alert alert-success mt-4"> Payment Successful</h3>
          <div className="mb-5 content mt-0">
            <svg width="400" height="400">
              <circle
                fill="none"
                stroke="#68E534"
                stroke-width="20"
                cx="200"
                cy="200"
                r="190"
                strokeLinecap="round"
                transform="rotate(-90 200 200)"
                className="circle"
              />
              <polyline
                fill="none"
                stroke="#68E534"
                points="88,214 173,284 304,138"
                strokeWidth="24"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="tick"
              />
            </svg>
          </div>

          <button
            className="btn btn-primary btn-block mb-5"
            onClick={() => {
              navigate("/productsList");
            }}
          >
            Shop more
          </button>

          <h4 className="bg-success text-white p-2 mb-0 ">Order Details</h4>
          <table className="table table-success table-bordered ">
            <thead className="thead">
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
              {OrdersList.map((obj) => (
                <tr>
                  <td>{OrdersList.indexOf(obj) + 1}</td>
                  <td>{obj.description}</td>
                  <td>{getdate(obj.price.created * 1000)}</td>
                  <td>${obj.price.unit_amount / 100}</td>
                  <td></td>
                  <td>
                    <button
                      className="btn bg-success"
                      onClick={() => {
                        navigate("/searchProducts", {
                          state: { key: obj.description },
                        });
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default SuccessPage;

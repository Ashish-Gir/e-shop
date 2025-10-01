import React from "react";
import { useState, useEffect, } from "react";
import { Link, useLocation, useParams } from "react-router-dom";


const Category = () => {
  const {cn} =useParams()
  const [CurrentCategoryProducts, setCurrentCategoryProducts] = useState([]);
  const [categories, setcategories] = useState([]);
  const [skipCount, setskipCount] = useState(0);
  const [sort, setsort] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${cn}?limit=10&skip=${skipCount}&${sort}`)
    .then(res => res.json())
    .then((obj)=>{
      if (obj.products.length >0 ) {
        setCurrentCategoryProducts(obj.products)
      }
    });
  }, [cn,skipCount,sort]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((obj) => {
        setcategories(obj);
      });
  }, []);

  console.log(CurrentCategoryProducts);

  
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
              {/* <li className="breadcrumb-item"><Link to={"/productsList"}>Products</Link></li> */}
              <li className="breadcrumb-item active">Category / {cn}</li>
            </ul>
          </div>
        </div>
        {/* Breadcrumb End */}

        {/* Product List Start */}
        <div className="product-view">
          <div className="container">
            <div className="row">
              <div className="col-md-9">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="row">
                      <div className="col-md-8">
                        <div className="product-search">
                          <input type="email" defaultValue="Search" />
                          <button>
                            <i className="fa fa-search" />
                          </button>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="product-short">
                          <div className="dropdown">
                            <a
                              href="#"
                              className="dropdown-toggle"
                              data-toggle="dropdown"
                            >
                              Product short by
                            </a>
                            <div className="dropdown-menu dropdown-menu-right">
                              <a  className="dropdown-item" onClick={()=>{setsort("")}} style={{cursor:"pointer"}}>
                                Reset
                              </a>
                              <a  className="dropdown-item" onClick={()=>{setsort("sortBy=price&order=asc")}} style={{cursor:"pointer"}} >
                                Price Low to high
                              </a>
                              <a className="dropdown-item" onClick={()=>{setsort("sortBy=price&order=desc")}} style={{cursor:"pointer"}}>
                              Price High to Low
                              </a>
                              <a  className="dropdown-item" onClick={()=>{setsort("sortBy=title&order=asc")}} style={{cursor:"pointer"}}>
                                Name Ascending
                              </a>
                              <a  className="dropdown-item" onClick={()=>{setsort("sortBy=title&order=desc")}} style={{cursor:"pointer"}}>
                                Name Descending
                              </a>
                             
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* {products.length==0 &&  <h1>Loading....</h1>} */}
                  
                  {CurrentCategoryProducts.map((obj)=>(
              <div className="col-lg-4">
              <div className="product-item">
                <div className="product-image">
                  <Link to={`/productDetails/${obj.id}`}>
                    <img src={obj.thumbnail} alt="Product Image" />
                  </Link>
                  <div className="product-action">
                    <a href="#"><i className="fa fa-cart-plus" /></a>
                    <a href="#"><i className="fa fa-heart" /></a>
                    <a href="#"><i className="fa fa-search" /></a>
                  </div>
                </div>
                <div className="product-content">
                  <div className="title"><a href="#">{obj.title}</a></div>
                  <div className="ratting">
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                  </div>
                  <div className="price">
                            $
                            {Math.floor(
                              obj.price -
                                obj.price * (0.01 * obj.discountPercentage)
                            )}
                            <span>${obj.price}</span>
                            <p style={{ color: "red", fontSize: "12px" }}>
                              {obj.discountPercentage}%off
                            </p>
                          </div>
                </div>
              </div>
            </div>
                   ))}



                </div>
                {CurrentCategoryProducts.length >0 && 
                <div className="col-lg-12">
                   <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-center">
                      <li
                        className="page-item "
                        onClick={() => {
                          if (skipCount > 0) {
                            setskipCount(skipCount - 10);
                          }
                        }}
                      >
                        <a className="page-link" tabIndex={-1}>
                          Previous
                        </a>
                      </li>
                      <li
                        className={`page-item ${
                          skipCount <= 0 ? "active" : ""
                        }`}
                      >
                        <a
                          className="page-link"
                          onClick={() => {
                            setskipCount(0);
                          }}
                        >
                          1
                        </a>
                      </li>
                      <li
                        className={`page-item ${
                          skipCount == 10 ? "active" : ""
                        }`}
                      >
                        <a
                          className="page-link"
                          onClick={() => {
                            setskipCount(10);
                          }}
                        >
                          2
                        </a>
                      </li>
                      <li
                        className={`page-item ${
                          skipCount == 20 ? "active" : ""
                        }`}
                      >
                        <a
                          className="page-link"
                          onClick={() => {
                            setskipCount(20);
                          }}
                        >
                          3
                        </a>
                      </li>

                      <li className="page-item">
                        <a
                          className="page-link"
                          onClick={() => {
                            setskipCount(skipCount + 10);
                          }}
                        >
                          Next
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
                }
              </div>
              <div className="col-md-3">
                <div className="sidebar-widget category">
                  <h2 className="title">Category</h2>
                  <ul>
                    {categories.map((obj)=>(

              <li><Link to={`/category/${obj.slug}`}>{obj.name}</Link>
              </li>
              ))}
                  </ul>
                </div>
                <div className="sidebar-widget image">
                  <h2 className="title">Featured Product</h2>
                  <a href="#">
                    <img src="img/category-1.jpg" alt="Image" />
                  </a>
                </div>
                <div className="sidebar-widget brands">
                  <h2 className="title">Our Brands</h2>
                  <ul>
                    <li>
                      <a href="#">Nulla </a>
                      <span>(45)</span>
                    </li>
                    <li>
                      <a href="#">Curabitur </a>
                      <span>(34)</span>
                    </li>
                    <li>
                      <a href="#">Nunc </a>
                      <span>(67)</span>
                    </li>
                    <li>
                      <a href="#">Ullamcorper</a>
                      <span>(74)</span>
                    </li>
                    <li>
                      <a href="#">Fusce </a>
                      <span>(89)</span>
                    </li>
                    <li>
                      <a href="#">Sagittis</a>
                      <span>(28)</span>
                    </li>
                  </ul>
                </div>
                <div className="sidebar-widget tag">
                  <h2 className="title">Tags Cloud</h2>
                  <a href="#">Lorem ipsum</a>
                  <a href="#">Vivamus</a>
                  <a href="#">Phasellus</a>
                  <a href="#">pulvinar</a>
                  <a href="#">Curabitur</a>
                  <a href="#">Fusce</a>
                  <a href="#">Sem quis</a>
                  <a href="#">Mollis metus</a>
                  <a href="#">Sit amet</a>
                  <a href="#">Vel posuere</a>
                  <a href="#">orci luctus</a>
                  <a href="#">Nam lorem</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Product List End */}
      </div>
    </>
  );
};

export default Category;

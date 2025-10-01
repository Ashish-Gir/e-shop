import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const SearchProducts = () => {
    let location = useLocation()
    
    const [products, setproducts] = useState([]);
    const [categories, setcategories] = useState([]);

    
    useEffect(() => {
      if(location.state.key !=null || location.state.key !=undefined){
      }
        fetch(`https://dummyjson.com/products/search?q=${location.state.key}`)
    .then(res => res.json())
    .then((obj)=>{setproducts(obj.products)
    });
    }, [location.state.key]);
    
    useEffect(() => {
      fetch('https://dummyjson.com/products/categories')
    .then(res => res.json())
    .then((obj)=>{setcategories(obj)});
    }, []);
      

  return (
  <>
  
  <div>
  {/* Breadcrumb Start */}
  <div className="breadcrumb-wrap">
    <div className="container">
      <ul className="breadcrumb">
        <li className="breadcrumb-item"><Link to={"/"}>Home</Link></li>
        {/* <li className="breadcrumb-item"><Link to={"/productsList"}>Products</Link></li> */}
        <li className="breadcrumb-item active">Search list</li>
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
                    <button><i className="fa fa-search" /></button>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="product-short">
                    <div className="dropdown">
                      <a href="#" className="dropdown-toggle" data-toggle="dropdown">Product short by</a>
                      <div className="dropdown-menu dropdown-menu-right">
                        <a href="#" className="dropdown-item">Newest</a>
                        <a href="#" className="dropdown-item">Popular</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>


           {products.length==0 &&  <h1>Loading....</h1>}
           
{products.map((obj)=>(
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
                  <div className="price">${Math.floor(obj.price-obj.price*(0.01*obj.discountPercentage))}<span>${obj.price}</span><p style={{color:'red',fontSize:'12px'}}>{obj.discountPercentage}%off</p></div>
                </div>
              </div>
            </div>




))}




          </div>



          
          <div className="col-lg-12">
            <nav aria-label="Page navigation example">
              <ul className="pagination justify-content-center">
                <li className="page-item disabled">
                  <a className="page-link" href="#" tabIndex={-1}>Previous</a>
                </li>
                <li className="page-item active"><a className="page-link" href="#">1</a></li>
                <li className="page-item"><a className="page-link" href="#">2</a></li>
                <li className="page-item"><a className="page-link" href="#">3</a></li>
                <li className="page-item">
                  <a className="page-link" href="#">Next</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="col-md-3">
          <div className="sidebar-widget category">
            <h2 className="title">Category</h2>
            <ul>
              {categories.map((obj)=>(

              <li><a href="#">{obj.name}</a>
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
              <li><a href="#">Nulla </a><span>(45)</span></li>
              <li><a href="#">Curabitur </a><span>(34)</span></li>
              <li><a href="#">Nunc </a><span>(67)</span></li>
              <li><a href="#">Ullamcorper</a><span>(74)</span></li>
              <li><a href="#">Fusce </a><span>(89)</span></li>
              <li><a href="#">Sagittis</a><span>(28)</span></li>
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
  )
}

export default SearchProducts

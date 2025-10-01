import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import Header from './Components/Header';
import Home from './Components/Home';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductsList from './Components/ProductList'
import ProductDetails from './Components/ProductDetails'
import Contact from './Components/Contact'
import Cart from './Components/Cart'
import Login from './Components/Login'
import MyAccount from './Components/MyAccount'
import WishList from './Components/WishList'
import CheckOut from './Components/CheckOut'
import Footer from './Components/Footer';
import Category from './Components/Category';
import MultiUserData from './Components/MultiUserData';
import SingleUsrData from './Components/SingleUserData';
import SearchProducts from './Components/SearchProducts';
import SuccessPage from './Components/SuccessPage';
import FailedPage from './Components/FailedPage';
import TestCors from './Components/TestCors';
import Test from './Components/Test';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Header/>}>
          <Route index element={<Home />} />
          <Route path="/productsList" element={<ProductsList/>} />
          <Route path="/productDetails/:id" element={<ProductDetails/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/myAccount" element={<MyAccount/>} />
          <Route path="/wishList" element={<WishList/>} />
          <Route path="/CheckOut" element={<CheckOut/>} />
          <Route path="/multiUserData" element={<MultiUserData/>} />
          <Route path="/singleUserData/:id" element={<SingleUsrData/>} />
          <Route path="/searchProducts" element={<SearchProducts/>} />
          <Route path="/category/:cn" element={<Category/>} />
          <Route path="/success" element={<SuccessPage/>} />
          <Route path="/failed" element={<FailedPage/>} />
          <Route path="/textCors" element={<TestCors/>} />
          <Route path="/test" element={<Test/>} />

          
        </Route>
    
      </Routes>
          <Footer/>

    </BrowserRouter>
  
  </>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

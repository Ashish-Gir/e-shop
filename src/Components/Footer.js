import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <div>
  {/* Footer Start */}
  <div className="footer">
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-3 col-md-6">
          <div className="footer-widget">
            <h1>E Shop</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sollicitudin rutrum massa. Suspendisse sollicitudin rutrum massa. Vestibulum porttitor, metus sed pretium elementum, nisi nibh sodales quam, non lobortis neque felis id mauris.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="footer-widget">
            <h3 className="title">Useful Pages</h3>
            <ul>
              <li><Link to={"/productsList"}>Product</Link></li>
              <li><Link to={"/cart"}>Cart</Link></li>
              <li><Link to={"/checkOut"}>Checkout</Link></li>
              <li><Link to={"/login"}>Login &amp; Register</Link></li>
              <li><Link to={"/myAccount"}>My Account</Link></li>
            </ul>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="footer-widget">
            <h3 className="title">Quick Links</h3>
            <ul>
            <li><Link to={"/productsList"}>Product</Link></li>
              <li><Link to={"/cart"}>Cart</Link></li>
              <li><Link to={"/checkOut"}>Checkout</Link></li>
              <li><Link to={"/login"}>Login &amp; Register</Link></li>
              <li><Link to={"/myAccount"}>My Account</Link></li>
              <li><Link to={"/wishList"}>WishList</Link></li>
            </ul>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="footer-widget">
            <h3 className="title">Get in Touch</h3>
            <div className="contact-info">
              <p><i className="fa fa-map-marker" />123 E Shop, Los Angeles, CA, USA</p>
              <p><i className="fa fa-envelope" />email@example.com</p>
              <p><i className="fa fa-phone" />+123-456-7890</p>
              <div className="social">
                <Link href><i className="fa fa-twitter" /></Link>
                <Link href><i className="fa fa-facebook" /></Link>
                <Link href><i className="fa fa-linkedin" /></Link>
                <Link href><i className="fa fa-instagram" /></Link>
                <Link href><i className="fa fa-youtube" /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row payment">
        <div className="col-md-6">
          <div className="payment-method">
            <p>We Accept:</p>
            <img src="img/payment-method.png" alt="Payment Method" />
          </div>
        </div>
        <div className="col-md-6">
          <div className="payment-security">
            <p>Secured By:</p>
            <img src="img/godaddy.svg" alt="Payment Security" />
            <img src="img/norton.svg" alt="Payment Security" />
            <img src="img/ssl.svg" alt="Payment Security" />
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Footer End */}
  {/* Footer Bottom Start */}
  <div className="footer-bottom">
    <div className="container">
      <div className="row">
        <div className="col-md-6 copyright">
          <p>Copyright © <Link href="https://htmlcodex.com">HTML Codex</Link>. All Rights Reserved</p>
        </div>
        <div className="col-md-6 template-by">
          <p>Template By <Link href="https://htmlcodex.com">HTML Codex</Link></p>
        </div>
      </div>
    </div>
  </div>
  {/* Footer Bottom End */}
</div>

    </>
  )
}

export default Footer

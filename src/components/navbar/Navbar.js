import React from 'react'
import styles from '../../styles/Navbar.module.css'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, removeAll } from '../../redux/features/cart/cartSlice';

const Navbar = () => {
  const router = useRouter();
  const pathname = router.pathname;
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemoveAll = () => dispatch(removeAll());
  const handleRemoveItem = (idx) => dispatch(removeFromCart(idx));

  return (
    <>
      <nav className={`navbar navbar-expand-lg bg-body-secondary position-sticky top-0 w-100 ${styles.navbar}`}>
        <div className={`container-fluid ${styles.offcanvas_open}`}>
          <a className={`navbar-brand ${styles.navbar_brand}`} href="/">Thenga Cart</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className={`nav-link nav_link ${pathname === '/' ? styles.active : ""}`} aria-current="page" href="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link nav_link ${pathname === '/products' ? styles.active : ""}`} href="/products">Products</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link nav_link ${pathname === '/about' ? styles.active : ""}`} href="/about" aria-disabled="true">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link nav_link ${pathname === '/contact' ? styles.active : ""}`} href="/contact" aria-disabled="true">Contact Us</Link>
              </li>
            </ul>
            <div className={`position-relative d-inline-block ${styles.cart_icon}`}>
              {/* Offcanvas trigger button */}
              <button
                className="btn p-0 border-0 bg-transparent"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#cartOffcanvas"
                aria-controls="cartOffcanvas"
                style={{ position: "relative" }}
              >
                <i className={`bi bi-cart ${styles.cart_icon}`} ></i>
                <span className={`position-absolute translate-middle badge rounded-pill bg-danger ${styles.cart_count}`}>
                  {cart.length} 
                </span>
              </button>
            </div>
             <Link className={pathname === '/login' ? styles.active : ""} href="/login" aria-disabled="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className={`bi bi-person-circle ${styles.log_in}`} viewBox="0 0 16 16">
              <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
              <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/>
            </svg>
            </Link>
          </div>
        </div>
      </nav>

      {/* Bootstrap Offcanvas for Cart */}
      <div
        className={`offcanvas offcanvas-end ${styles.offcanvas}`}
        tabIndex="-1"
        id="cartOffcanvas"
        aria-labelledby="cartOffcanvasLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="cartOffcanvasLabel">
            Your Cart
          </h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          {cart.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            <>
              <div className="d-flex justify-content-end mb-3">
                <button
                  onClick={handleRemoveAll}
                  className="btn btn-danger"
                >
                  Remove All Items
                </button>
              </div>
              <ul className="list-group">
                {cart.map((item, idx) => (
                  <li
                    key={idx}
                    className="list-group-item d-flex align-items-center justify-content-between"
                  >
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={50}
                        height={50}
                        style={{ objectFit: "contain", marginRight: "1em" }}
                      />
                      <div>
                        <div>{item.title}</div>
                        <div className="text-muted">${item.price}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(idx)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </>
  )
}

 export default Navbar
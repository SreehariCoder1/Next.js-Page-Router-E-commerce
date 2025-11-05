import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/features/cart/cartSlice';
import { fetchProductById } from '../../redux/features/products/productsThunks';
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import styles from "../../styles/ProductDetail.module.css";


const ProductDetail = ({ id, onNotFound }) => {
  const [addedMsg, setAddedMsg] = useState("");
  const dispatch = useDispatch();

  const { currentProduct: product, detailLoading, detailError } = useSelector((state) => state.products);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (detailError && onNotFound) {
      onNotFound();
    }
  }, [detailError, onNotFound]);

  const handleAddToCart = () => {
     if (!product) return;
     dispatch(addToCart(product));
    setAddedMsg(`"${product.title}" added to cart!`);
    setTimeout(() => setAddedMsg(""), 5000);
  };

  if (detailLoading) return <p>Loading...</p>;

  if (!product) return null;

  return (
    <div>
      <Navbar />
      <main className={styles.main_container}>
        <div className={styles.detail_cart}>
          <div className={styles.upper_section}>
            <div className={styles.sub_upper_section}>
              <h2>{product.title}</h2>
              <img src={product.image} className={styles.product_image} alt={product.title} />
            </div>
          </div>
          <p>{product.description}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Rating:</strong> {product.rating.rate} ⭐({product.rating.count})</p>
          <div style={{ display: "flex", gap: "1em", marginTop: "1em" }}>
            <button className={styles.first_btn} onClick={handleAddToCart}>
              Add to cart
            </button>
            <button className={styles.second_btn}>
              Buy now
            </button>
          </div>
          {addedMsg && (
            <div className={styles.added_message}>{addedMsg}</div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
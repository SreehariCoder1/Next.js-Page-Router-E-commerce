import React, { useEffect, useState } from "react";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { ropeImage } from "../../assets/images/images";
import styles from "../../styles/ProductList.module.css";
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsByCategory } from "../../redux/features/products/productsThunks";
import { addToCart } from '../../redux/features/cart/cartSlice';
import Image from "next/image";

const ProductList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [addedMsg, setAddedMsg] = useState(""); 
  const dispatch = useDispatch();
  const router = useRouter();
  const { electronics, jewelery, mens, womens, loading, error } = useSelector((state) => state.products);

useEffect(() => {
  dispatch(fetchProductsByCategory('electronics'));
  dispatch(fetchProductsByCategory('jewelery'));
  dispatch(fetchProductsByCategory("men's clothing"));
  dispatch(fetchProductsByCategory("women's clothing"));
}, [dispatch]);

  const filterProducts = (products) =>
    products.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setAddedMsg(`"${product.title}" added to cart!`);
    setTimeout(() => setAddedMsg(""), 5000);
  };

  const renderProductCards = (products) => (
    <div className={styles.cards}>
      {products.length > 0 ? (
        products.map((card) => (
          <div key={card.id} className={styles.card} >
            <img src={card.image} className={styles.product_image} onClick={() => router.push(`/products/${card.id}`)} alt={card.title} />
            <div className={styles.card_body}>
              <div>
                <h3 className={styles.card_title}>{card.title}</h3>
                <span>
                  {card.rating.rate} ⭐({card.rating.count})
                </span>
                <div className={styles.price}>
                  <span className={styles.price_amount}>${card.price}</span>
                  <span className={styles.card_category}>{card.category}</span>
                </div>
              </div>
              <div className={styles.btn_container}>
                <button
                  className={styles.first_btn}
                  onClick={() => handleAddToCart(card)}
                >
                  Add to cart
                </button>
                <button className={styles.second_btn}>
                  <span className={styles.second_btn_link}>
                    Buy now
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );

  return (
    <div>
      <Navbar />
      <div className={styles.search_bar_container}>
        <Image src={ropeImage} width={30} height={100} className={styles.rope_image} alt="Decorative Rope" />
        <div className={styles.search_bar}>
          <input
            type="text"
            className={styles.search_input}
            placeholder="Search for products, brands and more"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className={styles.search_btn}>Search</button>
        </div>
      </div>
      {addedMsg && (
        <div className={styles.added_message}>
          {addedMsg}
        </div>
      )}
      <main>
   <h2 className={styles.heading}>Electronics</h2>
{loading ? (
  <div className={styles.loader_container}>
    <div className={styles.loader}></div>
    <p>Loading products...</p>
  </div>
) : error ? (
  <p>Error: {error}</p>
) : (
  renderProductCards(filterProducts(electronics))
)}

        <h2 className={styles.heading}>Jewelery Products</h2>
        {loading ? (
          <div className={styles.loader_container}>
            <div className={styles.loader}></div>
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (
          renderProductCards(filterProducts(jewelery))
        )}

        <h2 className={styles.heading}>Men's Clothing</h2>
        {loading ? (
          <div className={styles.loader_container}>
            <div className={styles.loader}></div>
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (
          renderProductCards(filterProducts(mens))
        )}

        <h2 className={styles.heading}>Women's Clothing</h2>
        {loading ? (
          <div className={styles.loader_container}>
            <div className={styles.loader}></div>
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <p>Error: {error}</p>
        ) : (
          renderProductCards(filterProducts(womens))
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductList;
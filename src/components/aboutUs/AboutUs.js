import React from 'react'
import Navbar from '../navbar/Navbar'
import Footer from '../footer/Footer'
import styles from '../../styles/AboutUs.module.css'

const AboutUs = () => {
  return (
    <div className={styles.main_container}>
        <Navbar />
        <div className={styles.content}>
        <p> Welcome to <strong>Thenga Cart</strong> – your one-stop destination for
        everything you need. From daily essentials to premium products, we make
        shopping easy, reliable, and enjoyable.</p>
        <p>
            Our mission is simple: <em>to bring quality and affordability together</em>.
        With thousands of products at your fingertips, you can shop smarter and
        faster than ever before.
        </p>
        <p>
            Thank you for choosing Thenga Cart. We’re here to make your shopping
        experience smooth and satisfying!
        </p>
        </div>
        <Footer />
    </div>
  )
}

export default AboutUs
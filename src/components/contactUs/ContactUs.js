import React from 'react'
import styles from '../../styles/ContactUs.module.css'
import Navbar from '../navbar/Navbar'
import Footer from '../footer/Footer'

const ContactUs = () => {
  return (
    <div>
        <Navbar />
    <div className={styles.main_container}>
        <div className={styles.content}>
        <h1>Contact Us</h1>
        <span>Email: support@thengacart.com</span>
<span>Phone: +1 (234) 567-8901</span>
<span>Location: Kerala, India</span>
<span className={styles.contact_message}>Got something on your mind? We’d love to hear it.</span>
</div>
    </div>
    <Footer />
    </div>
  )
}

export default ContactUs
import React from 'react'
import Navbar from '../navbar/Navbar'
import Styles from '../../styles/Home.module.css'
import Carousel from '../carousel/Carousel'
import Offers from '../offers/Offers'
import Footer from '../footer/Footer'
import Image from "next/image";
import { adBanner, adBannerTwo } from '../../assets/images/images'

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className={Styles.hero_image_div}>
         <div className={Styles.hero_content}>
    <h1>Everything You Need, All in One Place</h1>
    <p>Shop smarter with thousands of products at your fingertips.</p>
    <button><a href='/products' className={Styles.get_started_link}>Get Started</a></button>
  </div>
      </div>
      <Carousel />
      <Offers />
      <div className={Styles.ad_banner_div}>
  <Image src={adBanner}  width={1200} height={300} alt="Ad Banner" className={Styles.ad_banner} />
  <Image src={adBannerTwo}  width={1200} height={300} alt="Ad Banner Two" className={Styles.ad_banner_two} />
</div>
      <Footer />
    </div>
  )
}

export default Home



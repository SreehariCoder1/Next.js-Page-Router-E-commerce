
import { notFoundImage } from '../../assets/images/not_found.jpeg'
import styles from '../../styles/NotFound.module.css'

const NotFound = () => {
  return (
    <div className={styles.image_container}>
        <img src={notFoundImage} className={styles.notfound_image} alt='Not Found' />
    </div>
  )
}

export default NotFound
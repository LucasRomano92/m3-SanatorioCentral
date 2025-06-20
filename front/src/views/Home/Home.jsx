import Navbar from "../../components/Navbar/Navbar"
import styles from "./Home.module.css"
import homeImage from '../../assets/img/consultorio-medico.jpg'
function Home () {
    return (
        <>
        <Navbar />
        <main className={styles.homeContainer}>
        <h2 >MEEEEMEEE DEJA JODEME ESTA E MI PAGINITA</h2>
        <p>
               loren ipsu
        </p>
<img src={homeImage} alt="imagen consultorio" />


        </main>

        </>
    );
}

export default Home;
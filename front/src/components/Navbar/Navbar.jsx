import React from "react";
import styles from "./Navbar.module.css"
function Navbar() {
    return (
   
    <header className={styles.header}>
    <h2 className={styles.header}>Navbar</h2>
    <nav>
        <ul className={styles.navLinks}>
            <li><a href="">Home</a></li>
            <li><a href="">Turnos</a></li>
            <li><a href="">Register</a></li>
            <li><a href="">Login</a></li>
        
        </ul> 
    </nav>
   </header>
    )
}
export default Navbar;
import {useEffect} from "react";
import Navbar from '../Navbar/Navbar'
import './style.css'
import logo from '../../assets/logo.svg'
import pkg from '../../../package.json'

export const Header = () => {
    // Sticky Menu Area
    useEffect(() => {
        window.addEventListener('scroll', isSticky);
        return () => {
            window.removeEventListener('scroll', isSticky);
        };
    });

    /* Method that will fix header after a specific scrollable */
    const isSticky = (e) => {
        const header = document.querySelector('.kwg-header');
        const scrollTop = window.scrollY;
        scrollTop >= 80 ? header.classList.add('is-sticky') : header.classList.remove('is-sticky');
    };

    return (
        <header className='kwg-header'>
            <div className='container'>
                <div className='logo'>
                    <img src={logo} alt={pkg.name}/>
                </div>

                <Navbar></Navbar>

                <div className='btn-right'>
                    <a href='#contact' className='btn btn-primary'>Contact Us</a>
                </div>
            </div>
        </header>
    )
}

export default Header;
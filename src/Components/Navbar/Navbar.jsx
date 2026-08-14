// import { NavLink } from "react-router-dom";
import { useState } from "react";
import './style.css'

const Navbar = () => {
    const [mobileMenuActive, setMobileMenuActive] = useState(false)

    const toggleMobileMenu = () => {
        setMobileMenuActive(!mobileMenuActive)
    };

    const closeMobileMenu = () => {
        setMobileMenuActive(false)
    }

    const menuItems = [
        {mid: 1, label: 'Services', link: '#services'},
        {mid: 2, label: 'Geographies', link: '#geographies'},
        {mid: 3, label: 'Team', link: '#team'},
        {mid: 4, label: 'Insights', link: '#insights'}
    ]

    return (
        <div className={` ${mobileMenuActive ? 'kwg-mobile-nav-open' : ''}`}>
            <nav>
                <ul>
                    {
                        menuItems.map((menuList) => (
                                <li key={menuList.mid}><a onClick={closeMobileMenu} href={menuList.link}>{menuList.label}</a></li>
                            )
                        )
                    }
                </ul>
            </nav>

            <div onClick={toggleMobileMenu} className="kwg-menu-toggle">
                <div id="bar1" className="bar"></div>
                <div id="bar2" className="bar"></div>
                <div id="bar3" className="bar"></div>
            </div>
        </div>
    )
}

export default Navbar;
// import React from "react";
import React, { useState } from "react";
import './styles/Header.scss'
import CloseIcon from '@mui/icons-material/Close';
import {Link} from 'react-router-dom'
import { MenuBookOutlined } from "@mui/icons-material";
const Header = ( ) =>{

    const [active, setActive] = useState(false);

    const showMenu = ()=>{
        setActive(!active)
    }


    return(
        <div className="header">
            <div className="header__logo">
                <h1>WELCOME</h1>
            </div>
            <nav>
                <ul>
                    <div className="closed">
                        <CloseIcon className="close" onClick={showMenu} />

                    </div>
                    <li>
                        <Link to = "/">Home</Link>
                    </li>
                    <li>
                        <Link to = "/">About</Link>
                    </li>
                    <li>
                        <Link to = "/">Portfolio</Link>
                    </li>
                    <li>
                        <Link to = "/">Blogs</Link>
                    </li>
                    <li>
                        <Link to = "/">Contact</Link>
                    </li>
                </ul>
            </nav>

            <div className="changer">
                <MenuBookOutlined className="menu" onClick= {showMenu}></MenuBookOutlined>
            </div>

        </div>
    )
}

export default Header

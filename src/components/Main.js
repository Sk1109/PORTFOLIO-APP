import React from 'react'
import './styles/Main.scss'
import { LinkedIn, Twitter, Instagram, Facebook } from '@mui/icons-material';
import pf from './assets/profilepic.jpeg'

const Main =()=>{
    return(
        <div className='main'>
            <div className="main__container">
                
                <div className="main__content">
                    
                    <div className="text">
                       
                        <p>Hello Everyone!</p>
                       
                        <h1>I am Sourabh</h1>
                       
                        <p>FullStack Developer </p>
                       
                        <div className="icons">
                             <Twitter className="icon" />
                             <Instagram className="icon" />
                             <Facebook className="icon" />
                             <LinkedIn className="icon" />
                        </div>

                            <div className="buttons">
                                <button>See Me</button>
                                <button>Hire Me</button>
                            </div>


                    </div>

                </div>

                <div className="main__img">
                    <img src={pf} alt="" />
                </div>

            </div>

        </div>
    )
    }

export default Main;

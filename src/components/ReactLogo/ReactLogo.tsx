import React from 'react';

import './reactlogo.scss'
import logo from '../../assets/logo.svg';

export const ReactLogo = () => {
    return(
        <div className="reactlogo">

            <img className="reactlogo__img" src={logo} alt="logo" />
            
        </div>
    )
}
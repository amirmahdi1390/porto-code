import React from 'react';
import { Link } from 'react-router-dom';



function MenuHam() {
    return (
        <div className="menu-wrap">
        <input type="checkbox" className="toggler" />
        <div className="hamburger"><div></div></div>
        <div className="menu">
          <div>
            <div>
              <ul>
              <li><Link to={`/`}>Home</Link></li>
              <li><Link to={`/programmerSite/4`}>About me</Link></li>
                <li><Link to={`/programmerForm`}>Join Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
}

export default MenuHam;
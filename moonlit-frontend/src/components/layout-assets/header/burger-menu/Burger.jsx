import {use, useState} from 'react';
import {Link, useNavigate} from 'react-router';
import {ReusableButton} from '../../index';
import { DataContext } from '../../../../context/DataContext.jsx';
import './burger.css'

export default function BurgerMenu({handleLoginPageRedirect, handleLogoutRequest}){
    const {userAccess} = use(DataContext);
    const [hamburgerMenu, setHamburgerMenu] = useState(false);

    const handleClick = () => {
        setHamburgerMenu(!hamburgerMenu);
    };

    

    return(
        <div className="menu-container">
            <div className="menu-button">
                <ReusableButton onClick={handleClick} text={"☰"} ariaLabel={"Drop down navigation menu."} style={{fontSize: "xx-large"}} />
            </div>
            <ul className="menu-links" style={{display: hamburgerMenu ? 'block' : 'none'}} >
                <li>{userAccess 
                ? <ReusableButton onClick={handleLogoutRequest} text={"Logout"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> 
                : <ReusableButton onClick={handleLoginPageRedirect} text={"Login"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/>
                }</li>
                <li><Link to="./copingskills">Coping Skills</Link></li>
                <li>{userAccess ? <Link to="./userprofile">User</Link> : ''}</li>
                <li><Link to="./about">About</Link></li>
                <li><Link to="./contact">Contact</Link></li>
            </ul>
        </div>
    )
}




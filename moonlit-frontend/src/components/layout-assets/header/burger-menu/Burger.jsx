import {use, useState} from 'react';
import {Link, useNavigate} from 'react-router';
import ReusableButton from '../../ReusableButton.jsx'
import { DataContext } from '../../../../context/DataContext.jsx';
import './burger.css'

export default function BurgerMenu(){
    const {userAccess, setUserAccess} = use(DataContext);
    const [hamburgerMenu, setHamburgerMenu] = useState(false);

    const toHome = useNavigate();
    const handleSignedOutRedirect = () => {
        toHome('/home');
    };

    const handleClick = () => {
        setHamburgerMenu(!hamburgerMenu);
    };

    const handleLogoutRequest = () => {
        setUserAccess(false);
        handleSignedOutRedirect();
    }

    

    return(
        <div className="menu-container">
            <div className="menu-button">
                <ReusableButton onClick={handleClick} text={"☰"} style={{fontSize: "xx-large"}} />
            </div>
            <ul className="menu-links" style={{display: hamburgerMenu ? 'block' : 'none'}} >
                <li>{userAccess 
                ? <ReusableButton onClick={handleLogoutRequest} text={"Logout"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> 
                : <button><Link to="./pseudo-user-auth/userloginpage">Login</Link></button>}</li>
                <li><Link to="./copingskills">Coping Skills</Link></li>
                <li>{userAccess ? <Link to="./userlibrary">User Library</Link> : ''}</li>
                <li><Link to="./about">About</Link></li>
                <li><Link to="./contact">Contact</Link></li>
            </ul>
        </div>
    )
}




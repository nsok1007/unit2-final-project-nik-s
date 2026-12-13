import {use} from 'react';
import {NavLink, useNavigate} from 'react-router';
import {ReusableButton, Burger} from '../index';
import '../header/header.css';
import { DataContext } from '../../../context/DataContext';

export default function Header() { 
    const {userAccess, setUserAccess} = use(DataContext);

    const toHome = useNavigate();
    const handleSignedOutRedirect = () => {
        toHome('/home');
    };

    const handleLogoutRequest = () => {
        setUserAccess(false);
        handleSignedOutRedirect();
    }

    return(
        <div className="header">
            <nav className="nav-bar">
                <div className="nav-default">
                    <NavLink to="./home"><h1>MoonLit</h1></NavLink>
                </div>
                <div className="nav-burger">
                    <NavLink to="./copingskills">Coping Skills</NavLink>
                    <NavLink to="./about">About</NavLink> 
                    <NavLink to="./contact">Contact</NavLink>
                    {userAccess ? <NavLink to="./userprofile">User</NavLink> : ''}
                    {userAccess ?  <ReusableButton type="button" onClick={handleLogoutRequest} text={"Logout"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> : <button><NavLink to="../pseudo-user-auth/userloginpage">Login</NavLink></button>} {/* condition ? true : false */}
                </div>
                <div className="burger-section">
                    <Burger/>
                </div>
            </nav>
        </div>
    );
};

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

    const toUserLogin = useNavigate();
    const handleLoginPageRedirect = () => {
        toUserLogin('./pseudo-user-auth/userloginpage');
    };

    const handleLogoutRequest = () => {
        setUserAccess(false);
        handleSignedOutRedirect();
    }

    return(
        <div className="header">
            <nav className="nav-bar">
                <div className="nav-default">
                    <NavLink to="./home"><h1>MoonLit</h1></NavLink> {/* smallest mediaquery causes the active color to change much darker... */}
                </div>
                <div className="nav-burger">
                    <NavLink to="./copingskills">Coping Skills</NavLink>
                    <NavLink to="./about">About</NavLink> 
                    <NavLink to="./contact">Contact</NavLink>
                    {userAccess ? <NavLink to="./userprofile">User</NavLink> : ''}
                    {userAccess ?  <ReusableButton type="button" onClick={handleLogoutRequest} text={"Logout"} style={{width: '55px', height: '20px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '2px', border: 'none'}}/> : <ReusableButton type="button" onClick={handleLoginPageRedirect} text={"Login"} style={{width: '55px', height: '20px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '2px', border: 'none'}}/>} {/* condition ? true : false */}
                </div>
                <div className="burger-section">
                    <Burger
                        handleLoginPageRedirect={handleLoginPageRedirect}
                        handleLogoutRequest={handleLogoutRequest}/>
                </div>
            </nav>
        </div>
    );
};

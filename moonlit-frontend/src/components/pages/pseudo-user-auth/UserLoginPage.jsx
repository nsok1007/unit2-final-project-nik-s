import {use, useState} from 'react';
import {useNavigate} from 'react-router';
import {DataContext} from '../../../context/DataContext';
import {ReusableButton, ReusableFormInput, ReusableInputValidation} from '../../layout-assets/index';
import {Loading} from '../../layout-assets/index';

const UserLoginPage = () => {
    const {isLoading, allUsers, userAccess, setUserAccess} = use(DataContext);

    const toUserProfile = useNavigate();
    const handleSignedInRedirect = () => {
        toUserProfile('/userprofile');
    };
    
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState(''); // will be a generated token or refactor User model class
    const [inputErrorFound, setInputErrorFound] = useState(false);
    const [inputErrorMessage, setInputErrorMessage] = useState('');

    const handleUsernamelChange = event => {
        setUsername(event.target.value); // non-object ver of handleCustomSkillChange & handleCustomSkillEdit
    }

    const handlePasswordChange = event => {
        setPassword(event.target.value);
    }

    
    if (isLoading) {
        return <Loading />
    } else {
        const handleLoginRequest = event => {
        event.preventDefault();
        console.log("Login request submitted.");
         let userCredential = [...allUsers].find(user => user.username == username);
         let passwordCredential = "moonlitDemo25"; // dummy password 
        if(userCredential && password === passwordCredential) {
            setInputErrorFound(false);
            setInputErrorMessage('');
            setUserAccess(true);
            handleSignedInRedirect();
        } else {
            setInputErrorFound(true);
            setInputErrorMessage("Incorrect username or password.");
            setUserAccess(false); 
            }
        }
    


    return (
        <div>
            <form onSubmit={handleLoginRequest}>
                <h2 className="subtitle">Login</h2>
                <label className="detail-description">
                    Username:
                    <br></br>
                    <ReusableFormInput 
                        type = "text"
                        name = "username"
                        value = {username}
                        onChange = {handleUsernamelChange} // enable live typing progress
                        placeholder = "Please enter your username"
                        pattern= "[a-z]{4,}" // revise to match title reqs
                        title = "Must be at least 4 characters and contain 1 lowercase letter." 
                    />
                </label>
                <label className="detail-description">
                    Password:
                    <br></br>
                    <ReusableFormInput 
                        type = "password"
                        name = "password"
                        value = {password}
                        onChange = {handlePasswordChange}
                        placeholder = "Please enter your password"
                        pattern= "[A-Za-z0-9]{8,}" // revise to match title reqs
                        title= "Must be at least 8 characters and include one lowercase letter, one uppercase letter, and one number."
                    />
                    <ReusableInputValidation
                        inputErrorFound={inputErrorFound}
                        inputErrorMessage={inputErrorMessage}
                    />
                </label>
                 <ReusableButton type={"submit"} disabled={userAccess} text={"Login"} style={{marginTop: '20px', width: '95px', height: '25px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> <br></br> 
            </form>
        </div>
    )
}
}

export default UserLoginPage;
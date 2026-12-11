import {use, useState} from 'react';
import {useNavigate} from 'react-router';
import {DataContext} from '../../../context/DataContext';
import {ReusableButton} from '../../layout-assets/index';
import {Loading} from '../../layout-assets/index';

const UserLoginPage = () => {
    const {isLoading, allUsers} = use(DataContext);

    const toUserProfile = useNavigate();
    const handleSignedInRedirect = () => {
        toUserProfile('/userprofile');
    };
    
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState(''); // will be a generated token or refactor User model class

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
         let userCredential = [...allUsers].find(user => user.username == username);
         let passwordCredential = "moonlitDemo25"; // dummy password 
        if(userCredential && password === passwordCredential) {
            // <div>
            //     <p>Success! You have been logged in.</p>
            // </div>
            handleSignedInRedirect
        } else {
            // error logic
        }
    }

    return (
        <div>
            <form onSubmit ={handleLoginRequest}>
                <h2>Login</h2>
                <label>
                    Username:
                    <br></br>
                    <input 
                        type = "text"
                        name = "username"
                        value = {username}
                        onChange = {handleUsernamelChange} // enable live typing progress
                        placeholder = "Please enter your username"
                        required
                    />
                </label>
                <label>
                    Password:
                    <br></br>
                    <input 
                        type = "password"
                        name = "password"
                        value = {password}
                        onChange = {handlePasswordChange}
                        placeholder = "Please enter your password"
                        required
                    />
                </label>
                 <ReusableButton type={"submit"} text={"Login"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> <br></br> 
            </form>
        </div>
    )
}
}

export default UserLoginPage;
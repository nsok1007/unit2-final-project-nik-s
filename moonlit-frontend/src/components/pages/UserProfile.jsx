import { API_URL } from '../../config.js';
import {use} from 'react';
import {useNavigate} from 'react-router';
import {toast} from 'react-toastify';
import { DataContext } from '../../context/DataContext';
import ReusableItem from './features/coping-tools/ReusableItem'
import ReusableButton from '../layout-assets/ReusableButton'
import {Loading} from '../layout-assets/index'

const UserProfile = ({handleNavEdit}) => {
    const{isLoading, allUsers, allUserLibraries, fetchCopingSkills, fetchUserLibraries, lightMode, toggleThemeMode} = use(DataContext);

    const toCreateCustomSkillForm = useNavigate();
    const handlePageRedirect = () => {
        toCreateCustomSkillForm('/features/coping-tools/customskilladdform');
    };

    if (isLoading){
        return <Loading />
    } else {
        const removeCskillFromLib = async id => {
            try {
                const response = await fetch(`${API_URL}/moonlit/users/library/delete/${id}`, {
                    method: 'DELETE',
                },
                );
                if (!response.ok) {
                    const errorMessage = await response.json();
                    throw new Error(errorMessage.message || `Error: ${response.status}`);
                } else {
                    fetchUserLibraries();
                }
            } catch (error) {
                toast.error("Sorry! This skill could not be removed from your profile.")
                console.error(error.message);
            }
            
        }
        const handleOnDelete = async id => {
            let updateUserProfile = [...allUserLibraries].find(userLibrary => userLibrary.copingSkill.id == id);
            if(updateUserProfile) {
               await removeCskillFromLib(updateUserProfile.id);  // where id stands in for usersId in @DeleteMapping
            }
        }

        const removeCskillFromDatabase = async id => {
            try {
                const response = await fetch(`${API_URL}/moonlit/copingskills/delete/${id}`, {
                    method: 'DELETE',
                },
                );
                if (!response.ok) {
                    const errorMessage = await response.json();
                    throw new Error(errorMessage.message || `Error: ${response.status}`);
                } else {
                    fetchCopingSkills();
                }
            } catch (error) {
                toast.error("Sorry! This skill could not be permanently deleted.")
                console.error(error.message);
            }
        }

        const handleDelete = async copingSkill => {
            if (copingSkill.moonlitDefault == true) { // default skills are read-only and can only be added/deleted from the profile view
               await handleOnDelete(copingSkill.id);
            } else if(copingSkill.moonlitDefault == false) { // custom user-created skills can be permanently deleted, and are removed from DB concurrently from profile removal
               await handleOnDelete(copingSkill.id);
               await removeCskillFromDatabase(copingSkill.id);
            }
        }
        let userLibrary = [...allUserLibraries].filter(userLibrary => userLibrary.user.id === 1) // favorited coping skills are conditionally rendered based on user 1's demo behavior
        let favCskills = userLibrary.map(userLibrary => {
            return (
            <div key={userLibrary.copingSkill.title}>
                <ReusableItem cskill={userLibrary.copingSkill} />
                <div className="button" style={{display: 'flex', justifyContent: 'center', textAlign: 'center', marginTop: '5px', marginBottom: '10px', gap: '5px'}}>
                    { userLibrary.copingSkill.moonlitDefault ?
                     '' : <ReusableButton onClick={() => handleNavEdit(userLibrary.copingSkill.id)} text={"Edit"}  style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                    }
                    <ReusableButton onClick={() => handleDelete(userLibrary.copingSkill)} text={"Delete"} style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                </div>
            </div>
            );
        })

        let userInfo = [...allUsers].find(userInfo => userInfo.id == 1)

        return (
        <div>
            <h1 className="header-title">User Profile</h1>
            <h2 className="subtitle">Welcome {userInfo.firstName}</h2>
                {lightMode ?
                <div className="lightdarkmode">
                     <ReusableButton onClick={toggleThemeMode}  ariaLabel={"Switch to dark mode."} svg="/moon-regular-full.svg" style={{width: '35px', height: '35px', border: 'none', backgroundColor: 'transparent', filter: 'invert(1)'}} />
                </div>
                : <div className="lightdarkmode"> <ReusableButton onClick={toggleThemeMode} ariaLabel={"Switch to light mode."} svg="/sun-regular-full.svg" style={{width: '35px', height: '35px', border: 'none', color: 'var(--offwhite-variant-color)', backgroundColor: 'transparent', filter: 'invert(1)'}}/> 
                </div>
            }
            <br></br>
            <main className="subtitle">
                <h3><b>Account Information</b></h3> <br></br>
                <p>Username: {userInfo.username}</p> <br></br>
                <p>Email: {userInfo.email}</p>
            </main>
            <br></br>
            <br></br>
            <h3 className="subtitle"><b>My Coping Skills</b></h3> <br></br>
            <section>
                <div>
                    { (userLibrary.length && favCskills.length > 0) ? <div>{favCskills}</div> : <div className="body" style={{display: 'flex', justifyContent: 'center'}}><p>Favorited coping skills will show up here!</p></div>}
                </div>
                <br></br>
                <div className="button" style={{textAlign: 'center', marginTop: '20px'}}>
                <ReusableButton onClick={handlePageRedirect} text={"New Tool +"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> <br></br> 
                </div>        
            </section>
        </div>
        )
    }
}
export default UserProfile;
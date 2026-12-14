import {use} from 'react';
import {useNavigate} from 'react-router';
import { DataContext } from '../../context/DataContext';
import ReusableItem from './features/coping-tools/ReusableItem'
import ReusableButton from '../layout-assets/ReusableButton'
import {Loading} from '../layout-assets/index'

const UserProfile = ({handleNavEdit}) => {
    const{isLoading, allCopingSkills, allUsers, allUserLibraries, fetchCopingSkills, fetchUserLibraries, darkMode, toggleThemeMode} = use(DataContext);

    const toCreateCustomSkillForm = useNavigate();
    const handlePageRedirect = () => {
        toCreateCustomSkillForm('/features/coping-tools/customskilladdform');
    };

    if (isLoading){
        return <Loading />
    } else {
        const removeCskillFromLib = async id => {
            try {
                const response = await fetch(`http://localhost:8080/moonlit/users/library/delete/${id}`, {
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
                console.error(error.message);
            } finally {
                // conditional message TBD
            }
        }
        const handleOnDelete = id => {
            let updateUserProfile = [...allUserLibraries].find(userLibrary => userLibrary.copingSkill.id == id);
            if(updateUserProfile) {
                removeCskillFromLib(updateUserProfile.id);  // where id stands in for usersId in @DeleteMapping
            }
        }

        const removeCskillFromDatabase = async id => {
            try {
                const response = await fetch(`http://localhost:8080/moonlit/copingskills/delete/${id}`, {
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
                console.error(error.message);
            } finally {
                // conditional message TBD
            }
        }
        const handleDeleteDatabase = id => {
            let permRemoveCustomSkill = [...allCopingSkills]
            .filter(copingSkill => copingSkill.moonlitDefault == false)
            .find(copingSkill => copingSkill.id == id);

            if(permRemoveCustomSkill) {
                removeCskillFromDatabase(permRemoveCustomSkill.id);  // where id stands in for copingSkillsId in @DeleteMapping
            }
        }
        function handleDelete(copingSkill) {
            if (copingSkill.moonlitDefault == true) {
                handleOnDelete(copingSkill.id);
            } else if(copingSkill.moonlitDefault == false) {
                handleOnDelete(copingSkill.id);
                handleDeleteDatabase(copingSkill.id);
            }
        }
        let userLibrary = [...allUserLibraries].filter(userLibrary => userLibrary.user.id === 1)
        let favCskills = userLibrary.map(userLibrary => {
            return (
            <div key={userLibrary.copingSkill.title}>
                <ReusableItem cskill={userLibrary.copingSkill} />
                <div className="button" style={{display: 'flex', justifyContent: 'center', textAlign: 'center', marginTop: '5px', marginBottom: '10px', gap: '5px'}}>
                    <ReusableButton onClick={() => handleNavEdit(userLibrary.copingSkill.id)} text={"Edit"}  style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                    <ReusableButton onClick={() => handleDelete(userLibrary.copingSkill)} text={"Delete"} style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                </div>
            </div>
            );
        })

        let userInfo = [...allUsers].find(userInfo => userInfo.id == 1)
        console.log(userInfo)


        return (
        <div>
            <h1 className="header-title">User Profile</h1>
            <h2 className="subtitle">Welcome {userInfo.firstName}</h2>
            {darkMode ?
                <ReusableButton onClick={toggleThemeMode} svg="/moon-regular-full.svg" style={{marginTop: '10px', marginLeft: '440px', width: '35px', height: '35px', justifyContent: 'center', alignItems: 'center', border: 'none', backgroundColor: 'var(--global-page-bg-color)'}} />
                : <ReusableButton onClick={toggleThemeMode} svg="/sun-regular-full.svg" style={{marginTop: '10px', marginLeft: '440px', width: '35px', height: '35px', justifyContent: 'center', alignItems: 'center', border: 'none', color: 'var(--off-white-variant-color)', backgroundColor: 'var(--global-page-bg-color)'}}/> 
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
                    { (userLibrary.length && favCskills.length > 0) ? <div>{favCskills}</div> : <div><p>Favorited coping skills will show up here!</p></div>}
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
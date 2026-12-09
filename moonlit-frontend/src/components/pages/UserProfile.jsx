import {use} from 'react';
import { DataContext } from '../../context/DataContext';
import ReusableItem from './features/coping-tools/ReusableItem'
import ReusableButton from '../layout-assets/ReusableButton'
import {Loading} from '../layout-assets/index'

const UserProfile = ({handleNavEdit}) => {
    const{isLoading, allCopingSkills, allUserLibraries, fetchCopingSkills} = use(DataContext);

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
                    fetchCopingSkills();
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
            return (
            <div>
                <ReusableButton onClick={() => handleDelete(copingSkill.id)} text={"Delete"} style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
            </div>
            )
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
    return (
    <div>
        <h1 className="header-title">User Library</h1>
        <h2 className="subtitle">My Skills</h2>
        <br></br>
        <section>
            <div>
                { (userLibrary.length && favCskills.length > 0) ? <div>{favCskills}</div> : <div><p>Favorited coping skills will show up here!</p></div>}
            </div>
        </section>
    </div>
    )
    }
}
export default UserProfile;
import { API_URL } from '../../config.js';
import {use} from 'react';
import {useNavigate, Link} from 'react-router';
import {toast} from 'react-toastify';
import ReusableButton from '../layout-assets/ReusableButton';
import './pages.css';
import { DataContext } from '../../context/DataContext';
import { Loading } from '../layout-assets/index'
import {UserLibraryDTO} from '../../classes/index'

const CopingSkillsPage = () => { 
    const {isLoading, allCopingSkills, allUserLibraries,fetchUserLibraries, userAccess} = use(DataContext);
    const toUserProfile = useNavigate();

     const saveDefaultSkill = async newUserLibraryDTO => {
            try {
            const response = await fetch(`${API_URL}/moonlit/users/library/new`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newUserLibraryDTO),
            });
            if (!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || `ERROR: ${response.status}`);
            } else {
                fetchUserLibraries();
                toUserProfile('/userprofile')
            }  
            } catch (error) {
                toast.error("Sorry! This skill could not be saved to your profile.")
                console.error(error.message);
            }
    };

    const handleAddSkillOnClick = (cskill) => {
        for (const userLibrary of allUserLibraries) {
            if (userLibrary.copingSkill.id == cskill.id && userLibrary.user.id == 1 ) { // checks for duplicates: if the copingSkill.id of skill to save already exists in user 1's lib -- nope
                toast.error("Coping Skill has already been added.")
                return
            }   
        }
        const userLibraryDTO = new UserLibraryDTO(1, cskill.id);
        if(!userLibraryDTO.isValid()) {
            toast.error("The skill you are trying to add is invalid.")
        } else {
            saveDefaultSkill(userLibraryDTO);
        } 
    }

    if (isLoading) {
        return <Loading />
    } else {
        let cskills = [...allCopingSkills]
        .filter(cskills => cskills.moonlitDefault == true)
        .map(cskill => { // .map() iterates over allCopingSkills from DataContext and renders the destructured prop
        return ( // prop key must go in direct child element from .map)
            <ul key={cskill.id}> 
                <li>
                    <Link to={'/copingskills/' + cskill.id}> 
                    {cskill.title}
                    </Link>
                    <div className="button">
                        {userAccess ?
                        <ReusableButton onClick={() => handleAddSkillOnClick(cskill)} text={"Add +"} style={{marginLeft: '10px', width: '50px', height: '20px', textAlign: 'center', justifyContent: 'center', borderRadius: '8px', border: 'none'}} /> 
                        : '' 
                        }
                    </div>
                </li>  
            </ul>
        );
    });
    return(
        <div>
            <h1 className="header-title">Coping Skill</h1>
            <h2 className="subtitle">Browse skills, create your own, and add them to your library!</h2>
            <br></br>
            {allCopingSkills.length ? (
                <div className="subtitle">{cskills}</div>
            ) : (
                <p className="subtitle">
                    No Coping Skills to display!
                </p>
            )}       
        </div>
    );
    }   
}

export default CopingSkillsPage;
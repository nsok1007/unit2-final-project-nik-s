import {useState, use} from 'react';
import {useNavigate, Link} from 'react-router';
import ReusableButton from '../layout-assets/ReusableButton';
import ReusableItem from './features/coping-tools/ReusableItem';
import './pages.css';
import { DataContext } from '../../context/DataContext';
import { Loading } from '../layout-assets/index'
import {UserLibraryDTO} from '../../classes/index'

const CopingSkillsPage = () => { 
    const {isLoading, allCopingSkills, allUserLibraries,fetchUserLibraries} = use(DataContext);

    const [elementVisible] = useState(true) //set state for conditional rendering to HIDE added skills from showing on CopingSkills

    const toCreateCustomSkillForm = useNavigate();
    const toUserProfile = useNavigate();

    const handlePageRedirect = () => {
        toCreateCustomSkillForm('/features/coping-tools/customskilladdform');
    };

     const saveDefaultSkill = async newUserLibraryDTO => {
            try {
            const response = await fetch('http://localhost:8080/moonlit/users/library/new', {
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
                console.error(error.message);
            } finally {
                 // conditional message TBD
            }
    };

    const handleAddSkillOnClick = (cskill) => {
        for (const userLibrary of allUserLibraries) {
            if (userLibrary.copingSkill.id == cskill.id && userLibrary.user.id == 1 ) {
                console.error(`Coping skill has already been added.`); 
                return
            }   
        }
        const userLibraryDTO = new UserLibraryDTO(1, cskill.id);
        if(!userLibraryDTO.isValid()) {
            // error logic goes here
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
                        <ReusableButton onClick={() => handleAddSkillOnClick(cskill)} text={"Add +"} style={{marginLeft: '10px', width: '50px', height: '20px', textAlign: 'center', justifyContent: 'center', borderRadius: '8px', border: 'none'}} /> <br></br>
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
                <div className="cskillsdisplay">{cskills}</div>
            ) : (
                <p>
                    No Coping Skills to display!
                </p>
            )}   
            <div className="button" style={{textAlign: 'center', marginTop: '20px'}}>
            <ReusableButton onClick={handlePageRedirect} text={"New Tool +"} style={{width: '95px', height: '35px', textAlign: 'center', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', border: 'none'}}/> <br></br> 
            </div>            
            <div>
                {!elementVisible && 
                    <ul>
                        {[...allCopingSkills].map((cskill) => (
                        <ReusableItem key={cskill.id} cskill={cskill} />
                        ))}
                    </ul>
                };
            </div>
        </div>
    );
    }   
}

export default CopingSkillsPage;
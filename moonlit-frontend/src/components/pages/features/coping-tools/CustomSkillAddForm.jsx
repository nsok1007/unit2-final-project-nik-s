import { API_URL } from '../../../../config.js';
import {useState, use} from 'react';
import {useNavigate} from 'react-router';
import {toast} from 'react-toastify';
import { DataContext } from '../../../../context/DataContext';
import { Loading, ReusableButton, ReusableFormInput } from '../../../layout-assets/index'
import CopingSkillDTO from '../../../../classes/CopingSkillDTO';

const CustomSkillAddForm = ({handleNavCopingSkills}) => {
    const {isLoading, fetchUserLibraries} = use(DataContext);
    const [customSkill, setCustomSkill] = useState({
        title: "",
        description: "",
    });
    const toUserProfile = useNavigate();
    
    if (isLoading) {
        return <Loading />
    } else {
    const saveCustomSkill = async newUserLibraryDTO => {
        try {
            const response = await fetch(`${API_URL}/moonlit/copingskills/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newUserLibraryDTO),
            });
            if(!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || `Error: ${response.status}`);
            } else {
                fetchUserLibraries(); // feature requires adding to user library where 'saved/favorited' skills are populated --> updates user_libraries
                toUserProfile('/userProfile');
                toast.success("Success! Your new skill has been saved to your profile.");
            }
        } catch (error) {
            toast.error("Sorry! Your new skill could not be created.")
            console.error(error.message);
        } 
    }

    const handleCustomSkillChange = event => {
        let updatedCustomSkill = {
            ...customSkill,
            [event.target.name]: event.target.value,
        };
        setCustomSkill(updatedCustomSkill);
    }

    const handleCreateSubmission = event => {
        event.preventDefault();
        const copingSkillDTO = new CopingSkillDTO(customSkill.title,customSkill.description,1); // pay attention to order of info recieved!!
        if(!copingSkillDTO.isValid()) {
            toast.error("Please ensure your custom coping skill has a name AND description.");
        } else {
            saveCustomSkill(copingSkillDTO);
        }
    }
        return (
             <div className="custom-form">
            <form onSubmit={handleCreateSubmission}>
                <h2>Create Your Own Coping Tool</h2>
                <label>
                    Title: 
                    <br></br>
                    <ReusableFormInput
                        type="text" 
                        name="title"
                        value={customSkill.title}
                        onChange={handleCustomSkillChange} //onChange event updates the component's state based on user input
                        placeholder="Self Soothe w/ Five Senses"
                        required
                    />
                </label>
                <br></br>
                <label>
                    Describe how you would use this:
                    <br></br>
                    <textarea
                        name="description"
                        type = "text"
                        value={customSkill.description}
                        onChange={handleCustomSkillChange}
                        placeholder="Vision: Look at the flowers outside. Hearing: Listen to calming music. Smell: Put lavander oil in the diffuser. Taste: Have a small piece of candy and savor the flavor and texture. Touch: Hold my favorite plushie in my hands and notice how it feels."
                        required
                    />      
                </label>
                <br></br>
                <div className="button">
                    <ReusableButton type={"submit"} text={"Create"} style={{marginTop: "10px", width: "100px", height: "25px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}}/>
                </div>
            </form>    
            <div className="button">
                <ReusableButton onClick={handleNavCopingSkills} text={"Back"} style={{display: 'flex', flexDirection: 'column', marginTop: "340px", marginLeft: '-380px', width: "100px", height: "25px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
            </div>
        </div> 
    );
};
    }


export default CustomSkillAddForm;

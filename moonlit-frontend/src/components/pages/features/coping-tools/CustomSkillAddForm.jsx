import {useState, use} from 'react';
import ReusableButton from '../../../layout-assets/ReusableButton';
import {useNavigate} from 'react-router';
import { DataContext } from '../../../../context/DataContext';
import { Loading, ReusableFormInput } from '../../../layout-assets/index'
import CopingSkillDTO from '../../../../classes/CopingSkillDTO';

const CustomSkillAddForm = ({handleNavCopingSkills}) => {
    const {isLoading, fetchUserLibraries} = use(DataContext);
    const [customSkill, setCustomSkill] = useState({
        title: "",
        description: "",
        id: ""
    });
    const toUserProfile = useNavigate();
    
    if (isLoading) {
        return <Loading />
    } else {
    const saveCustomSkill = async newUserLibraryDTO => {
        try {
            const response = await fetch('http://localhost:8080/moonlit/copingskills/add', {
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
                fetchUserLibraries()
                toUserProfile('/userProfile')
            }
        } catch (error) {
            console.error(error.message);
        } finally {
            // conditional message TBD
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
            //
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
                <ReusableButton onClick={handleNavCopingSkills} text={"Back"} style={{display: 'flex', flexDirection: 'column', marginTop: "310px", marginLeft: '-380px', width: "100px", height: "25px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
            </div>
        </div> 
    );
};
    }


export default CustomSkillAddForm;

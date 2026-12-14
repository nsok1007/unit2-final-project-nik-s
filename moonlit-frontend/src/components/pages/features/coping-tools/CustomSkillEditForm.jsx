import {useState, useEffect, use} from 'react';
import {useParams} from 'react-router';
import ReusableButton from '../../../layout-assets/ReusableButton';
import { DataContext } from '../../../../context/DataContext';
import { Loading, ReusableFormInput } from '../../../layout-assets/index'
import {CopingSkillDTO} from '../../../../classes/index'

const CustomSkillEditForm = ({handleNavBack}) => {
    const {cskillId} = useParams();
    const {allUserLibraries, fetchUserLibraries} = use(DataContext);
    const[isLoading, setIsLoading] = useState(true);
    const [editedCustomSkill, setEditedCustomSkill] = useState({title: "", description: "", id: ""}); 

    useEffect(() => {
        if(allUserLibraries !== null) {
            const existingCopingSkillDetail = [...allUserLibraries].find((userLibrary) => userLibrary.copingSkill.id == cskillId) // //Inside API, find the object and see if the property is equal to the URL parameter
            console.log(existingCopingSkillDetail);
            setIsLoading(false);
            setEditedCustomSkill(existingCopingSkillDetail.copingSkill); // prevFormData (existing skill title + description)
        }
    },[allUserLibraries, cskillId])
    
    if (isLoading) {
        return <Loading />
    } else {
        const EditCustomSkillDetails = async (newCopingSkillDTO, cskillsId) => { // .../${id} == .../${cskillId} (just visually different)
            try {
                const response = await fetch(`http://localhost:8080/moonlit/copingskills/details/${cskillId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newCopingSkillDTO, cskillId),
                });
                if (!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || `Error: ${response.status}`);
                } else {
                    // fetchCopingSkills(); Must figure out render edit form on first try w/out relogging in
                    fetchUserLibraries(); // fixes edit change w/out refresh
                    setEditedCustomSkill(newCopingSkillDTO, cskillsId) // originally cskillsId (from useParams) userLibrary.copingSkill.id)
                }
            } catch (error) {
                console.error(error.message);
            } finally {
                // conditional message TBD
            }
        } 

        const handleCustomSkillEdit = event => { // allows persistent typing (updates in real time)
           const{name, value} = event.target;
           setEditedCustomSkill((editedCustomSkill) => (
            {
                ...editedCustomSkill,
                [name]: value,
            }
           ));
        }

        const handleEditSubmission = event => {
            event.preventDefault();
            const newCopingSkillDTO = new CopingSkillDTO(editedCustomSkill.title, editedCustomSkill.description,1);
            console.log(newCopingSkillDTO); // title=title, description=description, userId=1
            console.log(newCopingSkillDTO.isValid()); // 1
            console.log(editedCustomSkill); //id is found using 'userId' so edit copingSkillDTO itself...
            if (newCopingSkillDTO.isValid()) {
                EditCustomSkillDetails(newCopingSkillDTO, cskillId); // copingSkillsId String != Long (required)
            } else console.error(`Invalid coping skill. Please provide a name and description.`); 
        }
        
    return(
        <div className="edit-custom-form">
            <form onSubmit={handleEditSubmission}>
                <h2>Edit {editedCustomSkill.title}</h2>
                <label>
                    Title: 
                    <br></br>
                    <ReusableFormInput
                        type="text"
                        name="title"
                        value={editedCustomSkill.title} 
                        onChange={handleCustomSkillEdit}
                    />
                </label>
                <br></br>
                <label>
                    Describe how you would use this:
                    <br></br>
                    <textarea
                        name="description"
                        value={editedCustomSkill.description}
                        onChange={handleCustomSkillEdit}
                    />
                    <div className="button">
                        <ReusableButton onClick={handleEditSubmission} text={"Save"} style={{marginTop: "10px", width: "100px", height: "25px", textAlign: "center", alignContent: "left", justifyContent: "left", borderRadius: "8px", border: "none"}} /> 
                    </div> 
                    <div className="button">
                        <ReusableButton onClick={handleNavBack} text={"Back"} style={{marginTop: "10px", width: "100px", height: "25px", textAlign: "center", alignContent: "left", justifyContent: "left", borderRadius: "8px", border: "none"}} /> 
                    </div>
                </label>
            </form>
        </div>
    )
    };
}

export default CustomSkillEditForm;
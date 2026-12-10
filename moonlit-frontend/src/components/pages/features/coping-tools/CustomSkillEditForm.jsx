import {useState, use} from 'react';
import {useParams} from 'react-router';
import ReusableButton from '../../../layout-assets/ReusableButton';
import { DataContext } from '../../../../context/DataContext';
import { Loading } from '../../../layout-assets/index'
import {UserLibraryDTO} from '../../../../classes/index'

const CustomSkillEditForm = ({handleNavBack}) => {
    const {cskillId} = useParams();
    const {isLoading, allCopingSkills } = use(DataContext);
    const [editedCustomSkill, setEditedCustomSkill] = useState({title: "", description: "", id: ""}); 

    
    if (isLoading) {
        return <Loading />
    } else {
        const copingSkillDetail = [...allCopingSkills] 
        const cskill = copingSkillDetail.find((cskill) => cskill.id == cskillId)
         console.log(cskill);
        const EditCustomSkillDetails = async id => {
            try {
                const response = await fetch(`http://localhost:8080/moonlit/copingskills/details/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(UserLibraryDTO),
                });
                if (!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || `Error: ${response.status}`);
                } else {
                    setEditedCustomSkill(cskill)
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
            const userLibraryDTO = userLibraryDTO(editedCustomSkill.title, editedCustomSkill.description,1);
            if (userLibraryDTO.isValid()) {
                EditCustomSkillDetails(userLibraryDTO);
            } else console.error(`Invalid coping skill. Please provide a name and description.`); 
        }
    return(
        <div className="edit-custom-form">
            <form onSubmit={handleEditSubmission}>
                <h2>Edit {editedCustomSkill.title}</h2>
                <label>
                    Title: 
                    <br></br>
                    <input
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
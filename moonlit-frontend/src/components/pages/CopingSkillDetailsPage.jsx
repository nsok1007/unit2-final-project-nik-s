import {use} from 'react';
import {useParams, useNavigate} from 'react-router';
import {DataContext} from '../../context/DataContext'
import ReusableButton from '../layout-assets/ReusableButton'
import ErrorMessage from './ErrorMessage';
import {Loading} from '../layout-assets/index'
import './pages.css'

const CopingSkillsDetailsPage = () => {  
    const{isLoading, allCopingSkills} = use(DataContext);
    const{cskillId} = useParams(); 

    const toCopingSkills = useNavigate(); // CopingSkill/public --> CopingSkill
    const handleNavBack = () => {
        toCopingSkills('../copingskills');
    };
    
    // const toUserProfile = useNavigate(); // UserProfile/custom --> UserProfile
    // const handleUserNavBack = () => {
    //     toUserProfile('./UserProfile.jsx')
    // }

    if (isLoading){
        return <Loading/>
    } else {
        const copingSkillDetail = [...allCopingSkills] 
        const cskill = copingSkillDetail.find((cskill) => cskill.id == cskillId)  //Inside API, find the object and see if the property is equal to the URL parameter

    if (!cskill) {
        return (
            <div>
                <ErrorMessage conditionalMessage={"Sorry! The coping skill you are looking for could not be found."}/>
            </div>
        );
    } else {
            return(
                <div>
                    <h1 className="header-title">Coping Skill Details</h1>
                    <p className="detail-name"><strong>Title:</strong> {cskill.title}</p>
                    <p className="detail-description"><strong>Description:</strong> {cskill.description}</p> <br></br>
                    <div className="button">
                        <ReusableButton onClick={handleNavBack} text={"Back"} style={{marginTop: "10px", marginLeft: "50px", width: "70px", height: "25px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                    </div>
                </div>
        )  
        }
    }
}

export default CopingSkillsDetailsPage;


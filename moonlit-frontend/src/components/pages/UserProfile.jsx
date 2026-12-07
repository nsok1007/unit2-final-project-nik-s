// import {use} from 'react';
// import { DataContext } from '../../context/DataContext';
import ReusableItem from "./features/coping-tools/ReusableItem";
import ReusableButton from '../layout-assets/ReusableButton'
// import Loading from '../layout-assets/index'

const UserProfile = ({favoriteTool, handleOnDelete, handleNavEdit}) => {
    // const{isLoading, allCopingSkills, allUsers, allUserLibraries} = use(DataContext);
    // if (isLoading){
    //     return <Loading/>
    // } else {
    //     let cskills = [...allCopingSkills].map(cskill => {
    //     return ( 
    //         <ul>
    //             <ReusableItem key={cskill.title} cskill={cskill} />
    //             <div className="button" style={{display: 'flex', justifyContent: 'center', textAlign: 'center', marginTop: '5px', marginBottom: '10px', gap: '5px'}}>
    //                 <ReusableButton onClick={() => handleNavEdit(cskill.id)} text={"Edit"}  style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
    //                 <ReusableButton onClick={() => handleOnDelete(cskill.name)} text={"Delete"} style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
    //             </div>
    //         </ul>
    //     ) 
    // });

        return(
        <div>
            <h1 className="header-title">User Library</h1>
            <h2 className="subtitle">Skills you add will appear here!</h2>
            <section>
                <ul>
                    {favoriteTool.map((cskill) => (
                        <div key={cskill.name}>
                            <ReusableItem cskill={cskill} />
                            <div className="button" style={{display: 'flex', justifyContent: 'center', textAlign: 'center', marginTop: '5px', marginBottom: '10px', gap: '5px'}}>
                                 <ReusableButton onClick={() => handleNavEdit(cskill.id)} text={"Edit"}  style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                                <ReusableButton onClick={() => handleOnDelete(cskill.name)} text={"Delete"} style={{marginTop: "10px", width: "50px", height: "20px", textAlign: "center", alignContent: "center", justifyContent: "center", borderRadius: "8px", border: "none"}} />
                            </div>
                        </div>
                    ))}
                </ul>
            </section>
        </div>    
    )
    }

export default UserProfile;
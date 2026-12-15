import {useNavigate, Routes, Route} from 'react-router';
import {use} from 'react';
import {ToastContainer} from 'react-toastify';
import {
    Footer,
    Header,
    Disclaimer,
} from './components/layout-assets/index'
import {
    About,
    Contact,
    CopingSkillDetailsPage,
    CopingSkillsPage,
    ErrorMessage,
    Home,
    UserProfile,
} from './components/pages/index';
import {
    CustomSkillAddForm,
    CustomSkillEditForm,
} from './components/pages/features/coping-tools/index'
import UserLoginPage from './components/pages/pseudo-user-auth/UserLoginPage'
import './App.css'
import './index.css'
import './csstheme.css'
import { DataContext } from './context/DataContext';


export default function App(){ 
    const {userAccess} = use(DataContext);

    const navigate = useNavigate(); //redirect users from page A to 'URL'

        const handleNavBack = () => {
        navigate('../userprofile');
        };
    
        const handleNavCopingSkills = () => {
        navigate('../copingSkills');
        }
    
        const handleNavEdit = (cskillId) => { 
        navigate(`/features/coping-skills/editform/${cskillId}`);
        };

    return(
        <div className="container-wrapper">
            <Header />
            <div className="main-content">
           <Routes>
                <Route path="/" element={<Home />} /> {/*Default path is set to home */}
                <Route path="/home" element={<Home />} />
                <Route path="/copingskills" element={
                    <CopingSkillsPage />
                    }
                />
                <Route path="/copingskills/:cskillId" element={
                    <CopingSkillDetailsPage 
                        handleNavBack={handleNavEdit} />
                    } 
                /> {/* utilize ternary conditions to restrict access based on login status */}
                {userAccess ?
                <Route path="/features/coping-tools/customskilladdform" element={
                    <CustomSkillAddForm 
                        handleNavCopingSkills={handleNavCopingSkills}/>
                    }
                />
                : ''}
                {userAccess ?                
                <Route path="/features/coping-skills/editform/:cskillId" element={
                    <CustomSkillEditForm
                        handleNavBack={handleNavBack} />
                    }
                />
                : ''}
                {userAccess ?
                <Route path="/userprofile" element={
                    <UserProfile
                        handleNavEdit={handleNavEdit} />
                    }
                /> 
                : ''}
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={
                    <Contact />
                    } 
                />
                <Route path="/pseudo-user-auth/userloginpage" element={
                    <UserLoginPage />
                }
                />

                <Route path="*" element={<ErrorMessage />} // * is the symbol for N/A on site
                />
            </Routes>   <br></br>
            <Disclaimer />
            </div>
            <Footer />
            <ToastContainer />
        </div>

    );
};


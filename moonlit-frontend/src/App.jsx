import {useNavigate, Routes, Route} from 'react-router';
import {use, useState, useEffect} from 'react';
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
    const favoriteToolFromLS = JSON.parse(localStorage.getItem('favoriteTool'));
    const [favoriteTool, setFavoriteTool] = useState(favoriteToolFromLS ? favoriteToolFromLS : []);  //setting state for CopingSkills
    
    useEffect(() => {
        localStorage.setItem(`favoriteTool`, JSON.stringify(favoriteTool));
    }, [favoriteTool]);


    const navigate = useNavigate(); //redirect users from page A to 'URL'
    
        const handleNavHome = () => {
        navigate('../home');
        };

        const handleNavBack = () => {
        navigate('../userprofile');
        };
    
        const handleNavCopingSkills = () => {
        navigate('../copingSkills');
        }
    
        const handleNavEdit = (cskillId) => { 
        navigate(`/features/coping-skills/editform/${cskillId}`);
        };

    //.filter() iterates & updates favoriteTool based on if the item still matches a known name within that array
    // if no match is found --> delete the skill
    const handleOnDelete = (name) => {
        const revisedUserLib = favoriteTool.filter((cskill) => cskill.name !== name);
        setFavoriteTool(revisedUserLib);
    };

    return(
        <div className="container-wrapper">
            <Header />
            <div className="main-content">
           <Routes>
                <Route path="/" element={<Home />} /> {/*Default path is set to home */}
                <Route path="/home" element={<Home />} />
                <Route path="/copingskills" element={
                    <CopingSkillsPage 
                        handleNavBack={handleNavBack} />
                    }
                />
                <Route path="/copingskills/:cskillId" element={
                    <CopingSkillDetailsPage 
                        handleNavBack={handleNavEdit} />
                    } 
                />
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
                        handleNavBack={handleNavBack} 
                        handleNavEdit={handleNavEdit} />
                    }
                />
                : ''}
                {userAccess ?
                <Route path="/userprofile" element={
                    <UserProfile
                        handleOnDelete={handleOnDelete} //passing functions and variables as props to child //nameOfProperty={nameOfProperty}
                        handleNavEdit={handleNavEdit}
                        setFavoriteTool={setFavoriteTool} />
                    }
                /> 
                : ''}
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={
                    <Contact 
                        handleNavHome={handleNavHome}/>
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


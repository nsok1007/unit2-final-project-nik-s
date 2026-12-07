import {useNavigate, Routes, Route} from 'react-router';
import {useState, useEffect} from 'react';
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
    CustomToolForm,
    EditCustomToolForm,
} from './components/pages/features/coping-tools/index'
import './App.css'
import './index.css'
import { DataProvider } from './context/DataContext';


export default function App(){ 
    const favoriteToolFromLS = JSON.parse(localStorage.getItem('favoriteTool'));
    const [favoriteTool, setFavoriteTool] = useState(favoriteToolFromLS ? favoriteToolFromLS : []);  //setting state for CopingSkills
    
    useEffect(() => {
        localStorage.setItem(`favoriteTool`, JSON.stringify(favoriteTool));
    }, [favoriteTool]);

    const handleFavoriteToolOnClick = (cskill) => { //appends added cskill to the new array of favoriteTool

        //for loop to scan existing list for duplicate id before saving
        for (const tool of favoriteTool) {
            if (tool.name == cskill.name && tool.id == cskill.id) {
                console.error(`Coping skill was already added.`);
                return 
            }
        }

        // Don't save if tool.name matches incoming cskill.name (likewise for id)
        setFavoriteTool([
            ...favoriteTool, cskill
        ]);
    }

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
        navigate(`/features/coping-skills/editcustomtoolform/${cskillId}`);
        };

    //.filter() iterates & updates favoriteTool based on if the item still matches a known name within that array
    // if no match is found --> delete the skill
    const handleOnDelete = (name) => {
        const revisedUserLib = favoriteTool.filter((cskill) => cskill.name !== name);
        setFavoriteTool(revisedUserLib);
        };

    return(
        <DataProvider>
        <div className="container-wrapper">
            <Header />
            <div className="main-content">
           <Routes>
                <Route path="/" element={<Home />} /> {/*Default path is set to home */}
                <Route path="/home" element={<Home />} />
                <Route path="/copingskills" element={
                    <CopingSkillsPage 
                        handleFavoriteToolOnClick={handleFavoriteToolOnClick} //passing functions and variables as props to child
                        handleNavBack={handleNavBack}
                        favoriteTool={favoriteTool} />
                    }
                />
                <Route path="/copingskills/:cskillId" element={
                    <CopingSkillDetailsPage 
                        favoriteTool={favoriteTool}
                        handleNavBack={handleNavEdit} />
                    } 
                />
                <Route path="/features/coping-tools/customtoolform" element={
                    <CustomToolForm 
                        favoriteTool={favoriteTool} 
                        setFavoriteTool={setFavoriteTool} 
                        handleNavCopingSkills={handleNavCopingSkills}/>
                    }
                />
                <Route path="/features/coping-skills/editcustomtoolform/:cskillId" element={
                    <EditCustomToolForm
                        favoriteTool={favoriteTool}
                        setFavoriteTool={setFavoriteTool}
                        handleNavBack={handleNavBack} 
                        handleNavEdit={handleNavEdit} />
                    }
                />
                <Route path="/userprofile" element={
                    <UserProfile
                        favoriteTool={favoriteTool}
                        handleOnDelete={handleOnDelete} //nameOfProperty={nameOfProperty}
                        handleNavEdit={handleNavEdit}
                        setFavoriteTool={setFavoriteTool} />
                    }
                />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={
                    <Contact 
                        handleNavHome={handleNavHome}/>
                    } 
                />
                <Route path="*" element={<ErrorMessage />} // * is the symbol for N/A on site
                />
            </Routes>   <br></br>
            <Disclaimer />
            </div>
            <Footer />
        </div>
        </DataProvider>

    );
};

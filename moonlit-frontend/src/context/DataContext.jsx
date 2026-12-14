import { createContext, useEffect, useState } from 'react';
import {toast} from 'react-toastify';
import { CopingSkill, User, UserLibrary } from '../classes/index.jsx';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true); // assume always loading until shown otherwise

    const [allCopingSkills, setAllCopingSkills] = useState(null);
    const [allUsers, setAllUsers] = useState(null);
    const [allUserLibraries, setAllUserLibraries] = useState(null);

    const [userAccess, setUserAccess] = useState(false); // assume always not logged in initially
    const [darkMode, setDarkMode] = useState(false); // assume always not in Dark Mode initially

    const fetchCopingSkills = async () => {
        const copingSkills = [];

        try {
            const response = await fetch('http://localhost:8080/moonlit/copingskills');

            if (!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || `ERROR: ${response.status}`);
            }

            const getData = await response.json();


            getData.forEach(copingSkill => {
            let newCopingSkill = new CopingSkill(
                copingSkill.id,
                copingSkill.title,
                copingSkill.description,
                copingSkill.moonlitDefault,
                );
                copingSkills.push(newCopingSkill);
            })       
        } catch (error) {
                console.error(error.message);
        } finally {
            setAllCopingSkills(copingSkills);
        }
    }

    const fetchUsers = async () => {
        const users = [];

        try {
            const response = await fetch('http://localhost:8080/moonlit/users');

            if (!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || `ERROR: ${response.status}`);
            }

            const getData = await response.json();

            getData.forEach(user => {
                let newUser = new User(user.id, user.username, user.email, user.firstName);
                users.push(newUser);
            })
        } catch (error) {
            toast.error("Unable to retrieve account information. Please refresh the page once the connection is restored.")
            console.error(error.message);
        } finally {
            setAllUsers(users);
        }
    };

    const fetchUserLibraries = async () => {
        const userLibraries = [];

        try {
            const response = await fetch('http://localhost:8080/moonlit/users/library');

            if (!response.ok) {
                const errorMessage = await response.json();
                throw new Error(errorMessage.message || `ERROR: ${response.status}`);
            }
            const getData = await response.json();

            getData.forEach(userLibrary => {
                let copingSkill = new CopingSkill(
                    userLibrary.copingSkill.id,
                    userLibrary.copingSkill.title,
                    userLibrary.copingSkill.description,
                    userLibrary.copingSkill.moonlitDefault,
                );
                let user = new User(
                    userLibrary.user.id,
                    userLibrary.user.username,
                    userLibrary.user.email,
                    userLibrary.user.firstName,
                );
                let newUserLibrary = new UserLibrary(
                    userLibrary.id,
                    copingSkill,
                    user
                );
                userLibraries.push(newUserLibrary);
            });
        } catch (error) {
            console.error(error.message);
        } finally {
            setAllUserLibraries(userLibraries);
        }
    };

    useEffect(() => {
        fetchCopingSkills();
        fetchUsers();
        fetchUserLibraries();

    }, []);

    useEffect(() => {
        if (allCopingSkills !== null && allUsers !== null && allUserLibraries !== null) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsLoading(false); // data is loaded (loaded = true)
        }
    }, [allCopingSkills, allUsers, allUserLibraries])

    const userLogin = () => {
        setUserAccess(true);
    }

    const userLogOut = () => {
        setUserAccess(false);
    }

    const darkModeEnabled = () => {
        setDarkMode(true);
    }

    const darkModeDisabled = () => {
        setDarkMode(false);
    }

     const toggleThemeMode = () => {
        if (!darkMode) { // !darkMode checks whether Dark Mode is currently inactive
          darkModeEnabled(); // event handler to ACTUALLY change useState to enable Dark Mode
        } else {
            darkModeDisabled(); // event handler to ACTUALLY change useState to disable Dark Mode
        }
    }

    useEffect(() => {
        const colorTheme = document.documentElement.classList; 
        colorTheme.toggle("darkMode", darkMode);
    },[darkMode])

    return (
        <DataContext.Provider
        value = {{isLoading, allCopingSkills, allUsers, allUserLibraries, fetchCopingSkills, fetchUsers, fetchUserLibraries, setUserAccess, userAccess, userLogin, userLogOut, darkMode, darkModeEnabled, darkModeDisabled, toggleThemeMode}}>
            {children}
        </DataContext.Provider>
    )
}

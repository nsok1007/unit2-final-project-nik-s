import { createContext } from 'react';
import { useEffect, useState } from 'react';
import { CopingSkill, User, UserLibrary } from '../classes/index.jsx';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true); // assume always loading until shown otherwise
    const [allCopingSkills, setAllCopingSkills] = useState(null);
    const [allUsers, setAllUsers] = useState(null);
    const [allUserLibraries, setAllUserLibraries] = useState(null);

    // TODO: Define the async functions that make the calls to the API endpoints
    // Use try/catch to handle the possibility of a response other than 'ok'
    // Update state variable for that DataContext
    // Use relative path from public folder to fetch from the test JSON first
    // switch to actual endpoints defined in SpringBoot app
    const fetchCopingSkills = async () => {
        const copingSkills = [];

        try {
            const response = await fetch('http://localhost:8080/moonlit/copingskills');

            if (!response.ok) {
                const errorMessage = await response.json(); // unpackages json
                throw new Error(errorMessage.message || 'ERROR: ${response.status');
            }

            const getData = await response.json();

            console.log('JSON', getData);

            getData.forEach(copingSkill => {
            let userLibrary = new UserLibrary(
                copingSkill.userLibrary.id,
                copingSkill.userLibrary.usersId,
                copingSkill.userLibrary.cskillsId,
                )

                let users = [];
                copingSkill.users.forEach(user => {
                    users.push(new User(user.id, user.username, user.email, user.firstName));
                });

                let newCopingSkill = new CopingSkill(copingSkill.id, copingSkill.title, userLibrary, users)
                copingSkills.push(newCopingSkill);
            });              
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
                    throw new Error(errorMessage.message || 'ERROR: ${response.status');
                }

                const getData = await response.json();

                console.log('JSON', getData);

                getData.forEach(user => {
                    let newUser = new User(user.id, user.username, user.email, user.firstName);
                    users.push(newUser);
                })
                console.log('users', users);
            } catch (error) {
                console.error(error.message);
            } finally {
                setAllUsers(users);
            }
    };

        const fetchUserLibraries = async () => {
            const userlibraries = [];

            try {
                const response = await fetch('http://localhost:8080/moonlit/users/library');

                if (!response.ok) {
                    const errorMessage = await response.json();
                    throw new Error(errorMessage.message || 'ERROR: ${response.status}');
                }

                const getData = await response.json();

                console.log('JSON', getData);

                getData.forEach(userLibrary => {
                    let newUserLibrary = new UserLibrary(userLibrary.usersId, userLibrary.cskillsId);
                    userlibraries.push(newUserLibrary);
                })
                 console.log('userLibraries', userlibraries);
            } catch (error) {
                console.error(error.message);
            } finally {
                setAllUserLibraries(userlibraries);
            }

    };

    useEffect(() => {
        fetchCopingSkills();
        fetchUsers();
        fetchUserLibraries();

    }, []);

    useEffect(() => {
        if (allCopingSkills !== null && allUsers !== null && allUserLibraries !== null) {
            setIsLoading(false); // data is loaded (loaded = true)
        }
    }, [allCopingSkills, allUsers, allUserLibraries])

    return (
        <DataContext.DataProvider
        value = {{isLoading, allCopingSkills, allUsers, allUserLibraries, fetchCopingSkills, fetchUsers, fetchUserLibraries}}>
            {children}
        </DataContext.DataProvider>
    )
}
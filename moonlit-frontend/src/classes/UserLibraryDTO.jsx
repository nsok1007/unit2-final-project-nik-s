/* POST request for favoriting a coping skill to UserProfile*/
/* POST request to add a CUSTOM coping skill to UserProfile --> REMOVE FROM COPINGSKILL PAGE*/

export default class UserLibraryDTO {
    constructor(usersId, cskillsId) {
        this.usersId = usersId; // Long
        this.cskillsId = cskillsId; // Long
    }

    isValid() {
        return this.usersId && this.cskillsId;
    }
}
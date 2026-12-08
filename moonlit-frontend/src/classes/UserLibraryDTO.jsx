/* POST request for favoriting a coping skill to UserProfile*/
/* POST request to add a CUSTOM coping skill to UserProfile --> REMOVE FROM COPINGSKILL PAGE*/

export default class UserLibraryDTO {
    constructor(id, copingSkill, user) {
        this.id = id;
        this.copingSkill = copingSkill; // cskillId
        this.user = user; // userId
    }

    isValid() {
        return this.id && this.copingSkill && this.user;
    }
}
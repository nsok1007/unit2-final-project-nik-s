export default class UserLibrary {
    constructor(id,copingSkill,user) {
        this.id = id; // unique userLibraryId
        this.copingSkill = copingSkill; // corresponds to cskills_id in DB
        this.user = user; // corresponds to users_id in DB
    }
}
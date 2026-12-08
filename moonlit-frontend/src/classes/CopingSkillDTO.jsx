export default class CopingSkillDTO {
    constructor(title, description, userId) {
    this.title = title; // String
    this.description = description; // String 
    this.userId = userId; // Long
    }

    isValid() {
        return this.title && this.description && this.userId;
    }
}
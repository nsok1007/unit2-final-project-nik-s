export default class CopingSkill { // Does NOT need to 100% mirror backend model structure
    constructor(id, title, description, moonlitDefault) {
         this.id = id; // Long
        this.title = title; // String
        this.description = description; // String 
        this.moonlitDefault = moonlitDefault; // boolean
       
    }
}
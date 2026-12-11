export class Component {
    constructor(rootSelector){
        this.rootSelector = rootSelector
    }

    root(){
        return cy.get(this.rootSelector)
    }
    find(selector){
        return this.root().find(selector)
    }
}
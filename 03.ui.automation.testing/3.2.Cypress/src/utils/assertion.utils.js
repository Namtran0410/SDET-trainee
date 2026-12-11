export class AssertionUtils {
    checkUrl(containString){
        cy.url().should("contain", containString)
    }
}
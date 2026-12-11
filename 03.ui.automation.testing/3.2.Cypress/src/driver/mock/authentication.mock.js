export class AuthenticationMock {
    signup(body, status){
        return cy.intercept(
            {
                method: "POST",
                url: "**/signup"
            }
        )
    }

    check() {
        
    }

    login(){

    }
}
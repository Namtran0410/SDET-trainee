export class LoginActions {
    /** @param {import ("../pages/authentication.page").LoginPage} page*/
    constructor(page){
        this.page = page
    }

    login(){

    }
    check(){
        
    }

}

export class SignupActions {
    /** @param {import ("../pages/authentication.page").SignupPage} page */
    constructor(page) {
        this.page = page
    }
    labelVisibled(){
        const visibledItem = [
            this.page.windowsSignupTitle,
            this.page.windowsEscapeButton,
            this.page.windowsPasswordLabel,
            this.page.windowsUsernameLabel
        ]

        visibledItem.forEach(item=>{
            item.should("be.visible")
        })
    }
    fill(username, password){
        username && this.page.windowsUsernameInputField.clear().type(username).should("have.value", username)
        password && this.page.windowsPasswordInputField.clear().type(password).should("have.value", password)
    }
    submit(){
        cy.on("window:alert", cy.stub().as("alert"))
        this.page.windowsSignupButton.click()

    }
    alertMessage(message){
        return cy.get("@alert").should("have.been.called")
        .its("lastCall.args.0")
    }
}
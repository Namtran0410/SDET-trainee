// 
const sessionLoginUI = (username, password)=> {
    console.log("[debug]: login with ui")
    cy.once("window:alert", (text)=>{
        expect(text).to.equal("Sign up successful.")
    })
    cy.intercept("POST", "**/signup").as("signup")

    // sign up
    cy.visit("/")
    cy.getByRole("link", {name: "Sign up"}).click()
    cy.get("#sign-username").clear().type(username)
    cy.get("#sign-password").clear().type(password)
    cy.get("#signInModal .modal-footer").contains("button", "Sign up").click()
    cy.wait("@signup").its("response.statusCode").should("eq", 200)

    // login
    cy.getByRole("link", {name: "Log in"}).click()
    cy.get("#loginusername").clear().type(username)
    cy.get("#loginpassword").clear().type(password)
    cy.get(".modal-footer button").contains("Log in").click()
    cy.get("#navbarExample ul li").contains(`Welcome ${username}`).should("be.visible")
}

const sessionLoginAPI = (username, password) => {
    console.log("[debug]: login with api")
    cy.request(
        "POST", 
        "https://api.demoblaze.com/signup",
        {
            username,
            password: btoa(password)
        }
    ).its("status").should("eq", 200)

    cy.request(
        "POST",
        "https://api.demoblaze.com/login",
        {
            username,
            password: btoa(password)
        }
    ).then(res=>{
        const token = res.body.replace("Auth_token: ", "")
        cy.setCookie("tokenp_", token)
    })
}

const sessionLoginStrategy = {
    api: sessionLoginAPI,
    ui: sessionLoginUI
}

export class StrategySessionLogin {
    setupLoginStrategy(
        method = "api",
        username,
        password
    ){
        sessionLoginStrategy[method](username, password)
    }
}
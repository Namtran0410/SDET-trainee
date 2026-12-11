export class LandingNavigationAction {
    /** @param {import("../pages/landing.page").LandingPageNavigationBar} navbar */
    constructor(navbar) {
        this.page = navbar
    }

    navigationAccessLink(){
        console.log("[actions]: navigation by link")
        cy.visit("/")
        cy.url().should("contain", "https://www.demoblaze.com/")
    }

    navigationByPageBy(method){
        console.log("[actions]: navigation by page title")
        switch(method) {
            case "title":
                this.page.navTextTitle.click()
                break
            case "image":
                this.page.navIconTitle.click()
                break
        }

        cy.url().should("contain", "index.html")
    }

    navigationTo(screen){
        const screenMetrics = {
            home: this.page.navHomeButton,
            contact: this.page.navContactButton,
            aboutUs: this.page.navAboutUsButton,
            cart: this.page.navCartButton,
            login: this.page.navLoginButton,
            signup: this.page.navSignupButton
        }
        screenMetrics[screen].click()
    }

}

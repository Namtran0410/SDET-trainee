import { Component } from "./base.component"
export class LandingPageNavigationBar extends Component {
    constructor(){
        super("#narvbarx")
    }
    get navIconTitle(){
        return this.find("a", "nava")
    }
    get navTextTitle(){
        return this.root().contains("a","PRODUCT STORE")
    }
    get navHomeButton(){
        return this.root().contains("a", "Home")
    }
    get navContactButton(){
        return this.root().contains("a", "Contact")
    }
    get navAboutUsButton(){
        return this.root().contains("a", "About us")
    }
    get navCartButton(){
        return this.root().contains("a","Cart")
    }
    get navLoginButton(){
        return this.root().contains("a","Log in")
    }
    get navSignupButton(){
        return this.root().contains("a","Sign up")
    }

}

export class LandingPageCategories {
    get categoriesTextTitle() {
        return cy.getByRole("link", {name: "CATEGORIES"})
    }
    get categoriesPhoneButton(){
        return cy.getByRole("link", {name: "Phones"})
    }
    get categoriesLaptopButton(){
        return cy.getByRole("link", {name: "Laptops"})
    }
    get categoriesMonitorButton(){
        return cy.getByRole("link", {name: "Monitors"})
    }
}

export class LandingPageProducts {
    productCard(title) {
        return cy.contains(".card-block", title)
    }
}

export const landingPage = {
    navigation: new LandingPageNavigationBar(),
    category: new LandingPageCategories(),
    product: new LandingPageProducts()
}
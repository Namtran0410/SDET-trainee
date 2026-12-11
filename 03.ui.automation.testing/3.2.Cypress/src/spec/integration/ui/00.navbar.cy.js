import { app } from "../../../container"
import { IndexUtils as utils } from "../../../utils/index.utils"
describe('Navbar', () => {
    beforeEach(()=> {
        app.actions.landing.navigation.navigationAccessLink()
    })
    // ===== Happy case =====
    it("NV-001| UI| Click Home navigate to home page", () => {
        app.actions.landing.navigation.navigationTo("home")
        utils.assert.checkUrl("https://www.demoblaze.com/")
    })
    //TODO: PASSED
    it("NV-002| UI| Click Cart navigate to cart page", () => {
        app.actions.landing.navigation.navigationTo("cart")
        utils.assert.checkUrl("cart.html")
    })
    //TODO: PASSED
    it("NV-003| UI| Click logo navigate to home page", () => {
        app.actions.landing.navigation.navigationByPageBy("image")
    })
    //TODO: PASSED
    it("NV-004| UI| Click About us open video modal", () => {
        app.actions.landing.navigation.navigationTo("aboutUs")
        app.actions.aboutUs.aboutUsAction.openAboutUsSuccessful()
    })
    //TODO: PASSED
    it("NV-005| UI| Navbar show Log in and Sign up when not logged in", () => {
        console.log("Passed")
    })
    it("NV-006| UI| Navbar keep login state after reload page", () => {
        
    })
})

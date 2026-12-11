import { app } from "../../../container"
describe('Sign up', () => {
    // ===== Happy case =====
    it("SU-001| UI| Sign up send correct username and password to API", () => {
        app.actions.landing.navigation.navigationAccessLink()
        app.actions.landing.navigation.navigationTo("signup")
        app.actions.auth.signupActions.labelVisibled()
        app.actions.auth.signupActions.fill(`test_${Date.now()}`, "ThisIsPwd")
        app.actions.auth.signupActions.submit()
        app.actions.auth.signupActions.alertMessage().should("contain", "Sign up successful.")
    })
    it("SU-002| UI| Sign up success show success alert and close the form", () => {
    })

    // ===== Validation case =====
    it("SU-003| UI| Sign up with empty username and password show required alert", () => {
    })

    // ===== Negative case =====
    it("SU-004| UI| Sign up with exist username show user already exist alert", () => {
    })
})

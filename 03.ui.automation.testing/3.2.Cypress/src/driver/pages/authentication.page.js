import { Component } from "./base.component"

export class LoginPage extends Component {
    constructor(){
        super("#logInModal")
    }
    get windowsLoginTitle(){
        return this.find("#logInModalLabel")
    }
    get windowsUsernameLabel(){
        return this.find("label[for='log-name']")
    }
    get windowsUsernameInputField(){
        return this.find("#loginusername")
    }
    get windowsPasswordLabel(){
        // label[for='log-pass'] bị trùng với label lỗi #errorl, nên tìm theo chữ
        return this.root().contains("label", "Password:")
    }
    get windowsPasswordInputField(){
        return this.find("#loginpassword")
    }
    get windowsCloseButton(){
        return this.find(".modal-footer").contains("button", "Close")
    }
    get windowsLoginButton(){
        return this.find(".modal-footer").contains("button", "Log in")
    }
    get windowsEscapeButton(){
        return this.find(".modal-header .close")
    }
}

export class SignupPage extends Component {
    constructor(){
        super("#signInModal")
    }
    get windowsSignupTitle(){
        return this.find("#signInModalLabel")
    }
    get windowsUsernameLabel(){
        return this.find("label[for='sign-username']")
    }
    get windowsUsernameInputField(){
        return this.find("#sign-username")
    }
    get windowsPasswordLabel(){
        return this.find("label[for='sign-password']")
    }
    get windowsPasswordInputField(){
        return this.find("#sign-password")
    }
    get windowsCloseButton(){
        return this.find(".modal-footer").contains("button", "Close")
    }
    get windowsSignupButton(){
        return this.find(".modal-footer").contains("button", "Sign up")
    }
    get windowsEscapeButton(){
        return this.find(".modal-header .close")
    }
}
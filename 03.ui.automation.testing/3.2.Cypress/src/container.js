// Composition root: nơi DUY NHẤT gọi `new` và nối các tầng với nhau.
// Thứ tự nối đi theo luồng tầng: pages/components → actions → domain.
import { LandingPageNavigationBar } from "./driver/pages/landing.page"
import { LandingNavigationAction } from "./driver/actions/landing.actions"
import { AboutUsPage } from "./driver/pages/aboutUs.page"
import { AboutUsFuncAction } from "./driver/actions/aboutUs.actions"
import { SignupPage, LoginPage } from "./driver/pages/authentication.page"
import { SignupActions, LoginActions } from "./driver/actions/auth.action"

// Quy tắc đặt tên: <màn hình><vùng><Tầng>
//   ví dụ: landingNavbarPage, landingNavbarActions, aboutUsPage, aboutUsActions

// ===== 1. Pages / components =====
const landingNavbarPage = new LandingPageNavigationBar()
const aboutUsPage = new AboutUsPage()
const signupPage = new SignupPage()
const loginPage = new LoginPage()

// ===== 2. Actions =====
const landingNavbarActions = new LandingNavigationAction(landingNavbarPage)
const aboutUsActions = new AboutUsFuncAction(aboutUsPage)
const signupActions = new SignupActions(signupPage)
const loginActions = new LoginActions(loginPage)

// ===== 3. Domain =====
// (chưa có)

// ===== Export: chỉ xuất những gì spec được phép dùng (không xuất pages) =====
export const app = {
    actions: {
        landing: {
            navigation: landingNavbarActions,
        },
        aboutUs: {
            aboutUsActions
        },
        auth: {
            loginActions,
            signupActions
        }
    },
}

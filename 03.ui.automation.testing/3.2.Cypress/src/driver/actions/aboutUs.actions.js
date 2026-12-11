
export class AboutUsFuncAction {
    /** @param {import("../pages/aboutUs.page").AboutUsPage} page */ 
    constructor(page){
        this.page = page
    }
    openAboutUsSuccessful(){
        this.page.windowsAboutUsTitle.should("be.visible")
        this.page.windowsAboutUsVideo.should("be.visible")
        this.page.windowsAboutUsCloseButton.should("be.visible")
        this.page.windowsAboutUsEscapeButton.should("be.visible")
        this.page.windowsAboutUsVideoStartButton.should("be.visible")
    }
}


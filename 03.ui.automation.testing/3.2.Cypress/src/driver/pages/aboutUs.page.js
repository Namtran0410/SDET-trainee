export class AboutUsPage {
    get windowsAboutUsTitle(){
        return cy.get(".modal-content #videoModalLabel").contains("About us")
    }
    get windowsAboutUsVideo(){
        return cy.get(".modal-body #example-video")
    }
    get windowsAboutUsVideoStartButton(){
        return cy.get(".vjs-big-play-button")
    }
    get windowsAboutUsCloseButton(){
        return cy.get("#videoModal .modal-footer").contains("button", "Close")
    }
    get windowsAboutUsEscapeButton(){
        return cy.get(".modal-header .close" )
    }
}

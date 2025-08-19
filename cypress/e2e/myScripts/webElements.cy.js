describe ('cypress test', () => {
    it('Navigate to web element texts', () => {
        cy.once('uncaught:exception', () => false)
        cy.visit('https://www.admlucid.com')
        cy.contains('tests').click()
        cy.contains('Web_Elements').click({force:true})
        cy.get('#Text1').clear().type('Welcome to cypress testing')
    })

    it('Enter texts in TextArea', () => {
        cy.once('uncaught:exception', () => false)
        cy.visit('https://www.admlucid.com')
        cy.contains('tests').click()
        cy.contains('Web_Elements').click({force:true})
        cy.get('.TextArea3').clear().type('we call these action commands')
    })

    it('Click on button 1', () => {
        cy.once('uncaught:exception', () => false)
        cy.visit('https://www.admlucid.com')
        cy.contains('tests').click()
        cy.contains('Web_Elements').click({force:true})
        cy.get('#Button1').click()
    })

    it('Click on Choose File 3', () => {
        cy.once('uncaught:exception', () => false)
        cy.visit('https://www.admlucid.com')
        cy.contains('tests').click()
        cy.contains('Web_Elements').click({force:true})
        cy.get('.File3').click({force:true})
    })

})
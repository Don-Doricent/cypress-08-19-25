describe('cypress test', () => {
    it('Navigate to adm lucid', () => {
       // cy.visit('https://www.admlucid.com/')
        cy.visit('/') // / means base or base url
        cy.url().should('contains', 'admlucid')
        cy.title().should('eq', 'Home Page - Admlucid')
    })

    it('Login adm lucid', () => {
        cy.Login('test2@admlucid.com', 'fashudhajd')
    })
})
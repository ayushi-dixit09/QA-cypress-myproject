describe('first test suite for cypress website',()=>{
    it('open the website and load successfully',()=>{
       cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')
       cy.get('.search-keyword').type('cucumber').should('be.visible')
       
       

    })

})
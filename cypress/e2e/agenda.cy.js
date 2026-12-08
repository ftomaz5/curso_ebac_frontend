describe('Agenda de contatos', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('.contato').then(($lista) => {
      const total = $lista.length

      cy.get('input[type="text"]').type('Flavio Tomaz')
      cy.get('input[type="email"]').type('flavio@teste.com')
      cy.get('input[type="tel"]').type('43999998888')
      cy.get('.adicionar').click()

      cy.get('.contato').should('have.length', total + 1)
      cy.get('.contato').last().should('contain', 'Flavio Tomaz')
      cy.get('.contato').last().should('contain', 'flavio@teste.com')
      cy.get('.contato').last().should('contain', '43999998888')
    })
  })

  it('Deve alterar um contato', () => {
    cy.get('.contato').first().find('.edit').click()

    cy.get('input[type="text"]').clear().type('Contato Alterado')
    cy.get('input[type="email"]').clear().type('alterado@teste.com')
    cy.get('input[type="tel"]').clear().type('43911112222')
    cy.get('.alterar').click()

    cy.get('.contato').first().should('contain', 'Contato Alterado')
    cy.get('.contato').first().should('contain', 'alterado@teste.com')
    cy.get('.contato').first().should('contain', '43911112222')
  })

  it('Deve remover um contato', () => {
    cy.get('.contato').then(($lista) => {
      const total = $lista.length
      const nome = $lista.first().find('li').first().text()

      cy.get('.contato').first().find('.delete').click()

      cy.get('.contato').should('have.length', total - 1)
      cy.get('.contato').should('not.contain', nome)
    })
  })
})

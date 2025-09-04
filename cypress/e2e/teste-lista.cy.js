describe('lista de tarefas', () => {
  beforeEach(() => {
    // Visitar a página antes de cada teste
    cy.visit('https://kaiquecovo.github.io/pagina-html-inserir-tabela-teste-e2e/')
  })

  it('Deve adicionar uma nova tarefa', () => {
    cy.get('#input-item').type('Comprar Cerveja')
    cy.get('button[type="submit"]').click()
    // Verifica se a tarefa foi adicionada na tabela
    cy.get('#tabela-itens tbody tr').should('have.length', 1)
    cy.get('#tabela-itens tbody tr').contains('Comprar Cerveja')
  })

  it('Não deve adicionar tarefa sem nome', () => {
    cy.get('button[type="submit"]').click()
    // Verifica que não há tarefas adicionadas
    cy.get('#tabela-itens tbody tr').should('have.length', 0)
  })
})
     cy.get('li').should('exist')
cy.get('li').should('have.length', 1)
cy.get('li').contains('Comprar Cerveja')

import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";

Given("I open Digikala homepage", () => {
  cy.visit("https://www.digikala.com/");
});

When("I click on the search container", () => {
  cy.get('[data-cro-id="searchbox-click"]').click()
})

When("I type کتاب in the search input", () => {
  cy.get('[placeholder="جستجو در همه کالاها"]').type('کتاب')
})

Then("I should see a search box field", () => {
  cy.get('[data-cro-id="searchbox-click"]').should(
    "have.length.at.least",
    1,
  );
});

Then("The search input should become visible", () => {
  cy.get('[placeholder="جستجو در همه کالاها"]').should(
    "have.length.at.least",
    1,
  );
})

Then("The search input should contain کتاب", () => {
  cy.get('[placeholder="جستجو در همه کالاها"]').should('have.value', 'کتاب')
})

Then("The search suggestions should be included کتاب", () => {
  cy.get('a[data-suggestion]')
  .should(
    "have.length.at.least",
    1,
  )
  .each(($suggestions) => {
    expect($suggestions.attr('data-suggestion')).to.include('کتاب')
  })
})
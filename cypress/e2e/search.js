import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";

Given("I open Digikala homepage", () => {
  cy.visit("https://www.digikala.com/");
});

When("I click on the search container", () => {
  cy.get('[data-cro-id="searchbox-click"]').click()
})

When("I type {string} in the search input", (searchItem) => {
  cy.get('[placeholder="جستجو در همه کالاها"]').type(searchItem)
})

When("I press Enter", () => {
  cy.get('[placeholder="جستجو در همه کالاها"]').invoke("val").as("expectedValue")
  cy.url().as("currentURL")
  cy.get('[placeholder="جستجو در همه کالاها"]').type("{enter}")
})

When("I click on the clear search button", () => {
  cy.get('[data-cro-id="searchbox-click"] [name="nav-close"]').click()
})

When("I select a search suggestion",() => {
  cy.get('a[data-suggestion]').should("have.length.at.least",1).first()
  .then(($suggestion) => {
    const selectedUrl = $suggestion.attr("href")
    cy.wrap(selectedUrl).as("selectedUrl")
    cy.wrap($suggestion).click()
  })
})

Then("I should see a search box field", () => {
  cy.get('[data-cro-id="searchbox-click"]').should("have.length.at.least",1);
});

Then("The search input should become visible", () => {
  cy.get('[placeholder="جستجو در همه کالاها"]').should("have.length.at.least",1)
})

Then("The search input should contain {string}", (searchResult) => {
  cy.get('[placeholder="جستجو در همه کالاها"]').should('have.value', searchResult)
})

Then("The search suggestions should be included {string}", (searchSuggestion) => {
  cy.get('a[data-suggestion]')
  .should("have.length.at.least",1)
  .each(($suggestions) => {
    expect($suggestions.attr('data-suggestion')).to.include(searchSuggestion)
  })
})

Then("the search input should contain {string}", (searchTerm) => {
  cy.get('[data-cro-id="searchbox-type"]').find('[placeholder="جستجو"]') 
  .should('have.value', searchTerm)
})

Then("The search input should be empty", () => {
  cy.get('[placeholder="جستجو در همه کالاها"]')
  .should('have.value', '')
})

Then("The clear search button should be visible", () => {
  cy.get('[data-cro-id="searchbox-click"] [name="nav-close"]').should("be.visible")
})

Then("The clear search button should not be exist", () => {
  cy.get('[data-cro-id="searchbox-click"] [name="nav-close"]').should("not.exist")
})

Then("The search suggestions should not exist", () => {
  cy.get('a[data-suggestion]')
  .should("not.exist")
})

Then("I should be redirected to the search results page", () => {
  cy.get('@expectedValue').then((val) => {
    cy.url().should((url) => {
      const currentUrl = new URL(url)
      expect(currentUrl.pathname).to.include("/search/")
      expect(currentUrl.searchParams.get("q")).to.equal(val)
    })
  })
})

Then("I should be redirected to the selected suggestion page", () => {
  cy.get("@selectedUrl").then((selectedUrl) => {

    const expectedUrl = new URL(selectedUrl, Cypress.config("baseUrl"))
    cy.location("pathname").should("equal", expectedUrl.pathname)
    cy.location("search").should("equal", expectedUrl.search)
  })
})

Then("The current page URL should remain unchanged",() => {
  cy.get("@currentURL").then((url) => {
    cy.url().should("equal", url)
    console.log(url)
  })
})

Feature: Digikala Product Search

    Scenario: Verify search box is visible
        Given I open Digikala homepage
        Then I should see a search box field

    Scenario: Activate search input
        Given I open Digikala homepage
        When I click on the search container
        Then The search input should become visible 

    Scenario: Enter a product name in search input
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        Then The search input should contain "کتاب"

    Scenario: Display search suggestions
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        Then The search suggestions should be included "کتاب"

    Scenario: Preserve search term in search input
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        And I press Enter
        Then the search input should contain "کتاب"

    Scenario: Clear search input
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        And I click on the clear search button
        Then The search input should be empty

    Scenario: Display clear search button when input has value
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        Then The clear search button should be visible

    Scenario: delete clear button when search input is empty
        Given I open Digikala homepage
        When I click on the search container
        Then The clear search button should not be exist

    Scenario: delete clear button when input cleared
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        And I click on the clear search button
        Then The clear search button should not be exist

    Scenario: Clear search suggestions when clicking clear button
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        And I click on the clear search button
        Then The search suggestions should not exist

    Scenario: Navigate to search results page
        Given I open Digikala homepage
        When I click on the search container
        And I type "سنجاب" in the search input
        And I press Enter
        Then I should be redirected to the search results page

    Scenario: Select a search suggestion
        Given I open Digikala homepage
        When I click on the search container
        And I type "کتاب" in the search input
        And I select a search suggestion
        Then I should be redirected to the selected suggestion page

    Scenario: Prevent search with empty input
        Given I open Digikala homepage
        When I click on the search container
        And I press Enter
        Then The current page URL should remain unchanged
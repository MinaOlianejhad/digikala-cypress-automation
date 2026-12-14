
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
    And I type کتاب in the search input
    Then The search input should contain کتاب

    Scenario: Display search suggestions
    Given I open Digikala homepage
    When I click on the search container
    And I type کتاب in the search input
    Then The search suggestions should be included کتاب
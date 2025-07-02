Feature: End-To-End flow

    @Validation @Regression @Smoke
    Scenario: Place order
        Given user logged in with "prashant2025@gmail.com" and "Prashant@2025"
        And user search "ADIDAS ORIGINAL" and add product to the cart
        And user navigates to the cart page
        And user validate added product
        And user navigates to user details page
        And user fills user details "prashant2025@gmail.com" and "India"
        And user navigates to order confirmation page
        And user validate order details
        And user navigates to order page
        And user validate order
        And user validate order summary

    @Validation @DryRun
    Scenario Outline: Error msg validation
        Given user logged in with "<username>" and "<password>" for error validation
        And error is msg is displayed
        Examples:
            | username               | password      |
            | prashant2025@gmail.com | Prashant@2025 |
            | prashant2026@gmail.com | Prashant@2026 |



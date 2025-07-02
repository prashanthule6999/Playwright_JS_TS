Feature: Error msg validation

    @Validation @DryRun
    Scenario Outline: Error msg validation
        Given user logged in with "<username>" and "<password>" for error validation
        And error is msg is displayed
        Examples:
            | username               | password      |
            | prashant2025@gmail.com | Prashant@2025 |
            | prashant2026@gmail.com | Prashant@2026 |
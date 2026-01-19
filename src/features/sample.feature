Feature: Android Settings App Test

  @smoke
  Scenario: User can navigate Settings app
    Given I launch the Settings app
    When I scroll down
    Then I should see the Settings screen

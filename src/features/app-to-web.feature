Feature: App to Web Navigation

  # Note: This feature requires an app with embedded WebView support
  # External browser (Chrome/Safari) contexts are not accessible via Appium
  # This is a known limitation - see README Known Issues section
  
  @app-to-web @skip
  Scenario: User navigates from app to browser and back
    Given I launch the Settings app
    When I open a web URL "https://www.google.com"
    And I perform web login
    Then I should switch back to the app
    And I should see the Settings screen

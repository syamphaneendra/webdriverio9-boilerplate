# Contributing Guide

## Adding New Tests

### 1. Create Feature File
Create a new `.feature` file in `src/features/`:
```gherkin
Feature: Login Functionality

  Scenario: Successful login
    Given I am on the login screen
    When I enter valid credentials
    Then I should see the home screen
```

### 2. Create Step Definitions
Create corresponding step file in `src/steps/`:
```typescript
import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pages/LoginPage';
import logger from '../utils/logger';

Given(/^I am on the login screen$/, async () => {
  logger.info('Navigating to login screen');
  await LoginPage.waitForLoginScreen();
});
```

### 3. Create Page Object
Create page object in `src/pages/`:
```typescript
import { BasePage } from './BasePage';

class LoginPage extends BasePage {
  get usernameInput() {
    return $('~username');
  }

  async enterCredentials(username: string, password: string) {
    await this.tap('~username');
    await this.usernameInput.setValue(username);
  }
}

export default new LoginPage();
```

## Code Style Guidelines

- Use TypeScript for all test code
- Follow Page Object Model pattern
- Add logging for important test steps
- Use descriptive variable and function names
- Add comments for complex logic

## Testing Guidelines

- Each scenario should be independent
- Use meaningful scenario names
- Keep scenarios focused and concise
- Use tags for test organization (@smoke, @regression)
- Clean up test data after execution

import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import SettingsPage from '../pages/SettingsPage';
import logger from '../utils/logger';

Given(/^I launch the Settings app$/, async () => {
  logger.info('Launching Settings app');
  await driver.pause(3000);
});

When(/^I scroll down$/, async () => {
  logger.info('Scrolling down');
  await SettingsPage.scrollDown();
});

Then(/^I should see the Settings screen$/, async () => {
  logger.info('Verifying Settings screen is displayed');
  const isDisplayed = await SettingsPage.isSettingsDisplayed();
  expect(isDisplayed).toBe(true);
  logger.info('Settings screen verified successfully');
});

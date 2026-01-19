import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { ContextSwitcher } from '../utils/ContextSwitcher';
import WebViewPage from '../pages/WebViewPage';
import SettingsPage from '../pages/SettingsPage';
import { deviceConfig } from '../../device.config';
import logger from '../utils/logger';

When(/^I open a web URL "([^"]*)"$/, async (url: string) => {
  logger.info(`Opening web URL: ${url}`);
  // Use utility to switch to browser (auto-detects platform)
  await ContextSwitcher.switchToBrowser();
  await driver.pause(2000);
  // Navigate to URL
  await driver.url(url);
  await driver.pause(3000);
});

When(/^I perform web login$/, async () => {
  logger.info('Performing web login in browser');
  
  // Already in webview context from switchToBrowser()
  // Now you can interact with web elements
  logger.info('Interacting with web page');
  
  // Example: Fill login form (customize based on your web app)
  // await WebViewPage.fillInput('#username', 'testuser');
  // await WebViewPage.fillInput('#password', 'password123');
  // await WebViewPage.clickElement('#login-button');
  
  await driver.pause(2000);
});

Then(/^I should switch back to the app$/, async () => {
  logger.info('Switching back to app');
  await ContextSwitcher.switchBackToApp(
    deviceConfig.appPackage,
    deviceConfig.bundleId
  );
});

import { deviceConfig } from './device.config';
import logger from './src/utils/logger';

export const config = {
  runner: 'local',
  specs: ['./src/features/**/*.feature'],
  exclude: [],
  maxInstances: 1,
  capabilities: [{
    platformName: deviceConfig.platformName,
    'appium:deviceName': deviceConfig.deviceName,
    'appium:platformVersion': deviceConfig.platformVersion,
    'appium:automationName': deviceConfig.automationName,
    ...(deviceConfig.appPackage && { 'appium:appPackage': deviceConfig.appPackage }),
    ...(deviceConfig.appActivity && { 'appium:appActivity': deviceConfig.appActivity }),
    ...(deviceConfig.bundleId && { 'appium:bundleId': deviceConfig.bundleId }),
    'appium:newCommandTimeout': deviceConfig.newCommandTimeout,
    'appium:noReset': false,
    'appium:fullReset': false,
    'appium:autoWebview': false,  // Don't auto-switch to webview
    'appium:nativeWebScreenshot': true,  // Enable screenshots in webview
    'appium:chromedriverExecutable': process.env.CHROMEDRIVER_PATH || undefined  // Custom chromedriver path if needed
  }],
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  services: ['appium'],
  framework: 'cucumber',
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],
  cucumberOpts: {
    require: ['./src/steps/**/*.ts'],
    backtrace: false,
    requireModule: [],
    dryRun: false,
    failFast: false,
    name: [],
    snippets: true,
    source: true,
    strict: false,
    tagExpression: '',
    timeout: 60000,
    ignoreUndefinedDefinitions: false,
    retry: 1  // Retry failed scenarios once
  },
  
  beforeScenario: function() {
    logger.info('Starting new scenario - Resetting app state');
  },
  
  afterScenario: async function() {
    logger.info('Scenario completed - Resetting app');
    await driver.execute('mobile: terminateApp', { 
      appId: deviceConfig.appPackage || deviceConfig.bundleId 
    });
    await driver.execute('mobile: activateApp', { 
      appId: deviceConfig.appPackage || deviceConfig.bundleId 
    });
  },
  
  afterTest: async function(test: any, context: any, result: any) {
    if (result.error) {
      logger.error(`Test failed: ${test.title}`);
      await driver.takeScreenshot();
    }
  },
  
  onPrepare: function() {
    logger.info('Test execution started');
  },
  
  onComplete: function() {
    logger.info('Test execution completed');
  }
};

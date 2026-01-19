type Platform = 'Android' | 'iOS';

interface DeviceConfig {
  platformName: Platform;
  deviceName: string;
  platformVersion: string;
  automationName: string;
  appPackage?: string;
  appActivity?: string;
  bundleId?: string;
  newCommandTimeout: number;
}

export const androidConfig: DeviceConfig = {
  platformName: 'Android',
  deviceName: 'sdk_gphone64_arm64',
  platformVersion: '13.0',
  automationName: 'UiAutomator2',
  appPackage: 'com.android.settings',
  appActivity: '.Settings',
  // Session closes after 4 minutes of inactivity
  newCommandTimeout: 240
};

export const iosConfig: DeviceConfig = {
  platformName: 'iOS',
  deviceName: 'iPhone 15',
  platformVersion: '17.0',
  automationName: 'XCUITest',
  bundleId: 'com.apple.Preferences',
  newCommandTimeout: 240
};

// Switch between Android and iOS by changing this
export const deviceConfig = androidConfig;

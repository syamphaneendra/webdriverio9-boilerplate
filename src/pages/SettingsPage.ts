import { BasePage } from './BasePage';
import { MobileGestures } from '../utils/MobileGestures';

class SettingsPage extends BasePage {
  async scrollDown() {
    await MobileGestures.scrollDown();
  }

  async isSettingsDisplayed() {
    const settingsElement = await $('android=new UiSelector().textContains("Settings")');
    return await settingsElement.isDisplayed();
  }
}

export default new SettingsPage();

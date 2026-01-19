import { BasePage } from './BasePage';
import { ContextSwitcher } from '../utils/ContextSwitcher';
import logger from '../utils/logger';

class WebViewPage extends BasePage {
  /**
   * Navigate to URL in webview
   */
  async navigateToUrl(url: string) {
    logger.info(`Navigating to URL: ${url}`);
    await ContextSwitcher.openUrl(url);
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad() {
    await driver.waitUntil(
      async () => {
        const readyState = await driver.execute(() => document.readyState);
        return readyState === 'complete';
      },
      {
        timeout: 30000,
        timeoutMsg: 'Page did not load within 30 seconds'
      }
    );
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return await driver.getTitle();
  }

  /**
   * Execute JavaScript in webview
   */
  async executeScript(script: string) {
    return await driver.execute(script);
  }

  /**
   * Fill input field (works in webview)
   */
  async fillInput(selector: string, text: string) {
    const element = await $(selector);
    await element.setValue(text);
  }

  /**
   * Click element (works in webview)
   */
  async clickElement(selector: string) {
    const element = await $(selector);
    await element.click();
  }

  /**
   * Switch back to native app
   */
  async switchBackToApp() {
    await ContextSwitcher.switchToNativeApp();
  }
}

export default new WebViewPage();

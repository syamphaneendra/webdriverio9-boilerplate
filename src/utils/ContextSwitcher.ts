import logger from './logger';

export class ContextSwitcher {
  /**
   * Get all available contexts (NATIVE_APP, WEBVIEW, etc.)
   */
  static async getContexts(): Promise<string[]> {
    const contexts = await driver.getContexts() as string[];
    logger.info(`Available contexts: ${contexts.join(', ')}`);
    return contexts;
  }

  /**
   * Get current context
   */
  static async getCurrentContext(): Promise<string> {
    const context = await driver.getContext() as string;
    logger.info(`Current context: ${context}`);
    return context;
  }

  /**
   * Switch to native app context
   */
  static async switchToNativeApp() {
    logger.info('Switching to NATIVE_APP context');
    await driver.switchContext('NATIVE_APP');
  }

  /**
   * Switch to webview context
   * @param contextName - Optional specific webview context name
   */
  static async switchToWebView(contextName?: string) {
    const contexts = await this.getContexts();
    
    if (contextName) {
      logger.info(`Switching to specific webview: ${contextName}`);
      await driver.switchContext(contextName);
    } else {
      // Find first webview context
      const webviewContext = contexts.find(ctx => ctx.includes('WEBVIEW'));
      if (webviewContext) {
        logger.info(`Switching to webview: ${webviewContext}`);
        await driver.switchContext(webviewContext);
      } else {
        throw new Error('No webview context found');
      }
    }
  }

  /**
   * Switch to Chrome browser (Android)
   */
  static async switchToChrome() {
    logger.info('Switching to Chrome browser');
    await driver.execute('mobile: startActivity', {
      intent: 'android.intent.action.VIEW',
      data: 'https://www.google.com',
      package: 'com.android.chrome'
    });
    await driver.pause(3000);
    // Wait for webview context
    const webviewContext = await this.waitForWebView(10000);
    await this.switchToWebView(webviewContext);
  }

  /**
   * Switch to Safari browser (iOS)
   */
  static async switchToSafari() {
    logger.info('Switching to Safari browser');
    await driver.execute('mobile: launchApp', {
      bundleId: 'com.apple.mobilesafari'
    });
    await driver.pause(3000);
    // Wait for webview context
    const webviewContext = await this.waitForWebView(10000);
    await this.switchToWebView(webviewContext);
  }

  /**
   * Switch to browser (automatically detects platform)
   */
  static async switchToBrowser() {
    const capabilities = await driver.capabilities;
    const platform = capabilities.platformName?.toLowerCase();
    
    if (platform === 'android') {
      await this.switchToChrome();
    } else if (platform === 'ios') {
      await this.switchToSafari();
    } else {
      throw new Error(`Unsupported platform: ${platform}`);
    }
  }

  /**
   * Open URL in webview or browser
   */
  static async openUrl(url: string) {
    logger.info(`Opening URL: ${url}`);
    const currentContext = await this.getCurrentContext();
    
    if (currentContext === 'NATIVE_APP') {
      // Try to switch to webview first
      try {
        await this.switchToWebView();
        await driver.url(url);
      } catch (error) {
        logger.warn('No webview found, opening in browser');
        // Open in external browser
        await driver.execute('mobile: startActivity', {
          intent: 'android.intent.action.VIEW',
          data: url
        });
      }
    } else {
      await driver.url(url);
    }
  }

  /**
   * Wait for webview to load
   */
  static async waitForWebView(timeout: number = 10000) {
    logger.info('Waiting for webview to load');
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      const contexts = await this.getContexts();
      const webviewContext = contexts.find(ctx => ctx.includes('WEBVIEW'));
      
      if (webviewContext) {
        logger.info('Webview loaded successfully');
        return webviewContext;
      }
      
      await driver.pause(500);
    }
    
    throw new Error('Webview did not load within timeout');
  }

  /**
   * Switch back to app from browser
   */
  static async switchBackToApp(appPackage?: string, bundleId?: string) {
    logger.info('Switching back to app');
    
    if (appPackage) {
      // Android
      await driver.execute('mobile: activateApp', { appId: appPackage });
    } else if (bundleId) {
      // iOS
      await driver.execute('mobile: activateApp', { appId: bundleId });
    }
    
    await driver.pause(1000);
    await this.switchToNativeApp();
  }
}

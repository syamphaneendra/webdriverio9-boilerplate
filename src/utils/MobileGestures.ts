import logger from './logger';

export class MobileGestures {
  /**
   * Scroll down on the screen
   */
  static async scrollDown(distance: number = 500) {
    logger.info('Performing scroll down gesture');
    await driver.execute('mobile: scrollGesture', {
      left: 100,
      top: 500,
      width: 200,
      height: distance,
      direction: 'down',
      percent: 3.0
    });
  }

  /**
   * Scroll up on the screen
   */
  static async scrollUp(distance: number = 500) {
    logger.info('Performing scroll up gesture');
    await driver.execute('mobile: scrollGesture', {
      left: 100,
      top: 500,
      width: 200,
      height: distance,
      direction: 'up',
      percent: 3.0
    });
  }

  /**
   * Swipe left
   */
  static async swipeLeft() {
    logger.info('Performing swipe left gesture');
    await driver.execute('mobile: swipeGesture', {
      left: 300,
      top: 500,
      width: 200,
      height: 100,
      direction: 'left',
      percent: 0.75
    });
  }

  /**
   * Swipe right
   */
  static async swipeRight() {
    logger.info('Performing swipe right gesture');
    await driver.execute('mobile: swipeGesture', {
      left: 100,
      top: 500,
      width: 200,
      height: 100,
      direction: 'right',
      percent: 0.75
    });
  }

  /**
   * Long press on element
   */
  static async longPress(element: WebdriverIO.Element, duration: number = 2000) {
    logger.info('Performing long press gesture');
    await element.touchAction([
      { action: 'press' as const },
      { action: 'wait' as const, ms: duration },
      { action: 'release' as const }
    ] as any);
  }

  /**
   * Hide keyboard
   */
  static async hideKeyboard() {
    logger.info('Hiding keyboard');
    await driver.hideKeyboard();
  }
}

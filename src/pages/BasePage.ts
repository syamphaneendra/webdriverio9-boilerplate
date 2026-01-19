export class BasePage {
  async waitForElement(selector: string, timeout: number = 10000) {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  async tap(selector: string) {
    const element = await this.waitForElement(selector);
    await element.click();
  }

  async isDisplayed(selector: string): Promise<boolean> {
    const element = await $(selector);
    return await element.isDisplayed();
  }
}

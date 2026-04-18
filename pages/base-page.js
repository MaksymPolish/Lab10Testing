// pages/base-page.js
/**
 * @typedef {import('@playwright/test').Page} Page
 */

export class BasePage {
  /**
   * @param {Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /** Дочірні класи перевизначають */
  get path() {
    return '/';
  }

  async goto() {
    return this.page.goto(this.path, { waitUntil: 'networkidle' });
  }

  title() {
    return this.page.title();
  }
}

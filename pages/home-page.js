// pages/home-page.js
import { BasePage } from './base-page.js';

export class HomePage extends BasePage {
  get path() {
    return '/';
  }

  get signInLink() {
    return this.page.getByRole('link', { name: /sign[- ]?in|увійти/i });
  }

  get heroHeading() {
    return this.page.getByRole('heading').first();
  }

  async openSignIn() {
    await this.signInLink.click();
  }
}

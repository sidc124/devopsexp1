const { Builder, By, until } = require('selenium-webdriver');
const { expect } = require('chai');

const baseUrl = process.env.BASE_URL || 'http://localhost:3000';

describe('Release Console UI', function () {
  this.timeout(30000);
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser(process.env.BROWSER || 'chrome').build();
    await driver.get(baseUrl);
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  it('renders the deployment console', async function () {
    const heading = await driver.findElement(By.id('page-title'));
    expect(await heading.getText()).to.equal('Ship with a clear signal.');
    expect(await driver.findElement(By.id('environment')).isDisplayed()).to.equal(true);
  });

  it('deploys to the selected environment', async function () {
    const environment = await driver.findElement(By.id('environment'));
    await environment.sendKeys('Production');
    await driver.findElement(By.css('[data-testid="deploy-button"]')).click();

    const status = await driver.wait(until.elementLocated(By.css('[data-testid="deploy-status"]')), 5000);
    await driver.wait(until.elementTextContains(status, 'Deploy request sent to Production.'), 5000);
    expect(await status.getText()).to.equal('Deploy request sent to Production.');
  });
});

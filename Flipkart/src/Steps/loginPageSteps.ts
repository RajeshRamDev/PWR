import{expect, Page} from "@playwright/test";
import { LoginPage } from "../POM/loginPage";
type LoginDetails = {
    username: string;
    password: string;
};
export class LoginPageSteps{
    readonly page: Page;
    readonly loginPage: LoginPage;
constructor(page:Page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
}

/**
 * Steps to Login to the Application
 * @param {JSON} loginDetails and the schema is
 * {
 * "username": "<username>",
 * "password": "<password>"
 *}
 */
async logIntoApplication(loginDetails: JSON)
{
    //@ts-ignore
    await this.loginPage.fillUserName(loginDetails["username"]);
    //@ts-ignore
    await this.loginPage.fillPassword(loginDetails["password"]);
    await this.loginPage.clickLoginBtn();
    //@ts-ignore
    expect (await this.loginPage.getProfileName(loginDetails["username"])).toBeVisible();
}
    /**
     * Navigate to Application
     */
    async navigateToApplication(url: string) {
        await this.page.goto(url);
    }

    /**
     * Enter Username
     */
    async enterUsername(username: string) {
        await this.loginPage.fillUserName(username);
    }

    /**
     * Enter Password
     */
    async enterPassword(password: string) {
        await this.loginPage.fillPassword(password);
    }

    /**
     * Click Login Button
     */
    async clickLogin() {
        await this.loginPage.clickLoginBtn();
    }

    /**
     * Complete Login Flow
     */
   // async logIntoApplication(loginDetails:LoginDetails) {
     //   await this.enterUsername(loginDetails.username);
       // await this.enterPassword(loginDetails.password);
        //await this.clickLogin();

//        await this.loginPage.waitForProfileName(loginDetails.username);

  //      expect(
    //        await this.loginPage.isProfileNameVisible(loginDetails.username)
      //  ).toBeTruthy();
  //  }

    /**
     * Verify Login Button Visibility
     */
    async verifyLoginButtonVisible() {
        expect(await this.loginPage.isLoginBtnVisible()).toBeTruthy();
    }

    /**
     * Verify Login Button Enabled
     */
    async verifyLoginButtonEnabled() {
        expect(await this.loginPage.isLoginBtnEnabled()).toBeTruthy();
    }

    /**
     * Clear Login Fields
     */
    async clearLoginFields() {
        await this.loginPage.clearUserName();
        await this.loginPage.clearPassword();
    }

    /**
     * Verify Username Value
     */
    async verifyUsernameValue(expected: string) {
        const actual = await this.loginPage.getUserNameValue();
        expect(actual).toBe(expected);
    }

    /**
     * Verify Password Value
     */
    async verifyPasswordValue(expected: string) {
        const actual = await this.loginPage.getPasswordValue();
        expect(actual).toBe(expected);
    }

    /**
     * Login using Enter Key
     */
    async loginUsingEnter(loginDetails: LoginDetails) {
        await this.enterUsername(loginDetails.username);
        await this.enterPassword(loginDetails.password);
        await this.loginPage.pressEnterOnPassword();
    }

    /**
     * Hover and Click Login (UI interaction test)
     */
    async hoverAndClickLogin() {
        await this.loginPage.hoverLoginBtn();
        await this.loginPage.clickLoginBtn();
    }

    /**
     * Double Click Login (edge case)
     */
    async doubleClickLogin() {
        await this.loginPage.doubleClickLoginBtn();
    }

    /**
     * Verify Profile Name after Login
     */
    async verifyProfileName(username: string) {
        const text = await this.loginPage.getProfileNameText(username);
        expect(text).toContain(username);
    }

    /**
     * Wait for Login Button
     */
    async waitForLoginButton() {
        await this.loginPage.waitForLoginBtn();
    }

    /**
     * Take Screenshot of Login Button
     */
    async captureLoginButtonScreenshot(path: string) {
        await this.loginPage.screenshotLoginBtn(path);
    }

    /**
     * Scroll to Login Button
     */
    async scrollToLogin() {
        await this.loginPage.scrollToLoginBtn();
    }

    /**
     * Verify Username Editable
     */
    async verifyUsernameEditable() {
        expect(await this.loginPage.isUserNameEditable()).toBeTruthy();
    }

    /**
     * Verify Password Hidden
     */
    async verifyPasswordHidden() {
        expect(await this.loginPage.isPasswordHidden()).toBeTruthy();
    }

    /**
     * Get Login Button Text Assertion
     */
    async verifyLoginButtonText(expectedText: string) {
        const actual = await this.loginPage.getLoginBtnText();
        expect(actual).toBe(expectedText);
    }
    

    /**
     * Get Username Attribute Validation
     */
    async verifyUsernameAttribute(attr: string, expected: string) {
        const value = await this.loginPage.getUserNameAttribute(attr);
        expect(value).toBe(expected);
    }


}
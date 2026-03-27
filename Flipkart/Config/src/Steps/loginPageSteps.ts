import{expect, Page} from "@playwright/test";
import { LoginPage } from "../POM/loginPage";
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



}
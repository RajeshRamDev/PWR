import{Page,Locator}from "@playwright/test";
import { BaseClass } from "../Utility/baseClass";
export class LoginPage{
    readonly page: Page;
    readonly baseClass: BaseClass;
    readonly userName: Locator;
    readonly password: Locator;
    readonly logInBtn: Locator;
    //readonly profileName: Locator;

    
    constructor(page:Page)
    {
        this.page = page;
        this.baseClass = new BaseClass(this.page);
        this.userName= this.page.getByPlaceholder("username");
        this.password = this.page.locator("input[name=`password`]");
        this.logInBtn = this.page.getByRole("button",{name:"LogIn"});
       // this.profileName = this.page.getByRole("")
    }

    /**
     * Method to fill User Name
     * @param {string} username to be filled 
     */
    async fillUserName(username:string)
    {
        await this.baseClass.fill(this.userName,username);
    }
    /**
     * Method to fill Password
     * @param {string} password to be filled
     */
    async fillPassword(password:string)
    {
        await this.baseClass.fill(this.password,password);
    }
    /**
     * Method to Click Login Button     */
    async clickLoginBtn()
    {
        await this.baseClass.click(this.logInBtn);
    }
    /**
     * Method to get Profile Name locator
     * @param {string} userName to be displayed
     * @returns {Locator}
     */
 async getProfileName(userName:string):Promise<Locator>
    {
        return this.page.getByText(userName)

    }
     /**
     * Clear Username field
     */
    async clearUserName() {
        await this.baseClass.clear(this.userName);
    }

    /**
     * Clear Password field
     */
    async clearPassword() {
        await this.baseClass.clear(this.password);
    }

    /**
     * Hover on Login Button
     */
    async hoverLoginBtn() {
        await this.baseClass.hover(this.logInBtn);
    }

    /**
     * Double Click Login Button
     */
    async doubleClickLoginBtn() {
        await this.baseClass.doubleClick(this.logInBtn);
    }

    /**
     * Check if Login Button is visible
     */
    async isLoginBtnVisible(): Promise<boolean> {
        return await this.baseClass.isVisible(this.logInBtn);
    }

    /**
     * Check if Login Button is enabled
     */
    async isLoginBtnEnabled(): Promise<boolean> {
        return await this.baseClass.isEnabled(this.logInBtn);
    }

    /**
     * Get Username Input Value
     */
    async getUserNameValue(): Promise<string> {
        return await this.baseClass.getInputValue(this.userName);
    }

    /**
     * Get Password Input Value
     */
    async getPasswordValue(): Promise<string> {
        return await this.baseClass.getInputValue(this.password);
    }

    /**
     * Focus on Username field
     */
    async focusUserName() {
        await this.baseClass.focus(this.userName);
    }

    /**
     * Focus on Password field
     */
    async focusPassword() {
        await this.baseClass.focus(this.password);
    }

    /**
     * Press Enter on Password field
     */
    async pressEnterOnPassword() {
        await this.baseClass.press(this.password, "Enter");
    }

    /**
     * Type Username (slow typing)
     */
    async typeUserName(username: string) {
        await this.baseClass.type(this.userName, username);
    }

    /**
     * Type Password (slow typing)
     */
    async typePassword(password: string) {
        await this.baseClass.type(this.password, password);
    }

    /**
     * Wait for Login Button
     */
    async waitForLoginBtn() {
        await this.baseClass.waitFor(this.logInBtn);
    }

    /**
     * Take Screenshot of Login Button
     */
    async screenshotLoginBtn(path: string) {
        await this.baseClass.takeScreenshot(this.logInBtn, path);
    }

    /**
     * Scroll to Login Button
     */
    async scrollToLoginBtn() {
        await this.baseClass.scroll(this.logInBtn);
    }

    /**
     * Get Login Button Text
     */
    async getLoginBtnText(): Promise<string> {
        return await this.baseClass.getInnerText(this.logInBtn);
    }

    /**
     * Get Username Field Attribute
     */
    async getUserNameAttribute(attr: string) {
        return await this.baseClass.getAttribute(this.userName, attr);
    }

    /**
     * Check if Username is Editable
     */
    async isUserNameEditable(): Promise<boolean> {
        return await this.baseClass.isEditable(this.userName);
    }

    /**
     * Check if Password is Hidden (for negative scenarios)
     */
    async isPasswordHidden(): Promise<boolean> {
        return await this.baseClass.isHidden(this.password);
    }

    /**
     * Get Bounding Box of Login Button
     */
    async getLoginBtnPosition() {
        return await this.baseClass.getBoundingBox(this.logInBtn);
    }

    /**
     * Dispatch Click Event manually
     */
    async dispatchClickOnLogin() {
        await this.baseClass.dispatchEvent(this.logInBtn, "click");
    }

    /**
     * Evaluate custom JS on Login Button
     */
    async evaluateLoginBtn(fn: any) {
        return await this.baseClass.evaluate(this.logInBtn, fn);
    }

    /**
     * Get Profile Name Text
     */
    async getProfileNameText(userName: string): Promise<string | null> {
        const locator = await this.getProfileName(userName);
        return await this.baseClass.getTextContent(locator);
    }

    /**
     * Wait for Profile Name after login
     */
    async waitForProfileName(userName: string) {
        const locator = await this.getProfileName(userName);
        await this.baseClass.waitFor(locator);
    }

    /**
     * Verify Profile Name is visible
     */
    async isProfileNameVisible(userName: string): Promise<boolean> {
        const locator = await this.getProfileName(userName);
        return await this.baseClass.isVisible(locator);
    }
}
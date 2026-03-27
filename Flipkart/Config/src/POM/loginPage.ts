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
 
}
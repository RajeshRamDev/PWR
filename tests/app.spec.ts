import{expect, test} from "@playwright/test";
import { LoginPageSteps } from "../Flipkart/Config/src/Steps/loginPageSteps";
test("LogIn",async({page})=>
{
const loginPageSteps = new LoginPageSteps(page);
await test.step("Given: Navigate to Application",async()=>
{
    await page.goto("https://www.flipkart.com/");

})
await test.step("When: Login to Apllication",async()=>
{ 
    const logInDetails={
        "username" : "XYZ",
        "password" : "a@WE3"
    }
 
  await loginPageSteps.logIntoApplication(JSON.parse(JSON.stringify(logInDetails)));


})
await test.step("Then:User should be able to view the Profile Name",async()=>
    {
       expect( await page.locator(`profileName`)).toBeVisible();

})
})
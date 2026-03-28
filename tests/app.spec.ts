import { expect } from "@playwright/test";
import { LoginPageSteps } from "../Flipkart/src/Steps/loginPageSteps";
import { test } from "./testFixture";
//test.describe("HomePage",async({page}=>{
//  test.beforeEach
test("@JIRA-1323 Verify Profile Name in HomePage", async ({ page }) => {
    const loginPageSteps = new LoginPageSteps(page);
    await test.step("Given: Navigate to Application", async () => {
        await page.goto("https://www.flipkart.com/");

    })
    await test.step("When: Login to Apllication", async () => {
        const logInDetails = {
            "username": "XYZ",
            "password": "a@WE3"
        }

        await loginPageSteps.logIntoApplication(JSON.parse(JSON.stringify(logInDetails)));


    })
    await test.step("Then:User should be able to view the Profile Name", async () => {
        expect(await page.locator(`profileName`)).toBeVisible();

    })
})

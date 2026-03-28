import {test as base, expect} from "@playwright/test"
import { LoginPageSteps } from "../Flipkart/src/Steps/loginPageSteps";

type TestFixture ={
    loginSteps: LoginPageSteps;
}
export const test = base.extend<TestFixture>({
    loginSteps: async({page},use)=>{
        const loginSteps = new LoginPageSteps(page);
        await use (loginSteps);

    }
});

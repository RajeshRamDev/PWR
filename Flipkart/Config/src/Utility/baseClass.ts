import {Page,Locator} from "@playwright/test"
import { FillOptions,defaultFillOptions } from "./baseOptions";

export class BaseClass{

readonly page: Page;


constructor(page:Page)
{
    this.page = page;
}
/**
 * Method to FILL value for specific Locator or specific Input field or Text Area
 * @param {Locator} locator - Locator of Text Area to be filled 
 * @param {string} value  - Value to be Filled
 * @param {FillOptions} option - Default Options for Filling the Text Area
 */
async fill(locator:Locator, 
    value: string,//@ts-ignore, 
    option: FillOptions = defaultFillOptions)
{
   
        console.log(`Value ${value} filled ${locator}`);
        try{
             await locator.fill(value,defaultFillOptions);
    
    }
    catch(e){

        throw new Error(`Error occured while filling ${locator}`);

    }
}
async click(locator: Locator, dispatchEvent = false)
{
    try{
        if(!dispatchEvent){
        await locator.waitFor({state: "visible"});
    await locator.click()
        } else{
            await locator.dispatchEvent(`click`);
        }
} catch(e)
{
    throw new Error(`Error occured while clicking selector ${locator}`);
}
}
async checkElementIsVisible(locator:Locator):Promise<boolean>
{
   return await locator.isVisible();
      
}

async setInputFile(locator:Locator,files:string|string[]) 
{
 await locator.setInputFiles(files);
}
async uploadFileUsingFileChooser(locator:Locator,files:string)
{
   const [fileChooser] = await Promise.all([
        this.page.waitForEvent(`filechooser`),
        locator.dispatchEvent(`click`),

    ]);
    await fileChooser.setFiles(files);
    }
}








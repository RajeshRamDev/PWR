import { Page, Locator } from "@playwright/test";
import {
    FillOptions,
    ClickOptions,
    defaultFillOptions,
    defaultClickOptions,
    WaitForOptions,
    defaultWaitOptions
} from "./baseOptions";

export class BaseClass {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
  /**
   * Retrieves all inner text values from the given locator
   * @param {Locator} locator Locator representing one or more elements 
   * @returns Promise resolving to an array of inner text strings
   */
 /**
  *  Fetches inner text from all elements matching the given locator
  * @param {Locator} locator locator for the target elements
  * @returns Promise containing an array of inner text values
  */

    async getAllInnerTexts(locator: Locator): Promise<string[]> {
        try {
            return await locator.allInnerTexts();
        } catch (e: any) {
            throw new Error(`Failed to get allInnerTexts | ${e.message}`);
        }
    }
    /**
     * 
     * @param locator 
     * @returns 
     */

    async getAllTextContents(locator: Locator): Promise<string[]> {
        try {
            return await locator.allTextContents();
        } catch (e: any) {
            throw new Error(`Failed to get allTextContents | ${e.message}`);
        }
    }

    async blur(locator: Locator) {
        try {
            await locator.blur();
        } catch (e: any) {
            throw new Error(`Failed to blur element | ${e.message}`);
        }
    }

    async getBoundingBox(locator: Locator) {
        try {
            return await locator.boundingBox();
        } catch (e: any) {
            throw new Error(`Failed to get boundingBox | ${e.message}`);
            
        }
    }

    async check(locator: Locator) {
        try {
            await locator.check();
        } catch (e: any) {
            throw new Error(`Failed to check element | ${e.message}`);
        }
    }

    async clear(locator: Locator) {
        try {
            await locator.clear();
        } catch (e: any) {
            throw new Error(`Failed to clear element | ${e.message}`);
        }
    }

    async click(locator: Locator, options: ClickOptions = defaultClickOptions) {
        try {
            await locator.click(options);
        } catch (e: any) {
            throw new Error(`Failed to click element | ${e.message}`);
        }
    }

    async count(locator: Locator): Promise<number> {
        try {
            return await locator.count();
        } catch (e: any) {
            throw new Error(`Failed to get count | ${e.message}`);
        }
    }

    async doubleClick(locator: Locator) {
        try {
            await locator.dblclick();
        } catch (e: any) {
            throw new Error(`Failed to double click | ${e.message}`);
        }
    }

    async dispatchEvent(locator: Locator, event: string) {
        try {
            await locator.dispatchEvent(event);
        } catch (e: any) {
            throw new Error(`Failed to dispatch event ${event} | ${e.message}`);
        }
    }

    async dragTo(source: Locator, target: Locator) {
        try {
            await source.dragTo(target);
        } catch (e: any) {
            throw new Error(`Failed to drag element | ${e.message}`);
        }
    }

    async evaluate(locator: Locator, fn: any) {
        try {
            return await locator.evaluate(fn);
        } catch (e: any) {
            throw new Error(`Failed to evaluate | ${e.message}`);
        }
    }

    async evaluateAll(locator: Locator, fn: any) {
        try {
            return await locator.evaluateAll(fn);
        } catch (e: any) {
            throw new Error(`Failed to evaluateAll | ${e.message}`);
        }
    }

    async fill(locator: Locator, value: string, options: FillOptions = defaultFillOptions) {
        try {
            await locator.fill(value, defaultFillOptions);
        } catch (e) {
            throw new Error(`Error occured while filling '${locator}`);
        }
    }

    async focus(locator: Locator) {
        try {
            await locator.focus();
        } catch (e: any) {
            throw new Error(`Failed to focus element | ${e.message}`);
        }
    }

    async getAttribute(locator: Locator, attr: string) {
        try {
            return await locator.getAttribute(attr);
        } catch (e: any) {
            throw new Error(`Failed to get attribute ${attr} | ${e.message}`);
        }
    }

    async hover(locator: Locator) {
        try {
            await locator.hover();
        } catch (e: any) {
            throw new Error(`Failed to hover element | ${e.message}`);
        }
    }

    async getInnerHTML(locator: Locator) {
        try {
            return await locator.innerHTML();
        } catch (e: any) {
            throw new Error(`Failed to get innerHTML | ${e.message}`);
        }
    }

    async getInnerText(locator: Locator) {
        try {
            return await locator.innerText();
        } catch (e: any) {
            throw new Error(`Failed to get innerText | ${e.message}`);
        }
    }

    async getInputValue(locator: Locator) {
        try {
            return await locator.inputValue();
        } catch (e: any) {
            throw new Error(`Failed to get input value | ${e.message}`);
        }
    }

    async isChecked(locator: Locator) {
        try {
            return await locator.isChecked();
        } catch (e: any) {
            throw new Error(`Failed to check isChecked | ${e.message}`);
        }
    }

    async isDisabled(locator: Locator) {
        try {
            return await locator.isDisabled();
        } catch (e: any) {
            throw new Error(`Failed to check isDisabled | ${e.message}`);
        }
    }

    async isEditable(locator: Locator) {
        try {
            return await locator.isEditable();
        } catch (e: any) {
            throw new Error(`Failed to check isEditable | ${e.message}`);
        }
    }

    async isEnabled(locator: Locator) {
        try {
            return await locator.isEnabled();
        } catch (e: any) {
            throw new Error(`Failed to check isEnabled | ${e.message}`);
        }
    }

    async isHidden(locator: Locator) {
        try {
            return await locator.isHidden();
        } catch (e: any) {
            throw new Error(`Failed to check isHidden | ${e.message}`);
        }
    }

    async isVisible(locator: Locator) {
        try {
            return await locator.isVisible();
        } catch (e: any) {
            throw new Error(`Failed to check isVisible | ${e.message}`);
        }
    }

    async press(locator: Locator, key: string) {
        try {
            await locator.press(key);
        } catch (e: any) {
            throw new Error(`Failed to press key ${key} | ${e.message}`);
        }
    }

    async takeScreenshot(locator: Locator, path: string) {
        try {
            await locator.screenshot({ path });
        } catch (e: any) {
            throw new Error(`Failed to take screenshot | ${e.message}`);
        }
    }

    async scroll(locator: Locator) {
        try {
            await locator.scrollIntoViewIfNeeded();
        } catch (e: any) {
            throw new Error(`Failed to scroll element | ${e.message}`);
        }
    }

    async selectOption(locator: Locator, value: string) {
        try {
            await locator.selectOption(value);
        } catch (e: any) {
            throw new Error(`Failed to select option ${value} | ${e.message}`);
        }
    }

    async setChecked(locator: Locator, value: boolean) {
        try {
            await locator.setChecked(value);
        } catch (e: any) {
            throw new Error(`Failed to setChecked ${value} | ${e.message}`);
        }
    }

    async tap(locator: Locator) {
        try {
            await locator.tap();
        } catch (e: any) {
            throw new Error(`Failed to tap element | ${e.message}`);
        }
    }

    async getTextContent(locator: Locator) {
        try {
            return await locator.textContent();
        } catch (e: any) {
            throw new Error(`Failed to get textContent | ${e.message}`);
           
        }
    }

    async type(locator: Locator, value: string) {
        try {
            await locator.type(value);
        } catch (e: any) {
            throw new Error(`Failed to type '${value}' | ${e.message}`);
        }
    }

    async uncheck(locator: Locator) {
        try {
            await locator.uncheck();
        } catch (e: any) {
            throw new Error(`Failed to uncheck element | ${e.message}`);
        }
    }

    async waitFor(locator: Locator, options: WaitForOptions = defaultWaitOptions) {
        try {
            await locator.waitFor(options);
        } catch (e: any) {
            throw new Error(`Failed to waitFor element | ${e.message}`);
        }
        
    }
}
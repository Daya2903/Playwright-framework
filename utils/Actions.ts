import { Page,Locator,expect } from "@playwright/test";

export class Actions{
private readonly page:Page;
constructor(page:Page){
    this.page=page;
}
async clickOnElement(element:Locator){
await element.click();
}
async enterText(element:Locator,value:string){
await element.fill(value);
}
async selectCheckbox(element:Locator){
await element.check();
}
async getText(element:Locator):Promise<String>{
const innerText=(await element.innerText()).trim()
return innerText;
}
async verifyText(element:Locator,expectedText:string){
await expect(element).toContainText(expectedText)
}
async elementVisible(element:Locator){
await expect(element).toBeVisible();
}
async verifyProductInList(allElement:Locator,productName:string){
const allText=await allElement.allInnerTexts()
expect(allText).toContain(productName)
}
async captureNumberFromText(element:Locator):Promise<number>{
const text=(await element.innerText()).trim()
// const number=Number(text)
const number=parseFloat(text)
return number;
}
async handleAlert(action:()=>{}){
    let message=''
    await this.page.once('dialog',async(dialog)=>{
       message= dialog.message()
       await dialog.accept()
    })
    action();
    return message;
}
async getChildTab(action:()=>{}){//We will click on the element
const [childTab]=await Promise.all([
// await this.page.waitForEvent('popup')
await this.page.context().waitForEvent('page'),
action()])
await childTab.waitForLoadState('load')
return childTab;

}
}
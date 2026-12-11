import {test,expect, Page, Locator} from "@playwright/test"
import { Actions } from "@utils/Actions";

export class SearchPage{
private readonly page:Page
private readonly smartPhoneLink:Locator;
private readonly laptopLink:Locator;
private readonly jeansLink:Locator;
private readonly actions:Actions;

constructor(page:Page){
this.page=page;
this.actions=new Actions(page);
this.smartPhoneLink=this.page.getByRole('link',{name:'Smartphone',exact:true}).first()
this.laptopLink=this.page.getByRole('link',{name:'Laptop'}).first()
this.jeansLink=this.page.getByRole('link',{name:'Jeans'}).first()

}

async clickSmartPhoneLink(){
    await this.actions.clickOnElement(this.smartPhoneLink)
}
async clickJeansLink(){
    await this.actions.clickOnElement(this.jeansLink)
}
async clickLaptopLink(){
    await this.actions.clickOnElement(this.laptopLink)
}

}

import {test,expect, Page, Locator} from "@playwright/test"

export class HomePage{
private readonly page:Page
private readonly searchTbx:Locator;
private readonly searchBtn:Locator;
private readonly logoutLink:Locator;

constructor(page:Page){
this.page=page;
this.searchTbx=this.page.locator('#small-searchterms')
this.searchBtn=this. page.getByRole('button', { name: 'Search' })
this.logoutLink=this.page.getByRole('link', { name: 'Log out'})
}

async searchforProduct(productName:string){
await this.searchTbx.fill(productName)
}
async clickSearchBtn(){
await this.searchBtn.click()
}
async clickLogoutLink(){
await this.logoutLink.click()
}
}

import { test as base } from "@playwright/test";
import { Loginpage } from "@pages/LoginPage";
import { DashBoardPage } from "@pages/DashBoardPage";
import { HomePage } from "@pages/HomePage";
import { RegistrationPage } from "@pages/RegistrationPage";
import { SearchPage } from "@pages/SearchPage";
import { DescriptionPage } from "@pages/DescriptionPage";
import { ShoppingCartPage } from "@pages/ShoppingCartPage";
import { WishlistPage } from "@pages/WishlistPage";

type FIXTURES = {
  LoginPage: Loginpage;
  DashBoardPage: DashBoardPage;
  HomePage: HomePage;
  RegistrationPage: RegistrationPage;
  SearchPage: SearchPage;
  DescriptionPage: DescriptionPage;
  ShoppingCartPage: ShoppingCartPage;
  WishlistPage: WishlistPage;
};

export const test = base.extend<FIXTURES>({
  LoginPage: async ({ page }, use) => {
    await use(new Loginpage(page));
  },
  DashBoardPage: async ({ page }, use) => {
    await use(new DashBoardPage(page));
  },
  HomePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  RegistrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  SearchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },
  DescriptionPage: async ({ page }, use) => {
    await use(new DescriptionPage(page));
  },
  ShoppingCartPage: async ({ page }, use) => {
    await use(new ShoppingCartPage(page));
  },
  WishlistPage: async ({ page }, use) => {
    await use(new WishlistPage(page));
  },
});

export { expect } from "@playwright/test";
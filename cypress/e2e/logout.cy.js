import LogoutPage from "../pages/LogoutPage.js";
const logoutPage = new LogoutPage();

describe("Logout Flow", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.loginAs("standard_user");
  });

  it("Should be able to log out successfully", () => {
    logoutPage.openMenu();
    logoutPage.clickLogout();
    logoutPage.verifyLoggedOut();
  });
});

import LoginPage from "../pages/LoginPage.js";

const loginPage = new LoginPage();

describe("SauceDemo Login Tests", () => {

  it("User should be able to login with valid details", () => {
    loginPage.visit();
    loginPage.login("standard_user", "secret_sauce");
    cy.url().should("contain", "inventory.html");
  });

  it("User should not be able to login with invalid password", () => {
    loginPage.visit();
    loginPage.login("standard_user", "wrong_password");
    loginPage.verifyErrorMessage("Username and password do not match any user in this service");
  });

  it("User should not be able to login with non existing details", () => {
    loginPage.visit();
    loginPage.login("sammy_user", "wr_password");
    loginPage.verifyErrorMessage("Username and password do not match any user in this service");
  });

  it("User should not be able to login when both fields are empty", () => {
  loginPage.visit();
  loginPage.login("", "");
  loginPage.verifyErrorMessage("Username is required"); // optional: check the correct error
  });

});

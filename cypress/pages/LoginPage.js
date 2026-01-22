class LoginPage {
  visit() {
    cy.visit("https://www.saucedemo.com/");
  }

enterUsername(username) {
  if (username) {
    cy.get("#user-name").type(username);
  }
}

enterPassword(password) {
  if (password) {
    cy.get("#password").type(password);
  }
}


  clickLogin() {
    cy.get("#login-button").click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  verifyErrorMessage(msg) {
    cy.get("h3[data-test='error']").should("contain.text", msg);
  }
}

export default LoginPage;

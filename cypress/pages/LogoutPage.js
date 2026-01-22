// cypress/pages/LogoutPage.js
class LogoutPage {
  // Open the hamburger menu
  openMenu() {
    cy.get('#react-burger-menu-btn').click();
  }

  // Click the logout link
  clickLogout() {
    cy.get('#logout_sidebar_link').click();
  }

  // Verify user is logged out successfully
  verifyLoggedOut() {
    cy.url().should('include', '/');             // should redirect to login page
    cy.get('#login-button').should('be.visible'); // login button is visible
  }
}

export default LogoutPage;

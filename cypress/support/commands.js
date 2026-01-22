// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import './commands';

Cypress.Commands.add("loginAs", (userRole) => {
  const users = {
    standard_user: { username: "standard_user", password: "secret_sauce" },
    problem_user: { username: "problem_user", password: "secret_sauce" }
  };

  const user = users[userRole];
  if (!user) throw new Error(`User role "${userRole}" not found`);

  cy.get("#user-name").clear().type(user.username);
  cy.get("#password").clear().type(user.password);
  cy.get("#login-button").click();

  // Optional: confirm login success
  cy.url().should("include", "inventory.html");
});

// cypress/support/commands.js
Cypress.Commands.add("addItemToCart", (itemName) => {
  cy.contains(".inventory_item_name", itemName)
    .closest(".inventory_item")
    .find("button.btn_inventory")
    .click();
});

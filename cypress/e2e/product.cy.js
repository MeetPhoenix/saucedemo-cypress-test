import ProductsPage from "../pages/ProductsPage.js";
const productsPage = new ProductsPage();

describe("Products Page - Select Items", () => {

 beforeEach(() => {
  cy.visit("/");           // must visit first
  cy.loginAs("standard_user");  // then login
 });

  it("Add single item to cart", () => {
    productsPage.addItemToCart("Sauce Labs Backpack");
    productsPage.openCart();
    productsPage.verifyItemInCart("Sauce Labs Backpack");
  });

  it("Add multiple items to cart", () => {
    productsPage.addItemToCart("Sauce Labs Backpack");
    productsPage.addItemToCart("Sauce Labs Bike Light");
    productsPage.openCart();
    productsPage.verifyItemInCart("Sauce Labs Backpack");
    productsPage.verifyItemInCart("Sauce Labs Bike Light");
  });

  it("Negative: Attempt checkout with empty cart", () => {
  cy.visit("/");
  cy.loginAs("standard_user");

  // Open cart
  cy.get(".shopping_cart_link").click();

  // Verify cart is empty
  cy.get(".cart_item").should("not.exist");

  // Click Checkout button anyway
  cy.get('[data-test="checkout"]').click();

  // Verify no items on checkout page
  cy.url().should("include", "checkout-step-one.html");
  cy.get(".cart_item").should("not.exist");
  cy.contains("Checkout: Your Information").should("exist"); // optional: if your app shows this
  });

 it("Add item and verify in cart", () => {
  productsPage.addItemToCart("Sauce Labs Backpack");
  productsPage.openCart();
  productsPage.verifyItemInCart("Sauce Labs Backpack");
 });

  it("Checkout: Fill user info and continue", () => {
    // Add item first
    productsPage.addItemToCart("Sauce Labs Backpack");
    productsPage.openCart();

    // Click Checkout
    cy.get('[data-test="checkout"]').click();

    // Enter user information
    cy.get('[data-test="firstName"]').type("John");
    cy.get('[data-test="lastName"]').type("Doe");
    cy.get('[data-test="postalCode"]').type("12345");

    // Continue to overview
    cy.get('[data-test="continue"]').click();

    // Verify item appears in overview
    cy.contains(".inventory_item_name", "Sauce Labs Backpack").should("be.visible");
  });

  it("Confirm Order: Complete checkout and verify", () => {
    // Add item first
    productsPage.addItemToCart("Sauce Labs Backpack");
    productsPage.openCart();

    // Checkout process
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type("John");
    cy.get('[data-test="lastName"]').type("Doe");
    cy.get('[data-test="postalCode"]').type("12345");
    cy.get('[data-test="continue"]').click();

    // Finish the order
    productsPage.finishOrder();

    // Verify order complete page
    productsPage.verifyOrderComplete();
  });


});

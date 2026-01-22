class ProductsPage {
  addItemToCart(itemName) {
    cy.contains(".inventory_item_name", itemName)  // target the name element specifically
      .closest(".inventory_item")                  // go to full product container
      .find("button.btn_inventory")                // find the correct button
      .click();
  }

  openCart() {
    cy.get(".shopping_cart_link").click();
  }

  verifyItemInCart(itemName) {
    cy.get(".cart_item").should("contain.text", itemName);
  }

    finishOrder() {
    cy.get('[data-test="finish"]').click();
  }

  verifyOrderComplete() {
    cy.contains("Thank you for your order!").should("be.visible");
  }

  verifyEmptyCartMessage(msg) {
    cy.contains(msg).should("be.visible");
  }


}


export default ProductsPage;

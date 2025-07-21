describe("My FIrst Test Suite", () => {
  it("Verify Title Of The Page", () => {
    // cy.visit("https://demo.nopcommerce.com/");
    cy.visit("https://demo.nopcommerce.com/", { failOnStatusCode: false });
    cy.title().should("not.include", "Just a moment...");
    cy.title().should("include", "nopCommerce demo store. Home page title");
  });
});

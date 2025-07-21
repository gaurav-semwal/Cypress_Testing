describe("API Testing for QUERY", () => {
  it("Passing Query Parameters to Search Products", () => {
    cy.request({
      method: "GET",
      url: "https://dummyjson.com/products/search",
      qs: { q: "phone" },
    }).then((response) => {
      cy.log("Response Body:", JSON.stringify(response.body));

      expect(response.status).to.eq(200);
      expect(response.body.products).to.have.length.greaterThan(0);
      const firstProduct = response.body.products[0];
      expect(firstProduct).to.have.property("reviews");
      expect(firstProduct.reviews).to.have.length(3);
      expect(firstProduct.reviews[0]).to.have.property("rating", 5);
      expect(firstProduct.reviews[2]).to.have.property(
        "comment",
        "Would buy again!"
      );
    });
  });
});

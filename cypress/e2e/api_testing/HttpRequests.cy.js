describe("HTTP REQUEST", () => {
  it("Get Call to check the api is working or not", () => {
    cy.request("GET", "https://dummyjson.com/users")
      .its("status")
      .should("equal", 200);
  });

  it("POST Call checking by SEMWAL", () => {
    cy.request({
      method: "POST",
      url: "https://dummyjson.com/posts/",
      body: {
        title: "His mother had always taught him",
        body: "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or who had less money than him. But the stupidity of the group of people he was talking to made him change his mind.",
        id: 1,
      },
    })
      .its("status")
      .should("equal", 200);
    console.log(cy.request);
  });

  it("PUT Call Request By SEMWAL", () => {
    cy.request({
      method: "PUT",
      url: "https://dummyjson.com/users/2",
      body: {
        firstName: "Gaurav",
        lastName: "Semwal",
        id: 2,
      },
    })
      .its("status")
      .should("equal", 200);
  });

  it("Delete Call request By SEMWAL", () => {
    cy.request({
      method: "DELETE",
      url: "https://dummyjson.com/users/1",
    })
      .its("status")
      .should("equal", 200);
  });
});

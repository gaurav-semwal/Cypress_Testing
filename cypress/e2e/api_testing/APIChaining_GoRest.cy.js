describe("GO REST API CHAINING", () => {
  const auth_token =
    "Bearer 2c7fac86ae1d6020f0479094f985320397248a93640ae0129d3fba947784ab44";
  it("create, delete, update", () => {
    cy.request({
      method: "POST",
      url: "https://gorest.co.in/public/v2/users",
      body: {
        name: "Gaurav Semwal",
        email: Math.random().toString(5).substring(2) + "@gmail.com",
        gender: "male",
        status: "active",
      },
      headers: {
        authorization: auth_token,
      }
    }).then((response) => {
      expect(response.status).equal(201);
      const userId = response.body.id;

      //UPDATING THE USER NAME

      cy.request({
        method: "PUT",
        url: `https://gorest.co.in/public/v2/users/${userId}`,
        body: {
          name: "SEMWAL",
        },
        headers: {
          authorization: auth_token,
        },
      }).then((response) => {
        expect(response.status).equal(200);
        expect(response.body.name).equal("SEMWAL");
        
        //DELETEING THE RESOURCE
        cy.request({
          method: "DELETE",
          url: `https://gorest.co.in/public/v2/users/${userId}`,
          headers: {
            authorization: auth_token,
          },
        }).then((response) => {
          expect(response.status).equal(204);
        });
      });
    });
  });
});

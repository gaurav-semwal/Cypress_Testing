describe("Authentication", () => {
  it("Basisc Auth", () => {
    cy.request({
      method: "GET",
      url: "https://postman-echo.com/basic-auth",
      auth: {
        user: "postman",
        pass: "password",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.authenticated).to.eq(true);

      // expect(response.body.user).eq("postman");
      // expect(response.body.password).eq("password");
      // console.log("Checking the response by SEMWAL:", response);
    });
  });

  it("Digest Authentication", () => {
    cy.request({
      method: "GET",
      failOnStatusCode: false,  // To prevent Cypress from failing the test on {200} status codes
      url: "https://postman-echo.com/basic-auth",
      auth: {
        username: "postman",
        password: "password",
        method: "digest",
      },
    }).then((response) => {
      console.log("Checking the response by SEMWAL:", response);
      expect(response.status).to.eq(200);
      expect(response.body.authenticated).to.eq(true);
    });
  });

  const token = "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";

  it("Bearer Token Authentication", () => {
    cy.request({
      method: "GET",
      url: "https://api.github.com/users/repos",
      headers: {
        authorization: "Bearer" + token,
      },
    }).then((response) => {
      console.log("Checking the response of Token by SEMWAL:", response);
      expect(response.status).to.eq(200);
    });
  });

  it("API Key Authentication", () => {
    cy.request({
      method: "GET",
      url: "https://api.openweathermap.org/data/2.5/forecast/daily",
      qs: {
        q: "Delhi",
        appid: "960d7a7de782e82bf698ff281c0d828a", //API Key and Value
      },
    }).then((response) => {
      console.log("Checking the response SEMWAL:", response);
      expect(response.status).to.eq(200);
    });
  });
});

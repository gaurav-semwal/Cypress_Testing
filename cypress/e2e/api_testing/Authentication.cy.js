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
      expect(response.status).to.be.above(100);
    });
  });

  it("Digest Authentication", () => {
    cy.request({
      method: "GET",
      failOnStatusCode: false, // It prevent Cypress from failing the test on {200} status codes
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
        appid: "960d7a7de782e82bf698ff281c0d828a",
      },
    }).then((response) => {
      console.log("Checking the response SEMWAL:", response);
      expect(response.status).to.eq(200);
    });
  });

//Test Case by SEMWAL to check whether the Bearer Token is working or not

  it ("Checking the Bearer Token is working or not", ()=>{
    cy.request({
      method: 'GET',
      url: 'https://api.github.com/user/repos',
      header: {
        authorization: 'Bearer' + token,
      },
      failOnStatusCode: false
    }).then((response)=>{
      console.log('CHecking whether the token is wokring or not by SEMWAL:', response)
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq('Resource not found');
      expect(response.body.headers['x-ratelimit-limit']).to.eq(90);
      expect(response.body.headers['X-ratelimit-remaining']).to.eq(89);
      expect(response.body.headers['X-ratelimit-reset']).expect(0).to.exist;
      expect(response.body.documentation_url).to.eq('https://docs.github.com/rest/overview/resources-in-the-rest-api#rate-limiting')
      
      // expect(response)
    })
  })
});

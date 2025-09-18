//Pre-requisite:  To generate the Auth Code again and again
// https://github.com/login/oauth/authorize?client_id=
// Client ID: Ov23liHXsMsuodfeHukp




describe("OAuth2", () => {
  let accessToken = null;
  it("Get OAuth2 Access", () => {
    cy.request({
      method: "POST",
      url: "https://github.com/login/oauth/access_token",
      qs: {
        client_id: "Ov23liHXsMsuodfeHukp",
        client_secret: "084003f16af514818020931d3a36464f36e06a53",
        code: "b35a56bd1098a061d004",
      },
    }).then((response) => {
      const params = response.body.split("&");
      accessToken = params[0].split("=")[1];
      expect(response.status).equal(200);
    });
  });

  it("OAuth2 Request", () => {
    cy.request({
      method: "GET",
      url: "https://api.github.com/users/repos",
      headers: {
        authorization: "Bearer" + accessToken,
      },
    }).then((response) => {
      expect(response.status).equal(200);
      expect(response.body.id).equal(77416);
    });
  });

  
});
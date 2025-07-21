const xml = require("xml2js");
const parser = new xml.Parser({ explicitArray: false });

describe("Parsing XML", () => {
  const xmlPayload =
    "<Pet> <id>0</id> <Category> <id>0</id> <name>string</name> </Category> <name>doggie</name> <photoUrls> <photoUrl>string</photoUrl> </photoUrls> <tags> <Tag> <id>0</id> <name>string</name> </Tag> </tags> <status>available</status> </Pet>"
  let petid = null;
  it("Creating PET", () => {
    cy.request({
      method: "POST",
      url: "https://petstore.swagger.io/v2/pet",
      body: xmlPayload,
      headers: {
        "Content-Type": "application/xml",
        accept: "application/xml",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response);
      parser.parseString(response.body, (err, result) => {
        petid = result.Pet.id;
      });
    });
  });

  it("Fetching the Pet ID Data", () => {
    cy.request({
      method: "GET",
      url: "https://petstore.swagger.io/v2/pet/"+petid,
      headers: { 'accept': "application/xml" },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response);
      parser.parseString(response.body, (err, result) => {
        expect(result.Pet.id).to.eq(petid);
        expect(result.Pet.name).to.eq("doggie");
      });
    });
  });
});

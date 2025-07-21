describe("API TESTING FOR HEADERS & COOKIES", () => {
  before("Creting Access token ", () => {
    cy.request({
      method: "POST",
      url: "https://www.api.patientifi.com/api/payment/checkout",
      headers: {
        "Content-Type": "application/json",
      },
      body: {
    amount: 2000,
  requestAppointment: "6673fdd88f4ed11217e026cf",
      },
    }).then(response, () => {
      authToken = response.body.message;
    });
  });


  before("Creating New Order ", () => {
    cy.request({
      method: "POST",
      url: "https://www.api.patientifi.com/api/payment/checkout",
      headers: {
        "Content-Type": "application/json",
        'Authorization': ''
      },
      body: {
    amount: 2000,
  requestAppointment: "6673fdd88f4ed11217e026cf",
      },
    }).then(response, () => {
      authToken = response.body.message;
    });
  });







});

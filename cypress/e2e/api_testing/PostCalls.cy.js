describe("API Testing", () => {
//   it("Approach - Hard coded JSON object", () => {
//     const requestSemwal = {
//       tourist_name: "SEMWAL",
//       tourist_email: "semwal@gmail.com",
//       tourist_location: "Uttrakhand",
//       userId: 1,
//     };

//     cy.request({
//       method: "POST",
//       url: "https://jsonplaceholder.typicode.com/posts",
//       body: requestSemwal,
//     }).then((response) => {
//       expect(response.status).to.eq(201);
//       expect(response.body.tourist_name).to.eq("SEMWAL");
//       expect(response.body.tourist_email).to.eq("semwal@gmail.com");
//       expect(response.body.tourist_location).to.eq("Uttrakhand");
//       console.log("Response Body:", response.body);
//     });
//   });

//   it("Approach2 - Dynamically SEMWAL generating JSON object", () => {
//     const requestSemwal = {
//       tourist_name: Math.random()
//         .toString(36)
//         .substring(2)
//         .replace(/[^a-z]/),
//       tourist_email: Math.random().toString(5).substring(2) + "@gmail.com",
//       tourist_location: "Uttrakhand",
//       userId: 1,
//     };
//     console.log("Generated SEMWAL  Body:", requestSemwal);

//     cy.request({
//       method: "POST",
//       url: "https://jsonplaceholder.typicode.com/posts",
//       body: requestSemwal,
//     }).then((response) => {
//       expect(response.status).to.eq(201);
//       expect(response.body.tourist_name).to.eq(requestSemwal.tourist_name);
//       expect(response.body.tourist_email).to.eq(requestSemwal.tourist_email);
//       expect(response.body.tourist_location).to.eq(
//         requestSemwal.tourist_location
//       );
//       console.log("Response Body:", response.body);
//     });
//   });

  it.only("Approach3, using fixtures", () => {
    cy.fixture("semwal").then((data) => {
      const requestSemwal = data;
      cy.request({
        method: "POST",
        url: "https://jsonplaceholder.typicode.com/posts",
        body: requestSemwal,
      })
      .then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.tourist_name).to.eq(requestSemwal.tourist_name);
        expect(response.body.tourist_email).to.eq(requestSemwal.tourist_email);
        expect(response.body.tourist_location).to.eq(requestSemwal.tourist_location);
        expect(response.body).has.property('tourist_email', requestSemwal.tourist_email)
        expect(response.body).to.have.property('tourist_email', requestSemwal.tourist_email)
        console.log("Response Body:", response.body);
      });
    });
  });
});

//   it("Approach4, using fixtures with dynamic data", () => {
//     cy.fixture("semwal").then((data) => {
//       const requestSemwal = {
//         tourist_name: data.tourist_name,
//         tourist_email: data.tourist_email,
//         tourist_location: data.tourist_location,
//         userId: data.userId,
//       };
//       cy.request({
//         method: "POST",
//         url: "https://jsonplaceholder.typicode.com/posts",
//         body: requestSemwal,
//       }).then((response) => {
//         expect(response.status).to.eq(201);
//         expect(response.body.tourist_name).to.eq(requestSemwal.tourist_name);
//         expect(response.body.tourist_email).to.eq(requestSemwal.tourist_email);
//         expect(response.body.tourist_location).to.eq(requestSemwal.tourist_location);
//         expect(response.body).has.property('tourist_email', requestSemwal.tourist_email)
//         expect(response.body).to.have.property('tourist_email', requestSemwal.tourist_email)
//         console.log("Response Body:", response.body);
//       });
//     });
//   });

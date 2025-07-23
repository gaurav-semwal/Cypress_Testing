// ✅ Test: Status code is exactly 200
pm.test("Checking the status code is 200 or not", () => {
  pm.expect(pm.response.code).eq(200);
  // pm.response.to.have.status(200);
});

// ✅ Test: Status code is 200 or 201 (for successful GET/POST)
pm.test("Successful Get the request", () => {
  pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});

// ✅ Test: Response header content-type is JSON
pm.test("Checking the Content-Type is correct or not", () => {
  pm.expect(pm.response.headers.get("Content-Type")).eq(
    "application/json; charset=utf-8"
  );
});

// ✅ Test: Cookie named 'language' should NOT exist
pm.test("Checking the cookies", () => {
  pm.expect(pm.cookies.has("language")).to.be.false;
});

// ✅ Test: Cookie value of 'language' should be 'en-gb' (only works if cookie exists)
pm.test("Check the data inside the cookies", () => {
  pm.expect(pm.cookies.get("language")).eq("en-gb");
});

// ✅ Test: Response time should be under 1000ms
pm.test("Checking the response time", () => {
  pm.expect(pm.response.responseTime).to.be.below(1000);
  console.log("Response Time:", pm.response.responseTime);
});

// ✅ Test: JSON structure and data types of response body
pm.test("Check the type of a JSON data", () => {
  const jsonData = pm.response.json();

  // Validate the whole response is an object
  pm.expect(jsonData).to.be.an("object");

  // Check data types of specific fields in first user
  pm.expect(jsonData.users[0].id).to.be.a("number");
  pm.expect(jsonData.users[0].phone).to.be.a("string");

  // Check if the 30th user's email is a string (optional: only if index 29 exists)
  console.log("CHECK THE TYPE OF EMAIL", jsonData.users[29]?.email);
  pm.expect(jsonData.users[29].email).to.be.a("string");
});

// 

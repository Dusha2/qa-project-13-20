import { test, expect } from "@playwright/test";

test.describe("API тести: модуль /pet (Swagger Petstore)", () => {
  test("Повний життєвий цикл улюбленця (CRUD)", async ({ request }) => {
    const petId = Math.floor(100000 + Math.random() * 900000);
    console.log(`Починаємо тест для котика з ID: ${petId}`);

    // 1. CREATE (POST)
    const createResponse = await request.post("/v2/pet", {
      data: {
        id: petId,
        name: "QA-Student-Cat",
        status: "available",
      },
    });
    expect(createResponse.ok()).toBeTruthy();
    const createdPet = await createResponse.json();
    expect(createdPet.name).toBe("QA-Student-Cat");

    // 2. READ (GET)
    const getResponse = await request.get(`/v2/pet/${petId}`);
    expect(getResponse.status()).toBe(200);
    const fetchedPet = await getResponse.json();
    expect(fetchedPet.id).toBe(petId);

    // 3. UPDATE (PUT)
    const updateResponse = await request.put("/v2/pet", {
      data: {
        id: petId,
        name: "QA-Student-Cat-Updated",
        status: "sold",
      },
    });
    expect(updateResponse.status()).toBe(200);
    const updatedPet = await updateResponse.json();
    expect(updatedPet.name).toBe("QA-Student-Cat-Updated");

    // 4. DELETE
    // const deleteResponse = await request.delete(`/v2/pet/${petId}`);
    // expect(deleteResponse.status()).toBe(200);

    // 5. VERIFY DELETED (GET 404)
//     const verifyDelete = await request.get(`/v2/pet/${petId}`);
//     expect(verifyDelete.status()).toBe(404);
//   });

//   test("Пошук улюбленців за статусом та негативна перевірка 404", async ({
//     request,
//   }) => {
//     const listResponse = await request.get(
//       "/v2/pet/findByStatus?status=available",
//     );
//     expect(listResponse.status()).toBe(200);
//     const pets = await listResponse.json();
//     expect(Array.isArray(pets)).toBeTruthy();
//     expect(pets.length).toBeGreaterThan(0);

//     const notFoundResponse = await request.get("/v2/pet/987654321987");
//     expect(notFoundResponse.status()).toBe(404);
  });
});

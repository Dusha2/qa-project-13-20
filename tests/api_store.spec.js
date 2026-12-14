import { test, expect } from "@playwright/test";

test.describe("API тести: модуль /store (Swagger Petstore)", () => {
  test("Життєвий цикл замовлення (POST -> GET -> DELETE)", async ({
    request,
  }) => {
    const orderId = Math.floor(1000 + Math.random() * 9000);

    // 1. CREATE (POST)
    const createOrder = await request.post("/v2/store/order", {
      data: {
        id: orderId,
        petId: 131226,
        quantity: 1,
        status: "placed",
        complete: true,
      },
    });
    expect(createOrder.status()).toBe(200);
    const createdBody = await createOrder.json();
    expect(createdBody.id).toBe(orderId);

    // 2. READ (GET)
    const getOrder = await request.get(`/v2/store/order/${orderId}`);
    expect(getOrder.status()).toBe(200);
    const fetchedOrder = await getOrder.json();
    expect(fetchedOrder.status).toBe("placed");

    // 3. DELETE
    const deleteOrder = await request.delete(`/v2/store/order/${orderId}`);
    expect(deleteOrder.status()).toBe(200);
  });

  test("Перевірка залишків інвентарю (GET /store/inventory)", async ({
    request,
  }) => {
    const inventoryResponse = await request.get("/v2/store/inventory");
    expect(inventoryResponse.status()).toBe(200);

    const inventory = await inventoryResponse.json();
    expect(typeof inventory).toBe("object");
    expect(inventory).not.toBeNull();
  });
});

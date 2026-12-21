const routes = new Map();

routes.set("GET:/api/machines", () => {
  console.log("Get all machines");
});

routes.set("POST:/api/machines", () => {
  console.log("Create machine");
});

const handler = routes.get("GET:/api/machines");

handler();

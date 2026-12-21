class Router {
  constructor() {
    this.routes = new Map();
  }

  register(method, path, handler) {
    const key = `${method}:${path}`;

    this.routes.set(key, handler);
  }

  get(path, handler) {
    this.register("GET", path, handler);
  }

  post(path, handler) {
    this.register("POST", path, handler);
  }

  put(path, handler) {
    this.register("PUT", path, handler);
  }

  patch(path, handler) {
    this.register("PATCH", path, handler);
  }

  delete(path, handler) {
    this.register("DELETE", path, handler);
  }

  handle(req, res) {
    const method = req.method.toUpperCase();

    const url = new URL(req.url, `http://${req.headers.host}`);

    const path = url.pathname;

    const key = `${method}:${path}`;

    const handler = this.routes.get(key);

    if (!handler) {
      res.writeHead(404, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          success: false,
          message: "Route not found",
        }),
      );

      return;
    }

    handler(req, res);
  }
}

export default Router;

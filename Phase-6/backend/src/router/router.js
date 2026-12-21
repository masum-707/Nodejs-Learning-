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

  matchRoute(routePath, requestPath) {
    const routeSegments = routePath.split("/");
    const requestSegments = requestPath.split("/");

    if (routeSegments.length !== requestSegments.length) {
      return null;
    }

    const params = {};

    for (let i = 0; i < routeSegments.length; i++) {
      const routeSegment = routeSegments[i];
      const requestSegment = requestSegments[i];

      if (routeSegment.startsWith(":")) {
        const paramName = routeSegment.slice(1);
        params[paramName] = requestSegment;
      } else if (routeSegment !== requestSegment) {
        return null;
      }
    }

    return params;
  }

  async handle(req, res) {
    const method = req.method.toUpperCase();

    const url = new URL(req.url, `http://${req.headers.host}`);

    const path = url.pathname;

    for (const [key, handler] of this.routes) {
      const separatorIndex = key.indexOf(":");

      const routeMethod = key.slice(0, separatorIndex);
      const routePath = key.slice(separatorIndex + 1);

      if (routeMethod !== method) {
        continue;
      }

      const params = this.matchRoute(routePath, path);

      if (params !== null) {
        req.params = params;
        return await handler(req, res);
      }
    }

    res.writeHead(404, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        success: false,
        message: "Route not found",
      }),
    );
  }
}

export default Router;

import errorHandler from "../middleware/errorHandler.js";

class Router {
  constructor() {
    this.routes = new Map();
  }

  register(method, path, ...handlers) {
    const key = `${method}:${path}`;

    this.routes.set(key, handlers);
  }

  get(path, ...handlers) {
    this.register("GET", path, ...handlers);
  }

  post(path, ...handlers) {
    this.register("POST", path, ...handlers);
  }

  put(path, ...handlers) {
    this.register("PUT", path, ...handlers);
  }

  patch(path, ...handlers) {
    this.register("PATCH", path, ...handlers);
  }

  delete(path, ...handlers) {
    this.register("DELETE", path, ...handlers);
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

  runHandlers(handlers, req, res) {
    let index = 0;

    const next = (err) => {
      if (res.writableEnded) return;

      if (err) {
        return errorHandler(err, req, res);
      }

      const handler = handlers[index];
      index++;

      if (!handler) return;

      try {
        const result = handler(req, res, next);

        if (result && typeof result.then === "function") {
          result.catch(next);
        }
      } catch (err) {
        next(err);
      }
    };

    next();
  }

  async handle(req, res) {
    const method = req.method.toUpperCase();

    const url = new URL(req.url, `http://${req.headers.host}`);

    const path = url.pathname;

    for (const [key, handlers] of this.routes) {
      const separatorIndex = key.indexOf(":");

      const routeMethod = key.slice(0, separatorIndex);
      const routePath = key.slice(separatorIndex + 1);

      if (routeMethod !== method) {
        continue;
      }

      const params = this.matchRoute(routePath, path);

      if (params !== null) {
        req.params = params;
        this.runHandlers(handlers, req, res);
        return;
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

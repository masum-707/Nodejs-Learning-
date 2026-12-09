try {
  process.loadEnvFile();
} catch {}

const appName = process.env.APP_NAME ?? "My App";
const port = Number(process.env.PORT ?? 3000);
const environment = process.env.NODE_ENV ?? "development";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error("Invalid PORT configuration");
  process.exitCode = 1;
} else {
  console.log("Application:", appName);
  console.log("Port:", port);
  console.log("Environment:", environment);
  console.log("Working directory:", process.cwd());
  console.log("Node version:", process.version);
  console.log("Operating system:", process.platform);
  console.log("username", process.env.DB_USER);
  console.log("username", process.env.DB_PASSWORD);
  console.log("username", process.env.DB_HOST);
}

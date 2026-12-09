import { resolve } from "node:dns";
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();
emitter.on("login", () => {
  console.log("check login info");
  console.log(`if success`);
  console.log("check info");
  console.log("notify in mail");
});
//multiple event for login separately
emitter.on("login", () => {
  console.log("from second event of login");
});
//when login event occurred
emitter.emit("login");
const user = {
  username: "masum",
  password: "xabc",
};
const handleUser = (user) => {
  console.log(user.username);
  console.log(user.password);
};
//with passing data
emitter.on("loginChecking", handleUser);

emitter.emit("loginChecking", user);
emitter.off("loginChecking", handleUser);
console.log("noting wil do after this line ");
emitter.emit("loginChecking", user);

//error emitter
emitter.on("error", (err) => {
  console.log("handled error", err.message);
});
emitter.emit("error", new Error("Something failed"));

//asynchronous event emitter
console.log("before async event");
emitter.on("async", async () => {
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
  console.log("hello,calling from async emitter");
});
emitter.emit("async");
console.log("after async emitter");

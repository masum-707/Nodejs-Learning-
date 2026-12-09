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

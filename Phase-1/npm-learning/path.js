import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// const _usersFilePath = path.join(__dirname, "data", "users.json");
//make path relative to current module

const _usersFilePath = path.join(import.meta.dirname, "data", "users.json"); //modern way
console.log(`using _dirname`, _usersFilePath);

const users = await fs
  .readFile("users.json", "utf-8")
  .then((users) => {
    const result = JSON.parse(users);
    return result;
  })
  .catch((err) => {
    if (err instanceof Error) {
      console.log("failed to red file");
      return [];
    }
  });

console.log(users);

// const filePath = path.join("users", "data", "jsonData", "users.json"); //for windows
// console.log(filePath); //users\data\jsonData\users.json
// console.log(path.basename(filePath)); //users.json
// console.log(path.dirname(filePath)); //users\data\jsonData
// console.log(path.extname(filePath)); //.json
// console.log(path.resolve("users", "users.json")); //C:\Sct intern(Masum)\Node.js\users\users.json
//current working directory(current folder Node.js then added give dta)

// create new file using existing data and file path
await fs.mkdir(path.dirname(_usersFilePath), { recursive: true });
await fs.writeFile(_usersFilePath, JSON.stringify(users, null, 2), "utf-8");

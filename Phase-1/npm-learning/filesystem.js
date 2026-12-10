import fs from "node:fs";
import { AppError, NotFoundError, ValidationError } from "./error.js";

//  fs.writeFileSync('example.txt','hello nodejs');
// const text = fs.readFileSync("example.txt", "utf-8");
// console.log(text);
// fs.appendFileSync("example.txt", "\nInsert new line of text in existing file");
// const text2 = fs.readFileSync("example.txt", "utf-8");
// console.log(text2);

//reading existing users info
let userList = [];
fs.readFile("users.json", "utf-8", (err, fullJsonData) => {
  if (err) {
    console.error("Failed to read file:", err.message);
    return;
  }

  try {
    userList = JSON.parse(fullJsonData);
    console.log(`Total users:`, userList.length);
    let pos = 0;
    userList.forEach((user) => {
      pos++;
      console.log(`user-${pos} name: ${user.name}`);
      console.log(`user-${pos} email: ${user.email}`);
    });
    getUserById(1);
  } catch (err) {
    console.error("error details: ", err);
  }
});

function getUserById(userId) {
  const id = Number(userId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError("Invalid user ID");
  }

  const user = userList.find((user) => user.id === id);

  if (user) {
    console.log(user);
  } else {
    throw new NotFoundError("User not found");
  }
}

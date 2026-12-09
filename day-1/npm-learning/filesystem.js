import fs from "node:fs";
//  fs.writeFileSync('example.txt','hello nodejs');
// const text = fs.readFileSync("example.txt", "utf-8");
// console.log(text);
// fs.appendFileSync("example.txt", "\nInsert new line of text in existing file");
// const text2 = fs.readFileSync("example.txt", "utf-8");
// console.log(text2);

//reading existing users info 
fs.readFile("users.json", "utf-8", (err, fullJsonData) => {
  if (err) {
    console.error("Failed to read file:", err.message);
    return;
  }

  try {
    const users = JSON.parse(fullJsonData);
    let pos =0;
    users.forEach((user) => {
        pos++;
      console.log(`user-${pos} name: ${user.name}`);
      console.log(`user-${pos} email: ${user.email}`);
    });
  } catch (parseErr) {
    console.error("Invalid JSON format:", parseErr.message);
  }
});
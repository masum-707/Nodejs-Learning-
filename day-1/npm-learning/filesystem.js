import fs from "node:fs";
//  fs.writeFileSync('example.txt','hello nodejs');
// const text = fs.readFileSync("example.txt", "utf-8");
// console.log(text);
// fs.appendFileSync("example.txt", "\nInsert new line of text in existing file");
// const text2 = fs.readFileSync("example.txt", "utf-8");
// console.log(text2);

//reading existing users info 
const fullJsonData = fs.readFileSync("users.json", "utf-8");
console.log(fullJsonData);
//return specific data from json file 
const users=JSON.parse(fullJsonData);
console.log(users)
let pos=0;
users.forEach(element => {
    pos++;
    console.log(`user-${pos} name: ${element.name}`);
    console.log(`user-${pos} name: ${element.email}`);
});
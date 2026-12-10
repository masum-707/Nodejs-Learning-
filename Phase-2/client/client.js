const response = await fetch("http://localhost:3000/api/users");
let data = await response.json();
if (typeof data === "string") {
  data = JSON.parse(data);
}
console.log(data);
//log users name
data.forEach((user) => {
  console.log(`UserId:${user.id}\nUsername:${user.name}\n`);
});

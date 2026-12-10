const response = await fetch("http://localhost:3000/api/users");
const data = await response.json();
console.log(data);
//log users name
data.forEach((user) => {
  console.log(`UserId:${user.id}\nUsername:${user.name}\n`);
});

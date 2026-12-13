try {
  const response = await fetch("http://localhost:3000/api/users");
  if (!response.ok) {
    throw new Error("Filed to get existing users");
  }
  const data = await response.json();
  // console.log(data);
  //log users name
  data.forEach((user) => {
    console.log(`UserId:${user.id}\nUsername:${user.name}\n`);
  });
} catch (err) {
  console.log(err.message);
}

try {
  const postResponse = await fetch("http://localhost:3000/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: 6,
      name: "xyz",
      age: 21,
      active: true,
    }),
  });

  if (!postResponse.ok) {
    throw new Error(`Failed to create user: ${postResponse.status}`);
  }

  const data = await postResponse.json();
  console.log("Success:", data);
} catch (e) {
  console.log("Error:", e);
}

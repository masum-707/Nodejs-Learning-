try {
  const response = await fetch("http://localhost:3000/api/db-check");
  if (!response.ok) {
    throw new Error("failed to get db health", response.status);
  }
  console.log(await response.json());
} catch (e) {
  console.log(e.message);
}

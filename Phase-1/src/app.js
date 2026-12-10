import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const studentsFile = path.join(__dirname, "..", "data", "students.json");

async function readStudents() {
  const fileContent = await fs.readFile(studentsFile, "utf-8");
  return JSON.parse(fileContent);
}

function validateStudents(students) {
  if (!Array.isArray(students)) {
    throw new Error("Student data must be an array");
  }

  for (const student of students) {
    if (
      !student ||
      typeof student !== "object" ||
      typeof student.id !== "number" ||
      typeof student.name !== "string" ||
      typeof student.age !== "number" ||
      typeof student.active !== "boolean"
    ) {
      throw new Error("Invalid student record");
    }

    if (student.name.trim() === "" || student.age <= 0) {
      throw new Error("Student name or age is invalid");
    }
  }
}

function generateSummary(students) {
  const totalStudents = students.length;

  const activeStudents = students.filter((student) => student.active).length;

  const inactiveStudents = totalStudents - activeStudents;

  const totalAge = students.reduce((sum, student) => sum + student.age, 0);

  const averageAge = totalStudents === 0 ? 0 : totalAge / totalStudents;

  const oldestStudent = students.reduce(
    (oldest, student) => (student.age > oldest.age ? student : oldest),
    students[0],
  );

  return {
    totalStudents,
    activeStudents,
    inactiveStudents,
    averageAge,
    oldestStudent: oldestStudent ?? null,
  };
}

function printSummary(summary) {
  console.log("\nSTUDENT SUMMARY\n");
  console.log("Total students:", summary.totalStudents);
  console.log("Active students:", summary.activeStudents);
  console.log("Inactive students:", summary.inactiveStudents);
  console.log("Average age:", summary.averageAge.toFixed(2));

  if (summary.oldestStudent) {
    console.log(
      "Oldest student:",
      summary.oldestStudent.name,
      `(${summary.oldestStudent.age} years)`,
    );
  } else {
    console.log("Oldest student: None");
  }
}

async function main() {
  try {
    const students = await readStudents();

    validateStudents(students);

    const summary = generateSummary(students);

    printSummary(summary);
  } catch (error) {
    console.error("Application failed:", error.message);
    process.exitCode = 1;
  }
}

main();

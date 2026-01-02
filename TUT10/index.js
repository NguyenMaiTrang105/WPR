// index.js
import {
  connectDB,
  insertDocuments,
  showStudents,
  showCourses,
  findStudentByName,
  findCourseByName,
  updateStudentMajor,
  deleteStudent,
  deleteAllCourses,
  queryStudentsOlderThan,
  queryStudentsByMajor,
  sortAndLimitStudents,
  closeDB,
} from "./dbOperations.js";

async function main() {
  await connectDB();
  await insertDocuments();

  console.log("\n--- Query All ---");
  await showStudents();
  await showCourses();

  console.log("\n--- Query Specific ---");
  await findStudentByName("Anna");
  await findCourseByName("Database Systems");

  console.log("\n--- Update Documents ---");
  await updateStudentMajor();

  console.log("\n--- Delete Operations ---");
  await deleteStudent("Mike");
  await deleteAllCourses();

  console.log("\n--- Advanced Queries ---");
  await queryStudentsOlderThan(20);
  await queryStudentsByMajor("Computer Science");

  console.log("\n--- Sorting and Limiting ---");
  await sortAndLimitStudents();

  await closeDB();
}

main();

import { MongoClient } from "mongodb";
const DATABASE_NAME = "school";
const MONGO_URL = `mongodb://localhost:27017/${DATABASE_NAME}`;
let client;
let db;
export async function connectDB() {
  try {
    client = new MongoClient(MONGO_URL);
    await client.connect();
    db = client.db(DATABASE_NAME);
    console.log("Connected to the database");
  } catch (err) {
    console.error("Database connection failed");
  }
  return db;
}
export async function insertDocuments() {
  try {
    const students = db.collection("students");
    const courses = db.collection("courses");
    await students.insertMany([
      { name: "John", age: 22, major: "Math" },
      { name: "Anna", age: 20, major: "Computer Science" },
      { name: "Mike", age: 21, major: "Physics" },
    ]);
    await courses.insertMany([
      { course_name: "Database Systems", credit_hours: 4 },
      { course_name: "Operating Systems", credit_hours: 3 },
      { course_name: "Artificial Intelligence", credit_hours: 4 },
    ]);
  } catch (error) {
    console.error("");
  }
}
export async function showStudents() {
  const students = db.collection("students");
  const result = await students.find().toArray();
  console.log("Student: " + result);
}
export async function showCourses() {
  const courses = db.collection("courses");
  const result = await courses.find().toArray();
  console.log("Courses: " + result);
}
// find student by name
export async function findStudentByName(name) {
  const student = await db.collection("students").findOne({ name });
  console.log("Student with name: " + student);
}
// find course by name
export async function findCourseByName(name) {
  const course = await db.collection("courses").findOne({ name });
  console.log("Course by name: " + course);
}
//update student major
export async function updateStudentMajor() {
  const students = await db.collection("students");
  const result = await students.updateOne(
    { name: "John" },
    { $set: { major: "Statistic" } }
  );
  console.log("Update John's major: "), result.modifiedCount;
  await students.updateOne(
    { name: "Tome" },
    { $set: { age: 23, major: "Economics" } },
    { upsert: true }
  );
}
//deleteone student
export async function deleteStudent(name) {
  const result = await db.collection("students").deleteOne({ name });
  console.log(`Deleted student: ${name}`, result.deletedCount);
}
//delete all course
export async function deleteAllCourses() {
  const result = await db.collection("courses").deleteMany({});
  console.log(`Deleted all course: ${result.deletedCount} removed.`);
}
export async function queryStudentsOlderThan(age) {
  const result = await db
    .collection("students")
    .find({ age: { $gt: age } })
    .toArray();
  console.log(`Students older than ${age}`, result);
}
//student major
export async function queryStudentsByMajor(major) {
  const result = await db.collection("students").find({ major }).toArray();
  console.log(`Student majoring in ${major}`, result);
}
//sort student
export async function sortAndLimitStudents() {
  const result = await db
    .collection("students")
    .find.sort({ age: 1 })
    .limit(2)
    .toArray();
  console.log("Sorted and limited students: " + result);
}
export async function closeDB() {
  await client.close();
  console.log("Mongo DB connection closed");
}

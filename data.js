// Mock users (role decides which dashboard opens)
const users = [
  { email: "student@institute.edu", password: "student123", name: "Sasikumar P",    role: "Student" },
  { email: "priya@institute.edu",   password: "priya123",   name: "Priya S",        role: "Student" },
  { email: "mentor@institute.edu",  password: "mentor123",  name: "Dr. Ravi Menon", role: "Mentor"  }
];

// Mock tasks (owner = student email)
const defaultTasks = [
  { id: 1, owner: "student@institute.edu", title: "Submit DBMS assignment",    description: "Write SQL queries for the library schema.", due: "2026-12-03", status: "In Progress" },
  { id: 2, owner: "student@institute.edu", title: "Prepare mini project demo", description: "Record a short demo of the quiz app.",      due: "2026-12-08", status: "Pending" },
  { id: 3, owner: "student@institute.edu", title: "Java lab record",           description: "Complete experiments 7 to 10.",             due: "2026-11-25", status: "Completed" },
  { id: 4, owner: "priya@institute.edu",   title: "Read REST API notes",       description: "Finish the HTTP methods chapter.",          due: "2026-12-12", status: "Pending" },
  { id: 5, owner: "priya@institute.edu",   title: "Create GitHub repository",  description: "Upload the mini project and add a README.", due: "2026-12-06", status: "Completed" }
];

// Status name -> CSS class (card color)
const statusClass = {
  "Pending": "pending",
  "In Progress": "progress",
  "Completed": "completed"
};
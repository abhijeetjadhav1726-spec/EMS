const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskSummary: { totalTasks: 3, active: 2, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      { taskNumber: 1, taskTitle: "Fix Login Bug", taskDescription: "Resolve authentication issue", taskDate: "2026-02-18", category: "Development", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 2, taskTitle: "Update Docs", taskDescription: "Update API documentation", taskDate: "2026-02-15", category: "Documentation", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 3, taskTitle: "Client Call", taskDescription: "Discuss feature requirements", taskDate: "2026-02-20", category: "Meeting", active: true, newTask: false, completed: false, failed: false }
    ]
  },
  {
    id: 2,
    firstName: "Vihaan",
    email: "employee2@example.com",
    password: "123",
    taskSummary: { totalTasks: 4, active: 2, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "Design UI", taskDescription: "Create dashboard wireframe", taskDate: "2026-02-10", category: "Design", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "Fix CSS", taskDescription: "Resolve layout issues", taskDate: "2026-02-17", category: "Development", active: true, newTask: false, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Feedback Review", taskDescription: "Analyze user feedback", taskDate: "2026-02-12", category: "Analysis", active: false, newTask: false, completed: false, failed: true },
      { taskNumber: 4, taskTitle: "Prototype Test", taskDescription: "Test with QA team", taskDate: "2026-02-22", category: "Testing", active: true, newTask: true, completed: false, failed: false }
    ]
  },
  {
    id: 3,
    firstName: "Ishaan",
    email: "employee3@example.com",
    password: "123",
    taskSummary: { totalTasks: 5, active: 2, newTask: 1, completed: 2, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "DB Optimization", taskDescription: "Improve query performance", taskDate: "2026-02-14", category: "Database", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "API Integration", taskDescription: "Integrate payment API", taskDate: "2026-02-21", category: "Development", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Security Audit", taskDescription: "Check vulnerabilities", taskDate: "2026-02-11", category: "Security", active: false, newTask: false, completed: false, failed: true },
      { taskNumber: 4, taskTitle: "Refactor Code", taskDescription: "Clean legacy modules", taskDate: "2026-02-09", category: "Development", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 5, taskTitle: "Sprint Planning", taskDescription: "Prepare next sprint tasks", taskDate: "2026-02-23", category: "Planning", active: true, newTask: false, completed: false, failed: false }
    ]
  },
  {
    id: 4,
    firstName: "Ananya",
    email: "employee4@example.com",
    password: "123",
    taskSummary: { totalTasks: 4, active: 1, newTask: 1, completed: 2, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "Write Tests", taskDescription: "Create unit tests", taskDate: "2026-02-08", category: "Testing", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "Fix Payment Bug", taskDescription: "Resolve checkout issue", taskDate: "2026-02-19", category: "Development", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Team Presentation", taskDescription: "Weekly progress update", taskDate: "2026-02-13", category: "Meeting", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 4, taskTitle: "Bug Verification", taskDescription: "Verify fixes in staging", taskDate: "2026-02-16", category: "Testing", active: false, newTask: false, completed: false, failed: true }
    ]
  },
  {
    id: 5,
    firstName: "Aditya",
    email: "employee5@example.com",
    password: "123",
    taskSummary: { totalTasks: 3, active: 1, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "Deploy Server", taskDescription: "Deploy to production", taskDate: "2026-02-07", category: "DevOps", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "Load Testing", taskDescription: "Stress test system", taskDate: "2026-02-24", category: "Testing", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Log Analysis", taskDescription: "Analyze error logs", taskDate: "2026-02-18", category: "Analysis", active: false, newTask: false, completed: false, failed: true }
    ]
  },
  {
    id: 6,
    firstName: "Rohan",
    email: "employee6@example.com",
    password: "123",
    taskSummary: { totalTasks: 4, active: 2, newTask: 2, completed: 1, failed: 0 },
    tasks: [
      { taskNumber: 1, taskTitle: "UI Enhancement", taskDescription: "Improve button styles", taskDate: "2026-02-20", category: "Design", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 2, taskTitle: "Fix Navbar", taskDescription: "Resolve routing bug", taskDate: "2026-02-14", category: "Development", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Code Review", taskDescription: "Review PRs", taskDate: "2026-02-12", category: "Development", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 4, taskTitle: "Requirement Study", taskDescription: "Understand new module", taskDate: "2026-02-09", category: "Analysis", active: false, newTask: false, completed: false, failed: false }
    ]
  },
  {
    id: 7,
    firstName: "Kabir",
    email: "employee7@example.com",
    password: "123",
    taskSummary: { totalTasks: 3, active: 1, newTask: 0, completed: 2, failed: 0 },
    tasks: [
      { taskNumber: 1, taskTitle: "Setup CI/CD", taskDescription: "Configure pipeline", taskDate: "2026-02-10", category: "DevOps", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "Optimize Images", taskDescription: "Compress assets", taskDate: "2026-02-15", category: "Performance", active: true, newTask: false, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Bug Fixing", taskDescription: "Resolve minor issues", taskDate: "2026-02-16", category: "Development", active: false, newTask: false, completed: true, failed: false }
    ]
  },
  {
    id: 8,
    firstName: "Meera",
    email: "employee8@example.com",
    password: "123",
    taskSummary: { totalTasks: 4, active: 2, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "User Research", taskDescription: "Conduct user interviews", taskDate: "2026-02-08", category: "Research", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "Landing Page Design", taskDescription: "Design marketing page", taskDate: "2026-02-22", category: "Design", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "A/B Testing", taskDescription: "Test two UI versions", taskDate: "2026-02-19", category: "Testing", active: true, newTask: false, completed: false, failed: false },
      { taskNumber: 4, taskTitle: "Fix Broken Link", taskDescription: "Resolve 404 issue", taskDate: "2026-02-11", category: "Maintenance", active: false, newTask: false, completed: false, failed: true }
    ]
  },
  {
    id: 9,
    firstName: "Arjun",
    email: "employee9@example.com",
    password: "123",
    taskSummary: { totalTasks: 3, active: 1, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "Backend Refactor", taskDescription: "Improve API structure", taskDate: "2026-02-13", category: "Development", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 2, taskTitle: "Fix Crash", taskDescription: "Resolve app crash issue", taskDate: "2026-02-09", category: "Bug Fix", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 3, taskTitle: "Data Cleanup", taskDescription: "Remove duplicate records", taskDate: "2026-02-17", category: "Database", active: false, newTask: false, completed: false, failed: true }
    ]
  },
  {
    id: 10,
    firstName: "Saanvi",
    email: "employee10@example.com",
    password: "123",
    taskSummary: { totalTasks: 5, active: 2, newTask: 2, completed: 2, failed: 1 },
    tasks: [
      { taskNumber: 1, taskTitle: "SEO Optimization", taskDescription: "Improve search ranking", taskDate: "2026-02-06", category: "Marketing", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 2, taskTitle: "Content Writing", taskDescription: "Write blog post", taskDate: "2026-02-21", category: "Content", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 3, taskTitle: "Email Campaign", taskDescription: "Launch newsletter", taskDate: "2026-02-18", category: "Marketing", active: true, newTask: true, completed: false, failed: false },
      { taskNumber: 4, taskTitle: "Bug Report Analysis", taskDescription: "Analyze reported issues", taskDate: "2026-02-12", category: "Analysis", active: false, newTask: false, completed: true, failed: false },
      { taskNumber: 5, taskTitle: "Performance Audit", taskDescription: "Audit system speed", taskDate: "2026-02-14", category: "Performance", active: false, newTask: false, completed: false, failed: true }
    ]
  }
];




const admin = [
   { 
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
   const employees = JSON.parse(localStorage.getItem('employees'))
   const admin = JSON.parse(localStorage.getItem('admin'))

   return {employees,admin}
   
}

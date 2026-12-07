// Starter data for a fictional university. The helpdesk agent may only answer from this.
export const UNIVERSITY_NAME = "Northbridge University";

export const universityData = {
  courses: [
    { code: "CS101", name: "Introduction to Programming", department: "Computer Science", credits: 4, instructor: "Dr. Meera Iyer", schedule: "Mon/Wed 10:00-11:30, Room B-204", prerequisites: [], seatsAvailable: 12 },
    { code: "CS201", name: "Data Structures and Algorithms", department: "Computer Science", credits: 4, instructor: "Prof. Arjun Rao", schedule: "Tue/Thu 09:00-10:30, Room B-210", prerequisites: ["CS101"], seatsAvailable: 0 },
    { code: "CS305", name: "Database Systems", department: "Computer Science", credits: 3, instructor: "Dr. Kavya Nair", schedule: "Mon/Wed 14:00-15:30, Room C-101", prerequisites: ["CS201"], seatsAvailable: 8 },
    { code: "CS340", name: "Machine Learning", department: "Computer Science", credits: 4, instructor: "Dr. Rohan Mehta", schedule: "Tue/Thu 13:00-14:30, Room AI-Lab 2", prerequisites: ["CS201", "MA201"], seatsAvailable: 5 },
    { code: "MA201", name: "Linear Algebra and Probability", department: "Mathematics", credits: 3, instructor: "Prof. Sunita Das", schedule: "Fri 10:00-13:00, Room M-12", prerequisites: [], seatsAvailable: 20 },
    { code: "EC150", name: "Principles of Economics", department: "Economics", credits: 3, instructor: "Dr. Farhan Ali", schedule: "Mon/Wed/Fri 08:00-09:00, Room E-03", prerequisites: [], seatsAvailable: 30 },
  ],
  fees: [
    { item: "B.Tech tuition (per semester)", amount: "Rs. 1,25,000", dueDate: "2027-01-15", notes: "Late fee of Rs. 500 per day after the due date, capped at Rs. 10,000." },
    { item: "MBA tuition (per semester)", amount: "Rs. 1,80,000", dueDate: "2027-01-15", notes: "Two-instalment plan available on request to the Accounts Office." },
    { item: "Hostel fee (per semester)", amount: "Rs. 60,000", dueDate: "2027-01-10", notes: "Includes mess charges. Refundable security deposit of Rs. 10,000 paid once." },
    { item: "Examination fee (per semester)", amount: "Rs. 3,000", dueDate: "2027-02-28", notes: "Must be paid before hall tickets are issued." },
    { item: "Merit scholarship", amount: "Up to 50% tuition waiver", dueDate: "2027-01-31", notes: "For students with CGPA 8.5+ in the previous semester. Apply on the student portal." },
  ],
  deadlines: [
    { event: "Course registration for Spring 2027 opens", date: "2026-12-10" },
    { event: "Course registration closes", date: "2026-12-24" },
    { event: "Add/drop period ends", date: "2027-01-20" },
    { event: "Scholarship application deadline", date: "2027-01-31" },
    { event: "Mid-semester exams", date: "2027-03-08 to 2027-03-13" },
    { event: "End-semester exams", date: "2027-05-03 to 2027-05-15" },
  ],
  facilities: [
    { name: "Central Library", hours: "Mon-Sat 08:00-22:00, Sun 10:00-18:00 (24x7 during exam weeks)", location: "Block L", notes: "Up to 4 books for 14 days; fine of Rs. 5 per day per overdue book." },
    { name: "Computer Lab", hours: "Mon-Fri 08:00-20:00", location: "Block B, 2nd floor", notes: "Student ID required." },
    { name: "Health Centre", hours: "24x7", location: "Near Gate 2", notes: "Emergency ambulance: extension 999." },
    { name: "Sports Complex", hours: "06:00-21:00 daily", location: "North campus", notes: "Gym membership free for hostel residents." },
  ],
  contacts: [
    { office: "Admissions Office", email: "admissions@northbridge.example", phone: "+91-80-4000-1001", hours: "Mon-Fri 09:30-17:30" },
    { office: "Accounts / Fee Office", email: "accounts@northbridge.example", phone: "+91-80-4000-1002", hours: "Mon-Fri 09:30-16:30" },
    { office: "Examination Cell", email: "exams@northbridge.example", phone: "+91-80-4000-1003", hours: "Mon-Fri 10:00-17:00" },
    { office: "Hostel Warden Office", email: "hostel@northbridge.example", phone: "+91-80-4000-1004", hours: "Daily 08:00-20:00" },
    { office: "IT Helpdesk", email: "it-help@northbridge.example", phone: "+91-80-4000-1005", hours: "Mon-Sat 08:00-20:00" },
  ],
};

export const CATEGORIES = Object.keys(universityData);

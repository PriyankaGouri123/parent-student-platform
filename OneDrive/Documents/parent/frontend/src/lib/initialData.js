export const INITIAL_DATA = {
  students: [
    {
      id: "2301301084",
      name: "Priyanka Gouri",
      class: "6 Semester",
      avatar: "https://images.unsplash.com/photo-1540510869882-6799bfd97652?w=128&h=128&fit=crop",
      attendance: 84.64,
      cgpa: 8.42,
      lastSemCgpa: 8.1,
      rollNo: "2301301084",
      enrollNo: "23BCSE102",
      program: "Bachelor of Technology in Computer Science & Engineering",
      semester: 6,
      marksheet: {
        semester: 6,
        status: "PASS",
        sgpa: 8.42,
        subjects: [
          { subject: "Theory of Automata(CS3601)", credits: 4, score: 71, grade: "B" },
          { subject: "Cloud Computing(CS3602)", credits: 3, score: 89, grade: "A" },
          { subject: "Cloud Computing Lab(CS3640)", credits: 1, score: 82, grade: "A" },
          { subject: "Project \u2013 II(CS3670)", credits: 4, score: 86, grade: "A" },
          { subject: "Seminar \u2013 I(CS3671)", credits: 1, score: 79, grade: "B" },
          { subject: "Soft Skills \u2013 VI(SE3601)", credits: 2, score: 85, grade: "A" },
          { subject: "Aptitude & Reasoning \u2013 V(SE3602)", credits: 1, score: 100, grade: "O" },
          { subject: "General Proficiency(GP3601)", credits: 1, score: 0, grade: "P" },
          { subject: "Problem Solving with C++ Lab(CS3641)", credits: 1, score: 89, grade: "A" },
          { subject: "Software Engineering(CS3603)", credits: 3, score: 85, grade: "A" },
          { subject: "Software Engineering Lab(CS3459)", credits: 1, score: 90, grade: "O" },
        ]
      },
      courses: [
        { id: 1, name: "Theory of Automata", attendance: 71, teacher: "Dr. S. Sharma", progress: 65, status: "Healthy" },
        { id: 2, name: "Cloud Computing", attendance: 89, teacher: "Prof. R. Gupta", progress: 80, status: "Excellent" },
        { id: 10, name: "Software Engineering", attendance: 85, teacher: "Dr. V. Verma", progress: 75, status: "Healthy" }
      ],
      timetable: {
        monday: [
          { time: "09:20 - 10:10", subject: "Cloud Computing Lab", room: "GTH II", teacher: "Dr. Shamneesh Sharma", type: "Practical", course: "CS3640" },
          { time: "10:10 - 11:00", subject: "Cloud Computing Lab", room: "GTH II", teacher: "Dr. Shamneesh Sharma", type: "Practical", course: "CS3640" },
          { time: "11:00 - 11:50", subject: "Project – II", room: "GTH II", teacher: "Mr. Ram Mohan Dixit", type: "Projects/Thesis", course: "CS3670" },
          { time: "11:50 - 12:40", subject: "Project – II", room: "GTH II", teacher: "Mr. Ram Mohan Dixit", type: "Projects/Thesis", course: "CS3670" },
          { time: "12:40 - 13:30", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "13:30 - 14:20", subject: "Theory of Automata", room: "F1_203", teacher: "Dr. Kapil Saini", type: "Theory", course: "CS3601" },
          { time: "14:20 - 15:10", subject: "Soft Skills – VI", room: "F1_201", teacher: "Mr. Rajnikant Gupta", type: "Soft Skills", course: "SE3601" },
          { time: "15:10 - 16:00", subject: "Soft Skills – VI", room: "F1_201", teacher: "Mr. Rajnikant Gupta", type: "Soft Skills", course: "SE3601" }
        ],
        tuesday: [
          { time: "09:20 - 10:10", subject: "Project – II", room: "F2_308", teacher: "Mr. Ram Mohan Dixit", type: "Projects/Thesis", course: "CS3670" },
          { time: "10:10 - 11:00", subject: "Project – II", room: "F2_308", teacher: "Mr. Ram Mohan Dixit", type: "Projects/Thesis", course: "CS3670" },
          { time: "11:00 - 11:50", subject: "Software Engineering", room: "G_104", teacher: "Ms. Rakhi Chauhan", type: "Theory", course: "CS3603" },
          { time: "11:50 - 12:40", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "12:40 - 13:30", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "13:30 - 14:20", subject: "Problem Solving with C++ Lab", room: "GTH II", teacher: "Mr. Ariv", type: "Practical", course: "CS3641" },
          { time: "14:20 - 15:10", subject: "Problem Solving with C++ Lab", room: "GTH II", teacher: "Mr. Ariv", type: "Practical", course: "CS3641" },
          { time: "15:10 - 16:00", subject: "Theory of Automata", room: "G_102", teacher: "Dr. Kapil Saini", type: "Theory", course: "CS3601" }
        ],
        wednesday: [
          { time: "09:20 - 10:10", subject: "Cloud Computing Lab", room: "GTH II", teacher: "Dr. Shamneesh Sharma", type: "Practical", course: "CS3640" },
          { time: "10:10 - 11:00", subject: "Cloud Computing Lab", room: "GTH II", teacher: "Dr. Shamneesh Sharma", type: "Practical", course: "CS3640" },
          { time: "11:00 - 11:50", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "11:50 - 12:40", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "12:40 - 13:30", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "13:30 - 14:20", subject: "Seminar – I", room: "F2_310", teacher: "Ms. Rakhi Chauhan", type: "Seminar", course: "CS3671" },
          { time: "14:20 - 15:10", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "15:10 - 16:00", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" }
        ],
        thursday: [
          { time: "09:20 - 10:10", subject: "Problem Solving with C++ Lab", room: "F1_204", teacher: "Mr. Ariv", type: "Practical", course: "CS3641" },
          { time: "10:10 - 11:00", subject: "Problem Solving with C++ Lab", room: "F1_204", teacher: "Mr. Ariv", type: "Practical", course: "CS3641" },
          { time: "11:00 - 11:50", subject: "Aptitude & Reasoning – V", room: "G_105", teacher: "Mr. Arpit Srivastava", type: "Soft Skills", course: "SE3602" },
          { time: "11:50 - 12:40", subject: "Aptitude & Reasoning – V", room: "G_105", teacher: "Mr. Arpit Srivastava", type: "Soft Skills", course: "SE3602" },
          { time: "12:40 - 13:30", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "13:30 - 14:20", subject: "Seminar – I", room: "G_105", teacher: "Ms. Rakhi Chauhan", type: "Seminar", course: "CS3671" },
          { time: "14:20 - 15:10", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "15:10 - 16:00", subject: "Cloud Computing", room: "G_102", teacher: "Dr. Shamneesh Sharma", type: "Theory", course: "CS3602" }
        ],
        friday: [
          { time: "09:20 - 10:10", subject: "Software Engineering Lab", room: "GTH II", teacher: "Ms. Rakhi Chauhan", type: "Practical", course: "CS3459" },
          { time: "10:10 - 11:00", subject: "Software Engineering Lab", room: "GTH II", teacher: "Ms. Rakhi Chauhan", type: "Practical", course: "CS3459" },
          { time: "11:00 - 11:50", subject: "Soft Skills – VI", room: "F1_204", teacher: "Mr. Rajnikant Gupta", type: "Soft Skills", course: "SE3601" },
          { time: "11:50 - 12:40", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "12:40 - 13:30", subject: "SELF STUDY", room: "", teacher: "", type: "Self Study", course: "" },
          { time: "13:30 - 14:20", subject: "Software Engineering", room: "G_104", teacher: "Ms. Rakhi Chauhan", type: "Theory", course: "CS3603" },
          { time: "14:20 - 15:10", subject: "Cloud Computing", room: "F1_201", teacher: "Dr. Shamneesh Sharma", type: "Theory", course: "CS3602" },
          { time: "15:10 - 16:00", subject: "Theory of Automata", room: "F1_201", teacher: "Dr. Kapil Saini", type: "Theory", course: "CS3601" }
        ],
        saturday: []
      },
      fees: {
        total: 145000,
        paid: 125000,
        pending: 20000,
        breakdown: [
          { type: "Tuition Fee", total: 110000, paid: 110000, pending: 0 },
          { type: "Exam Fee", total: 15000, paid: 15000, pending: 0 },
          { type: "Transport Fee", total: 20000, paid: 0, pending: 20000 }
        ]
      },
      predictions: {
        current: 8.42,
        expected: 8.75,
        confidence: 94,
        trend: "up"
      },
      insights: [
        { id: 1, text: "Excellent performance in aptitude and reasoning modules.", type: "positive" },
        { id: 2, text: "Attendance in Theory of Automata is slightly below university mean (71%).", type: "warning" },
        { id: 3, text: "Sessional marks indicate strong grasp of Cloud Architecture.", type: "positive" }
      ],
      focusAreas: [
        { area: "Automata Mock Tests", priority: "High", impact: "+0.2 CGPA" },
        { area: "Lab Manual Completion", priority: "Medium", impact: "+0.1 CGPA" }
      ],
      actionPlan: [
        { day: 1, task: "Review NFA-DFA conversion logic", status: "completed" },
        { day: 2, task: "Practice CFG simplification", status: "pending" },
        { day: 3, task: "Cloud Deployment Lab prep", status: "pending" }
      ],
      marks: [
        { subject: "Theory of Automata", test1: 65, test2: 70, test3: 68, current: 71 },
        { subject: "Cloud Computing", test1: 82, test2: 85, test3: 88, current: 89 },
        { subject: "Software Engineering", test1: 78, test2: 80, test3: 82, current: 85 }
      ]
    }
  ],
  alerts: [
    { id: 1, title: "Exam Registration", desc: "Even sem exam forms close in 4 days.", urgency: "high" },
    { id: 2, title: "Fee Reminder", desc: "Transport fee installment overdue.", urgency: "medium" }
  ],
  notifications: [
    { id: 1, title: "Pending Uniform", desc: "Collect from Lakshay College (2:00-4:00 PM)", by: "DR", time: "2h ago", color: "blue", type: "info", date: "14 Apr" },
    { id: 2, title: "EOC Reconstitution", desc: "Updated Equal Opportunity Cell members list", by: "REG", time: "5h ago", color: "indigo", type: "info", date: "14 Apr" },
    { id: 3, title: "UFM Hearing", desc: "Meeting on 10 April 2026 in B-301", by: "COE", time: "1d ago", color: "rose", type: "alert", date: "13 Apr" }
  ],
  parents: [
    { id: "parent1", name: "Tara Chand", linked_student: "2301301084" }
  ]
};

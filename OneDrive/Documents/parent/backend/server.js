const express = require('express');
const cors = require('cors');
const { analyzeData } = require('./insightsEngine');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.get('/api/dashboard', (req, res) => {
  const sem = parseInt(req.query.sem) || 6;
  const lang = req.query.lang || 'en';
  const isHi = lang === 'hi';
  
  const semModifier = (sem - 6) * 3; 
  const att = Math.min(99, Math.max(55, 76.6 + semModifier + (Math.random() * 4 - 2)));
  
  const student = {
    id: "ST001",
    name: "Arjun Kumar",
    class: "B.Tech Computer Science",
    section: isHi ? `सेमेस्टर ${sem}` : `Semester ${sem}`,
    avatar: "https://ui-avatars.com/api/?name=Arjun+Kumar&background=random"
  };

  const attendance = {
    totalClasses: 120,
    attendedClasses: Math.round((att / 100) * 120),
    percentage: parseFloat(att.toFixed(1)),
    status: att < 75 ? (isHi ? "उच्च जोखिम" : "High Risk") : att < 85 ? (isHi ? "मध्यम जोखिम" : "Medium Risk") : (isHi ? "अच्छा" : "Good")
  };

  let deltaPercentage = parseFloat(((Math.random() * 8) - 2).toFixed(1)); 
  if (sem === 1) deltaPercentage = 0;
  
  const delta = {
    percentage: deltaPercentage,
    status: deltaPercentage >= 0 ? 'increment' : 'decrement'
  };

  const courses = [
    { courseCode: "CS3601", name: isHi ? "ऑटोमेटा का सिद्धांत" : "Theory of Automata", type: "Theory", category: "Core", teacher: "Dr. Kapil Saini", progress: Math.min(100, Math.max(0, 40 + semModifier)) },
    { courseCode: "CS3602", name: isHi ? "क्लाउड कंप्यूटिंग" : "Cloud Computing", type: "Theory", category: "Core", teacher: "Dr. Shamneesh Sharma", progress: Math.min(100, Math.max(0, 65 + semModifier)) },
    { courseCode: "CS3640", name: isHi ? "क्लाउड कंप्यूटिंग लैब" : "Cloud Computing Lab", type: "Practical", category: "Core", teacher: "Dr. Shamneesh Sharma", progress: Math.min(100, Math.max(0, 45 + semModifier)) },
    { courseCode: "SE3601", name: isHi ? "सॉफ्ट स्किल्स" : "Soft Skills", type: "Soft Skills", category: "Skill Enhancement", teacher: "Mr. Rajnikant Gupta", progress: 0 },
    { courseCode: "CS3603", name: isHi ? "सॉफ्टवेयर इंजीनियरिंग" : "Software Engineering", type: "Theory", category: "Core", teacher: "Ms. Rakhi Chauhan", progress: Math.min(100, Math.max(0, 10 + semModifier)) }
  ];

  const mMod = semModifier * 1.5;
  const marks = [
    { subject: isHi ? "ऑटोमेटा का सिद्धांत" : "Theory of Automata", test1: 80+mMod, test2: 70+mMod, test3: 60+mMod, current: 60+mMod },
    { subject: isHi ? "क्लाउड कंप्यूटिंग" : "Cloud Computing", test1: 65+mMod, test2: 75+mMod, test3: 82+mMod, current: 82+mMod },
    { subject: isHi ? "सॉफ्टवेयर इंजीनियरिंग" : "Software Engineering", test1: 75+mMod, test2: 81+mMod, test3: 88+mMod, current: 88+mMod },
    { subject: isHi ? "सॉफ्ट स्किल्स" : "Soft Skills", test1: 68+mMod, test2: 64+mMod, test3: 56+mMod, current: 56+mMod }
  ];

  const engineResults = analyzeData(marks, attendance, lang);

  // Computed Marksheet Logic
  const marksheet = {
    semester: sem,
    subjects: marks.map(m => {
       let grade = "F"; let points = 0;
       const score = Math.round(m.current);
       if (score >= 90) { grade = "O"; points = 10; }
       else if (score >= 80) { grade = "A+"; points = 9; }
       else if (score >= 70) { grade = "A"; points = 8; }
       else if (score >= 60) { grade = "B+"; points = 7; }
       else if (score >= 50) { grade = "B"; points = 6; }
       else if (score >= 40) { grade = "C"; points = 5; }
       return { subject: m.subject, score, grade, credits: 4, points };
    })
  };
  
  let totalCredits = 0; let totalPoints = 0;
  marksheet.subjects.forEach(s => { totalCredits += s.credits; totalPoints += (s.points * s.credits); });
  marksheet.sgpa = (totalPoints / totalCredits).toFixed(2);
  marksheet.status = marksheet.subjects.some(s => s.grade === "F") ? (isHi ? "फेल" : "FAIL") : (isHi ? "पास" : "PASS");

  const baseTimetable = [
    {
      time: "09:20 - 10:10",
      monday: { course: "B.Tech. CSE", subject: "Cloud Computing Lab-CS3640", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Dr. Shamneesh Sharma" },
      tuesday: { course: "B.Tech. CSE", subject: "Project - II-CS3670", type: "Core Elective(Projects/ Thesis)", room: "Block C(F2_308)", teacher: "Mr. Ram Mohan Dixit" },
      wednesday: { course: "B.Tech. CSE", subject: "Cloud Computing Lab-CS3640", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Dr. Shamneesh Sharma" },
      thursday: { course: "B.Tech. CSE", subject: "Problem Solving with C++ Lab-CS3641", type: "Core(Practical)", room: "Block C(F1_204)", teacher: "Mr. Ariv" },
      friday: { course: "B.Tech. CSE", subject: "Software Engineering Lab-CS3459", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Ms. Rakhi Chauhan" }
    },
    {
      time: "10:10 - 11:00",
      monday: { course: "B.Tech. CSE", subject: "Cloud Computing Lab-CS3640", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Dr. Shamneesh Sharma" },
      tuesday: { course: "B.Tech. CSE", subject: "Project - II-CS3670", type: "Core Elective(Projects/ Thesis)", room: "Block C(F2_308)", teacher: "Mr. Ram Mohan Dixit" },
      wednesday: { course: "B.Tech. CSE", subject: "Cloud Computing Lab-CS3640", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Dr. Shamneesh Sharma" },
      thursday: { course: "B.Tech. CSE", subject: "Problem Solving with C++ Lab-CS3641", type: "Core(Practical)", room: "Block C(F1_204)", teacher: "Mr. Ariv" },
      friday: { course: "B.Tech. CSE", subject: "Software Engineering Lab-CS3459", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Ms. Rakhi Chauhan" }
    },
    {
      time: "11:00 - 11:50",
      monday: { course: "B.Tech. CSE", subject: "Project - II-CS3670", type: "Core Elective(Projects/ Thesis)", room: "Block C(GTH II)", teacher: "Mr. Ram Mohan Dixit" },
      tuesday: { course: "B.Tech. CSE", subject: "Software Engineering-CS3603/CS3203", type: "Core Elective(Theory)", room: "Block C(G_104)", teacher: "Ms. Rakhi Chauhan" },
      wednesday: "SELF STUDY",
      thursday: { course: "B.Tech. CSE", subject: "Aptitude & Reasoning - V-SE3602", type: "Skill Enhancement(Soft Skills/ Aptitude)", room: "Block C(G_105)", teacher: "Mr. Arpit Srivastava" },
      friday: { course: "B.Tech. CSE", subject: "Soft Skills - VI-SE3601", type: "Skill Enhancement(Soft Skills/ Aptitude)", room: "Block C(F1_204) PG-2", teacher: "Mr. Rajnikant Gupta" }
    },
    {
      time: "11:50 - 12:40",
      monday: { course: "B.Tech. CSE", subject: "Project - II-CS3670", type: "Core Elective(Projects/ Thesis)", room: "Block C(GTH II)", teacher: "Mr. Ram Mohan Dixit" },
      tuesday: "SELF STUDY",
      wednesday: "SELF STUDY",
      thursday: { course: "B.Tech. CSE", subject: "Aptitude & Reasoning - V-SE3602", type: "Skill Enhancement(Soft Skills/ Aptitude)", room: "Block C(G_105)", teacher: "Mr. Arpit Srivastava" },
      friday: "SELF STUDY"
    },
    {
      time: "12:40 - 13:30",
      monday: "SELF STUDY", tuesday: "SELF STUDY", wednesday: "SELF STUDY", thursday: "SELF STUDY", friday: "SELF STUDY"
    },
    {
      time: "13:30 - 14:20",
      monday: { course: "B.Tech. CSE", subject: "Theory of Automata-CS3601", type: "Core(Theory)", room: "Block C(F1_203)", teacher: "Dr. Kapil Saini" },
      tuesday: { course: "B.Tech. CSE", subject: "Problem Solving with C++ Lab-CS3641", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Mr. Ariv" },
      wednesday: { course: "B.Tech. CSE", subject: "Seminar - I-CS3671", type: "Core Elective(Seminar)", room: "Block C(F2_310)", teacher: "Ms. Rakhi Chauhan" },
      thursday: { course: "B.Tech. CSE", subject: "Seminar - I-CS3671", type: "Core Elective(Seminar)", room: "Block C(G_105)", teacher: "Ms. Rakhi Chauhan" },
      friday: { course: "B.Tech. CSE", subject: "Software Engineering-CS3603/CS3203", type: "Core Elective(Theory)", room: "Block C(G_104)", teacher: "Ms. Rakhi Chauhan" }
    },
    {
      time: "14:20 - 15:10",
      monday: { course: "B.Tech. CSE", subject: "Soft Skills - VI-SE3601", type: "Skill Enhancement(Soft Skills/ Aptitude)", room: "Block C(F1_201) PG-2", teacher: "Mr. Rajnikant Gupta" },
      tuesday: { course: "B.Tech. CSE", subject: "Problem Solving with C++ Lab-CS3641", type: "Core(Practical)", room: "Block C(GTH II)", teacher: "Mr. Ariv" },
      wednesday: "SELF STUDY",
      thursday: "SELF STUDY",
      friday: { course: "B.Tech. CSE", subject: "Cloud Computing-CS3602", type: "Core(Theory)", room: "Block C(F1_201)", teacher: "Dr. Shamneesh Sharma" }
    },
    {
      time: "15:10 - 16:00",
      monday: { course: "B.Tech. CSE", subject: "Soft Skills - VI-SE3601", type: "Skill Enhancement(Soft Skills/ Aptitude)", room: "Block C(F1_201) PG-2", teacher: "Mr. Rajnikant Gupta" },
      tuesday: { course: "B.Tech. CSE", subject: "Theory of Automata-CS3601", type: "Core(Theory)", room: "Block C(G_102)", teacher: "Dr. Kapil Saini" },
      wednesday: "SELF STUDY",
      thursday: { course: "B.Tech. CSE", subject: "Cloud Computing-CS3602", type: "Core(Theory)", room: "Block C(G_102)", teacher: "Dr. Shamneesh Sharma" },
      friday: { course: "B.Tech. CSE", subject: "Theory of Automata-CS3601", type: "Core(Theory)", room: "Block C(F1_201)", teacher: "Dr. Kapil Saini" }
    }
  ];

  const tr = (text) => {
    if (!isHi || !text) return text;
    const hiMap = {
      "B.Tech. CSE": "बी.टेक. सीएसई",
      "Cloud Computing Lab-CS3640": "क्लाउड कंप्यूटिंग लैब-CS3640",
      "Core(Practical)": "कोर (प्रैक्टिकल)",
      "Block C(GTH II)": "ब्लॉक सी (GTH II)",
      "Dr. Shamneesh Sharma": "डॉ. शमनीष शर्मा",
      "Project - II-CS3670": "प्रोजेक्ट - II-CS3670",
      "Core Elective(Projects/ Thesis)": "कोर इलेक्टिव (प्रोजेक्ट/थीसिस)",
      "Block C(F2_308)": "ब्लॉक सी (F2_308)",
      "Mr. Ram Mohan Dixit": "श्री राम मोहन दीक्षित",
      "Problem Solving with C++ Lab-CS3641": "सी++ लैब-CS3641",
      "Block C(F1_204)": "ब्लॉक सी (F1_204)",
      "Mr. Ariv": "श्री अरिव",
      "Software Engineering Lab-CS3459": "सॉफ्टवेयर इंजीनियरिंग लैब-CS3459",
      "Ms. Rakhi Chauhan": "सुश्री राखी चौहान",
      "Software Engineering-CS3603/CS3203": "सॉफ्टवेयर इंजिनियरिंग-CS3603",
      "Core Elective(Theory)": "कोर इलेक्टिव (थ्योरी)",
      "Block C(G_104)": "ब्लॉक सी (G_104)",
      "Aptitude & Reasoning - V-SE3602": "योग्यता और तर्क-V-SE3602",
      "Skill Enhancement(Soft Skills/ Aptitude)": "कौशल संवर्धन (सॉफ्ट स्किल्स)",
      "Block C(G_105)": "ब्लॉक सी (G_105)",
      "Mr. Arpit Srivastava": "श्री अर्पित श्रीवास्तव",
      "Soft Skills - VI-SE3601": "सॉफ्ट स्किल्स-VI-SE3601",
      "Block C(F1_204) PG-2": "ब्लॉक सी (F1_204) PG-2",
      "Mr. Rajnikant Gupta": "श्री रजनीकांत गुप्ता",
      "Theory of Automata-CS3601": "ऑटोमेटा का सिद्धांत-CS3601",
      "Core(Theory)": "कोर (थ्योरी)",
      "Block C(F1_203)": "ब्लॉक सी (F1_203)",
      "Dr. Kapil Saini": "डॉ. कपिल सैनी",
      "Seminar - I-CS3671": "सेमिनार-I-CS3671",
      "Core Elective(Seminar)": "कोर इलेक्टिव (सेमिनार)",
      "Block C(F2_310)": "ब्लॉक सी (F2_310)",
      "Cloud Computing-CS3602": "क्लाउड कंप्यूटिंग-CS3602",
      "Block C(F1_201)": "ब्लॉक सी (F1_201)",
      "Block C(G_102)": "ब्लॉक सी (G_102)",
      "Block C(F1_201) PG-2": "ब्लॉक सी (F1_201) PG-2"
    };
    return hiMap[text] || text;
  };

  const timetable = baseTimetable.map(row => {
    let newRow = { time: row.time };
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    days.forEach(day => {
      if (typeof row[day] === 'string') {
         newRow[day] = isHi && row[day] === "SELF STUDY" ? "स्वयं अध्ययन" : row[day];
      } else if (row[day]) {
         newRow[day] = {
           course: tr(row[day].course),
           subject: tr(row[day].subject),
           type: tr(row[day].type),
           room: tr(row[day].room),
           teacher: tr(row[day].teacher)
         };
      }
    });
    return newRow;
  });

  const fees = { total: 51450, paid: 49750, pending: 1700, breakdown: [{ type: isHi ? "ट्यूशन फीस" : "Tuition Fees", total: 28750, paid: 28750, pending: 0 }] };
  const notifications = [ { id: 1, title: isHi ? `सेमेस्टर ${sem} कार्रवाई आवश्यक` : `Semester ${sem} Action Required`, date: isHi ? "आज" : "Today", desc: isHi ? "अपने प्रदर्शन का अवलोकन करें।" : "Review your performance overview.", type: "info" } ];

  res.json({
    student, attendance, delta, courses, marks, 
    alerts: engineResults.alerts, 
    insights: engineResults.insights, 
    predictions: engineResults.predictions, 
    actionPlan: engineResults.actionPlan, 
    focusAreas: engineResults.focusAreas,
    analysisMetadata: {
      weakSubject: engineResults.weakSubject,
      strengths: engineResults.strengths,
      weaknesses: engineResults.weaknesses,
      declining: engineResults.declining
    },
    marksheet, timetable, fees, notifications
  });
});

app.post('/api/chat', (req, res) => {
  const { message, metadata } = req.body;
  res.json({ reply: "I'm analyzing your data. Please prioritize consistent revision." });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

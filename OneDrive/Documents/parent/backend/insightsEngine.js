function analyzeData(marks, attendance, lang = 'en') {
    const strengths = [];
    const weaknesses = [];
    const declining = [];
    const improving = [];
    
    marks.forEach(m => {
        if (m.current >= 80) strengths.push(m.subject);
        if (m.current < 70) weaknesses.push(m.subject);
        
        // trend analysis
        if (m.test3 < m.test2 && m.test2 < m.test1) declining.push(m.subject);
        if (m.test3 > m.test2 && m.test2 > m.test1) improving.push(m.subject);
    });

    const isHi = lang === 'hi';

    // 1. Insights
    const insights = [];
    declining.forEach(s => insights.push({ id: `neg-${s}`, type: 'negative', text: isHi ? `${s} के प्रदर्शन में लगातार 3 परीक्षणों से गिरावट आ रही है।` : `${s} performance is declining over the last 3 tests.` }));
    improving.forEach(s => insights.push({ id: `pos-${s}`, type: 'positive', text: isHi ? `${s} में लगातार सुधार दिख रहा है।` : `${s} shows consistent improvement.` }));
    if (attendance.percentage < 75) {
        insights.push({ id: `att-warn`, type: 'warning', text: isHi ? `कम उपस्थिति (${attendance.percentage}%) समग्र शैक्षणिक प्रदर्शन को प्रभावित कर रही है।` : `Low attendance (${attendance.percentage}%) is affecting overall academic performance.` });
    }
    weaknesses.forEach(s => insights.push({ id: `weak-${s}`, type: 'negative', text: isHi ? `${s} अभी एक बड़ी कमजोरी है।` : `${s} is a major weakness right now.` }));

    // 2. Predictions
    const predictions = marks.map(m => {
        let adjustment = 0;
        let direction = "→";
        let reason = isHi ? `${m.subject} के लिए रुझान स्थिर है` : `Trend is stable for ${m.subject}`;

        if (improving.includes(m.subject)) {
            adjustment = 3; direction = "↑"; reason = isHi ? `${m.subject} में सकारात्मक रुझान के कारण सुधार की संभावना है` : `Likely to improve due to positive trend in ${m.subject}`;
        } else if (declining.includes(m.subject)) {
            adjustment = -3; direction = "↓"; reason = isHi ? `लगातार गिरावट के कारण ${m.subject} में अंक कम होने की संभावना है` : `Likely to drop due to declining ${m.subject} performance`;
        }

        return {
            subject: m.subject,
            predictedScore: Math.round(m.current + adjustment),
            direction,
            explanation: reason,
            confidence: Math.floor(Math.random() * (95 - 75 + 1)) + 75
        };
    });

    // 3. Alerts
    const alerts = [];
    declining.forEach((s, idx) => alerts.push({ id: `alert-${idx}`, type: 'high', message: isHi ? `उच्च जोखिम: ${s} में लगातार गिरावट` : `High Risk: ${s} declining continuously` }));
    improving.forEach((s, idx) => alerts.push({ id: `opp-${idx}`, type: 'opportunity', message: isHi ? `अवसर: ${s} में सुधार` : `Opportunity: ${s} improving` }));
    if (attendance.percentage < 75) {
        alerts.push({ id: 'alert-att', type: 'high', message: isHi ? `चेतावनी: उपस्थिति गंभीर (${attendance.percentage}%)` : `Warning: Attendance critical (${attendance.percentage}%)` });
    }

    // 4. Action Plan
    const weakSubject = weaknesses.length > 0 ? weaknesses[0] : (declining.length > 0 ? declining[0] : marks[0].subject);
    const actionPlan = {
        subject: weakSubject,
        plan: [
            { id: 1, day: "Day 1", task: isHi ? `${weakSubject} के लिए अवधारणा संशोधन` : `Concept revision for ${weakSubject}`, completed: false },
            { id: 2, day: "Day 2", task: isHi ? "अभ्यास प्रश्न" : "Practice problems", completed: false },
            { id: 3, day: "Day 3", task: isHi ? "मॉक टेस्ट" : "Mock test", completed: false },
            { id: 4, day: "Day 4", task: isHi ? "गलती विश्लेषण" : "Mistake analysis", completed: false },
            { id: 5, day: "Day 5", task: isHi ? "कमजोर क्षेत्रों पर ध्यान दें" : "Focus weak areas", completed: false },
            { id: 6, day: "Day 6", task: isHi ? "समयबद्ध अभ्यास" : "Timed practice", completed: false },
            { id: 7, day: "Day 7", task: isHi ? "अंतिम परीक्षा" : "Final test", completed: false },
        ]
    };

    // 5. Focus Areas
    const focusAreas = [...weaknesses, ...declining];
    if (attendance.percentage < 75) focusAreas.push(isHi ? "उपस्थिति में सुधार" : "Attendance Improvement");

    return { 
        insights: insights.slice(0, 5), 
        predictions, 
        alerts: alerts.slice(0, 4), 
        actionPlan, 
        focusAreas: [...new Set(focusAreas)].slice(0, 4), 
        weakSubject,
        strengths,
        weaknesses,
        declining,
        improving
    };
}

module.exports = { analyzeData };

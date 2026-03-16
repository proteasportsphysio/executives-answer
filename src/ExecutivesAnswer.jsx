import { useState, useEffect, useRef } from "react";
const COLORS = {
  navy: "#0A1628",
  navyLight: "#132240",
  navyMid: "#1A2D4A",
  white: "#FAFAF8",
  gold: "#C5A55A",
  goldLight: "#D4BC7E",
  coral: "#E85D4A",
  green: "#4CAF7D",
  greenLight: "#E8F5ED",
  gray: "#8B95A5",
  grayLight: "#E8EBF0",
  grayDark: "#4A5568",
  bgLight: "#F5F5F3",
};
const bodyRegions = [
  { id: "neck", label: "Neck", x: 50, y: 12 },
  { id: "left_shoulder", label: "L Shoulder", x: 32, y: 20 },
  { id: "right_shoulder", label: "R Shoulder", x: 68, y: 20 },
  { id: "upper_back", label: "Upper Back", x: 50, y: 25 },
  { id: "lower_back", label: "Lower Back", x: 50, y: 38 },
  { id: "left_hip", label: "L Hip", x: 38, y: 48 },
  { id: "right_hip", label: "R Hip", x: 62, y: 48 },
  { id: "left_knee", label: "L Knee", x: 40, y: 65 },
  { id: "right_knee", label: "R Knee", x: 60, y: 65 },
  { id: "left_wrist", label: "L Wrist", x: 22, y: 45 },
  { id: "right_wrist", label: "R Wrist", x: 78, y: 45 },
];
const exercises = {
  neck: [
    { name: "Chin Tucks", desc: "Gently draw chin back, creating a double chin. Hold 5s.", sets: 3, reps: 10, hold: 5, difficulty: 1, equipment: "none" },
    { name: "Neck Rotations", desc: "Slowly turn head side to side. Pause at end range.", sets: 2, reps: 8, hold: 3, difficulty: 1, equipment: "none" },
    { name: "Upper Trap Stretch", desc: "Tilt ear to shoulder. Gentle hand pressure. Hold 30s.", sets: 2, reps: 1, hold: 30, difficulty: 1, equipment: "none" },
  ],
  upper_back: [
    { name: "Thoracic Rotation", desc: "Seated, hands on shoulders. Rotate torso each direction.", sets: 3, reps: 10, hold: 2, difficulty: 1, equipment: "chair" },
    { name: "Cat-Cow", desc: "On all fours, alternate arching and rounding spine.", sets: 2, reps: 10, hold: 3, difficulty: 1, equipment: "none" },
    { name: "Book Openers", desc: "Side-lying, open top arm like a book. Follow with eyes.", sets: 2, reps: 8, hold: 3, difficulty: 2, equipment: "none" },
  ],
  lower_back: [
    { name: "Pelvic Tilts", desc: "Lying on back, flatten lower back to floor. Release.", sets: 3, reps: 12, hold: 5, difficulty: 1, equipment: "none" },
    { name: "Bird-Dog", desc: "All fours, extend opposite arm and leg. Hold. Alternate.", sets: 3, reps: 8, hold: 5, difficulty: 2, equipment: "none" },
    { name: "Dead Bug", desc: "On back, arms up. Lower opposite arm/leg. Return.", sets: 3, reps: 8, hold: 3, difficulty: 2, equipment: "none" },
    { name: "Glute Bridge", desc: "On back, knees bent. Lift hips. Squeeze glutes at top.", sets: 3, reps: 12, hold: 3, difficulty: 1, equipment: "none" },
  ],
  left_shoulder: [
    { name: "Wall Slides", desc: "Back to wall, arms in W. Slide up to Y. Control down.", sets: 3, reps: 10, hold: 2, difficulty: 2, equipment: "none" },
    { name: "Pendulum Swings", desc: "Lean forward, let arm hang. Small circles, increasing.", sets: 2, reps: 15, hold: 0, difficulty: 1, equipment: "none" },
  ],
  right_shoulder: [
    { name: "Wall Slides", desc: "Back to wall, arms in W. Slide up to Y. Control down.", sets: 3, reps: 10, hold: 2, difficulty: 2, equipment: "none" },
    { name: "Pendulum Swings", desc: "Lean forward, let arm hang. Small circles, increasing.", sets: 2, reps: 15, hold: 0, difficulty: 1, equipment: "none" },
  ],
  left_hip: [
    { name: "Clamshells", desc: "Side-lying, knees bent. Open top knee like a clamshell.", sets: 3, reps: 15, hold: 2, difficulty: 1, equipment: "none" },
    { name: "Hip Flexor Stretch", desc: "Half-kneeling, push hips forward. Hold.", sets: 2, reps: 1, hold: 30, difficulty: 1, equipment: "none" },
  ],
  right_hip: [
    { name: "Clamshells", desc: "Side-lying, knees bent. Open top knee like a clamshell.", sets: 3, reps: 15, hold: 2, difficulty: 1, equipment: "none" },
    { name: "Hip Flexor Stretch", desc: "Half-kneeling, push hips forward. Hold.", sets: 2, reps: 1, hold: 30, difficulty: 1, equipment: "none" },
  ],
  left_knee: [
    { name: "Quad Sets", desc: "Seated, straighten leg. Tighten thigh. Hold.", sets: 3, reps: 12, hold: 5, difficulty: 1, equipment: "chair" },
    { name: "Wall Sit", desc: "Back against wall, slide to 45 degrees. Hold.", sets: 3, reps: 1, hold: 20, difficulty: 2, equipment: "none" },
  ],
  right_knee: [
    { name: "Quad Sets", desc: "Seated, straighten leg. Tighten thigh. Hold.", sets: 3, reps: 12, hold: 5, difficulty: 1, equipment: "chair" },
    { name: "Wall Sit", desc: "Back against wall, slide to 45 degrees. Hold.", sets: 3, reps: 1, hold: 20, difficulty: 2, equipment: "none" },
  ],
  left_wrist: [
    { name: "Wrist Flexor Stretch", desc: "Extend arm, pull fingers back gently. Hold.", sets: 2, reps: 1, hold: 30, difficulty: 1, equipment: "none" },
    { name: "Nerve Glides", desc: "Extend arm, flex/extend wrist with fingers spread.", sets: 2, reps: 10, hold: 2, difficulty: 1, equipment: "none" },
  ],
  right_wrist: [
    { name: "Wrist Flexor Stretch", desc: "Extend arm, pull fingers back gently. Hold.", sets: 2, reps: 1, hold: 30, difficulty: 1, equipment: "none" },
    { name: "Nerve Glides", desc: "Extend arm, flex/extend wrist with fingers spread.", sets: 2, reps: 10, hold: 2, difficulty: 1, equipment: "none" },
  ],
};
const assessmentQuestions = [
  { id: "functional_dress", text: "Can you dress yourself without difficulty?", type: "single", options: ["No difficulty", "Some difficulty", "Significant difficulty", "Cannot do"] },
  { id: "functional_walk", text: "Can you walk for 30 minutes continuously?", type: "single", options: ["Easily", "With some discomfort", "With significant pain", "Cannot do"] },
  { id: "functional_sleep", text: "Does pain interfere with your sleep?", type: "single", options: ["Never", "Sometimes", "Often", "Every night"] },
  { id: "functional_focus", text: "Does pain affect your concentration in meetings?", type: "single", options: ["Never", "Occasionally", "Frequently", "Constantly"] },
  { id: "functional_travel", text: "Can you carry luggage without difficulty?", type: "single", options: ["No problem", "Manageable", "Very difficult", "Cannot do"] },
  { id: "pseq_daily", text: "I can do most daily tasks despite my pain.", type: "scale", min: 0, max: 6, labels: ["Not at all confident", "Completely confident"] },
  { id: "pseq_cope", text: "I can cope with pain without medication.", type: "scale", min: 0, max: 6, labels: ["Not at all confident", "Completely confident"] },
  { id: "triggers", text: "What triggers or worsens your pain?", type: "multi", options: ["Prolonged sitting", "Standing", "Travel/flights", "Stress/deadlines", "Poor sleep", "Cold weather", "Exercise", "Lifting"] },
  { id: "relief", text: "What helps reduce your pain?", type: "multi", options: ["Movement/walking", "Rest", "Heat", "Ice", "Stretching", "Medication", "Massage", "Sleep"] },
];
function getPainColor(level) {
  if (level <= 3) return COLORS.green;
  if (level <= 6) return COLORS.gold;
  return COLORS.coral;
}
function getPainLabel(level) {
  if (level === 0) return "No pain";
  if (level <= 3) return "Mild";
  if (level <= 6) return "Moderate";
  if (level <= 9) return "Severe";
  return "Worst";
}
// Generate mock trend data
function generateTrendData(days = 28) {
  const data = [];
  let pain = 6 + Math.random() * 2;
  for (let i = days; i >= 0; i--) {
    pain = Math.max(0, Math.min(10, pain + (Math.random() - 0.55) * 1.5));
    const d = new Date();
    d.setDate(d.getDate() - i);
    data.push({
      day: i === 0 ? "Today" : i === 1 ? "Yday" : `${d.getMonth() + 1}/${d.getDate()}`,
      pain: Math.round(pain * 10) / 10,
      sleep: Math.round((3 + Math.random() * 2) * 10) / 10,
    });
  }
  return data;
}
export default function ExecutivesAnswer() {
  const [screen, setScreen] = useState("home");
  const [assessmentStep, setAssessmentStep] = useState(0);
  const [painLocations, setPainLocations] = useState({});
  const [currentBodyPart, setCurrentBodyPart] = useState(null);
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [program, setProgram] = useState(null);
  const [completedExercises, setCompletedExercises] = useState(new Set());
  const [checkIns, setCheckIns] = useState([]);
  const [todayCheckIn, setTodayCheckIn] = useState(null);
  const [trendData] = useState(generateTrendData);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [checkInPain, setCheckInPain] = useState(3);
  const [checkInSleep, setCheckInSleep] = useState(3);
  const [checkInStress, setCheckInStress] = useState(3);
  const [sessionContext, setSessionContext] = useState("office");
  const [animatedTab, setAnimatedTab] = useState("home");
  const streakDays = 12;
  const avgPainReduction = 34;
  useEffect(() => {
    setAnimatedTab(screen);
  }, [screen]);
  function generateProgramFromAssessment() {
    const selectedRegions = Object.keys(painLocations).filter(k => painLocations[k] > 0);
    const allExercises = [];
    selectedRegions.forEach(region => {
      const regionExercises = exercises[region] || exercises.lower_back;
      regionExercises.forEach(ex => {
        if (!allExercises.find(e => e.name === ex.name)) {
          allExercises.push({ ...ex, region });
        }
      });
    });
    if (allExercises.length === 0) {
      exercises.lower_back.forEach(ex => allExercises.push({ ...ex, region: "lower_back" }));
    }
    setProgram({
      exercises: allExercises.slice(0, 8),
      phase: Object.values(painLocations).some(v => v > 7) ? "acute" : Object.values(painLocations).some(v => v > 4) ? "subacute" : "maintenance",
      week: 1,
      created: new Date().toLocaleDateString(),
    });
    setCompletedExercises(new Set());
    setScreen("program");
  }
  function submitCheckIn() {
    const ci = { date: new Date().toLocaleDateString(), pain: checkInPain, sleep: checkInSleep, stress: checkInStress };
    setTodayCheckIn(ci);
    setCheckIns(prev => [...prev, ci]);
    setShowCheckIn(false);
  }
  function renderNav() {
    const tabs = [
      { id: "home", icon: "\u2302", label: "Home" },
      { id: "assess", icon: "\u25CE", label: "Assess" },
      { id: "program", icon: "\u25B6", label: "Program" },
      { id: "monitor", icon: "\u25C8", label: "Monitor" },
      { id: "profile", icon: "\u25CB", label: "Profile" },
    ];
    return (
      <div style={{ display: "flex", justifyContent: "space-around", padding: "10px 0 14px", background: COLORS.navy, borderTop: `1px solid ${COLORS.navyMid}` }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setScreen(tab.id)}
            style={{
              background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 12px",
              color: animatedTab === tab.id ? COLORS.gold : COLORS.gray, transition: "color 0.2s",
            }}
          >
            <span style={{ fontSize: 20, lineHeight: 1 }}>{tab.icon}</span>
            <span style={{ fontSize: 10, fontWeight: animatedTab === tab.id ? 600 : 400, letterSpacing: "0.5px", textTransform: "uppercase" }}>{tab.label}</span>
          </button>
        ))}
      </div>
    );
  }
  function renderHome() {
    const journeyPhase = program ? (program.phase === "acute" ? "Early Recovery" : program.phase === "subacute" ? "Active Rehab" : "Maintenance") : "Get Started";
    const journeyPercent = program ? (program.phase === "acute" ? 20 : program.phase === "subacute" ? 55 : 80) : 0;
    return (
      <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
        <div style={{ background: `linear-gradient(135deg, ${COLORS.navy} 0%, ${COLORS.navyLight} 100%)`, padding: "28px 20px 32px", borderRadius: "0 0 24px 24px" }}>
          <p style={{ color: COLORS.gray, fontSize: 13, margin: 0, letterSpacing: "1px", textTransform: "uppercase", fontFamily: "Georgia, serif" }}>The Executive's Answer</p>
          <h1 style={{ color: COLORS.white, fontSize: 26, margin: "8px 0 4px", fontWeight: 300, fontFamily: "Georgia, serif" }}>Good morning.</h1>
          <p style={{ color: COLORS.grayLight, fontSize: 14, margin: 0, opacity: 0.8 }}>
            {program ? `Week ${program.week} of your program` : "Let's assess where you are today"}
          </p>
          {program && (
            <div style={{ marginTop: 20, background: COLORS.navyMid, borderRadius: 12, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ color: COLORS.goldLight, fontSize: 12, letterSpacing: "1px", textTransform: "uppercase" }}>Your Journey</span>
                <span style={{ color: COLORS.white, fontSize: 13, fontWeight: 500 }}>{journeyPhase}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 6, height: 8, overflow: "hidden" }}>
                <div style={{ background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.green})`, height: "100%", width: `${journeyPercent}%`, borderRadius: 6, transition: "width 1s ease" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                <span style={{ color: COLORS.gray, fontSize: 10 }}>Assessment</span>
                <span style={{ color: COLORS.gray, fontSize: 10 }}>Active Rehab</span>
                <span style={{ color: COLORS.gray, fontSize: 10 }}>Pain-Free</span>
              </div>
            </div>
          )}
        </div>
        <div style={{ padding: "20px 16px" }}>
          {!todayCheckIn && (
            <button
              onClick={() => setShowCheckIn(true)}
              style={{ width: "100%", padding: "16px 20px", background: COLORS.white, border: `1px solid ${COLORS.grayLight}`, borderRadius: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 14, marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 22, background: `linear-gradient(135deg, ${COLORS.gold}22, ${COLORS.gold}44)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>&#10022;</div>
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 15, color: COLORS.navy }}>Daily Check-in</p>
                <p style={{ margin: 0, fontSize: 12, color: COLORS.gray }}>30 seconds to log how you feel</p>
              </div>
              <span style={{ marginLeft: "auto", color: COLORS.gold, fontSize: 20 }}>&rarr;</span>
            </button>
          )}
          {todayCheckIn && (
            <div style={{ width: "100%", padding: "16px 20px", background: COLORS.greenLight, border: `1px solid ${COLORS.green}33`, borderRadius: 14, marginBottom: 14, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>&#10003;</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: COLORS.navy }}>Checked in today</p>
                  <p style={{ margin: 0, fontSize: 12, color: COLORS.gray }}>Pain: {todayCheckIn.pain}/10 &middot; Sleep: {todayCheckIn.sleep}/5 &middot; Stress: {todayCheckIn.stress}/5</p>
                </div>
              </div>
            </div>
          )}
          {program ? (
            <button
              onClick={() => setScreen("program")}
              style={{ width: "100%", padding: "20px", background: COLORS.white, border: `2px solid ${COLORS.gold}33`, borderRadius: 14, cursor: "pointer", marginBottom: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 12, letterSpacing: "1px", textTransform: "uppercase", color: COLORS.gold, fontWeight: 600 }}>Today's Session</span>
                <span style={{ fontSize: 12, color: COLORS.gray }}>{program.exercises.length} exercises &middot; ~15 min</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {program.exercises.slice(0, 4).map((ex, i) => (
                  <span key={i} style={{ padding: "4px 10px", background: `${COLORS.navy}08`, borderRadius: 20, fontSize: 11, color: COLORS.grayDark }}>{ex.name}</span>
                ))}
                {program.exercises.length > 4 && <span style={{ padding: "4px 10px", fontSize: 11, color: COLORS.gray }}>+{program.exercises.length - 4} more</span>}
              </div>
              <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, background: COLORS.grayLight, borderRadius: 4, height: 6 }}>
                  <div style={{ width: `${(completedExercises.size / program.exercises.length) * 100}%`, height: "100%", background: COLORS.green, borderRadius: 4, transition: "width 0.3s" }} />
                </div>
                <span style={{ fontSize: 12, color: COLORS.gray, minWidth: 40, textAlign: "right" }}>{completedExercises.size}/{program.exercises.length}</span>
              </div>
            </button>
          ) : (
            <button
              onClick={() => { setScreen("assess"); setAssessmentStep(0); setPainLocations({}); setAssessmentAnswers({}); }}
              style={{ width: "100%", padding: "24px 20px", background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyLight})`, border: "none", borderRadius: 14, cursor: "pointer", color: COLORS.white, textAlign: "center", boxShadow: "0 4px 16px rgba(10,22,40,0.3)" }}
            >
              <p style={{ margin: 0, fontSize: 18, fontWeight: 300, fontFamily: "Georgia, serif" }}>Start Your Assessment</p>
              <p style={{ margin: "6px 0 0", fontSize: 13, color: COLORS.gray }}>5 minutes to understand your pain</p>
            </button>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 6 }}>
            <div style={{ background: COLORS.white, borderRadius: 14, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <p style={{ margin: 0, fontSize: 11, color: COLORS.gray, letterSpacing: "0.5px", textTransform: "uppercase" }}>Streak</p>
              <p style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 300, color: COLORS.navy, fontFamily: "Georgia, serif" }}>{streakDays}<span style={{ fontSize: 14, color: COLORS.gray }}> days</span></p>
            </div>
            <div style={{ background: COLORS.white, borderRadius: 14, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <p style={{ margin: 0, fontSize: 11, color: COLORS.gray, letterSpacing: "0.5px", textTransform: "uppercase" }}>Pain Reduction</p>
              <p style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 300, color: COLORS.green, fontFamily: "Georgia, serif" }}>&darr;{avgPainReduction}<span style={{ fontSize: 14 }}>%</span></p>
            </div>
          </div>
          {program && (
            <div style={{ marginTop: 14, background: COLORS.white, borderRadius: 14, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <p style={{ margin: "0 0 12px", fontSize: 11, color: COLORS.gray, letterSpacing: "0.5px", textTransform: "uppercase" }}>Pain Trend (7 days)</p>
              <div style={{ display: "flex", alignItems: "end", gap: 3, height: 60 }}>
                {trendData.slice(-7).map((d, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: "100%", background: getPainColor(d.pain), borderRadius: 3, height: `${Math.max(4, (d.pain / 10) * 50)}px`, opacity: 0.7, transition: "height 0.5s ease" }} />
                    <span style={{ fontSize: 8, color: COLORS.gray }}>{d.day}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ marginTop: 14, background: `${COLORS.gold}0A`, border: `1px solid ${COLORS.gold}22`, borderRadius: 14, padding: 16 }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: COLORS.navy }}>Insight</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: COLORS.grayDark, lineHeight: 1.5 }}>
              {program ? "Your pain tends to increase after days with more than 6 hours of sitting. Consider adding a desk mobility break to your afternoon routine." : "Complete your first assessment to receive personalized insights."}
            </p>
          </div>
        </div>
      </div>
    );
  }
  function renderAssessment() {
    if (assessmentStep === 0) {
      return (
        <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
          <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
            <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Step 1 of 3</p>
            <h2 style={{ color: COLORS.white, fontSize: 22, margin: "8px 0 4px", fontWeight: 300, fontFamily: "Georgia, serif" }}>Where is your pain?</h2>
            <p style={{ color: COLORS.gray, fontSize: 13, margin: 0 }}>Tap the areas on the body map that bother you</p>
          </div>
          <div style={{ padding: 20, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "relative", width: 240, height: 360, margin: "10px auto" }}>
              <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
                <circle cx="50" cy="7" r="5" fill="none" stroke={COLORS.grayLight} strokeWidth="0.8" />
                <path d="M 38 14 Q 38 12 42 12 L 58 12 Q 62 12 62 14 L 65 22 L 62 45 Q 62 50 58 52 L 42 52 Q 38 50 38 45 L 35 22 Z" fill="none" stroke={COLORS.grayLight} strokeWidth="0.8" />
                <path d="M 35 18 Q 28 22 24 35 Q 20 42 18 48" fill="none" stroke={COLORS.grayLight} strokeWidth="0.8" />
                <path d="M 65 18 Q 72 22 76 35 Q 80 42 82 48" fill="none" stroke={COLORS.grayLight} strokeWidth="0.8" />
                <path d="M 42 52 Q 40 60 40 70 Q 40 78 38 88" fill="none" stroke={COLORS.grayLight} strokeWidth="0.8" />
                <path d="M 58 52 Q 60 60 60 70 Q 60 78 62 88" fill="none" stroke={COLORS.grayLight} strokeWidth="0.8" />
                {bodyRegions.map(region => {
                  const isSelected = painLocations[region.id] > 0;
                  return (
                    <g key={region.id} onClick={() => {
                      if (isSelected) {
                        const next = { ...painLocations };
                        delete next[region.id];
                        setPainLocations(next);
                      } else {
                        setPainLocations(prev => ({ ...prev, [region.id]: 5 }));
                      }
                    }} style={{ cursor: "pointer" }}>
                      <circle cx={region.x} cy={region.y} r={isSelected ? 4.5 : 3.5} fill={isSelected ? `${COLORS.coral}88` : `${COLORS.grayLight}`} stroke={isSelected ? COLORS.coral : COLORS.gray} strokeWidth={isSelected ? 1.2 : 0.5}>
                        <animate attributeName="r" values={isSelected ? "4;5;4" : "3.5"} dur="2s" repeatCount={isSelected ? "indefinite" : "0"} />
                      </circle>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", marginBottom: 20, maxWidth: 300 }}>
              {bodyRegions.map(region => (
                <button
                  key={region.id}
                  onClick={() => {
                    if (painLocations[region.id]) {
                      const next = { ...painLocations };
                      delete next[region.id];
                      setPainLocations(next);
                    } else {
                      setPainLocations(prev => ({ ...prev, [region.id]: 5 }));
                    }
                  }}
                  style={{
                    padding: "6px 12px", borderRadius: 20, fontSize: 11, cursor: "pointer", border: "1px solid",
                    background: painLocations[region.id] ? `${COLORS.coral}15` : COLORS.white,
                    borderColor: painLocations[region.id] ? COLORS.coral : COLORS.grayLight,
                    color: painLocations[region.id] ? COLORS.coral : COLORS.grayDark,
                    fontWeight: painLocations[region.id] ? 600 : 400,
                  }}
                >
                  {region.label}
                </button>
              ))}
            </div>
            {Object.keys(painLocations).length > 0 && (
              <button onClick={() => { setAssessmentStep(1); setCurrentBodyPart(Object.keys(painLocations)[0]); }}
                style={{ padding: "14px 40px", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 12, fontSize: 15, cursor: "pointer", fontWeight: 500 }}>
                Continue — Rate Your Pain →
              </button>
            )}
          </div>
        </div>
      );
    }
    if (assessmentStep === 1) {
      const parts = Object.keys(painLocations);
      const currentIndex = parts.indexOf(currentBodyPart);
      const label = bodyRegions.find(r => r.id === currentBodyPart)?.label || currentBodyPart;
      return (
        <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
          <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
            <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Step 2 of 3 · {currentIndex + 1}/{parts.length}</p>
            <h2 style={{ color: COLORS.white, fontSize: 22, margin: "8px 0 4px", fontWeight: 300, fontFamily: "Georgia, serif" }}>Rate your {label} pain</h2>
          </div>
          <div style={{ padding: "30px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 64, fontWeight: 200, color: getPainColor(painLocations[currentBodyPart]), fontFamily: "Georgia, serif", margin: "20px 0 10px" }}>
              {painLocations[currentBodyPart]}
            </div>
            <p style={{ color: getPainColor(painLocations[currentBodyPart]), fontSize: 16, fontWeight: 500, margin: "0 0 30px" }}>
              {getPainLabel(painLocations[currentBodyPart])}
            </p>
            <input
              type="range" min="0" max="10" value={painLocations[currentBodyPart]}
              onChange={e => setPainLocations(prev => ({ ...prev, [currentBodyPart]: parseInt(e.target.value) }))}
              style={{ width: "100%", maxWidth: 300, accentColor: getPainColor(painLocations[currentBodyPart]) }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 300, margin: "8px auto 0" }}>
              <span style={{ fontSize: 10, color: COLORS.gray }}>0 — No pain</span>
              <span style={{ fontSize: 10, color: COLORS.gray }}>10 — Worst</span>
            </div>
            <div style={{ marginTop: 40, display: "flex", gap: 12, justifyContent: "center" }}>
              {currentIndex > 0 && (
                <button onClick={() => setCurrentBodyPart(parts[currentIndex - 1])}
                  style={{ padding: "12px 24px", background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.grayLight}`, borderRadius: 10, fontSize: 14, cursor: "pointer" }}>
                  ← Back
                </button>
              )}
              <button
                onClick={() => {
                  if (currentIndex < parts.length - 1) {
                    setCurrentBodyPart(parts[currentIndex + 1]);
                  } else {
                    setAssessmentStep(2);
                  }
                }}
                style={{ padding: "12px 30px", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer", fontWeight: 500 }}>
                {currentIndex < parts.length - 1 ? "Next Region →" : "Continue →"}
              </button>
            </div>
          </div>
        </div>
      );
    }
    if (assessmentStep === 2) {
      const currentQ = assessmentQuestions[Object.keys(assessmentAnswers).length];
      if (!currentQ) {
        const avgPain = Object.values(painLocations).reduce((a, b) => a + b, 0) / Math.max(1, Object.values(painLocations).length);
        const riskLevel = avgPain > 7 ? "high" : avgPain > 4 ? "moderate" : "low";
        return (
          <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
            <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
              <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Assessment Complete</p>
              <h2 style={{ color: COLORS.white, fontSize: 22, margin: "8px 0", fontWeight: 300, fontFamily: "Georgia, serif" }}>Your Results</h2>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ background: COLORS.white, borderRadius: 14, padding: 20, marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy }}>Risk Level</span>
                  <span style={{ padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                    background: riskLevel === "high" ? `${COLORS.coral}15` : riskLevel === "moderate" ? `${COLORS.gold}15` : `${COLORS.green}15`,
                    color: riskLevel === "high" ? COLORS.coral : riskLevel === "moderate" ? COLORS.gold : COLORS.green
                  }}>{riskLevel.toUpperCase()}</span>
                </div>
                <p style={{ fontSize: 13, color: COLORS.grayDark, lineHeight: 1.6, margin: 0 }}>
                  Average pain intensity: {avgPain.toFixed(1)}/10 across {Object.keys(painLocations).length} region(s).
                  {riskLevel === "high" ? " We recommend consulting a physiotherapist alongside your program." :
                   riskLevel === "moderate" ? " Your personalized program will focus on progressive rehabilitation." :
                   " Your program will focus on maintenance and prevention."}
                </p>
              </div>
              <div style={{ background: COLORS.white, borderRadius: 14, padding: 20, marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, margin: "0 0 12px" }}>Pain Map</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {Object.entries(painLocations).map(([id, level]) => {
                    const label = bodyRegions.find(r => r.id === id)?.label || id;
                    return (
                      <div key={id} style={{ padding: "8px 14px", background: `${getPainColor(level)}12`, border: `1px solid ${getPainColor(level)}33`, borderRadius: 10 }}>
                        <span style={{ fontSize: 12, color: COLORS.grayDark }}>{label}: </span>
                        <span style={{ fontSize: 14, fontWeight: 600, color: getPainColor(level) }}>{level}/10</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <button onClick={generateProgramFromAssessment}
                style={{ width: "100%", padding: "16px", background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyLight})`, color: COLORS.white, border: "none", borderRadius: 12, fontSize: 16, cursor: "pointer", fontWeight: 500, fontFamily: "Georgia, serif", boxShadow: "0 4px 16px rgba(10,22,40,0.3)" }}>
                Generate My Program →
              </button>
              <p style={{ textAlign: "center", fontSize: 11, color: COLORS.gray, marginTop: 12, lineHeight: 1.5 }}>
                This app provides general wellness guidance and is not a substitute for professional medical advice.
              </p>
            </div>
          </div>
        );
      }
      return (
        <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
          <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
            <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Step 3 of 3 · Question {Object.keys(assessmentAnswers).length + 1}/{assessmentQuestions.length}</p>
            <h2 style={{ color: COLORS.white, fontSize: 20, margin: "8px 0", fontWeight: 300, fontFamily: "Georgia, serif" }}>{currentQ.text}</h2>
          </div>
          <div style={{ padding: 20 }}>
            {currentQ.type === "single" && currentQ.options.map((opt, i) => (
              <button key={i} onClick={() => setAssessmentAnswers(prev => ({ ...prev, [currentQ.id]: opt }))}
                style={{
                  display: "block", width: "100%", padding: "16px 20px", marginBottom: 10, textAlign: "left",
                  background: assessmentAnswers[currentQ.id] === opt ? `${COLORS.navy}08` : COLORS.white,
                  border: assessmentAnswers[currentQ.id] === opt ? `2px solid ${COLORS.navy}` : `1px solid ${COLORS.grayLight}`,
                  borderRadius: 12, fontSize: 14, cursor: "pointer", color: COLORS.navy, boxSizing: "border-box",
                }}>
                {opt}
              </button>
            ))}
            {currentQ.type === "multi" && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {currentQ.options.map((opt, i) => {
                  const selected = (assessmentAnswers[currentQ.id] || []).includes(opt);
                  return (
                    <button key={i} onClick={() => {
                      const current = assessmentAnswers[currentQ.id] || [];
                      setAssessmentAnswers(prev => ({
                        ...prev,
                        [currentQ.id]: selected ? current.filter(x => x !== opt) : [...current, opt]
                      }));
                    }}
                    style={{
                      padding: "10px 16px", borderRadius: 20, fontSize: 13, cursor: "pointer",
                      background: selected ? `${COLORS.navy}10` : COLORS.white,
                      border: selected ? `2px solid ${COLORS.navy}` : `1px solid ${COLORS.grayLight}`,
                      color: COLORS.navy, fontWeight: selected ? 600 : 400,
                    }}>
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}
            {currentQ.type === "scale" && (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: 48, fontWeight: 200, color: COLORS.navy, fontFamily: "Georgia, serif" }}>
                  {assessmentAnswers[currentQ.id] ?? 3}
                </div>
                <input type="range" min={currentQ.min} max={currentQ.max} value={assessmentAnswers[currentQ.id] ?? 3}
                  onChange={e => setAssessmentAnswers(prev => ({ ...prev, [currentQ.id]: parseInt(e.target.value) }))}
                  style={{ width: "100%", maxWidth: 300, accentColor: COLORS.navy }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 300, margin: "8px auto 0" }}>
                  {currentQ.labels?.map((l, i) => <span key={i} style={{ fontSize: 10, color: COLORS.gray }}>{l}</span>)}
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }
  }
  function renderProgram() {
    if (!program) {
      return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, background: COLORS.bgLight }}>
          <div style={{ fontSize: 48, marginBottom: 20, opacity: 0.3 }}>▶</div>
          <p style={{ color: COLORS.navy, fontSize: 18, fontFamily: "Georgia, serif", fontWeight: 300, textAlign: "center" }}>No program yet</p>
          <p style={{ color: COLORS.gray, fontSize: 13, textAlign: "center" }}>Complete your assessment to generate a personalized rehab program.</p>
          <button onClick={() => { setScreen("assess"); setAssessmentStep(0); }}
            style={{ marginTop: 20, padding: "12px 30px", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer" }}>
            Start Assessment
          </button>
        </div>
      );
    }
    const phaseColors = { acute: COLORS.coral, subacute: COLORS.gold, maintenance: COLORS.green };
    const phaseLabels = { acute: "Acute Care", subacute: "Active Rehab", maintenance: "Maintenance" };
    return (
      <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
        <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Your Program</p>
              <h2 style={{ color: COLORS.white, fontSize: 22, margin: "8px 0 4px", fontWeight: 300, fontFamily: "Georgia, serif" }}>Today's Session</h2>
            </div>
            <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: `${phaseColors[program.phase]}22`, color: phaseColors[program.phase] }}>
              {phaseLabels[program.phase]}
            </span>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            {["office", "hotel", "gym", "transit"].map(ctx => (
              <button key={ctx} onClick={() => setSessionContext(ctx)}
                style={{
                  padding: "6px 14px", borderRadius: 20, fontSize: 11, cursor: "pointer", border: "none",
                  background: sessionContext === ctx ? COLORS.gold : `${COLORS.white}15`,
                  color: sessionContext === ctx ? COLORS.navy : COLORS.gray, fontWeight: sessionContext === ctx ? 600 : 400,
                  textTransform: "capitalize",
                }}>
                {ctx === "transit" ? "On-the-Go" : ctx.charAt(0).toUpperCase() + ctx.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: "16px 16px 30px" }}>
          {program.exercises.map((ex, i) => {
            const done = completedExercises.has(i);
            return (
              <div key={i}
                style={{
                  background: COLORS.white, borderRadius: 14, padding: "16px 18px", marginBottom: 10,
                  border: done ? `1px solid ${COLORS.green}44` : `1px solid ${COLORS.grayLight}`,
                  opacity: done ? 0.7 : 1, boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <button onClick={() => setCompletedExercises(prev => {
                    const next = new Set(prev);
                    done ? next.delete(i) : next.add(i);
                    return next;
                  })}
                    style={{
                      width: 28, height: 28, borderRadius: 14, border: done ? "none" : `2px solid ${COLORS.grayLight}`,
                      background: done ? COLORS.green : "transparent", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.white, fontSize: 14, flexShrink: 0,
                    }}>
                    {done && "✓"}
                  </button>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: COLORS.navy, textDecoration: done ? "line-through" : "none" }}>{ex.name}</p>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.gray }}>{ex.desc}</p>
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                      <span style={{ fontSize: 11, color: COLORS.grayDark, background: `${COLORS.navy}06`, padding: "3px 8px", borderRadius: 6 }}>{ex.sets} sets</span>
                      <span style={{ fontSize: 11, color: COLORS.grayDark, background: `${COLORS.navy}06`, padding: "3px 8px", borderRadius: 6 }}>{ex.reps} reps</span>
                      {ex.hold > 0 && <span style={{ fontSize: 11, color: COLORS.grayDark, background: `${COLORS.navy}06`, padding: "3px 8px", borderRadius: 6 }}>Hold {ex.hold}s</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {completedExercises.size === program.exercises.length && (
            <div style={{ background: `${COLORS.green}10`, border: `1px solid ${COLORS.green}33`, borderRadius: 14, padding: 20, textAlign: "center", marginTop: 10 }}>
              <p style={{ margin: 0, fontSize: 24 }}>🎉</p>
              <p style={{ margin: "8px 0 0", fontSize: 16, fontWeight: 500, color: COLORS.navy, fontFamily: "Georgia, serif" }}>Session Complete</p>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: COLORS.gray }}>Great work. Consistency compounds.</p>
            </div>
          )}
        </div>
      </div>
    );
  }
  function renderMonitor() {
    const insights = [
      { type: "trend", icon: "📉", title: "Pain Decreasing", desc: "Your average pain dropped 2.1 points over the past 3 weeks. Your program is working." },
      { type: "correlation", icon: "🔗", title: "Sleep-Pain Link", desc: "On nights you sleep less than 6 hours, next-day pain averages 1.8 points higher." },
      { type: "milestone", icon: "🏆", title: "12-Day Streak", desc: "You have completed 12 consecutive days of exercises. Top 5% of users." },
    ];
    return (
      <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
        <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
          <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Your Progress</p>
          <h2 style={{ color: COLORS.white, fontSize: 22, margin: "8px 0", fontWeight: 300, fontFamily: "Georgia, serif" }}>Monitoring Dashboard</h2>
        </div>
        <div style={{ padding: "16px 16px 30px" }}>
          <div style={{ background: COLORS.white, borderRadius: 14, padding: 20, marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: COLORS.navy }}>Pain Intensity</p>
              <span style={{ fontSize: 11, color: COLORS.gray }}>Last 28 days</span>
            </div>
            <div style={{ position: "relative", height: 120 }}>
              {[0, 5, 10].map(v => (
                <div key={v} style={{ position: "absolute", left: 0, bottom: `${(v / 10) * 100}%`, fontSize: 9, color: COLORS.gray, transform: "translateY(50%)" }}>{v}</div>
              ))}
              {[0, 25, 50, 75, 100].map(p => (
                <div key={p} style={{ position: "absolute", left: 24, right: 0, bottom: `${p}%`, height: 1, background: `${COLORS.grayLight}` }} />
              ))}
              <div style={{ position: "absolute", left: 28, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "end", gap: 1 }}>
                {trendData.map((d, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
                    <div style={{
                      width: "70%", borderRadius: "2px 2px 0 0",
                      background: getPainColor(d.pain),
                      height: `${(d.pain / 10) * 100}%`,
                      opacity: i === trendData.length - 1 ? 1 : 0.6,
                      minHeight: 2,
                    }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            {[
              { label: "Avg Pain", value: "3.2", sub: "/10", color: COLORS.gold },
              { label: "Completion", value: "87", sub: "%", color: COLORS.green },
              { label: "Avg Sleep", value: "3.8", sub: "/5", color: COLORS.navy },
            ].map((m, i) => (
              <div key={i} style={{ background: COLORS.white, borderRadius: 14, padding: 14, textAlign: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}>
                <p style={{ margin: 0, fontSize: 10, color: COLORS.gray, letterSpacing: "0.5px", textTransform: "uppercase" }}>{m.label}</p>
                <p style={{ margin: "6px 0 0", fontSize: 24, fontWeight: 300, color: m.color, fontFamily: "Georgia, serif" }}>
                  {m.value}<span style={{ fontSize: 12, color: COLORS.gray }}>{m.sub}</span>
                </p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, margin: "18px 0 10px 4px" }}>Insights</p>
          {insights.map((insight, i) => (
            <div key={i} style={{ background: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.03)", display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ fontSize: 22, lineHeight: 1 }}>{insight.icon}</span>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 13, color: COLORS.navy }}>{insight.title}</p>
                <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.grayDark, lineHeight: 1.5 }}>{insight.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  function renderProfile() {
    return (
      <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgLight }}>
        <div style={{ background: COLORS.navy, padding: "24px 20px 28px", borderRadius: "0 0 24px 24px" }}>
          <p style={{ color: COLORS.gold, fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", margin: 0 }}>Settings</p>
          <h2 style={{ color: COLORS.white, fontSize: 22, margin: "8px 0", fontWeight: 300, fontFamily: "Georgia, serif" }}>Your Profile</h2>
        </div>
        <div style={{ padding: 16 }}>
          {[
            { label: "Session Length", value: "15 minutes" },
            { label: "Work Style", value: "Desk-heavy" },
            { label: "Travel Frequency", value: "Moderate (2-3 trips/month)" },
            { label: "Equipment", value: "None (bodyweight only)" },
            { label: "Notifications", value: "Morning + Evening" },
          ].map((item, i) => (
            <div key={i} style={{ background: COLORS.white, borderRadius: 12, padding: "14px 18px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
              <span style={{ fontSize: 14, color: COLORS.navy }}>{item.label}</span>
              <span style={{ fontSize: 13, color: COLORS.gray }}>{item.value}</span>
            </div>
          ))}
          <div style={{ marginTop: 20, padding: 16, background: `${COLORS.gold}08`, borderRadius: 12, border: `1px solid ${COLORS.gold}22` }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: COLORS.navy }}>Assessment History</p>
            <p style={{ margin: "6px 0 0", fontSize: 12, color: COLORS.gray }}>
              {program ? `Last assessed: ${program.created}` : "No assessments yet"}
            </p>
          </div>
          <button onClick={() => { setScreen("assess"); setAssessmentStep(0); setPainLocations({}); setAssessmentAnswers({}); }}
            style={{ width: "100%", marginTop: 14, padding: "14px", background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.grayLight}`, borderRadius: 12, fontSize: 14, cursor: "pointer" }}>
            Take New Assessment
          </button>
          <p style={{ textAlign: "center", fontSize: 10, color: COLORS.gray, marginTop: 24, lineHeight: 1.6 }}>
            The Executive's Answer provides general wellness guidance. It is not a substitute for professional medical advice. Consult a healthcare provider before beginning any exercise program.
          </p>
        </div>
      </div>
    );
  }
  function renderCheckInModal() {
    if (!showCheckIn) return null;
    return (
      <div style={{ position: "absolute", inset: 0, background: "rgba(10,22,40,0.7)", display: "flex", alignItems: "flex-end", zIndex: 100 }}>
        <div style={{ width: "100%", background: COLORS.white, borderRadius: "20px 20px 0 0", padding: "24px 20px 30px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 400, fontFamily: "Georgia, serif", color: COLORS.navy }}>Daily Check-in</h3>
            <button onClick={() => setShowCheckIn(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.gray }}>×</button>
          </div>
          {[
            { label: "Pain Level", value: checkInPain, set: setCheckInPain, max: 10, color: getPainColor(checkInPain), display: `${checkInPain}/10` },
            { label: "Sleep Quality", value: checkInSleep, set: setCheckInSleep, max: 5, color: COLORS.navy, display: `${checkInSleep}/5` },
            { label: "Stress Level", value: checkInStress, set: setCheckInStress, max: 5, color: COLORS.navy, display: `${checkInStress}/5` },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: COLORS.grayDark }}>{item.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: item.color }}>{item.display}</span>
              </div>
              <input type="range" min="0" max={item.max} value={item.value}
                onChange={e => item.set(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: item.color }}
              />
            </div>
          ))}
          <button onClick={submitCheckIn}
            style={{ width: "100%", padding: "14px", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 12, fontSize: 15, cursor: "pointer", fontWeight: 500 }}>
            Log Check-in
          </button>
        </div>
      </div>
    );
  }
  return (
    <div style={{
      width: "100%", maxWidth: 420, margin: "0 auto", height: "100vh",
      display: "flex", flexDirection: "column", background: COLORS.bgLight,
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {screen === "home" && renderHome()}
        {screen === "assess" && renderAssessment()}
        {screen === "program" && renderProgram()}
        {screen === "monitor" && renderMonitor()}
        {screen === "profile" && renderProfile()}
      </div>
      {renderNav()}
      {renderCheckInModal()}
    </div>
  );
}

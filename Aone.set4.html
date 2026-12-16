<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Studycare - Physics XII Model Paper 4 (Forensic)</title>
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = { theme: { extend: { fontFamily: { sans: ['Poppins','sans-serif'] }, colors: { primary:'#0ea5e9', primaryDark:'#0284c7', correct:'#10b981', wrong:'#ef4444', unattempted:'#94a3b8' } } } }
</script>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
  body { background: radial-gradient(circle at 15% 20%, rgba(14,165,233,.15), transparent 40%), radial-gradient(circle at 85% 10%, rgba(56,189,248,.15), transparent 40%), linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%); min-height:100vh; }
  .glass { background: rgba(255,255,255,.85); backdrop-filter: blur(12px); border:1px solid rgba(255,255,255,.8); }
  .option-radio { display:none; }
  .option-radio:checked + .option-label { background:#e0f2fe; border-color:#0ea5e9; font-weight:600; transform:scale(.99); }
  .option-radio:checked + .option-label .letter-box { background:#0ea5e9; color:#fff; border-color:#0ea5e9; }
  @keyframes popIn { 0%{opacity:0;transform:scale(.95)} 100%{opacity:1;transform:scale(1)} }
  .hl { background:#fef08a; color:#854d0e; padding:1px 4px; border-radius:4px; font-weight:600; }
  .hl-correct { background:#d1fae5; color:#065f46; padding:1px 4px; border-radius:4px; font-weight:600; }
  .hl-wrong { background:#fee2e2; color:#991b1b; padding:1px 4px; border-radius:4px; font-weight:600; }
  .fingerprint-hash { font-family:monospace; font-size:10px; background:#e2e8f0; padding:2px 4px; border-radius:4px; word-break:break-all; }
  .option-correct { background-color:#d1fae5 !important; border-color:#10b981 !important; }
  .option-wrong { background-color:#fee2e2 !important; border-color:#ef4444 !important; }
  .option-correct .letter-box { background:#10b981 !important; color:#fff !important; border-color:#10b981 !important; }
  .option-wrong .letter-box { background:#ef4444 !important; color:#fff !important; border-color:#ef4444 !important; }
  #desc-ans-container svg{max-width:100%;height:auto;display:block;margin:8px auto;color:#1e3a8a}
  #desc-ans-container table{border-collapse:collapse;margin:6px 0;font-size:13px}
  #desc-ans-container td,#desc-ans-container th{border:1px solid #bae6fd;padding:4px 7px}
  #desc-ans-container th{background:#e0f2fe}
</style>
</head>
<body class="text-gray-800 pb-20 font-sans antialiased">

<div class="text-center pt-6 pb-2 relative">
  <h1 id="main-title" class="text-3xl md:text-4xl font-bold text-primary cursor-pointer inline-block select-none drop-shadow-md">Studycare</h1>
  <p class="text-lg font-semibold text-gray-700">Physics : XII (Model Paper 4 - Set 1)</p>
</div>

<div class="glass max-w-3xl mx-auto my-4 p-6 rounded-2xl shadow-xl" id="start-screen">
  <div class="bg-blue-50 p-4 rounded-xl mb-6 border border-blue-200">
    <h4 class="text-blue-700 font-bold mb-2">📝 Instructions for Candidates:</h4>
    <ul class="list-disc ml-5 text-sm space-y-1 text-gray-700">
      <li>Total Objective Questions: 70 (Answer any 35) | <b>Time: 3h 15m</b></li>
      <li>Section-B: Short Answer (Q1–20, any 10 × 2) &amp; Long Answer (Q21–26, any 3 × 5)</li>
      <li>No negative marking for wrong answers.</li>
    </ul>
  </div>
  <input type="text" id="username" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none mb-6 transition-all text-lg" placeholder="Enter Your Name">
  <div class="text-center">
    <button class="bg-primary hover:bg-primaryDark text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all active:scale-95 text-lg" onclick="startQuiz()">Start Test</button>
  </div>
</div>

<div id="quiz-screen" class="hidden">
  <div class="sticky top-0 z-40 bg-primary text-white p-3 md:px-6 shadow-md flex justify-between items-center rounded-b-2xl">
    <h3 class="text-sm md:text-lg font-semibold">Physics M-4 <span id="progress" class="text-xs opacity-80 font-normal"></span></h3>
    <div class="bg-white text-wrong font-bold text-lg px-4 py-1 rounded-lg shadow-inner" id="timer-display">195:00</div>
  </div>
  <div class="max-w-4xl mx-auto mt-4 px-2 flex gap-2 overflow-x-auto pb-2">
    <button onclick="switchTab('obj')" id="tab-obj" class="tab-btn bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold shadow">Section-A (Objective)</button>
    <button onclick="switchTab('desc')" id="tab-desc" class="tab-btn bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-bold shadow">Section-B (Descriptive)</button>
  </div>
  <div class="max-w-4xl mx-auto px-2 md:px-4 mt-2" id="all-questions-container"></div>
  <div id="subjective-container" class="hidden max-w-4xl mx-auto px-2 md:px-4 mt-2">
    <div id="desc-ans-container" class="space-y-4"></div>
  </div>

  <div class="text-center mt-8 mb-4">
    <button id="submit-btn" class="bg-primary hover:bg-primaryDark text-white font-bold py-4 px-12 rounded-2xl shadow-xl transition-all active:scale-95 text-lg" onclick="promptSubmit()">Submit Test</button>
  </div>

  <div id="inline-score-display" class="hidden max-w-4xl mx-auto px-2 md:px-4 mb-8">
    <div class="bg-white rounded-2xl shadow-xl border-2 border-primary/30 p-5 text-center animate-[popIn_.3s_ease-out]">
      <h3 class="text-lg font-bold text-gray-800 mb-2">📊 Your Result</h3>
      <div class="flex justify-center flex-wrap gap-6 items-center">
        <div><div class="text-4xl font-black text-primary" id="inline-score">0</div><div class="text-xs text-gray-500 font-semibold">Score / 70</div></div>
        <div class="w-px h-12 bg-gray-300 hidden md:block"></div>
        <div><div class="text-4xl font-black text-green-600" id="inline-percentage">0%</div><div class="text-xs text-gray-500 font-semibold">Percentage</div></div>
      </div>
      <div class="flex justify-center flex-wrap gap-4 mt-4 font-bold text-sm">
        <span class="text-correct bg-green-50 px-3 py-1 rounded-md" id="inline-correct">✅ 0</span>
        <span class="text-wrong bg-red-50 px-3 py-1 rounded-md" id="inline-wrong">❌ 0</span>
        <span class="text-unattempted bg-gray-100 px-3 py-1 rounded-md" id="inline-left">⚪ 0</span>
      </div>
    </div>
  </div>
</div>

<div class="glass hidden max-w-7xl mx-auto my-6 p-4 md:p-6 rounded-2xl shadow-xl overflow-hidden" id="admin-screen">
  <h2 class="text-2xl font-bold text-center text-wrong mb-4">🔒 Admin Panel (Forensic Mode)</h2>
  <div class="text-center mb-4 flex flex-wrap justify-center gap-2">
    <input type="text" id="admin-search" onkeyup="filterAdminData()" placeholder="Search by Name, IP, Device..." class="px-3 py-2 border rounded-lg outline-none text-sm w-64">
    <button class="bg-primary hover:bg-primaryDark text-white font-bold py-2 px-4 rounded-lg shadow transition-all text-sm" onclick="loadAdminData()">Refresh</button>
    <button class="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow transition-all text-sm" onclick="exportToCSV()">Export CSV</button>
    <button class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg shadow transition-all text-sm" onclick="location.reload()">Exit</button>
  </div>
  <div class="overflow-x-auto rounded-xl shadow-inner bg-white">
    <table class="w-full text-sm text-left whitespace-nowrap">
      <thead class="bg-primary text-white"><tr>
        <th class="p-3">Date & Time</th><th class="p-3">Event</th><th class="p-3">Name</th><th class="p-3">Score</th>
        <th class="p-3">Right</th><th class="p-3">Wrong</th><th class="p-3">Clicks</th><th class="p-3">Tab Switches</th><th class="p-3">Device Model</th>
      </tr></thead>
      <tbody id="admin-table-body" class="divide-y divide-gray-200"></tbody>
    </table>
  </div>
</div>

<div id="userModal" class="hidden fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
  <div class="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden animate-[popIn_.2s_ease-out]">
    <div class="flex justify-between items-center p-4 border-b bg-gray-50">
      <h2 id="modal-title" class="text-xl font-bold text-primary truncate">User Forensics</h2>
      <button onclick="closeModal()" class="text-gray-500 hover:text-red-500 text-3xl leading-none">&times;</button>
    </div>
    <div id="modal-body" class="p-4 md:p-6 overflow-y-auto space-y-6 text-sm md:text-base"></div>
  </div>
</div>

<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, push, get, runTransaction } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyARE0CwN3iqfgFfmTrSv-tZ0EDiXiIeaIM",
  authDomain: "studycare-physics.firebaseapp.com",
  databaseURL: "https://studycare-physics-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "studycare-physics",
  storageBucket: "studycare-physics.firebasestorage.app",
  messagingSenderId: "72712119080",
  appId: "1:72712119080:web:4476868e6eb2b4ad28661d"
};
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
window.firebaseDB = database; window.firebaseRef = ref; window.firebasePush = push; window.firebaseRunTransaction = runTransaction; window.firebaseGet = get;

const TG_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE';
const TG_CHAT_ID = 'YOUR_CHAT_ID_HERE';
async function sendTelegramNotification(message) {
  if (TG_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE' || TG_CHAT_ID === 'YOUR_CHAT_ID_HERE') return;
  try { await fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({chat_id:TG_CHAT_ID,text:message,parse_mode:'HTML'}) }); } catch(e){}
}

const LETTERS = ['A','B','C','D'];

// ================== PHYSICS M-4 — 70 MCQs ==================
const questions = [
  {q:"Coulomb force is", o:["Central force", "Electric force", "Both (A) and (B)", "None of these"], a:"C"},
  {q:"The property of circuit by which electrical energy changes into heat energy is called", o:["Resistance", "Current", "Voltage", "Electromotive force"], a:"A"},
  {q:"If P, Q, R and S are sides of Wheatstone Bridge then in balanced state", o:["P + Q = R + S", "P/Q = R/S", "QP = S/R", "None of these"], a:"B"},
  {q:"When temperature of metal increases, its resistance", o:["increases", "decreases", "remains constant", "None of these"], a:"A"},
  {q:"The resistance of ideal voltmeter is", o:["infinity", "zero", "50000 Ω", "None of these"], a:"A"},
  {q:"Two particles A and B having equal charge after being accelerated through the same potential difference enter a region of uniform magnetic field and describe circular path of radius R₁ and R₂. The ratio of mass A to that of B is", o:["(R₁/R₂)^(1/2)", "(R₁/R₂)", "(R₁/R₂)²", "R₁R₂"], a:"C"},
  {q:"Ampere is unit of", o:["Power", "Current", "Energy", "Potential"], a:"B"},
  {q:"The S.I. unit of magnetic flux is", o:["Tesla", "Henry", "Weber", "Joule-sec"], a:"C"},
  {q:"The working principle of Dynamo is based on", o:["Heating effect of current", "Electromagnetic induction", "On induced magnetism", "On induced current"], a:"B"},
  {q:"The hot wire Ammeter measure value of alternating current", o:["Peak value", "Average value", "rms value", "None of these"], a:"B"},
  {q:"Which substance is suitable to made the core of transformer?", o:["soft iron", "copper", "stainless steel", "Alnico"], a:"A"},
  {q:"The value of current decreases from 5 A to 0 A in 0.1 sec. If induced emf is 200 V then value of self inductance is", o:["4 H", "3 H", "4 mH", "3 mH"], a:"A"},
  {q:"The change in magnetic field with time at a point produces", o:["Gravitational field", "Magnetic field", "Electric field", "None of these"], a:"C"},
  {q:"Which have maximum penetrating power?", o:["X-ray", "Cathode ray", "α-ray", "γ-ray"], a:"D"},
  {q:"A spherical mirror is immersed in water. Its focal length", o:["Increases", "Decreases", "Remains constant", "None of these"], a:"C"},
  {q:"A light rays goes from glass (μ = 5/3) to water (μ = 4/3). Its critical angle will", o:["sin⁻¹(1/2)", "sin⁻¹(4/5)", "sin⁻¹(5/6)", "None of these"], a:"B"},
  {q:"The optical fibre works on the principle of", o:["scattering", "refraction", "dispersion", "total internal reflection"], a:"D"},
  {q:"The unit of power of lens is", o:["Lambda", "Candela", "Dioptre", "Watt"], a:"C"},
  {q:"The image formed by simple microscope is", o:["Virtual and erect", "Inverted and virtual", "Real and erect", "Real and inverted"], a:"A"},
  {q:"Light waves are", o:["Transverse wave", "Longitudinal wave", "Progressive wave", "None of these"], a:"A"},
  {q:"The bending of light from obstacle is called", o:["Dispersion", "Diffraction", "Refraction", "Interference"], a:"B"},
  {q:"The momentum of photon which have 1 mega electron volt energy is", o:["10⁻²² kg m/s", "10⁻²⁶ kg m/s", "5 × 10⁻²² kg m/s", "7 × 10⁻²⁴ kg m/s"], a:"C"},
  {q:"Which of the relations is correct for radioactive atom?", o:["Half-life = Average life", "Half-life = 2 × Average life", "Half-life = 1.6931 × Average life", "Half-life = 0.6931 × Average life"], a:"D"},
  {q:"When a hydrogen atom is excited from its ground state to fourth orbit the maximum number of spectral line that can be emitted as", o:["6", "4", "3", "1"], a:"A"},
  {q:"The unit of Rydberg's constant is", o:["m⁻¹", "m", "c s⁻¹", "s"], a:"A"},
  {q:"Which is chargeless particle?", o:["α-particle", "β-particle", "proton", "photon"], a:"D"},
  {q:"α-rays are", o:["Electromagnetic wave", "Negative charged particle", "Positive charged particle", "Chargeless particle"], a:"C"},
  {q:"The mixing of impurity in semi conductor is called", o:["Doping", "Hybridization", "Sublimation", "None of these"], a:"A"},
  {q:"The value of red colour in colour code of carbon resistance is", o:["0", "1", "2", "3"], a:"C"},
  {q:"The resistance of semi conductor after increasing temperature", o:["increases", "decreases", "remains constant", "None of these"], a:"B"},
  {q:"p-n junction diodes are used as", o:["An amplifier", "Oscillator", "Modulator", "Rectifier"], a:"D"},
  {q:"P-type and N-type semi conductor are", o:["Electrically neutral", "Electrically positive", "Electrically negative", "None of these"], a:"A"},
  {q:"The maximum distance upto which T.V. signal can be received from Antenna of height h is", o:["√(2hR)", "h√(2R)", "R√(2h)", "None of these"], a:"A"},
  {q:"The polarisation of ground wave is", o:["in any direction", "at angle 60°", "perpendicular", "parallel"], a:"C"},
  {q:"The sun obtained radiant energy with", o:["Nuclear fission", "Nuclear disintegration", "Chemical reaction", "Nuclear fusion"], a:"D"},
  {q:"Bending of light rays at sharp obstacles is called", o:["Refraction", "Diffraction", "Interference", "Polarisation"], a:"B"},
  {q:"If the ratio of amplitudes of two interfering waves is 4 : 3, then the ratio of maximum and minimum intensity is", o:["16 : 9", "9 : 16", "49 : 1", "1 : 49"], a:"C"},
  {q:"Which of the following could not be explained by wave nature of light?", o:["Reflection", "Refraction", "Diffraction", "Photo-electric effect"], a:"D"},
  {q:"A photon of frequency V has a momentum associated with it. If c is the velocity of light, the momentum is", o:["hV/c²", "hV/c", "V/c", "hVc"], a:"B"},
  {q:"The work function of substance is 4 ev. Threshold wavelength will be", o:["540 nm", "400 nm", "310 nm", "220 nm"], a:"C"},
  {q:"Which series of H-spectrum lies in visible region?", o:["Lyman series", "Balmer series", "Paschen series", "Bracket series"], a:"B"},
  {q:"In which of the following transition the wavelength be minimum?", o:["n = 5 to n = 4", "n = 4 to n = 3", "n = 3 to n = 2", "n = 2 to n = 1"], a:"D"},
  {q:"The unit of which physical quantity is light year?", o:["Distance", "Time", "Energy", "Intensity of light"], a:"A"},
  {q:"The image formed by simple microscope is", o:["Virtual and erect", "Virtual and inverted", "Real and erect", "Real and inverted"], a:"A"},
  {q:"Which of the following eye defects is removed by convex lens?", o:["Nearsightedness", "Farsightedness", "Presbyopia", "Astigmatism"], a:"B"},
  {q:"Which of the following relations is correct for dispersive power?", o:["w = (μ_v - μ_r)/(μ_y - 1)", "w = (μ_v - μ_r)(μ_y - 1)", "w = (μ_y - 1)/(μ_v - μ_r)", "w = (μ_v - μ_r)/(μ_y - 1)"], a:"A"},
  {q:"Velocity of light in vacuum is c. Its value in glass (μ = 3/2) will be", o:["3c/2", "2c/3", "4c/3", "c/2"], a:"B"},
  {q:"The length of an astronomical telescope for normal adjustment is", o:["f₀ - fₑ", "f₀ × fₑ", "f₀/fₑ", "f₀ + fₑ"], a:"D"},
  {q:"Focal length of eye-lens of a healthy man is about", o:["1 mm", "2 cm", "25 cm", "1 m"], a:"B"},
  {q:"Which of the following is correct for refractive index of mean colour (yellow colour)?", o:["μ = (μ_r + μ_v)/2", "μ = (μ_r - μ_v)/2", "μ = μ_r/2", "μ = μ_v/2"], a:"A"},
  {q:"Power of parallel sided glass-slab is", o:["infinity", "zero", "100 cm", "10 cm"], a:"B"},
  {q:"Angular dispersion is equal to", o:["(μ_v - μ_r)A", "(μ_v - μ_r)", "(μ_v + μ_r)", "(μ_v + μ_r)A"], a:"A"},
  {q:"Which of the following is correct for Astronomical telescope?", o:["f₀ = fₑ", "f₀ > fₑ", "f₀ < fₑ", "f₀ << fₑ"], a:"B"},
  {q:"The value of ε in air is", o:["zero", "infinity", "1", "9 × 10⁹"], a:"C"},
  {q:"The value of force acting on a charged particle in electric field is", o:["qE", "q/E", "E/q", "√(qE)"], a:"A"},
  {q:"S.I. unit of magnetic pole strength is", o:["N", "N/(A.m)", "A.m", "A.m/N"], a:"C"},
  {q:"Equivalent capacity between A and B in figure is (C in series with parallel combination of C and C)", o:["C", "C/2", "2C", "2/C"], a:"B"},
  {q:"Which of the following is correct for transformer?", o:["It converts A.C. into D.C.", "It converts D.C into A.C.", "It increases or decreases D.C. voltage", "It increases or decreases A.C. voltage"], a:"D"},
  {q:"The value of angle of dip at magnetic pole of the earth is", o:["0°", "90°", "45°", "108°"], a:"B"},
  {q:"The value of magnetic susceptibility of vacuum is", o:["equal to 0.5", "infinite", "equal to one", "zero"], a:"D"},
  {q:"Which of the following relations is correct for permeability?", o:["μ = H/B", "μ = B/H", "μ = B.H", "μ = (B + H)"], a:"B"},
  {q:"If B is earth's magnetic field in magnetic meridian, δ is angle of dip, B_H horizontal component of B and B_V is vertical component of B, then which the following relations is correct?", o:["B_H = B cos δ", "B_V = B cos δ", "B_H = B sin δ", "B_V = B_H sin δ"], a:"A"},
  {q:"The direction of propagation of electromagnetic wave is", o:["parallel to E", "parallel to B", "parallel to (B × E)", "parallel to (E × B)"], a:"D"},
  {q:"The relative permittivity (ε_r) of a medium is", o:["ε/ε₀", "ε × ε₀", "ε + ε₀", "ε - ε₀"], a:"A"},
  {q:"The value of electric potential at a distance r from a point charge q is", o:["1/(4πε₀) · q/r", "1/(4πε₀) · q/r²", "qr/(4πε₀)", "1/(4πε₀) · q²/r"], a:"A"},
  {q:"Surface density of charge is equal to", o:["Total charge × Total area", "Total charge / Total area", "Total charge / Total volume", "Total charge × Total volume"], a:"B"},
  {q:"The dielectric constant of water is", o:["80", "60", "1", "42.5"], a:"A"},
  {q:"Electrical capacitance of earth of radius R is", o:["R/(4πε₀)", "4πε₀R", "4πε₀/R", "4πε₀R²"], a:"B"},
  {q:"One ampere is equal to", o:["1 coulomb / 1 second", "1 coulomb × 1 second", "1 volt × 1 ohm", "(1 ohm) / (1 volt)"], a:"A"},
  {q:"Unit of electromotive force is", o:["newton", "joule", "volt", "newton/ampere"], a:"C"}
];

// ================== SECTION-B ==================
const descriptiveQuestions = [
  {q:`Q1. Define dielectric constant and dielectric strength.`, a:`<b>Ans:</b> <b>Dielectric constant:</b> The ratio of strength of applied electric field to the strength of reduced value of electric field on placing the dielectric between the plates of capacitor is called dielectric constant. K = E₀/E.<br><b>Dielectric Strength:</b> It is defined as the maximum value of electric field that can be applied to the dielectric without its electric breakdown. S.I. unit: V/m.`},
  {q:`Q2. Establish the relation between electric field (E) and potential (V).`, a:`<b>Ans:</b> E = -dV/dr. Here, Negative sign indicates that when distance increases potential decreases. The term dV/dr is called potential gradient.`},
  {q:`Q3. Write two uses of potentiometer.`, a:`<b>Ans:</b> (i) The electromotive force (emf) of two cells are compared by potentiometer.<br>(ii) The internal resistance of cell is determined by potentiometer.`},
  {q:`Q4. What is Seeback effect?`, a:`<b>Ans:</b> The phenomenon of producing thermoelectric emf (or thermoelectric current in thermo couple) by keeping its two junctions at different temperature is called Seeback effect.`},
  {q:`Q5. Distinguish between electromagnet and permanent magnet.`, a:`<b>Ans:</b> <b>Electro-magnet:</b> (i) Magnetic strength can be change. (ii) Material has high retentivity. (iii) It has low coercivity.<br><b>Permanent magnet:</b> (i) Magnetic strength is fixed. (ii) It has low retentivity. (iii) It has low coercivity.`},
  {q:`Q6. What is Eddy currents?`, a:`<b>Ans:</b> When magnetic flux linked with metallic conductor changes, induced currents are set up in the conductor in the form of closed loops. These current looks like 'eddies' or 'whirl pools' and likewise are known as 'eddy currents'.`},
  {q:`Q7. What is transformer? Define transformation ratio.`, a:`<b>Ans:</b> <b>Transformer:</b> It is a device which is used to convert low voltage at high current in high a.c. voltage at low current and vice-versa. It is based on the principle of mutual induction.<br><b>Transformation Ratio:</b> The ratio of number of turns of wire in secondary coil to the number of turns of wire in primary coil is called transformation ratio. K = Ns/Np.`},
  {q:`Q8. The radius of curvature of double convex lens are 10 cm and 15 cm. If focal length of limits is 12 cm, then find the refractive index of the material of the prism.`, a:`<b>Ans:</b> R₁ = 10 cm, R₂ = -15 cm, f = 12 cm.<br>1/f = (μ - 1)(1/R₁ - 1/R₂). 1/12 = (μ - 1)(1/10 - (-1/15)) = (μ - 1)(1/10 + 1/15) = (μ - 1)(1/6). So, μ - 1 = 6/12 = 0.5 => μ = 1.5.`},
  {q:`Q9. What is critical angle? And what are the conditions for total internal reflection?`, a:`<b>Ans:</b> <b>Critical Angle:</b> The angle in incidence corresponding to which angle of refraction becomes 90°, is called critical angle.<br><b>Conditions:</b> (i) The light should travel from denser medium to rarer medium. (ii) The angle of incidence must be greater than critical angle for given pair of media.`},
  {q:`Q10. Write two properties of X-rays.`, a:`<b>Ans:</b> (i) They are not deflected by electric or magnetic field.<br>(ii) They travel with the speed of light as electro-magnetic wave.`},
  {q:`Q11. State two properties of nuclear force.`, a:`<b>Ans:</b> (i) It is only attractive force.<br>(ii) It is strong fundamental force in value/nature.`},
  {q:`Q12. What is the de-Broglie associated with an electron, accelerated through a potential difference of 100 volt.`, a:`<b>Ans:</b> λ = 12.27/√V Å = 12.27/√100 Å = 1.227 Å.`},
  {q:`Q13. What is photo electric effect? Write photo electric equation.`, a:`<b>Ans:</b> The phenomenon of emission of electron from the metallic surface when suitable wave length of light is incident upon it, is called photoelectric effect. Equation: (1/2)mv² = hν - hν₀.`},
  {q:`Q14. Explain the phenomenon of photoelectric effect.`, a:`<b>Ans:</b> The phenomenon of photo electric emission was discovered in 1887 by Heinrich Hertz during his electromagnetic wave experiments. In his experimental investigation on the production of electromagnetic waves by means of a spark discharge. Hertz observed that high voltage sparks across the detector loop were enhanced when the emitter plate was illuminated by ultraviolet light from an arc lamp. Light shining on the metal surface some how facilitated the escape of free charged particles which we know electrons.`},
  {q:`Q15. Mention the advantages of LED.`, a:`<b>Ans:</b> (i) Light emitting diodes are easily manufactured. (ii) LEDs have low cost. (iii) It works at 10W voltage as compared to incandescent bulb. (iv) No warm up time is taken by them. (v) They can emit monochromatic light as well as bright light.`},
  {q:`Q16. What will be the result if a student connects Voltmeter in series and Ammeter in parallel in circuit by mistake?`, a:`<b>Ans:</b> By presence of Voltmeter in series with Resistance R in a circuit due to voltmeters high resistance, the current in the circuit I (=V/R) will decrease appreciably to I' (=V/R) and as their I' will further divide in Resistance R and ammeter, the current through ammeter I₁ will be even less than I'. Also the applied potential difference V will divide across resistance R and voltmeter, so the potential difference across voltmeter V₂ will be lesser than V. Since I₁ and V₂ both are lesser than I and V respectively, none of the instrument will be damaged.`},
  {q:`Q17. How do (a) the pole strength and (b) the magnetic moment of each part of bar magnet change, if it is cut into two equal parts along its length?`, a:`<b>Ans:</b> (a) Pole strength remains same. (b) Magnetic moment becomes half (M/2).`},
  {q:`Q18. Calculate induced emf in a moving conductor in a uniform magnetic field.`, a:`<b>Ans:</b> The induced emf is given by e = BvL, where B is magnetic field, v is velocity, and L is length of conductor.`},
  {q:`Q19. Define volume density of charge. Write its S.I. unit.`, a:`<b>Ans:</b> The charge per unit volume is called volume density of charge (ρ). S.I. unit is C/m³.`},
  {q:`Q20. Explain secondary rainbow.`, a:`<b>Ans:</b> The secondary rainbow is formed by two internal reflections of light inside the water droplets. The order of colors is reversed compared to the primary rainbow, and it is fainter.`},
  {q:`Q21. Explain the principle on which Van de Graaff generator operates. Draw a labelled schematic sketch and write briefly its working.`, a:`<b>Ans:</b> <b>Principle:</b> It is based on the action of sharp points (corona discharge) and the property that charge given to a hollow conductor is transferred to outer surface and is distributed uniformly over it.<br><b>Working:</b> A belt driven by a motor carries charge from bottom to top. The charge is sprayed on the belt by a comb at the bottom and collected by another comb at the top which transfers it to the dome.`},
  {q:`Q22. (a) State the principle of working of a potentiometer. (b) Draw a circuit diagram to compare the emf of two primary cells. Write the formula used. How can the sensitivity of a potentiometer be increased?`, a:`<b>Ans:</b> (a) Principle: The potential difference across any length of a wire of uniform cross-section is directly proportional to its length. (b) Circuit: Two cells are connected such that their emfs oppose each other. Formula: E₁/E₂ = l₁/l₂. Sensitivity can be increased by increasing the length of the potentiometer wire.`},
  {q:`Q23. State Kirchhoff's law. Write its one application based on this law (Wheatstone bridge).`, a:`<b>Ans:</b> <b>Kirchhoff's 1st Law:</b> Algebraic sum of all currents meeting at a point is zero. <b>2nd Law:</b> Algebraic sum of product of current and resistance in each loop is equal to total emf.<br><b>Application:</b> Wheatstone Bridge. Balanced condition is P/Q = R/S.`},
  {q:`Q24. Establish Lens Maker's formula 1/f = (μ - 1)(1/R₁ - 1/R₂) where the symbols have their used mentions.`, a:`<b>Ans:</b> This formula relates focal length of a lens to its refractive index and radii of curvature of its surfaces. Derivation uses refraction at two spherical surfaces. For first surface, μ/v₁ - 1/u = (μ - 1)/R₁. For second surface, 1/v - μ/v₁ = (1 - μ)/R₂. Adding both gives 1/v - 1/u = (μ - 1)(1/R₁ - 1/R₂). By definition, 1/v - 1/u = 1/f.`},
  {q:`Q25. Using the postulates of Bohr's model of hydrogen atom, obtain an expression for the frequency of radiation emitted when atoms make a transition from the higher energy state with quantum number n_f to the lower energy state with quantum number n_i (n_f < n_i).`, a:`<b>Ans:</b> Energy of electron in nth orbit is E_n = -13.6/n² eV. When transition occurs from n_i to n_f, energy difference is ΔE = E_i - E_f. Frequency ν = ΔE/h = (13.6 eV / h) (1/n_f² - 1/n_i²).`},
  {q:`Q26. (a) With the help of a diagram, explain the principles and working of a moving coil galvanometer. (b) What is importance of a radial magnetic field and how is it produced?`, a:`<b>Ans:</b> (a) A coil is suspended in a magnetic field. When current passes through it, it experiences a torque, and the deflection is proportional to current.<br>(b) Radial field ensures maximum torque and linear scale. It is produced by using concave pole pieces of a magnet.`}
];

const TOTAL = questions.length;
let userName="", userAnswers=new Array(TOTAL).fill(null), clickHistory={};
let timeLeft=195*60, timerInterval=null, startTime=0, submitted=false;
let userIP="Fetching...", userLocation="Unknown", ipSource="-";
let deviceDetails={}, behavioralData={tabSwitches:0,rightClicks:0,copyAttempts:0};
let globalAdminData=[], currentModalUserIndex=-1, currentModalFilter='all', hasNotified35=false;

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function fmtQuestion(text){ let safe=esc(text); safe=safe.replace(/\*\*(.+?)\*\*/g,'<span class="hl">$1</span>'); return safe.replace(/\n/g,'<br>'); }

document.addEventListener("DOMContentLoaded",()=>{
  const c=document.getElementById('desc-ans-container');
  c.innerHTML = descriptiveQuestions.length ? descriptiveQuestions.map(dq=>`
    <div class="p-4 rounded-xl border border-gray-100 bg-white shadow-sm mb-3">
      <p class="font-bold text-gray-800 mb-2 whitespace-pre-line">${dq.q}</p>
      <div class="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg overflow-x-auto"><b>Ans:</b> ${dq.a}</div>
    </div>`).join('') : '<p class="text-center text-gray-500 py-6">No descriptive questions.</p>';
});

// Forensics
function getCanvasFingerprint(){ try{ const c=document.createElement('canvas'), x=c.getContext('2d'); x.textBaseline="top"; x.font="14px 'Arial'"; x.fillStyle="#f60"; x.fillRect(125,1,62,20); x.fillStyle="#069"; x.fillText("Studycare, testing fingerprint!",2,15); return btoa(c.toDataURL()).slice(-30); }catch(e){ return "Blocked"; } }
async function getAudioFingerprint(){ try{ const ctx=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,44100,44100); const o=ctx.createOscillator(); o.type='triangle'; o.frequency.setValueAtTime(10000,ctx.currentTime); const c=ctx.createDynamicsCompressor(); c.threshold.setValueAtTime(-50,ctx.currentTime); o.connect(c); c.connect(ctx.destination); o.start(0); const b=await ctx.startRendering(); return b.getChannelData(0).slice(4500,5000).reduce((a,v)=>a+Math.abs(v),0).toString().slice(-10); }catch(e){ return "Blocked"; } }
async function getHardwareDetails(){
  let model=''; let ua=navigator.userAgent;
  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues){ try{ const h=await navigator.userAgentData.getHighEntropyValues(['model','platform','platformVersion']); if(h.model && h.model.trim()!=="") model=h.model; }catch(e){} }
  if (!model||model==="K"||model==="Unknown"){
    if (/iPhone/i.test(ua)) model="Apple iPhone";
    else if (/iPad/i.test(ua)) model="Apple iPad";
    else if (/Macintosh/i.test(ua)) model="Apple Mac";
    else if (/Android/i.test(ua)){ const m1=ua.match(/Android\s[0-9\.]+;\s([^;)]+?)(?:\s+Build\/|\s*\))/); if(m1&&m1[1]&&m1[1]!=="K"&&!m1[1].includes("wv")) model=m1[1].trim(); else { const m2=ua.match(/Android\s[0-9\.]+;\s([a-zA-Z0-9_-]+)/); if(m2&&m2[1]!=="K") model=m2[1].trim(); } }
    else if (/Windows NT/i.test(ua)) model="Windows PC";
    else if (/Linux/i.test(ua)) model="Linux Device";
  }
  if (!model||model==="K") model="Privacy Blocked (Unknown)";
  let battery="API Blocked"; try{ if(navigator.getBattery){ const b=await navigator.getBattery(); battery=`${Math.round(b.level*100)}% ${b.charging?'(Charging)':''}`; } }catch(e){}
  let net="Unknown"; try{ const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection; if(c) net=`${c.effectiveType||''} | ${c.downlink||'?'}Mbps | RTT: ${c.rtt||'?'}ms`; }catch(e){}
  let gpu="Unknown"; try{ const gl=document.createElement('canvas').getContext('webgl'); const d=gl.getExtension('WEBGL_debug_renderer_info'); if(d) gpu=gl.getParameter(d.UNMASKED_RENDERER_WEBGL); }catch(e){}
  deviceDetails={ ua, model, platform:navigator.platform||'-', screen:`${screen.width}x${screen.height} (${window.devicePixelRatio}x DPR)`, cores:navigator.hardwareConcurrency||'-', memory:navigator.deviceMemory?navigator.deviceMemory+'GB':'-', lang:navigator.language||'-', tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'-', battery, net, gpu, canvasHash:getCanvasFingerprint(), audioHash:await getAudioFingerprint() };
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden) behavioralData.tabSwitches++; });
document.addEventListener('contextmenu',()=>{ behavioralData.rightClicks++; });
document.addEventListener('copy',()=>{ behavioralData.copyAttempts++; });

async function getIPAndLocation(){
  const sources=[
    {url:'https://ipapi.co/json/', map:d=>({ip:d.ip,city:d.city,region:d.region,country:d.country_name,org:d.org,src:'ipapi.co'})},
    {url:'https://ipwho.is/', map:d=>({ip:d.ip,city:d.city,region:d.region,country:d.country,org:d.connection?.isp,src:'ipwho.is'})}
  ];
  for (const s of sources){ try{ const r=await fetch(s.url); if(!r.ok) continue; const d=await r.json(); const m=s.map(d); if(m.ip){ userIP=m.ip; userLocation=`${m.city||''}, ${m.region||''}, ${m.country||''}`.replace(/^,\s*|,\s*$/g,''); ipSource=m.src; deviceDetails.ipOrg=m.org||'-'; return; } }catch(e){} }
  userIP="Blocked"; ipSource="none";
}

getIPAndLocation().then(getHardwareDetails).then(async()=>{
  try{
    const counterRef=window.firebaseRef(window.firebaseDB,'global_counter_aone4');
    const res=await window.firebaseRunTransaction(counterRef,c=>(c||0)+1);
    if(!res.committed) return;
    const visitorNum=res.snapshot.val();
    const resultsRef=window.firebaseRef(window.firebaseDB,'aone_set4_results');
    await window.firebasePush(resultsRef,{ name:`User ${visitorNum}`, event:"Website Visit", score:0,correct:0,wrong:0,unattempted:0,timeTaken:"-",totalClicks:0, ip:userIP,ipSource,location:userLocation, deviceModel:deviceDetails.model||'Unknown', deviceDetails, behavioralData, timestamp:new Date().toLocaleString(), ts:Date.now(), answers:{}, clickHistory:{} });
    sendTelegramNotification(`🚨 <b>New Visitor (Physics Paper 4)!</b>\n\n👤 <b>Name:</b> User ${visitorNum}\n📱 <b>Device:</b> ${deviceDetails.model}\n🌍 <b>Location:</b> ${userLocation}\n🔗 <b>IP:</b> ${userIP}`);
  }catch(e){ console.error(e); }
});

window.tc=0; window.tt;
document.getElementById('main-title').addEventListener('click',()=>{
  window.tc++;
  if(window.tc===1) window.tt=setTimeout(()=>window.tc=0,1500);
  else if(window.tc===4){ clearTimeout(window.tt); window.tc=0; window.openAdminPanel(); }
});

window.startQuiz=function(){
  userName=document.getElementById('username').value.trim();
  if(!userName){ alert("Please enter your name!"); return; }
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('quiz-screen').classList.remove('hidden');
  window.renderAllQuestions(); window.updateProgress(); startTime=Date.now(); window.startTimer();
};

window.renderAllQuestions=function(){
  const container=document.getElementById('all-questions-container'); let html='';
  questions.forEach((q,index)=>{
    let optionsHTML=q.o.map((opt,i)=>`
      <label class="block relative mb-2 cursor-pointer group">
        <input type="radio" name="q${index}" value="${LETTERS[i]}" class="option-radio" onchange="selectOption(${index}, '${LETTERS[i]}')">
        <div class="option-label flex items-center p-3 rounded-xl border border-gray-200 bg-white shadow-sm transition-all group-hover:border-primary/50 group-hover:bg-blue-50/30">
          <span class="letter-box flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 bg-gray-50 text-sm font-bold text-gray-600 mr-3 transition-colors">${LETTERS[i]}</span>
          <span class="text-sm md:text-base text-gray-700 leading-snug">${esc(opt)}</span>
        </div>
      </label>`).join('');
    html+=`
      <div class="bg-white/80 backdrop-blur-md rounded-2xl p-4 md:p-6 mb-4 shadow-sm border border-white/50 border-l-4 border-l-primary question-card" data-qindex="${index}">
        <div class="font-semibold text-gray-800 mb-4 text-sm md:text-base leading-relaxed">Q${index+1}. ${fmtQuestion(q.q)}</div>
        <div class="flex flex-col gap-2 options-container">${optionsHTML}</div>
      </div>`;
  });
  container.innerHTML=html;
};

window.switchTab=function(tab){
  document.querySelectorAll('.tab-btn').forEach(btn=>{ btn.classList.remove('bg-primary','text-white'); btn.classList.add('bg-gray-200','text-gray-800'); });
  document.getElementById('tab-'+tab).classList.remove('bg-gray-200','text-gray-800');
  document.getElementById('tab-'+tab).classList.add('bg-primary','text-white');
  document.getElementById('all-questions-container').classList.add('hidden');
  document.getElementById('subjective-container').classList.add('hidden');
  if(tab==='obj') document.getElementById('all-questions-container').classList.remove('hidden');
  else document.getElementById('subjective-container').classList.remove('hidden');
};

window.selectOption=function(qi,letter){
  if(submitted) return;
  userAnswers[qi]=letter;
  if(!clickHistory[qi]) clickHistory[qi]=[];
  const timeSpent=startTime?Math.floor((Date.now()-startTime)/1000):0;
  clickHistory[qi].push({opt:letter,time:timeSpent});
  window.updateProgress();
  const attempted=userAnswers.filter(a=>a!==null).length;
  if(attempted===35 && !hasNotified35){ hasNotified35=true; alert("⚠️ NOTICE: Bihar Board me sirf 35 MCQ hi attempt karne hain! Aapne abhi tak 35 attempt kar liye hain."); }
};

window.updateProgress=function(){ document.getElementById('progress').innerText=`(${userAnswers.filter(a=>a!==null).length}/${TOTAL})`; };

window.startTimer=function(){
  const display=document.getElementById('timer-display'); clearInterval(timerInterval);
  timerInterval=setInterval(()=>{
    if(timeLeft<=0){ clearInterval(timerInterval); alert("Time up! Test submitted."); window.submitQuiz(true,"Timeout"); return; }
    timeLeft--; const m=Math.floor(timeLeft/60), s=timeLeft%60;
    display.innerText=`${m<10?'0':''}${m}:${s<10?'0':''}${s}`;
  },1000);
};

window.promptSubmit=function(){
  if(submitted) return;
  const left=userAnswers.filter(a=>a===null).length;
  let msg="Are you sure you want to submit your test?";
  if(left>0) msg=`You left ${left} questions unattempted. Are you sure you want to submit?`;
  if(confirm(msg)) window.submitQuiz(true,"Manual Submit");
};

window.submitQuiz=function(force,reason="Manual"){
  if(submitted) return; clearInterval(timerInterval); submitted=true;
  let score=0,correct=0,wrong=0,skipped=0;
  questions.forEach((q,i)=>{ const ua=userAnswers[i]; if(ua===null) skipped++; else if(ua===q.a){ score++; correct++; } else wrong++; });
  const percentage=Math.round((score/TOTAL)*100);

  const scoreDisp=document.getElementById('inline-score-display');
  scoreDisp.classList.remove('hidden');
  document.getElementById('inline-score').innerText=score;
  document.getElementById('inline-percentage').innerText=percentage+'%';
  document.getElementById('inline-correct').innerText=`✅ ${correct}`;
  document.getElementById('inline-wrong').innerText=`❌ ${wrong}`;
  document.getElementById('inline-left').innerText=`⚪ ${skipped}`;

  questions.forEach((q,index)=>{
    const card=document.querySelector(`.question-card[data-qindex="${index}"]`); if(!card) return;
    const labels=card.querySelectorAll('.option-label'); const ua=userAnswers[index];
    labels.forEach((label,optIdx)=>{
      const letter=LETTERS[optIdx]; label.style.pointerEvents='none';
      label.classList.remove('group-hover:border-primary/50','group-hover:bg-blue-50/30');
      if(letter===q.a){ label.classList.add('option-correct'); if(!label.querySelector('.badge-correct')){ const b=document.createElement('span'); b.className='badge-correct ml-auto flex-shrink-0 text-xs font-bold text-white bg-green-500 px-2 py-0.5 rounded-full'; b.textContent='✓ Correct'; label.appendChild(b); } }
      else if(ua===letter && letter!==q.a){ label.classList.add('option-wrong'); if(!label.querySelector('.badge-wrong')){ const b=document.createElement('span'); b.className='badge-wrong ml-auto flex-shrink-0 text-xs font-bold text-white bg-red-500 px-2 py-0.5 rounded-full'; b.textContent='✗ Your Answer'; label.appendChild(b); } }
    });
  });

  const btn=document.getElementById('submit-btn');
  if(btn){ btn.innerText="✅ Test Submitted"; btn.disabled=true; btn.classList.add('opacity-60','cursor-not-allowed'); }
  setTimeout(()=>{ scoreDisp.scrollIntoView({behavior:'smooth',block:'center'}); }, 100);

  const secs=Math.floor((Date.now()-startTime)/1000), tTaken=`${Math.floor(secs/60)}m ${secs%60}s`;
  let totalClicks=0; Object.values(clickHistory).forEach(a=>totalClicks+=a.length);
  const resultsRef=window.firebaseRef(window.firebaseDB,'aone_set4_results');
  window.firebasePush(resultsRef,{ name:userName,event:"Test Submitted",score,correct,wrong,unattempted:skipped,timeTaken:tTaken,totalClicks, ip:userIP,ipSource,location:userLocation, deviceModel:deviceDetails.model||'Unknown', deviceDetails, behavioralData, submitReason:reason, timestamp:new Date().toLocaleString(), ts:Date.now(), answers:userAnswers, clickHistory }).catch(e=>console.error(e));
  sendTelegramNotification(`📝 <b>Test Submitted (Physics Paper 4)!</b>\n\n👤 <b>Name:</b> ${userName}\n🏆 <b>Score:</b> ${score}/70 (${percentage}%)\n📱 <b>Device:</b> ${deviceDetails.model}\n🔀 <b>Tab Switches:</b> ${behavioralData.tabSwitches}`);
};

window.openAdminPanel=function(){ ['start-screen','result-screen','quiz-screen'].forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.add('hidden'); }); document.getElementById('admin-screen').classList.remove('hidden'); window.loadAdminData(); };

window.loadAdminData=function(){
  const tb=document.getElementById('admin-table-body'); tb.innerHTML='<tr><td colspan="9" class="text-center py-4 text-gray-500">Loading Data...</td></tr>';
  const dbRef=window.firebaseRef(window.firebaseDB,'aone_set4_results');
  window.firebaseGet(dbRef).then(snapshot=>{
    if(!snapshot.exists()){ tb.innerHTML='<tr><td colspan="9" class="text-center py-4 text-gray-500">No data found yet.</td></tr>'; return; }
    globalAdminData=[]; snapshot.forEach(c=>{ const val=c.val(); if(val&&typeof val==='object'){ val._key=c.key; globalAdminData.push(val); } });
    globalAdminData.sort((a,b)=>(b.ts||0)-(a.ts||0)); renderAdminTable(globalAdminData);
  }).catch(e=>{ tb.innerHTML=`<tr><td colspan="9" class="text-center py-4 text-red-500 font-bold">Error: ${esc(e.message)}</td></tr>`; });
};

function renderAdminTable(data){
  const tb=document.getElementById('admin-table-body'); let html='';
  data.forEach(d=>{
    const originalIndex=globalAdminData.indexOf(d);
    const eventBadge=d.event==='Website Visit'?'<span class="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs font-bold">Visit</span>':'<span class="bg-green-200 text-green-800 px-2 py-1 rounded text-xs font-bold">Test</span>';
    const ts=d.behavioralData?d.behavioralData.tabSwitches:0;
    const tsColor=ts>3?'text-red-500 font-bold':(ts>0?'text-orange-500 font-bold':'text-gray-500');
    const modelStr=d.deviceModel||(d.deviceDetails?d.deviceDetails.model:'Unknown');
    html+=`<tr class="cursor-pointer hover:bg-blue-50 transition-colors border-b border-gray-100" onclick="openUserModal(${originalIndex})">
      <td class="p-3 text-xs text-gray-500">${esc(d.timestamp)}</td><td class="p-3">${eventBadge}</td>
      <td class="p-3 font-bold text-gray-800">${esc(d.name)}</td><td class="p-3 font-bold text-primary">${esc(d.score)}</td>
      <td class="p-3 text-correct font-semibold">${esc(d.correct)}</td><td class="p-3 text-wrong font-semibold">${esc(d.wrong)}</td>
      <td class="p-3 font-bold text-blue-600">${esc(d.totalClicks||0)}</td><td class="p-3 ${tsColor}">${ts}</td>
      <td class="p-3 text-xs text-gray-500">${esc(modelStr)}</td></tr>`;
  });
  tb.innerHTML=html;
}

window.filterAdminData=function(){
  const q=document.getElementById('admin-search').value.toLowerCase();
  const f=globalAdminData.filter(d=>(d.name&&d.name.toLowerCase().includes(q))||(d.ip&&d.ip.toLowerCase().includes(q))||(d.deviceModel&&d.deviceModel.toLowerCase().includes(q)));
  renderAdminTable(f);
};

window.openUserModal=function(index){ currentModalUserIndex=index; currentModalFilter='all'; renderUserModal(); };

window.renderUserModal=function(){
  const user=globalAdminData[currentModalUserIndex]; if(!user) return;
  const modal=document.getElementById('userModal'), title=document.getElementById('modal-title'), body=document.getElementById('modal-body');
  title.innerText=`Forensics: ${user.name}`;
  let answersArr=Array.isArray(user.answers)?user.answers:[], clickHist=user.clickHistory||{};
  let correctList=[],wrongList=[],highConfusionCount=0;
  for(const [qi,clicks] of Object.entries(clickHist)){ if(!Array.isArray(clicks)||clicks.length===0) continue; if(clicks.length>=4) highConfusionCount++; }
  let questionsData=[];
  if(user.event==='Test Submitted'&&answersArr.length){
    answersArr.forEach((ans,i)=>{ const q=questions[i]; if(!q) return; const qNum=i+1, ch=clickHist[i]||[]; let status='skipped'; if(ans===q.a){ correctList.push(qNum); status='correct'; } else if(ans){ wrongList.push(qNum); status='wrong'; } questionsData.push({q,ans,qNum,status,ch}); });
  }
  const bd=user.behavioralData||{tabSwitches:0,rightClicks:0,copyAttempts:0}, dd=user.deviceDetails||{}, finalModel=user.deviceModel||dd.model||"Unknown Device";
  let html=`
  <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
    <div class="bg-blue-50 p-3 rounded-xl border border-blue-200 text-center"><div class="text-xs text-blue-600 font-bold mb-1">Tab Switches</div><div class="text-2xl font-black ${bd.tabSwitches>2?'text-red-500':'text-blue-700'}">${bd.tabSwitches}</div></div>
    <div class="bg-orange-50 p-3 rounded-xl border border-orange-200 text-center"><div class="text-xs text-orange-600 font-bold mb-1">Right Clicks</div><div class="text-2xl font-black text-orange-700">${bd.rightClicks}</div></div>
    <div class="bg-red-50 p-3 rounded-xl border border-red-200 text-center"><div class="text-xs text-red-600 font-bold mb-1">Copy Attempts</div><div class="text-2xl font-black text-red-700">${bd.copyAttempts}</div></div>
    <div class="bg-purple-50 p-3 rounded-xl border border-purple-200 text-center"><div class="text-xs text-purple-600 font-bold mb-1">High Confusion</div><div class="text-2xl font-black text-purple-700">${highConfusionCount}</div></div>
  </div>
  <div class="bg-gray-50 p-4 rounded-xl border border-gray-200">
    <h4 class="font-bold text-primary mb-3 flex items-center gap-2"><span class="text-xl">🌐</span> Network & Location</h4>
    <div class="space-y-2 text-sm"><p><b>IP:</b> <span class="font-mono bg-gray-200 px-1 rounded">${esc(user.ip)}</span> (${esc(user.ipSource||'-')})</p><p><b>Location:</b> ${esc(user.location)}</p><p><b>ISP/Org:</b> ${esc(dd.ipOrg||'-')}</p><p><b>Connection:</b> ${esc(dd.net||'-')}</p></div>
  </div>
  <div class="bg-gray-50 p-4 rounded-xl border border-gray-200">
    <h4 class="font-bold text-primary mb-3 flex items-center gap-2"><span class="text-xl">📱</span> Device & Hardware Forensics</h4>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-sm">
      <p class="text-lg font-bold text-gray-800 col-span-1 md:col-span-2">Model: <span class="text-primary">${esc(finalModel)}</span></p>
      <p><b>Platform:</b> ${esc(dd.platform||'-')}</p><p><b>Screen:</b> ${esc(dd.screen||'-')}</p>
      <p><b>CPU Cores:</b> ${esc(dd.cores||'-')} | <b>RAM:</b> ${esc(dd.memory||'-')}</p><p><b>Battery:</b> ${esc(dd.battery||'-')}</p>
      <p><b>Language:</b> ${esc(dd.lang||'-')} | <b>Timezone:</b> ${esc(dd.tz||'-')}</p>
      <p class="col-span-1 md:col-span-2"><b>GPU Renderer:</b> <span class="text-xs">${esc(dd.gpu||'-')}</span></p>
    </div>
    <div class="mt-4 pt-3 border-t border-gray-200"><p class="text-xs mb-1 text-gray-500"><b>Canvas Hash (Incognito Detection):</b></p><div class="fingerprint-hash">${esc(dd.canvasHash||'Not Collected')}</div><p class="text-xs mb-1 mt-2 text-gray-500"><b>Audio Hash (Hardware ID):</b></p><div class="fingerprint-hash">${esc(dd.audioHash||'Not Collected')}</div></div>
  </div>`;

  if(user.event==='Test Submitted'){
    html+=`<div class="bg-white p-4 rounded-xl border-2 border-primary/30">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <h4 class="font-bold text-primary flex items-center gap-2"><span class="text-xl">📝</span> Question-wise Breakdown</h4>
        <div class="flex gap-2 w-full md:w-auto">
          <button onclick="setModalFilter('all')" class="flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-bold border-2 transition-all ${currentModalFilter==='all'?'bg-primary text-white border-primary':'bg-gray-100 text-gray-700 border-transparent'}">All (${questionsData.length})</button>
          <button onclick="setModalFilter('correct')" class="flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-bold border-2 transition-all ${currentModalFilter==='correct'?'bg-green-500 text-white border-green-500':'bg-green-50 text-green-700 border-transparent'}">Correct (${correctList.length})</button>
          <button onclick="setModalFilter('wrong')" class="flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-bold border-2 transition-all ${currentModalFilter==='wrong'?'bg-red-500 text-white border-red-500':'bg-red-50 text-red-700 border-transparent'}">Wrong (${wrongList.length})</button>
        </div>
      </div>
      <div class="max-h-[500px] overflow-y-auto pr-2 space-y-4" id="modal-questions-container"></div></div>`;
  } else {
    html+=`<div class="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800 font-semibold text-center">User visited the website but did not start/submit the test.</div>`;
  }
  body.innerHTML=html;
  if(user.event==='Test Submitted') renderModalQuestions(questionsData);
  modal.classList.remove('hidden'); modal.classList.add('flex');
};

window.setModalFilter=function(f){ currentModalFilter=f; window.renderUserModal(); };

function renderModalQuestions(allData){
  const container=document.getElementById('modal-questions-container'); if(!container) return;
  let filteredData=allData;
  if(currentModalFilter==='correct') filteredData=allData.filter(d=>d.status==='correct');
  else if(currentModalFilter==='wrong') filteredData=allData.filter(d=>d.status==='wrong');
  filteredData.sort((a,b)=>a.qNum-b.qNum);
  if(filteredData.length===0){ container.innerHTML='<p class="text-gray-500 text-center py-4">No questions match this filter.</p>'; return; }
  let html='';
  filteredData.forEach(d=>{
    const {q,ans,qNum,status,ch}=d;
    let statusBadge,rowBg,borderCol;
    if(status==='correct'){ statusBadge=`<span class="px-2 py-0.5 rounded bg-green-200 text-green-800 text-[10px] font-bold uppercase tracking-wider">✅ Correct</span>`; rowBg='bg-green-50/50'; borderCol='border-green-200'; }
    else if(status==='wrong'){ statusBadge=`<span class="px-2 py-0.5 rounded bg-red-200 text-red-800 text-[10px] font-bold uppercase tracking-wider">❌ Wrong</span>`; rowBg='bg-red-50/50'; borderCol='border-red-200'; }
    else { statusBadge=`<span class="px-2 py-0.5 rounded bg-gray-200 text-gray-800 text-[10px] font-bold uppercase tracking-wider">Skipped</span>`; rowBg='bg-gray-50'; borderCol='border-gray-200'; }
    let clickTraceStr='—', timeSpentStr='', isHigh=false;
    if(ch.length){ isHigh=ch.length>=4; const firstTime=ch[0].time, lastTime=ch[ch.length-1].time; timeSpentStr=`<span class="text-[10px] bg-gray-200 px-1.5 py-0.5 rounded text-gray-600">⏱️ ${lastTime-firstTime}s spent</span>`; clickTraceStr=ch.map(c=>{ const isObj=typeof c==='object'; const opt=isObj?c.opt:c; const time=isObj?` <span class="text-gray-400 text-[10px]">(${c.time}s)</span>`:''; return `<span class="inline-block bg-white border border-gray-300 px-1.5 py-0.5 rounded shadow-sm mb-1">${opt}${time}</span>`; }).join(' <span class="text-gray-400">➔</span> '); }
    html+=`<div class="p-4 rounded-xl border-l-4 ${borderCol} ${rowBg} border border-gray-100 shadow-sm flex flex-col gap-2">
      <div class="flex justify-between items-start gap-2"><div class="font-bold text-gray-800 text-sm md:text-base leading-snug">Q${qNum}. ${fmtQuestion(q.q)}</div><div class="flex flex-col items-end gap-1 flex-shrink-0">${statusBadge}${timeSpentStr}</div></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs md:text-sm mt-1">
        <div class="text-gray-600"><b>Your Answer:</b> ${ans?`<span class="${status==='wrong'?'hl-wrong':'hl-correct'}">${ans}) ${esc(q.o[LETTERS.indexOf(ans)])}</span>`:'<span class="italic text-gray-400">Not Attempted</span>'}</div>
        <div class="text-gray-600"><b>Correct Answer:</b> <span class="hl-correct">${q.a}) ${esc(q.o[LETTERS.indexOf(q.a)])}</span></div>
      </div>
      <div class="mt-2 pt-2 border-t border-gray-200/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <div class="text-[11px] text-gray-500 flex flex-wrap items-center gap-1"><b>Click Trace:</b> ${clickTraceStr}</div>
        ${isHigh?'<span class="px-2 py-0.5 rounded bg-yellow-200 text-yellow-800 text-[10px] font-bold shadow-sm animate-pulse">⚠️ HIGH GUESS / CONFUSION</span>':''}
      </div></div>`;
  });
  container.innerHTML=html;
}

window.closeModal=function(){ const m=document.getElementById('userModal'); m.classList.add('hidden'); m.classList.remove('flex'); };

window.exportToCSV=function(){
  if(globalAdminData.length===0) return alert("No data to export!");
  let csvContent="data:text/csv;charset=utf-8,Date,Event,Name,Score,Correct,Wrong,Skipped,Clicks,TabSwitches,Time,IP,Location,Device\n";
  globalAdminData.forEach(row=>{ const escapedName=`"${String(row.name).replace(/"/g,'""')}"`; const ts=row.behavioralData?row.behavioralData.tabSwitches:0; const model=row.deviceModel||(row.deviceDetails?row.deviceDetails.model:'Unknown'); csvContent+=`${row.timestamp},${row.event},${escapedName},${row.score},${row.correct},${row.wrong},${row.unattempted},${row.totalClicks},${ts},${row.timeTaken},${row.ip},"${String(row.location).replace(/"/g,'""')}",${model}\n`; });
  const encodedUri=encodeURI(csvContent); const link=document.createElement("a");
  link.setAttribute("href",encodedUri); link.setAttribute("download","aone_set4_forensics.csv");
  document.body.appendChild(link); link.click(); document.body.removeChild(link);
};
</script>
</body>
</html>

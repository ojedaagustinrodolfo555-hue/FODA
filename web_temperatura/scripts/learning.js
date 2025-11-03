// --- Inicio del archivo: importar auth/database compartidos ---
import { auth, database } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { ref, set, onValue } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";

// DOM refs (igual que te entregué antes)
const learnPowerOnBtn = document.getElementById('learn-poweron-btn');
const learnPowerOffBtn = document.getElementById('learn-poweroff-btn');
const learnTempUpBtn = document.getElementById('learn-tempup-btn');
const learnTempDownBtn = document.getElementById('learn-tempdown-btn');
const learnCancelBtn = document.getElementById('learn-cancel-btn');
const learningModeStatusElement = document.getElementById('learning-mode-status');

let currentUid = null;
let acControlRef = null;

// Helper to enable/disable all buttons
function setAllButtonsEnabled(enabled) {
  [learnPowerOnBtn, learnPowerOffBtn, learnTempUpBtn, learnTempDownBtn, learnCancelBtn].forEach(b => {
    if (b) b.disabled = !enabled;
  });
}

// Write learningMode for the current user
const setLearningMode = async (mode) => {
  if (!currentUid) {
    console.warn('Usuario no autenticado aun.');
    return;
  }
  try {
    await set(ref(database, `UsersData/${currentUid}/acControl/learningMode`), mode);
    console.log('Set learningMode =', mode);
  } catch (err) {
    console.error('Failed to set learningMode', err);
  }
};

// Auth-state watcher
onAuthStateChanged(auth, (user) => {
  if (!user) {
    currentUid = null;
    acControlRef = null;
    setAllButtonsEnabled(false);
    if (learningModeStatusElement) learningModeStatusElement.textContent = 'no autenticado';
    return;
  }

  currentUid = user.uid;
  acControlRef = ref(database, `UsersData/${currentUid}/acControl`);
  setAllButtonsEnabled(true);

  onValue(acControlRef, (snapshot) => {
    const val = snapshot.val();
    if (!val) {
      if (learningModeStatusElement) learningModeStatusElement.textContent = 'nada';
      setAllButtonsEnabled(true);
      return;
    }
    const lm = val.learningMode || '';
    learningModeStatusElement.textContent = lm === '' ? 'nada' : lm;
    const learningActive = lm !== '';

    [learnPowerOnBtn, learnPowerOffBtn, learnTempUpBtn, learnTempDownBtn].forEach(btn => {
      if (btn) btn.disabled = learningActive;
    });
    if (learnCancelBtn) learnCancelBtn.disabled = false;
    if (learningModeStatusElement) learningModeStatusElement.style.color = learningActive ? '#d9534f' : '#333';
  }, (err) => {
    console.error('acControl onValue error', err);
  });
});

// Click handlers
if (learnPowerOnBtn) learnPowerOnBtn.addEventListener('click', (e) => { e.preventDefault(); setLearningMode('powerOn'); });
if (learnPowerOffBtn) learnPowerOffBtn.addEventListener('click', (e) => { e.preventDefault(); setLearningMode('powerOff'); });
if (learnTempUpBtn) learnTempUpBtn.addEventListener('click', (e) => { e.preventDefault(); setLearningMode('tempUp'); });
if (learnTempDownBtn) learnTempDownBtn.addEventListener('click', (e) => { e.preventDefault(); setLearningMode('tempDown'); });
if (learnCancelBtn) learnCancelBtn.addEventListener('click', (e) => { e.preventDefault(); setLearningMode(''); });

// Inicialmente deshabilitar hasta que auth confirme
setAllButtonsEnabled(false);
if (learningModeStatusElement) learningModeStatusElement.textContent = 'esperando autenticación...';
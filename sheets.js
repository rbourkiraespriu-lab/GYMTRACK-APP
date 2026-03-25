// =====================================
// GYMTRACK PREMIUM — GOOGLE SHEETS SYNC
// =====================================

function getSheetsUrl() {
  return localStorage.getItem('gt_sheets_url') || 'https://script.google.com/macros/s/AKfycbwZn3h3TSlc0Kck_L5PGBmkkbVPPesoUO04B3DrJsR2V7W3krO5DqEk7Zc4pISyW_UO/exec';
}

function setSheetsUrl(url) {
  localStorage.setItem('gt_sheets_url', url);
}

// Llama a esto cada vez que se marca un set o se guarda la sesión
async function syncToSheets(date, exercise, weight, repsCompleted, targetReps, routineName = "General") {
  const url = getSheetsUrl();
  if (!url) return; // Si no hay URL configurada, ignorar silenciosamente
  
  try {
    const data = {
      date: date,
      exercise: exercise,
      weight: weight,
      reps: repsCompleted,
      target: targetReps,
      routine: routineName
    };
    
    // Google Apps Script suele requerir mode: 'no-cors' para evitar errores en POST directo
    // o bien configurar los CORS headers en el script de GAS. Asumimos text/plain para evitar preflight.
    fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(data)
    }).catch(e => console.error("Error en background sync a Sheets:", e));
    
  } catch(e) {
    console.error('Fetch Sheets falló:', e);
  }
}

// Exponer global
window.syncToSheets = syncToSheets;
window.setSheetsUrl = setSheetsUrl;
window.getSheetsUrl = getSheetsUrl;

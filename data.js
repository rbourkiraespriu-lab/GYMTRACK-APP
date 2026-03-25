// =====================================
// GYMTRACK PREMIUM — DATOS
// Rutina y dieta 100% personalizadas
// =====================================

// ── IMÁGENES DE EJERCICIOS ──
const IMG = {
  // UPPER A — LUNES
  "Press Banca en Smith Machine":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Smith-Machine-Bench-Press.gif",cap:"Escápulas juntas · pies en el suelo · barra al pecho inferior"},
  "Remo en Polea Baja":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif",cap:"V-bar neutro · tira al abdomen · espalda recta · codos pegados"},
  "Press Inclinado con Mancuernas":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Dumbbell-Press.gif",cap:"Banco 30–45° · codos a 45° del tronco · bajada controlada"},
  "Jalón al Pecho en Polea Alta":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif",cap:"Agarre prono ancho · tira al pecho superior · nunca a la nuca"},
  "Curl Bíceps en Máquina":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Machine-Bicep-Curl.gif",cap:"Rango completo · contracción total arriba · bajada lenta 3 seg"},
  "Fondos en Máquina":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Assisted-Chest-Dip.gif",cap:"Ligera inclinación adelante para pecho · rango completo"},
  // LOWER A — MARTES
  "Sentadilla en Smith Machine":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Smith-Machine-Squat.gif",cap:"Pies ligeramente adelantados · rodillas siguen pies · profundidad paralela"},
  "Prensa de Piernas 45°":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Leg-Press.gif",cap:"Pies anchura hombros · NO bloquear rodillas · nunca quites topes"},
  "Extensión de Cuádriceps (Leg Extension)":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif",cap:"Extensión completa · bajada CONTROLADA 3 seg · espalda pegada"},
  "Curl Femoral Tumbado en Máquina":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Lying-Leg-Curl.gif",cap:"Caderas PEGADAS al banco · rodillo sobre tendón de Aquiles"},
  "Elevación de Gemelos de Pie (Máquina)":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Standing-Calf-Raise.gif",cap:"Rango COMPLETO: bajada total · pausa 1 seg arriba"},
  "Plancha Frontal":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Front-Plank.gif",cap:"Codos bajo hombros · cuerpo recto · aprieta glúteos Y abdomen"},
  // UPPER B — JUEVES
  "Press Militar con Barra (OHP)":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Overhead-Press.gif",cap:"Barra desde clavículas · empuja arriba y ligeramente atrás"},
  "Jalón Supino en Polea":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Underhand-Lat-Pulldown.gif",cap:"Agarre SUPINO anchura hombros · tira al pecho · rango completo"},
  "Elevaciones Laterales con Mancuernas":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif",cap:"Codos a 15° · sube hasta hombros · bajada LENTA 3 seg"},
  "Remo en Polea Baja (Cable Row)":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif",cap:"V-bar neutro · tira al abdomen · espalda recta"},
  "Extensión Tríceps Agarre Triangular":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Pushdown.gif",cap:"Agarre triangular · codos fijos · extensión completa"},
  "Reverse Peck Deck":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Reverse-Pec-Deck-Fly.gif",cap:"Siéntate al revés · brazos casi extendidos · abre hacia atrás lento"},
  // LOWER B — VIERNES
  "Hack Squat":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Hack-Squat.gif",cap:"Pies a anchura hombros · baja hasta 90° · NO bloquear rodillas"},
  "Glúteo en Máquina":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Machine-Hip-Extension.gif",cap:"Empuje completo · pausa 1 seg arriba apretando el glúteo"},
  "Curl Femoral Tumbado (estirado)":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Lying-Leg-Curl.gif",cap:"Caderas pegadas · rodillo sobre tendón de Aquiles · bajada lenta"},
  "Curl Femoral Sentado en Máquina":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Leg-Curl.gif",cap:"Espalda recta · flexión completa · bajada controlada"},
  "Elevación de Gemelos Sentado (Máquina)":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Calf-Raise.gif",cap:"Trabaja el SÓLEO · rango completo con pausa arriba y abajo"},
  "Elevación de Rodillas Colgado":{url:"https://fitnessprogramer.com/wp-content/uploads/2021/02/Hanging-Knee-Raise.gif",cap:"Colgado de barra · sube rodillas a la barriga · bajada controlada"}
};

// ── RUTINA PERSONALIZADA DEFINITIVA ──
const DEF = [
  // ── LUNES — UPPER A ──────────────────────────────────────────────────────
  {name:"UPPER A", label:"Pecho · Espalda · Bíceps · Tríceps", exercises:[
    {
      name:"Press Banca en Smith Machine",
      sets:4, reps:"6–8", rest:150, rir:"RIR 2", sw:32.5,
      muscles:["Pecho","Tríceps","Deltoides Anterior"],
      grip:"Escápulas juntas y hacia abajo. Pies en el suelo. Baja la barra hasta el pecho inferior. Codos a 45–60° del tronco, NUNCA a 90°.",
      why:"El press en Smith es perfecto cuando entrenas solo porque la barra guiada te da seguridad. Activa pectoral mayor + deltoides anterior + tríceps en un solo movimiento."
    },
    {
      name:"Remo en Polea Baja",
      sets:4, reps:"6–8", rest:150, rir:"RIR 2", sw:30,
      muscles:["Espalda","Bíceps","Romboides","Trapecio"],
      grip:"Agarre NEUTRO con V-bar (palmas enfrentadas). Espalda recta. Tira hacia el abdomen con los codos pegados al cuerpo. No te inclines hacia atrás.",
      why:"La polea baja mantiene tensión CONSTANTE en la espalda todo el recorrido. Trabaja dorsal, romboides, trapecio y bíceps. Equilibra el press para proteger el hombro."
    },
    {
      name:"Press Inclinado con Mancuernas",
      sets:3, reps:"8–12", rest:120, rir:"RIR 2", sw:10,
      muscles:["Pecho Superior","Deltoides","Tríceps"],
      grip:"Banco a 30–45°. Codos a 45–60° del tronco (NO a 90°, eso lesiona el hombro). Bajada hasta sentir el estiramiento del pecho.",
      why:"Trabaja la porción clavicular del pectoral (parte alta), que el press plano no alcanza bien. Las mancuernas permiten mayor rango de movimiento que la barra."
    },
    {
      name:"Jalón al Pecho en Polea Alta",
      sets:3, reps:"10–12", rest:90, rir:"RIR 2", sw:27.5,
      muscles:["Dorsal","Bíceps","Trapecio"],
      grip:"Agarre PRONO con barra larga, ligeramente más ancho que hombros. Tira hacia la parte superior del pecho. NUNCA hacia la nuca.",
      why:"Desarrolla el dorsal ancho que da la forma de V. Es el ejercicio base para construir la espalda. La polea te permite controlar el peso exacto."
    },
    {
      name:"Curl Bíceps en Máquina",
      sets:3, reps:"10–12", rest:60, rir:"RIR 2", sw:17.5,
      muscles:["Bíceps","Antebrazo"],
      grip:"Apoya los codos en el soporte. Rango completo: extensión total abajo, contracción máxima arriba. Bajada LENTA 3 segundos.",
      why:"La máquina guía el movimiento y elimina la trampa de balanceo del cuerpo. El excéntrico lento (bajada) es donde más fibras se reclutan y más músculo se construye."
    },
    {
      name:"Fondos en Máquina",
      sets:3, reps:"8–10", rest:90, rir:"RIR 2", sw:0,
      muscles:["Tríceps","Pecho Inferior","Deltoides"],
      grip:"Manos a anchura de hombros. Ligera inclinación hacia delante para activar más pecho. Rango completo: baja hasta sentir el estiramiento.",
      why:"La máquina asistida te permite ajustar el peso exacto y es más segura. Activa el 85% del tríceps en todas sus cabezas + pectoral inferior."
    }
  ]},

  // ── MARTES — LOWER A ─────────────────────────────────────────────────────
  {name:"LOWER A", label:"Cuádriceps · Isquios · Gemelos · Core", exercises:[
    {
      name:"Sentadilla en Smith Machine",
      sets:4, reps:"5–8", rest:180, rir:"RIR 2", sw:42.5,
      muscles:["Cuádriceps","Glúteos","Isquios","Core"],
      grip:"Coloca los pies ligeramente más adelantados que en la sentadilla libre (15–20 cm). Pies a anchura hombros, puntas 15–30° afuera. Rodillas siguen la dirección de los pies. Baja hasta paralelo o más.",
      why:"La Smith permite hacer sentadilla de forma segura sin necesitar ayuda. El pie adelantado compensa que la barra va en línea recta. Activa cuádriceps, glúteos, isquios y core."
    },
    {
      name:"Prensa de Piernas 45°",
      sets:3, reps:"10–12", rest:120, rir:"RIR 2", sw:50,
      muscles:["Cuádriceps","Glúteos"],
      grip:"Pies a anchura hombros en la plataforma, a altura media. NO bloquees las rodillas al extender. Nunca quites los topes de seguridad. Rango completo.",
      why:"Complementa la sentadilla sin estrés en la columna. Permite trabajar con más carga de forma segura. Pies más arriba = más glúteo. Pies más abajo = más cuádriceps."
    },
    {
      name:"Extensión de Cuádriceps (Leg Extension)",
      sets:3, reps:"12–15", rest:75, rir:"RIR 2", sw:25,
      muscles:["Cuádriceps"],
      grip:"Tobillo detrás del rodillo acolchado. Espalda pegada al respaldo. Extensión completa arriba, bajada CONTROLADA en 3 segundos.",
      why:"El único ejercicio que aísla el cuádriceps al 100%. La bajada lenta (excéntrico) es donde más fibras musculares se reclutan y más crecimiento se genera."
    },
    {
      name:"Curl Femoral Tumbado en Máquina",
      sets:3, reps:"10–12", rest:75, rir:"RIR 2", sw:20,
      muscles:["Isquios"],
      grip:"Tumbado boca abajo. Rodillo sobre el tendón de Aquiles. Caderas PEGADAS al banco durante todo el movimiento, no las levantes.",
      why:"Trabaja los isquiotibiales en posición elongada, que es científicamente superior para la hipertrofia. Los isquios son los más lesionados cuando se entrenan poco."
    },
    {
      name:"Elevación de Gemelos de Pie (Máquina)",
      sets:4, reps:"15–20", rest:60, rir:"RIR 1", sw:35,
      muscles:["Gemelos"],
      grip:"Almohadillas sobre los hombros. Rango COMPLETO: baja hasta sentir el estiramiento total del gemelo. Pausa 1 segundo arriba en la contracción máxima.",
      why:"Los gemelos son 50% fibras lentas = necesitan muchas repeticiones. El rango completo con pausa es la diferencia entre gemelos que crecen y los que no crecen nunca."
    },
    {
      name:"Plancha Frontal",
      sets:3, reps:"30–45 seg", rest:60, rir:"—", sw:0,
      muscles:["Core","Recto Abdominal"],
      grip:"Codos exactamente bajo los hombros. Cuerpo recto como una tabla. Aprieta glúteos Y abdomen a la vez. Respira con normalidad.",
      why:"El core es la base de TODOS los ejercicios. Sin core fuerte no puedes progresar en sentadilla ni press. La plancha activa el transverso abdominal (la faja natural del cuerpo)."
    }
  ]},

  // ── MIÉRCOLES — DESCANSO ─────────────────────────────────────────────────
  null,

  // ── JUEVES — UPPER B ─────────────────────────────────────────────────────
  {name:"UPPER B", label:"Hombros · Espalda · Tríceps · Manguito", exercises:[
    {
      name:"Press Militar con Barra (OHP)",
      sets:4, reps:"6–8", rest:150, rir:"RIR 2", sw:27.5,
      muscles:["Deltoides","Trapecio","Tríceps","Core"],
      grip:"Agarre PRONO, ligeramente más ancho que hombros. De pie o sentado. Barra desde las clavículas, empuja hacia arriba y ligeramente atrás al final del movimiento.",
      why:"El ejercicio de hombros más completo. Activa deltoides anterior + lateral + trapecio + tríceps. De pie también trabaja el core. Es el rey del desarrollo de hombros."
    },
    {
      name:"Jalón Supino en Polea",
      sets:4, reps:"8–10", rest:120, rir:"RIR 2", sw:27.5,
      muscles:["Dorsal","Bíceps","Trapecio"],
      grip:"Agarre SUPINO (palmas mirando hacia ti), anchura de hombros. Tira hacia la parte superior del pecho. Extensión total de brazos abajo. Rango completo.",
      why:"El jalón supino es el equivalente de las dominadas en polea. Activa dorsal + bíceps desde un ángulo diferente al jalón prono del Upper A. Construye la espalda en V."
    },
    {
      name:"Elevaciones Laterales con Mancuernas",
      sets:4, reps:"12–15", rest:60, rir:"RIR 2", sw:5,
      muscles:["Deltoides Lateral"],
      grip:"Codos ligeramente flexionados (15°). Sube hasta la altura del hombro, NO más arriba. Bajada LENTA 3 segundos. Esto es donde más fibras se reclutan.",
      why:"El único ejercicio que desarrolla el deltoides LATERAL, el que da anchura a los hombros. La bajada lenta es fundamental: el excéntrico es donde más crecimiento se genera."
    },
    {
      name:"Remo en Polea Baja (Cable Row)",
      sets:3, reps:"10–12", rest:90, rir:"RIR 2", sw:30,
      muscles:["Romboides","Trapecio Medio","Espalda"],
      grip:"Agarre NEUTRO con V-bar (palmas enfrentadas). Espalda recta. Tira hacia el abdomen, codos pegados al cuerpo. No te inclines hacia atrás para ayudarte.",
      why:"La polea baja mantiene tensión CONSTANTE a diferencia de la barra. Trabaja romboides y trapecio medio = mejor postura y equilibrio muscular en la espalda."
    },
    {
      name:"Extensión Tríceps Agarre Triangular",
      sets:3, reps:"12–15", rest:60, rir:"RIR 2", sw:12.5,
      muscles:["Tríceps"],
      grip:"Agarre neutro con triángulo en polea alta. Codos pegados al cuerpo y fijos. Extensión completa abajo. Bajada controlada sin dejar caer el peso.",
      why:"El agarre triangular activa especialmente la cabeza larga del tríceps. El tríceps representa el 60% del volumen del brazo. Más tríceps = brazos más grandes."
    },
    {
      name:"Reverse Peck Deck",
      sets:3, reps:"15", rest:60, rir:"RIR 3", sw:12.5,
      muscles:["Deltoides Posterior","Romboides","Manguito Rotador"],
      grip:"Siéntate al revés en la máquina de peck deck. Agarra los mangos con brazos casi extendidos. Abre los brazos hacia atrás. Bajada LENTA 3 segundos.",
      why:"Trabaja el deltoides posterior y el manguito rotador. Previene lesiones de hombro. Si no trabajas el deltoides posterior, el desequilibrio muscular acaba en lesión."
    }
  ]},

  // ── VIERNES — LOWER B ────────────────────────────────────────────────────
  {name:"LOWER B", label:"Cuádriceps · Glúteos · Isquios · Gemelos · Core", exercises:[
    {
      name:"Hack Squat",
      sets:4, reps:"8–10", rest:150, rir:"RIR 2", sw:40,
      muscles:["Cuádriceps","Glúteos","Isquios"],
      grip:"Pies a anchura hombros en la plataforma. Espalda pegada al respaldo en todo momento. Baja hasta que los muslos estén paralelos al suelo. NO bloquees las rodillas al extender.",
      why:"El Hack Squat permite trabajar los cuádriceps con mucha carga de forma muy segura porque la máquina guía el movimiento. Excelente alternativa a la sentadilla libre."
    },
    {
      name:"Glúteo en Máquina",
      sets:3, reps:"12–15", rest:90, rir:"RIR 2", sw:20,
      muscles:["Glúteos","Isquios"],
      grip:"Coloca la almohadilla sobre el muslo o talón según la máquina. Empuje completo hacia atrás. Pausa 1 segundo arriba apretando el glúteo al máximo.",
      why:"El glúteo mayor es el músculo más grande del cuerpo. Entrenarlo libera más testosterona y hormona de crecimiento que beneficia a TODO el cuerpo, no solo al glúteo."
    },
    {
      name:"Curl Femoral Tumbado (estirado)",
      sets:3, reps:"10–12", rest:75, rir:"RIR 2", sw:20,
      muscles:["Isquios"],
      grip:"Tumbado boca abajo. Rodillo sobre el tendón de Aquiles. Caderas PEGADAS al banco. Flexión completa, bajada controlada sin dejar caer el peso.",
      why:"Trabaja los isquiotibiales en posición elongada, que es la más efectiva para crecer. Combinado con el curl sentado del viernes = estimulas todas las fibras del isquio."
    },
    {
      name:"Curl Femoral Sentado en Máquina",
      sets:3, reps:"12–15", rest:90, rir:"RIR 2", sw:17.5,
      muscles:["Isquios"],
      grip:"Rodillo sobre el tendón de Aquiles. Espalda recta pegada al respaldo. Flexión completa, bajada controlada sin dejar caer el peso.",
      why:"El curl sentado trabaja los isquios en posición ACORTADA, diferente al curl tumbado. Usar ambas variantes = estimular todas las fibras del isquiotibial para máximo crecimiento."
    },
    {
      name:"Elevación de Gemelos Sentado (Máquina)",
      sets:4, reps:"15–20", rest:60, rir:"RIR 1", sw:30,
      muscles:["Sóleo","Gemelos"],
      grip:"Almohadillas sobre las rodillas. Rango completo: baja hasta sentir el estiramiento, sube hasta la punta máxima. Pausa 1 segundo arriba y abajo.",
      why:"La máquina sentada trabaja el SÓLEO (músculo profundo debajo del gemelo). Combinado con el gemelo de pie del Lower A = desarrollo completo del tríceps sural."
    },
    {
      name:"Elevación de Rodillas Colgado",
      sets:3, reps:"10–15", rest:60, rir:"RIR 2", sw:0,
      muscles:["Core","Recto Abdominal","Flexores de Cadera"],
      grip:"Colgado de la barra con agarre prono. Sube las rodillas a la barriga en cada repetición. Bajada controlada, no balancees el cuerpo.",
      why:"Uno de los mejores ejercicios para el core y el abdomen inferior. Mucho más efectivo que los crunches en suelo porque trabajas con el peso de las piernas y el rango es mayor."
    }
  ]},

  // ── SÁBADO — DESCANSO ────────────────────────────────────────────────────
  null,

  // ── DOMINGO — DESCANSO ───────────────────────────────────────────────────
  null
];

// ── COMIDAS PERSONALIZADAS (2600 kcal · 140g proteína) ──
const MEALS = [
  {
    emoji:"🌅", name:"DESAYUNO", time:"7:00–8:00", kcal:"~600 kcal",
    foods:[
      {n:"3 huevos revueltos o tortilla", p:"18g"},
      {n:"2 tostadas pan integral + aceite oliva", p:"6g"},
      {n:"250ml leche entera", p:"8g"},
      {n:"1 plátano", p:"1g"}
    ],
    tot:"33g proteína · 65g carbos"
  },
  {
    emoji:"🍎", name:"MEDIA MAÑANA", time:"10:30–11:00", kcal:"~300 kcal",
    foods:[
      {n:"200g yogur griego natural", p:"20g"},
      {n:"30g frutos secos (nueces o almendras)", p:"5g"},
      {n:"1 pieza de fruta", p:"1g"}
    ],
    tot:"26g proteína · 25g carbos"
  },
  {
    emoji:"🍛", name:"COMIDA", time:"13:30–14:30", kcal:"~700 kcal",
    foods:[
      {n:"200g arroz blanco o pasta cocida", p:"5g"},
      {n:"200g pechuga de pollo o carne", p:"44g"},
      {n:"Verdura al gusto", p:"2g"},
      {n:"2 cucharadas aceite de oliva", p:"0g"}
    ],
    tot:"51g proteína · 80g carbos"
  },
  {
    emoji:"💪", name:"MERIENDA / POST-GYM", time:"17:00–18:00", kcal:"~450 kcal",
    foods:[
      {n:"2 rebanadas pan integral", p:"6g"},
      {n:"1 lata atún al natural (120g)", p:"28g"},
      {n:"2 lonchas de queso", p:"7g"},
      {n:"250ml leche entera", p:"8g"}
    ],
    tot:"49g proteína · 50g carbos"
  },
  {
    emoji:"🌙", name:"CENA", time:"20:30–21:30", kcal:"~520 kcal",
    foods:[
      {n:"200g pescado o carne", p:"38g"},
      {n:"150g patata hervida o lentejas", p:"7g"},
      {n:"Ensalada libre + aceite de oliva", p:"2g"}
    ],
    tot:"47g proteína · 40g carbos"
  }
];

// ── LEVANTAMIENTOS PRINCIPALES ──
const LIFTS = [
  {n:"Press Banca (Smith)", k:"banca"},
  {n:"Sentadilla (Smith)", k:"squat"},
  {n:"Hack Squat", k:"hack"},
  {n:"Press Militar (OHP)", k:"ohp"},
  {n:"Remo en Polea Baja", k:"row"}
];

// ── MENSAJES MOTIVACIONALES ──
const MOTIV = [
  "💪 ¡Cada repetición te acerca a tu objetivo!",
  "🔥 El dolor es temporal, el orgullo es para siempre.",
  "🏆 No compitas con nadie, solo con quien eras ayer.",
  "⚡ Tu cuerpo puede aguantar casi todo. Convence a tu mente.",
  "🎯 Un año de constancia > toda una vida de motivación.",
  "💯 Los campeones entrenan cuando no tienen ganas.",
  "🌟 Hoy entrenas para el tú de mañana.",
  "🦾 50 kg hoy, 65 kg mañana. Paso a paso.",
  "🚀 Cada gramo de proteína construye tu futuro.",
  "🧠 La disciplina gana al talento. Siempre.",
  "🔑 La rutina de hoy es el físico de mañana.",
  "⭐ No busques motivación, busca disciplina.",
  "🏅 Cada semana que subes el peso es una victoria.",
  "🌊 El progreso no es lineal, pero siempre avanza.",
  "💥 Los mejores resultados vienen de la consistencia, no de la intensidad."
];

// ── BIBLIOTECA DE EJERCICIOS ──
const EXERCISE_LIB = [
  {name:"Press Banca en Smith Machine", muscle:"Pecho", secondary:["Tríceps","Deltoides Ant."],
   desc:"Press de pecho en Smith Machine. La barra guiada da seguridad cuando entrenas solo.",
   errors:["Codos a 90° (lesiona el hombro)","No retraer las escápulas","Pies sin apoyo en el suelo"],
   tip:"Retrae las escápulas y empújalas hacia abajo antes de empezar. Codos a 45–60°, nunca a 90°."},
  {name:"Sentadilla en Smith Machine", muscle:"Cuádriceps", secondary:["Glúteos","Isquios","Core"],
   desc:"Sentadilla en Smith Machine. Coloca los pies ligeramente más adelantados que en la sentadilla libre.",
   errors:["Pies demasiado retrasados (estrés en rodillas)","No bajar hasta paralelo","Rodillas hacia dentro"],
   tip:"Pies 15–20 cm adelantados del punto de la barra. Así el movimiento es más natural y proteges las rodillas."},
  {name:"Hack Squat", muscle:"Cuádriceps", secondary:["Glúteos","Isquios"],
   desc:"Sentadilla en máquina Hack. Espalda pegada al respaldo, pies en la plataforma.",
   errors:["Bloquear rodillas al extender","No llegar a paralelo","Levantar los talones"],
   tip:"Cuanto más abajo pongas los pies, más cuádriceps. Cuanto más arriba, más glúteo."},
  {name:"Jalón Supino en Polea", muscle:"Espalda", secondary:["Bíceps","Dorsal"],
   desc:"Jalón en polea alta con agarre supino (palmas hacia ti). Equivalente de las dominadas en máquina.",
   errors:["Rango incompleto (no extender los brazos abajo)","Tirar hacia la nuca","Usar impulso del cuerpo"],
   tip:"Inicia el movimiento tirando los codos hacia abajo y atrás, no tirando de las manos."},
  {name:"Remo en Polea Baja", muscle:"Espalda", secondary:["Bíceps","Romboides","Trapecio"],
   desc:"Remo sentado en polea baja con V-bar. La polea mantiene tensión constante en toda la espalda.",
   errors:["Inclinarse demasiado hacia atrás","Usar impulso","Rango incompleto"],
   tip:"Piensa en llevar los codos hacia atrás, no en tirar con las manos."},
  {name:"Curl Bíceps en Máquina", muscle:"Bíceps", secondary:["Antebrazo"],
   desc:"Curl de bíceps en máquina. El soporte elimina el balanceo y aísla completamente el bíceps.",
   errors:["No llegar a extensión completa abajo","Subir demasiado rápido","No controlar la bajada"],
   tip:"Controla la bajada en 3 segundos. El excéntrico (bajada) es donde más músculo se construye."},
  {name:"Press Militar con Barra (OHP)", muscle:"Deltoides", secondary:["Tríceps","Trapecio","Core"],
   desc:"Press de hombros de pie con barra. El ejercicio más completo para el desarrollo de hombros.",
   errors:["Inclinar el tronco demasiado","No bloquear los codos arriba","Arquear la lumbar"],
   tip:"Aprieta glúteos y abdomen durante todo el movimiento para crear una base estable."},
  {name:"Elevaciones Laterales con Mancuernas", muscle:"Deltoides Lateral", secondary:["Trapecio"],
   desc:"Elevaciones de brazos con mancuernas para el deltoides lateral. Da anchura a los hombros.",
   errors:["Subir por encima de los hombros","Peso excesivo con mala técnica","Sin control en la bajada"],
   tip:"Imagina que estás vertiendo agua de dos jarras a los lados. Bajada lenta y controlada."},
  {name:"Reverse Peck Deck", muscle:"Deltoides Posterior", secondary:["Manguito Rotador","Romboides"],
   desc:"Aperturas inversas en máquina peck deck. Trabaja el deltoides posterior y el manguito rotador.",
   errors:["Peso excesivo","Codos muy flexionados","Velocidad excesiva"],
   tip:"Es un ejercicio de salud articular, no de ego. Usa poco peso y controla mucho el movimiento."},
  {name:"Extensión Tríceps Agarre Triangular", muscle:"Tríceps", secondary:[],
   desc:"Extensión de tríceps en polea alta con agarre triangular. Activa la cabeza larga del tríceps.",
   errors:["Mover los codos","No llegar a extensión completa","Usar impulso del cuerpo"],
   tip:"Mantén los codos pegados al cuerpo y completamente fijos durante todo el movimiento."},
  {name:"Fondos en Máquina", muscle:"Tríceps", secondary:["Pecho Inferior","Deltoides"],
   desc:"Fondos en máquina asistida. Regula el contrapeso para ajustar la dificultad.",
   errors:["No llegar al rango completo","Hombros encogidos","Velocidad excesiva"],
   tip:"Inclínate ligeramente hacia delante para activar más el pecho inferior."},
  {name:"Prensa de Piernas 45°", muscle:"Cuádriceps", secondary:["Glúteos"],
   desc:"Empuje de piernas en máquina a 45°. Permite gran carga con seguridad para la columna.",
   errors:["Bloquear las rodillas","Pies demasiado bajos","No llegar al rango completo"],
   tip:"Pies más arriba = más glúteo. Pies más abajo = más cuádriceps. Nunca quites los topes."},
  {name:"Extensión de Cuádriceps (Leg Extension)", muscle:"Cuádriceps", secondary:[],
   desc:"Aislamiento de cuádriceps en máquina. El único ejercicio que aísla el cuádriceps al 100%.",
   errors:["Peso excesivo","Movimiento brusco","No llegar a extensión completa"],
   tip:"Controla la bajada en 3 seg para máxima hipertrofia. El excéntrico es lo más importante."},
  {name:"Curl Femoral Tumbado en Máquina", muscle:"Isquios", secondary:[],
   desc:"Curl femoral tumbado. Trabaja los isquiotibiales en posición elongada, la más efectiva.",
   errors:["Levantar las caderas","Rango incompleto","Velocidad excesiva"],
   tip:"Mantén las caderas pegadas al banco durante todo el movimiento. No las levantes nunca."},
  {name:"Curl Femoral Tumbado (estirado)", muscle:"Isquios", secondary:[],
   desc:"Curl femoral tumbado. Isquios en posición elongada para máxima hipertrofia.",
   errors:["Levantar las caderas","No llegar a extensión completa","Velocidad excesiva"],
   tip:"Caderas al banco siempre. Bajada en 2–3 segundos para maximizar el estímulo."},
  {name:"Curl Femoral Sentado en Máquina", muscle:"Isquios", secondary:[],
   desc:"Curl femoral sentado. Trabaja los isquios en posición acortada, complementario al tumbado.",
   errors:["Espalda arqueada","Rango incompleto","Levantar el trasero del asiento"],
   tip:"Espalda recta pegada al respaldo. Combinar el curl sentado con el tumbado = desarrollo completo."},
  {name:"Glúteo en Máquina", muscle:"Glúteos", secondary:["Isquios"],
   desc:"Extensión de cadera en máquina para glúteo. Activa el glúteo mayor con aislamiento.",
   errors:["No llegar al rango completo","Sin pausa arriba","Velocidad excesiva"],
   tip:"Aprieta el glúteo 1 segundo en la posición más alta. Eso es lo que marca la diferencia."},
  {name:"Hip Thrust con Barra en Banco", muscle:"Glúteos", secondary:["Isquios"],
   desc:"Empuje de cadera con espalda apoyada en banco y barra sobre caderas.",
   errors:["Hiperextender la lumbar","No apretar arriba","Pies demasiado lejos"],
   tip:"Aprieta los glúteos 1 segundo en la posición más alta. Usa siempre almohadilla en la barra."},
  {name:"Elevación de Gemelos de Pie (Máquina)", muscle:"Gemelos", secondary:["Sóleo"],
   desc:"Elevación de talones de pie en máquina. Trabaja principalmente el gemelo (gastrocnemio).",
   errors:["Rango incompleto","Sin pausa arriba","Rebotar abajo sin controlar"],
   tip:"Estira completamente abajo y aprieta 1 seg arriba en cada rep. El rango completo es todo."},
  {name:"Elevación de Gemelos Sentado (Máquina)", muscle:"Sóleo", secondary:["Gemelos"],
   desc:"Elevación de talones sentado. La posición sentada aísla el sóleo (músculo profundo).",
   errors:["Rango incompleto","Sin pausa","Peso excesivo"],
   tip:"La máquina sentada trabaja el sóleo especialmente. Combinada con la de pie = desarrollo completo."},
  {name:"Plancha Frontal", muscle:"Core", secondary:["Recto Abdominal","Oblicuos"],
   desc:"Posición de tabla sobre antebrazos. Activa el core profundo y el transverso abdominal.",
   errors:["Caderas caídas","Caderas demasiado altas","Aguantar la respiración"],
   tip:"Aprieta glúteos y abdomen como si fueran a golpearte el estómago. Respira con normalidad."},
  {name:"Elevación de Rodillas Colgado", muscle:"Core", secondary:["Recto Abdominal","Flexores de Cadera"],
   desc:"Colgado de barra, sube las rodillas a la barriga. Excelente para core y abdomen inferior.",
   errors:["Balancear el cuerpo","No subir las rodillas suficientemente alto","Caída descontrolada"],
   tip:"Para hacer el movimiento más difícil, intenta mantener las piernas rectas (elevación de piernas)."}
];

// ── MÚSCULOS PARA FILTRO DE BIBLIOTECA ──
const MUSCLE_GROUPS = ["Todos","Pecho","Espalda","Deltoides","Bíceps","Tríceps","Cuádriceps","Isquios","Glúteos","Gemelos","Core","Abdominales"];

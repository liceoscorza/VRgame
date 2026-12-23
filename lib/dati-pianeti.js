// Dati di Sole e pianeti. Strati dal centro verso l'esterno: vr = raggio relativo.
// I valori interni sono approssimati; (stima) = ricavato da modelli scientifici.
export const SOLE = {
 "nome": "Sole",
 "sub": "La nostra stella",
 "colore": "#ffb347",
 "dati": {
  "raggio": "696.000 km",
  "g": 274,
  "temp": "circa 5.500 °C in superficie",
  "giorno": "circa 25 giorni (all'equatore)",
  "anno": "—",
  "dist": "è al centro!"
 },
 "strati": [
  {
   "n": "Nucleo",
   "vr": 0.25,
   "col": "#fffbe0",
   "glow": 1.2,
   "sp": "raggio di circa 175.000 km",
   "t": "circa 15 milioni di °C",
   "comp": "idrogeno ed elio",
   "st": "plasma densissimo",
   "desc": "Qui avviene la fusione nucleare: l'idrogeno si trasforma in elio e produce l'energia che illumina e scalda la Terra.",
   "kind": "plasma"
  },
  {
   "n": "Zona radiativa",
   "vr": 0.7,
   "col": "#ffd54a",
   "glow": 1,
   "sp": "circa 300.000 km",
   "t": "da 7 a 2 milioni di °C",
   "comp": "idrogeno ed elio",
   "st": "plasma",
   "desc": "L'energia avanza sotto forma di luce, rimbalzando di particella in particella: per attraversarla possono servire decine di migliaia di anni!",
   "kind": "plasma"
  },
  {
   "n": "Zona convettiva",
   "vr": 0.96,
   "col": "#ff9a2e",
   "glow": 0.95,
   "sp": "circa 200.000 km",
   "t": "da 2 milioni a circa 5.700 °C",
   "comp": "idrogeno ed elio",
   "st": "plasma in movimento",
   "desc": "Il gas caldo sale, si raffredda e riscende, proprio come l'acqua che bolle in una pentola.",
   "kind": "convezione"
  },
  {
   "n": "Fotosfera",
   "vr": 1,
   "col": "#ffb347",
   "glow": 1.1,
   "sp": "circa 500 km",
   "t": "circa 5.500 °C",
   "comp": "idrogeno ed elio",
   "st": "plasma",
   "desc": "È la \"superficie\" che vediamo. Le zone più scure sono le macchie solari, un po' più fredde del resto.",
   "kind": "sup"
  },
  {
   "n": "Cromosfera",
   "vr": 1.05,
   "col": "#ff6b6b",
   "glow": 1,
   "sp": "circa 2.000 km",
   "t": "da circa 4.000 a 20.000 °C",
   "comp": "idrogeno ed elio",
   "st": "plasma rarefatto",
   "desc": "Uno strato rossastro che si vede durante le eclissi totali di Sole.",
   "kind": "velo"
  },
  {
   "n": "Corona",
   "vr": 1.35,
   "col": "#fff1d6",
   "glow": 0.8,
   "sp": "milioni di km nello spazio",
   "t": "da 1 a 3 milioni di °C",
   "comp": "plasma rarefattissimo",
   "st": "plasma",
   "desc": "È molto più calda della superficie: perché sia così calda è uno dei misteri che gli scienziati stanno ancora studiando.",
   "kind": "velo"
  }
 ],
 "r": 4
};
export const PIANETI = [
 {
  "nome": "Mercurio",
  "sub": "Pianeta roccioso · 1° dal Sole",
  "r": 0.38,
  "d": 7,
  "colore": "#c9c3bb",
  "dati": {
   "raggio": "2.440 km",
   "g": 3.7,
   "temp": "da -180 a 430 °C",
   "giorno": "176 giorni terrestri (da alba ad alba)",
   "anno": "88 giorni",
   "dist": "58 milioni di km"
  },
  "strati": [
   {
    "n": "Nucleo interno",
    "vr": 0.41,
    "col": "#efe6d4",
    "glow": 0.6,
    "sp": "raggio di circa 1.000 km (stima)",
    "t": "oltre 1.500 °C (stima)",
    "comp": "ferro e nichel",
    "st": "solido",
    "desc": "Il cuore di Mercurio è di metallo. Rispetto alla sua grandezza, ha il nucleo più grande di tutti i pianeti.",
    "kind": "ferro"
   },
   {
    "n": "Nucleo esterno",
    "vr": 0.83,
    "col": "#d9a066",
    "glow": 0.45,
    "sp": "circa 1.000 km (stima)",
    "t": "oltre 1.500 °C (stima)",
    "comp": "ferro fuso e zolfo",
    "st": "liquido",
    "desc": "Il metallo liquido in movimento produce un debole campo magnetico.",
    "kind": "liquido"
   },
   {
    "n": "Mantello",
    "vr": 0.975,
    "col": "#8f6b4f",
    "glow": 0.1,
    "sp": "circa 400 km",
    "t": "centinaia di °C",
    "comp": "rocce di silicati",
    "st": "solido",
    "desc": "Uno strato di roccia sottile rispetto al nucleo gigante.",
    "kind": "roccia"
   },
   {
    "n": "Crosta",
    "vr": 1,
    "col": "#9a9590",
    "glow": 0,
    "sp": "circa 35 km",
    "t": "da -180 a 430 °C in superficie",
    "comp": "rocce",
    "st": "solido",
    "desc": "Piena di crateri: senza atmosfera non c'è nessuno scudo che fermi i meteoriti.",
    "kind": "sup"
   }
  ],
  "ang": 0.5,
  "tilt": 0.03,
  "spin": 0.03,
  "atm": null
 },
 {
  "nome": "Venere",
  "sub": "Pianeta roccioso · 2° dal Sole",
  "r": 0.62,
  "d": 9.5,
  "colore": "#f3d58a",
  "dati": {
   "raggio": "6.052 km",
   "g": 8.87,
   "temp": "circa 465 °C",
   "giorno": "rotazione: 243 giorni (al contrario!)",
   "anno": "225 giorni",
   "dist": "108 milioni di km"
  },
  "strati": [
   {
    "n": "Nucleo",
    "vr": 0.5,
    "col": "#f2b35c",
    "glow": 0.7,
    "sp": "raggio di circa 3.000 km",
    "t": "circa 5.000 °C (stima)",
    "comp": "ferro e nichel",
    "st": "probabilmente liquido",
    "desc": "Simile a quello della Terra, ma Venere non ha un campo magnetico come il nostro.",
    "kind": "liquido"
   },
   {
    "n": "Mantello",
    "vr": 0.975,
    "col": "#a5623a",
    "glow": 0.3,
    "sp": "circa 2.900 km",
    "t": "migliaia di °C",
    "comp": "rocce di silicati",
    "st": "solido che scorre lentamente",
    "desc": "Le rocce calde del mantello alimentano i moltissimi vulcani della superficie.",
    "kind": "magma"
   },
   {
    "n": "Crosta",
    "vr": 1,
    "col": "#9a6a3e",
    "glow": 0.05,
    "sp": "circa 30 km",
    "t": "circa 465 °C",
    "comp": "basalto",
    "st": "solido",
    "desc": "Una superficie rovente fatta di pianure vulcaniche: più calda di un forno per la pizza!",
    "kind": "suolo"
   },
   {
    "n": "Atmosfera",
    "vr": 1.08,
    "col": "#e3c27a",
    "glow": 0.05,
    "sp": "circa 250 km",
    "t": "da 465 °C al suolo a sotto zero in alto",
    "comp": "96% anidride carbonica, nubi di acido solforico",
    "st": "gas",
    "desc": "Al suolo la pressione è 92 volte quella della Terra: come stare a 900 metri sott'acqua.",
    "kind": "sup"
   }
  ],
  "ang": 3.9,
  "tilt": 3.09,
  "spin": 0.02,
  "atm": [
   1,
   0.86,
   0.6
  ],
  "atmH": 0.05,
  "atmK": 0.9
 },
 {
  "nome": "Terra",
  "sub": "Pianeta roccioso · 3° dal Sole",
  "r": 0.66,
  "d": 12.5,
  "colore": "#5fb4ff",
  "dati": {
   "raggio": "6.371 km",
   "g": 9.81,
   "temp": "media di 15 °C",
   "giorno": "24 ore",
   "anno": "365 giorni",
   "dist": "150 milioni di km"
  },
  "strati": [
   {
    "n": "Nucleo interno",
    "vr": 0.19,
    "col": "#fff3c4",
    "glow": 1.1,
    "sp": "raggio di circa 1.220 km",
    "t": "circa 5.200 °C",
    "comp": "ferro e nichel",
    "st": "solido",
    "desc": "È caldo quasi come la superficie del Sole, ma resta solido perché è schiacciato da una pressione enormemente alta.",
    "kind": "ferro"
   },
   {
    "n": "Nucleo esterno",
    "vr": 0.55,
    "col": "#ffab40",
    "glow": 0.85,
    "sp": "circa 2.260 km",
    "t": "tra 4.000 e 5.000 °C circa",
    "comp": "ferro e nichel",
    "st": "liquido",
    "desc": "Il ferro liquido in movimento genera il campo magnetico che ci protegge e fa funzionare le bussole.",
    "kind": "liquido"
   },
   {
    "n": "Mantello",
    "vr": 0.985,
    "col": "#d0502a",
    "glow": 0.45,
    "sp": "circa 2.900 km",
    "t": "da circa 500 a 4.000 °C",
    "comp": "rocce ricche di magnesio e ferro",
    "st": "solido che scorre lentissimamente",
    "desc": "Si muove di pochi centimetri all'anno e trascina le placche dei continenti: è da qui che nascono vulcani e terremoti.",
    "kind": "magma"
   },
   {
    "n": "Crosta",
    "vr": 1,
    "col": "#6b8f4e",
    "glow": 0,
    "sp": "da 5 km (sotto gli oceani) a 70 km (sotto le montagne)",
    "t": "da 15 °C in superficie a circa 1.000 °C alla base",
    "comp": "granito e basalto",
    "st": "solido",
    "desc": "È sottile come la buccia di una mela: è lo strato su cui viviamo, con oceani e continenti.",
    "kind": "sup"
   },
   {
    "n": "Atmosfera",
    "vr": 1.05,
    "col": "#7fc4ff",
    "glow": 0.1,
    "sp": "circa 100 km fino allo spazio",
    "t": "da 15 °C al suolo fino a circa -90 °C",
    "comp": "78% azoto, 21% ossigeno",
    "st": "gas",
    "desc": "Ci fa respirare, ci protegge dai raggi del Sole e brucia le piccole meteore: sono le stelle cadenti!",
    "kind": "aria"
   }
  ],
  "ang": 3.45,
  "tilt": 0.409,
  "spin": 0.05,
  "atm": [
   0.32,
   0.6,
   1
  ],
  "atmH": 0.055,
  "atmK": 1.35
 },
 {
  "nome": "Marte",
  "sub": "Pianeta roccioso · 4° dal Sole",
  "r": 0.48,
  "d": 15.5,
  "colore": "#ff7a4a",
  "dati": {
   "raggio": "3.390 km",
   "g": 3.71,
   "temp": "media di -65 °C",
   "giorno": "24 ore e 37 minuti",
   "anno": "687 giorni",
   "dist": "228 milioni di km"
  },
  "strati": [
   {
    "n": "Nucleo",
    "vr": 0.54,
    "col": "#f0a050",
    "glow": 0.6,
    "sp": "raggio di circa 1.800 km",
    "t": "circa 2.000 °C (stima)",
    "comp": "ferro, nichel e zolfo",
    "st": "liquido",
    "desc": "Le sue dimensioni sono state misurate dal lander InSight della NASA, ascoltando i \"terremoti marziani\".",
    "kind": "liquido"
   },
   {
    "n": "Mantello",
    "vr": 0.98,
    "col": "#a0522d",
    "glow": 0.2,
    "sp": "circa 1.500 km",
    "t": "fino a circa 1.500 °C",
    "comp": "rocce di silicati",
    "st": "solido",
    "desc": "In passato alimentava vulcani giganteschi come l'Olympus Mons, il più alto del Sistema Solare.",
    "kind": "roccia"
   },
   {
    "n": "Crosta",
    "vr": 1,
    "col": "#c1440e",
    "glow": 0,
    "sp": "circa 50 km in media",
    "t": "media di -65 °C",
    "comp": "basalto e polvere di ossido di ferro",
    "st": "solido",
    "desc": "La ruggine nella polvere colora di rosso tutto il pianeta.",
    "kind": "sup"
   },
   {
    "n": "Atmosfera",
    "vr": 1.03,
    "col": "#e8a07a",
    "glow": 0.05,
    "sp": "sottilissima",
    "t": "molto fredda",
    "comp": "95% anidride carbonica",
    "st": "gas",
    "desc": "Ha meno dell'1% della pressione della Terra: senza tuta spaziale non potremmo respirare.",
    "kind": "aria"
   }
  ],
  "ang": 5.55,
  "tilt": 0.44,
  "spin": 0.05,
  "atm": [
   0.95,
   0.62,
   0.42
  ],
  "atmH": 0.035,
  "atmK": 0.5
 },
 {
  "nome": "Giove",
  "sub": "Gigante gassoso · 5° dal Sole",
  "r": 1.9,
  "d": 21,
  "colore": "#e8c49a",
  "dati": {
   "raggio": "69.911 km",
   "g": 24.79,
   "temp": "circa -110 °C alle nubi",
   "giorno": "9 ore e 56 minuti",
   "anno": "11,9 anni",
   "dist": "778 milioni di km"
  },
  "strati": [
   {
    "n": "Nucleo",
    "vr": 0.2,
    "col": "#fff0c0",
    "glow": 1.1,
    "sp": "senza un confine netto (nucleo \"diluito\")",
    "t": "circa 20.000 °C (stima)",
    "comp": "roccia, ghiaccio e metalli mescolati all'idrogeno",
    "st": "fluido densissimo",
    "desc": "La sonda Juno ha scoperto che il nucleo non è una palla compatta: sembra \"sciolto\" negli strati sopra.",
    "kind": "ferro"
   },
   {
    "n": "Idrogeno metallico",
    "vr": 0.8,
    "col": "#8fa3c7",
    "glow": 0.4,
    "sp": "decine di migliaia di km",
    "t": "decine di migliaia di °C",
    "comp": "idrogeno ed elio",
    "st": "liquido metallico",
    "desc": "Schiacciato da una pressione enorme, l'idrogeno diventa un metallo liquido che genera il campo magnetico più potente tra i pianeti.",
    "kind": "metallo"
   },
   {
    "n": "Idrogeno molecolare",
    "vr": 0.97,
    "col": "#e6c79c",
    "glow": 0.1,
    "sp": "circa 20.000 km",
    "t": "migliaia di °C",
    "comp": "idrogeno ed elio",
    "st": "da gas a liquido",
    "desc": "Non c'è un suolo: scendendo, il gas diventa sempre più denso fino a diventare liquido.",
    "kind": "gas"
   },
   {
    "n": "Atmosfera",
    "vr": 1,
    "col": "#d8b48a",
    "glow": 0,
    "sp": "lo strato esterno visibile",
    "t": "circa -110 °C alle nubi",
    "comp": "idrogeno, elio, nubi di ammoniaca",
    "st": "gas",
    "desc": "Le bande colorate sono nubi spinte da venti fortissimi. La Grande Macchia Rossa è una tempesta più grande della Terra.",
    "kind": "sup"
   }
  ],
  "ang": 3,
  "tilt": 0.055,
  "spin": 0.09,
  "flat": 0.94,
  "atm": [
   0.95,
   0.82,
   0.66
  ],
  "atmH": 0.02,
  "atmK": 0.35
 },
 {
  "nome": "Saturno",
  "sub": "Gigante gassoso · 6° dal Sole",
  "r": 1.6,
  "d": 28,
  "colore": "#f0dca0",
  "dati": {
   "raggio": "58.232 km",
   "g": 10.44,
   "temp": "circa -140 °C alle nubi",
   "giorno": "10 ore e 33 minuti",
   "anno": "29,5 anni",
   "dist": "1,4 miliardi di km"
  },
  "strati": [
   {
    "n": "Nucleo",
    "vr": 0.2,
    "col": "#fff0c0",
    "glow": 1,
    "sp": "alcune volte più grande della Terra (stima)",
    "t": "circa 10.000 °C (stima)",
    "comp": "roccia e ghiaccio",
    "st": "densissimo",
    "desc": "Un cuore di roccia e ghiaccio nascosto sotto decine di migliaia di km di idrogeno.",
    "kind": "ferro"
   },
   {
    "n": "Idrogeno metallico",
    "vr": 0.5,
    "col": "#8fa3c7",
    "glow": 0.35,
    "sp": "decine di migliaia di km",
    "t": "migliaia di °C",
    "comp": "idrogeno ed elio",
    "st": "liquido metallico",
    "desc": "Come in Giove, l'idrogeno schiacciato diventa metallico e genera il campo magnetico.",
    "kind": "metallo"
   },
   {
    "n": "Idrogeno molecolare",
    "vr": 0.97,
    "col": "#e8d4a6",
    "glow": 0.1,
    "sp": "circa 30.000 km",
    "t": "migliaia di °C",
    "comp": "idrogeno ed elio",
    "st": "da gas a liquido",
    "desc": "Anche qui non c'è un suolo dove atterrare.",
    "kind": "gas"
   },
   {
    "n": "Atmosfera",
    "vr": 1,
    "col": "#e6d199",
    "glow": 0,
    "sp": "lo strato esterno visibile",
    "t": "circa -140 °C alle nubi",
    "comp": "idrogeno, elio, nubi di ammoniaca",
    "st": "gas",
    "desc": "Venti fino a 1.800 km/h e, al polo nord, una tempesta a forma di esagono!",
    "kind": "sup"
   }
  ],
  "ang": 0.72,
  "tilt": 0.466,
  "spin": 0.085,
  "flat": 0.905,
  "atm": [
   1,
   0.88,
   0.62
  ],
  "atmH": 0.02,
  "atmK": 0.35
 },
 {
  "nome": "Urano",
  "sub": "Gigante ghiacciato · 7° dal Sole",
  "r": 1,
  "d": 34.5,
  "colore": "#9fe8ee",
  "dati": {
   "raggio": "25.362 km",
   "g": 8.87,
   "temp": "circa -195 °C",
   "giorno": "17 ore e 14 minuti",
   "anno": "84 anni",
   "dist": "2,9 miliardi di km"
  },
  "strati": [
   {
    "n": "Nucleo",
    "vr": 0.2,
    "col": "#d9c7a0",
    "glow": 0.6,
    "sp": "più piccolo della Terra",
    "t": "circa 5.000 °C (stima)",
    "comp": "roccia e ferro",
    "st": "solido",
    "desc": "Un piccolo cuore di roccia al centro di un pianeta fatto soprattutto di \"ghiacci\".",
    "kind": "ferro"
   },
   {
    "n": "Mantello di ghiacci",
    "vr": 0.8,
    "col": "#4fc3c0",
    "glow": 0.25,
    "sp": "la parte più grande del pianeta",
    "t": "migliaia di °C",
    "comp": "acqua, ammoniaca e metano",
    "st": "fluido denso e caldo",
    "desc": "Si chiamano \"ghiacci\" ma sono caldi e fluidi. Gli scienziati pensano che qui dentro possa piovere diamanti!",
    "kind": "ghiaccio"
   },
   {
    "n": "Atmosfera",
    "vr": 1,
    "col": "#9fe3e8",
    "glow": 0,
    "sp": "migliaia di km",
    "t": "circa -195 °C",
    "comp": "idrogeno, elio e metano",
    "st": "gas",
    "desc": "Il metano assorbe la luce rossa: per questo Urano ci appare azzurro.",
    "kind": "sup"
   }
  ],
  "ang": 4.1,
  "tilt": 1.706,
  "spin": 0.06,
  "atm": [
   0.6,
   0.92,
   1
  ],
  "atmH": 0.03,
  "atmK": 0.55
 },
 {
  "nome": "Nettuno",
  "sub": "Gigante ghiacciato · 8° dal Sole",
  "r": 0.97,
  "d": 40.5,
  "colore": "#7aa0ff",
  "dati": {
   "raggio": "24.622 km",
   "g": 11.15,
   "temp": "circa -200 °C",
   "giorno": "16 ore e 6 minuti",
   "anno": "165 anni",
   "dist": "4,5 miliardi di km"
  },
  "strati": [
   {
    "n": "Nucleo",
    "vr": 0.2,
    "col": "#d9c7a0",
    "glow": 0.6,
    "sp": "grande più o meno come la Terra (stima)",
    "t": "circa 5.000 °C (stima)",
    "comp": "roccia e ferro",
    "st": "solido",
    "desc": "Un nucleo di roccia schiacciato da una pressione enorme.",
    "kind": "ferro"
   },
   {
    "n": "Mantello di ghiacci",
    "vr": 0.8,
    "col": "#2f7fd0",
    "glow": 0.25,
    "sp": "la parte più grande del pianeta",
    "t": "migliaia di °C",
    "comp": "acqua, ammoniaca e metano",
    "st": "fluido denso e caldo",
    "desc": "Un oceano caldissimo e denso, ben diverso dal ghiaccio del freezer.",
    "kind": "ghiaccio"
   },
   {
    "n": "Atmosfera",
    "vr": 1,
    "col": "#3f66d9",
    "glow": 0,
    "sp": "migliaia di km",
    "t": "circa -200 °C",
    "comp": "idrogeno, elio e metano",
    "st": "gas",
    "desc": "Ha i venti più veloci del Sistema Solare: oltre 2.000 km/h!",
    "kind": "sup"
   }
  ],
  "ang": 5.2,
  "tilt": 0.494,
  "spin": 0.06,
  "atm": [
   0.38,
   0.62,
   1
  ],
  "atmH": 0.035,
  "atmK": 0.7
 }
];

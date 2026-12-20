// Interface text for each puzzle language. French uses a non-breaking space ( )
// before ! ? : as French typography requires.
// Spanish uses tú, German du.

const n = " ";
const plural = (k, one, many) => (k === 1 ? one : many);

export const LANGS = {
  en: {
    name: "English",
    seed: "riffle-daily-",          // unchanged from the English-only version, so old puzzles stay the same
    storePrefix: "",                // English keeps the original storage keys
    shareName: "Riffle",
    example: { letters: "cdaotg", src: "010101", caption: "CAT and DOG, riffled." },
    t: {
      madeWith: "Made with ❤️ by",
      allApps: "All apps",
      privacyLink: "Privacy",
      github: "Source code on GitHub", settings: "Settings", appearance: "Appearance", system: "System", light: "Light", dark: "Dark",
      tagline: "Three words, shuffled like cards. Pull them apart.",
      howToPlay: "How to play", statistics: "Statistics", language: "Language", close: "Close",
      strip: "Letter strip", yourWords: "Your words", backspace: "Delete last letter",
      par: "Par", clear: "Clear", enter: "Enter", startOver: "Start over", share: "Share", play: "Play",
      wordsUsed: "Words used to solve", tapLetters: "tap letters",
      daily: (d) => `Daily #${d}`, practice: "Practice", backToDaily: "Back to daily",
      words: (k) => `${k} ${plural(k, "word", "words")}`,
      slot: (k) => `Word ${k}`,
      hint: "Hint", hintCount: (k, max) => `Hint (${k}/${max})`,
      noFree: (ch) => `No free ${ch} after that`,
      tooShort: (min) => `Words need ${min}+ letters`,
      loading: "Loading word list…", notWord: "Not in the word list",
      huge: "Huge!", nice: "Nice!", good: "Good.",
      left: (k) => `${k} ${plural(k, "letter", "letters")} left`,
      returned: "Letters returned",
      hintMsg: (len, ch) => `A hidden ${len}-letter word starts with the marked ${ch}`,
      used: "used", selected: "selected", putBack: (w) => `Put back ${w}`,
      verdict: (k) => k === 1 ? ["Impossible!", "One word. Unbelievable."]
        : k === 2 ? ["Under par!", "2 words. Better than the puzzle itself."]
        : k === 3 ? ["Perfect riffle", "Solved in 3 words, right on par."]
        : k === 4 ? ["Riffled", "4 words, one over par."]
        : ["Riffled", `${k} words. Can you get it in 3 tomorrow?`],
      hints: (k) => ` ${k} ${plural(k, "hint", "hints")}.`,
      riffled: "The riffled words:",
      practicePuzzle: "Practice puzzle", nextPractice: "Next practice",
      nextDaily: "A new daily puzzle arrives at midnight.",
      shareDaily: (d) => `#${d}`, sharePractice: "(practice)",
      shareWords: (k, par) => `${k} ${plural(k, "word", "words")} (par ${par})`,
      copied: "Copied to clipboard", cantShare: "Couldn't share. Select the text to copy it",
      solved: "Solved", atPar: "At or under par", streak: "Streak", best: "Best streak",
      help: `
        <h2>How to play</h2>
        <p>Three words were <b>riffled</b> together like a deck of cards. Each word kept its letters in order, but they got mixed in with each other.</p>
        %EXAMPLE%
        <ul>
          <li>Tap letters <b>left to right</b> to spell a word. You can skip as many letters as you like.</li>
          <li>Every word needs at least 3 letters. Any word counts, not just the hidden ones.</li>
          <li>Each letter can be used once. Clear the whole strip to win.</li>
          <li><b>Fewer words is better.</b> Par is 3. If you find a long word that wasn't hidden, you can finish under par.</li>
          <li>Short, easy words can leave you with letters you can't use. Tap × on a word to put its letters back.</li>
        </ul>
        <p>A new puzzle every day, in English, French, Spanish or German. Typing on a keyboard works too.</p>`,
    },
  },

  fr: {
    name: "Français",
    seed: "riffle-daily-fr-",
    storePrefix: "fr:",
    shareName: "Riffle FR",
    example: { letters: "sreilz", src: "010101", caption: "SEL et RIZ, mélangés." },
    t: {
      madeWith: "Fait avec ❤️ par",
      allApps: "Toutes les applis",
      privacyLink: "Confidentialité",
      github: "Code source sur GitHub", settings: "Réglages", appearance: "Apparence", system: "Système", light: "Clair", dark: "Sombre",
      tagline: "Trois mots, mélangés comme des cartes. Séparez-les.",
      howToPlay: "Comment jouer", statistics: "Statistiques", language: "Langue", close: "Fermer",
      strip: "Bande de lettres", yourWords: "Vos mots", backspace: "Effacer la dernière lettre",
      par: "Par", clear: "Effacer", enter: "Valider", startOver: "Recommencer", share: "Partager", play: "Jouer",
      wordsUsed: "Mots utilisés pour résoudre", tapLetters: "touchez les lettres",
      daily: (d) => `Défi n°${n}${d}`, practice: "Entraînement", backToDaily: "Retour au défi du jour",
      words: (k) => `${k} ${plural(k, "mot", "mots")}`,
      slot: (k) => `Mot ${k}`,
      hint: "Indice", hintCount: (k, max) => `Indice (${k}/${max})`,
      noFree: (ch) => `Pas de ${ch} libre plus loin`,
      tooShort: (min) => `Il faut au moins ${min} lettres`,
      loading: "Chargement du dictionnaire…", notWord: "Mot inconnu",
      huge: `Énorme${n}!`, nice: `Bravo${n}!`, good: "Bien.",
      left: (k) => `Il reste ${k} ${plural(k, "lettre", "lettres")}`,
      returned: "Lettres remises en place",
      hintMsg: (len, ch) => `Un mot caché de ${len} lettres commence par le ${ch} marqué`,
      used: "utilisée", selected: "sélectionnée", putBack: (w) => `Remettre ${w}`,
      verdict: (k) => k === 1 ? [`Impossible${n}!`, `Un seul mot. Incroyable.`]
        : k === 2 ? [`Sous le par${n}!`, "2 mots. Mieux que la grille elle-même."]
        : k === 3 ? ["Mélange parfait", "Résolu en 3 mots, pile au par."]
        : k === 4 ? ["Démêlé", "4 mots, un de plus que le par."]
        : ["Démêlé", `${k} mots. En 3 demain${n}?`],
      hints: (k) => ` ${k} ${plural(k, "indice", "indices")}.`,
      riffled: `Les mots mélangés${n}:`,
      practicePuzzle: "Entraînement", nextPractice: "Encore une",
      nextDaily: "Un nouveau défi chaque jour à minuit.",
      shareDaily: (d) => `n°${n}${d}`, sharePractice: "(entraînement)",
      shareWords: (k, par) => `${k} ${plural(k, "mot", "mots")} (par ${par})`,
      copied: "Copié dans le presse-papiers", cantShare: "Partage impossible. Sélectionnez le texte pour le copier",
      solved: "Résolus", atPar: "Au par ou mieux", streak: "Série", best: "Meilleure série",
      help: `
        <h2>Comment jouer</h2>
        <p>Trois mots ont été <b>mélangés</b> comme un jeu de cartes. Chaque mot a gardé ses lettres dans l'ordre, mais elles se sont intercalées avec celles des autres.</p>
        %EXAMPLE%
        <ul>
          <li>Touchez les lettres <b>de gauche à droite</b> pour former un mot. Vous pouvez en sauter autant que vous voulez.</li>
          <li>Chaque mot doit avoir au moins 3 lettres. Tous les mots comptent, pas seulement les mots cachés.</li>
          <li>Les accents ne comptent pas&nbsp;: E vaut aussi É, È ou Ê.</li>
          <li>Chaque lettre ne sert qu'une fois. Videz toute la bande pour gagner.</li>
          <li><b>Moins de mots, c'est mieux.</b> Le par est de 3. Avec un long mot qui n'était pas caché, vous pouvez finir sous le par.</li>
          <li>Les petits mots faciles peuvent laisser des lettres inutilisables. Touchez × sur un mot pour remettre ses lettres.</li>
        </ul>
        <p>Un nouveau défi chaque jour, en français, en anglais, en espagnol ou en allemand. Le clavier fonctionne aussi.</p>`,
    },
  },
  es: {
    name: "Español",
    seed: "riffle-daily-es-",
    storePrefix: "es:",
    shareName: "Riffle ES",
    example: { letters: "smoalr", src: "010101", caption: "SOL y MAR, mezclados." },
    t: {
      madeWith: "Hecho con ❤️ por",
      allApps: "Todas las apps",
      privacyLink: "Privacidad",
      github: "Código fuente en GitHub", settings: "Ajustes", appearance: "Apariencia", system: "Sistema", light: "Claro", dark: "Oscuro",
      tagline: "Tres palabras, barajadas como cartas. Sepáralas.",
      howToPlay: "Cómo se juega", statistics: "Estadísticas", language: "Idioma", close: "Cerrar",
      strip: "Tira de letras", yourWords: "Tus palabras", backspace: "Borrar la última letra",
      par: "Par", clear: "Borrar", enter: "Aceptar", startOver: "Empezar de nuevo", share: "Compartir", play: "Jugar",
      wordsUsed: "Palabras usadas para resolver", tapLetters: "toca las letras",
      daily: (d) => `Reto n.º ${d}`, practice: "Práctica", backToDaily: "Volver al reto del día",
      words: (k) => `${k} ${plural(k, "palabra", "palabras")}`,
      slot: (k) => `Palabra ${k}`,
      hint: "Pista", hintCount: (k, max) => `Pista (${k}/${max})`,
      noFree: (ch) => `No queda ninguna ${ch} libre más allá`,
      tooShort: (min) => `Las palabras necesitan ${min} letras o más`,
      loading: "Cargando el diccionario…", notWord: "No está en el diccionario",
      huge: "¡Enorme!", nice: "¡Muy bien!", good: "Bien.",
      left: (k) => `${plural(k, "Queda", "Quedan")} ${k} ${plural(k, "letra", "letras")}`,
      returned: "Letras devueltas",
      hintMsg: (len, ch) => `Una palabra oculta de ${len} letras empieza por la ${ch} marcada`,
      used: "usada", selected: "seleccionada", putBack: (w) => `Devolver ${w}`,
      verdict: (k) => k === 1 ? ["¡Imposible!", "Una sola palabra. Increíble."]
        : k === 2 ? ["¡Bajo par!", "2 palabras. Mejor que el propio reto."]
        : k === 3 ? ["Barajado perfecto", "Resuelto en 3 palabras, justo en el par."]
        : k === 4 ? ["Desbarajado", "4 palabras, una por encima del par."]
        : ["Desbarajado", `${k} palabras. ¿Mañana en 3?`],
      hints: (k) => ` ${k} ${plural(k, "pista", "pistas")}.`,
      riffled: "Las palabras barajadas:",
      practicePuzzle: "Reto de práctica", nextPractice: "Otro de práctica",
      nextDaily: "A medianoche llega un reto nuevo.",
      shareDaily: (d) => `n.º ${d}`, sharePractice: "(práctica)",
      shareWords: (k, par) => `${k} ${plural(k, "palabra", "palabras")} (par ${par})`,
      copied: "Copiado al portapapeles", cantShare: "No se ha podido compartir. Selecciona el texto para copiarlo",
      solved: "Resueltos", atPar: "En el par o mejor", streak: "Racha", best: "Mejor racha",
      help: `
        <h2>Cómo se juega</h2>
        <p>Tres palabras se han <b>barajado</b> juntas como un mazo de cartas. Cada palabra conserva sus letras en orden, pero se han mezclado con las de las otras.</p>
        %EXAMPLE%
        <ul>
          <li>Toca las letras <b>de izquierda a derecha</b> para formar una palabra. Puedes saltarte todas las que quieras.</li>
          <li>Cada palabra necesita al menos 3 letras. Vale cualquier palabra, no solo las ocultas.</li>
          <li>Las tildes no cuentan: la A vale también por Á, y la N por Ñ.</li>
          <li>Cada letra se usa una sola vez. Vacía toda la tira para ganar.</li>
          <li><b>Cuantas menos palabras, mejor.</b> El par es 3. Si encuentras una palabra larga que no estaba oculta, puedes acabar bajo par.</li>
          <li>Las palabras cortas y fáciles pueden dejarte letras que no sirven. Toca × en una palabra para devolver sus letras.</li>
        </ul>
        <p>Un reto nuevo cada día, en español, inglés, francés o alemán. También puedes escribir con el teclado.</p>`,
    },
  },

  de: {
    name: "Deutsch",
    seed: "riffle-daily-de-",
    storePrefix: "de:",
    shareName: "Riffle DE",
    example: { letters: "zbuugs", src: "010101", caption: "ZUG und BUS, gemischt." },
    t: {
      madeWith: "Mit ❤️ gemacht von",
      allApps: "Alle Apps",
      privacyLink: "Datenschutz",
      github: "Quellcode auf GitHub", settings: "Einstellungen", appearance: "Darstellung", system: "System", light: "Hell", dark: "Dunkel",
      tagline: "Drei Wörter, gemischt wie Karten. Zieh sie auseinander.",
      howToPlay: "So wird gespielt", statistics: "Statistik", language: "Sprache", close: "Schließen",
      strip: "Buchstabenreihe", yourWords: "Deine Wörter", backspace: "Letzten Buchstaben löschen",
      par: "Par", clear: "Leeren", enter: "OK", startOver: "Neu anfangen", share: "Teilen", play: "Spielen",
      wordsUsed: "Wörter bis zur Lösung", tapLetters: "Buchstaben antippen",
      daily: (d) => `Tagesrätsel Nr. ${d}`, practice: "Übung", backToDaily: "Zurück zum Tagesrätsel",
      words: (k) => `${k} ${plural(k, "Wort", "Wörter")}`,
      slot: (k) => `Wort ${k}`,
      hint: "Tipp", hintCount: (k, max) => `Tipp (${k}/${max})`,
      noFree: (ch) => `Danach ist kein ${ch} mehr frei`,
      tooShort: (min) => `Wörter brauchen mindestens ${min} Buchstaben`,
      loading: "Wörterbuch wird geladen…", notWord: "Nicht im Wörterbuch",
      huge: "Riesig!", nice: "Stark!", good: "Gut.",
      left: (k) => `Noch ${k} ${plural(k, "Buchstabe", "Buchstaben")}`,
      returned: "Buchstaben zurückgelegt",
      hintMsg: (len, ch) => `Ein verstecktes Wort mit ${len} Buchstaben beginnt mit dem markierten ${ch}`,
      used: "benutzt", selected: "ausgewählt", putBack: (w) => `${w} zurücklegen`,
      verdict: (k) => k === 1 ? ["Unmöglich!", "Ein einziges Wort. Unglaublich."]
        : k === 2 ? ["Unter Par!", "2 Wörter. Besser als das Rätsel selbst."]
        : k === 3 ? ["Perfekt entmischt", "Gelöst mit 3 Wörtern, genau Par."]
        : k === 4 ? ["Entmischt", "4 Wörter, eins über Par."]
        : ["Entmischt", `${k} Wörter. Schaffst du es morgen mit 3?`],
      hints: (k) => ` ${k} ${plural(k, "Tipp", "Tipps")}.`,
      riffled: "Die gemischten Wörter:",
      practicePuzzle: "Übungsrätsel", nextPractice: "Nächste Übung",
      nextDaily: "Um Mitternacht kommt ein neues Tagesrätsel.",
      shareDaily: (d) => `Nr. ${d}`, sharePractice: "(Übung)",
      shareWords: (k, par) => `${k} ${plural(k, "Wort", "Wörter")} (Par ${par})`,
      copied: "In die Zwischenablage kopiert", cantShare: "Teilen ging nicht. Markier den Text, um ihn zu kopieren",
      solved: "Gelöst", atPar: "Par oder besser", streak: "Serie", best: "Beste Serie",
      help: `
        <h2>So wird gespielt</h2>
        <p>Drei Wörter wurden wie ein Kartenstapel <b>gemischt</b>. Jedes Wort hat seine Buchstaben in der richtigen Reihenfolge behalten, aber sie stecken jetzt zwischen denen der anderen.</p>
        %EXAMPLE%
        <ul>
          <li>Tipp Buchstaben <b>von links nach rechts</b> an, um ein Wort zu bilden. Du kannst so viele überspringen, wie du willst.</li>
          <li>Jedes Wort braucht mindestens 3 Buchstaben. Jedes Wort zählt, nicht nur die versteckten.</li>
          <li>Umlaute zählen nicht: A steht auch für Ä, O für Ö und U für Ü. Aus ß wird SS.</li>
          <li>Jeder Buchstabe darf nur einmal benutzt werden. Leer die ganze Reihe, um zu gewinnen.</li>
          <li><b>Weniger Wörter sind besser.</b> Par ist 3. Mit einem langen Wort, das nicht versteckt war, kommst du unter Par.</li>
          <li>Kurze, leichte Wörter können Buchstaben übrig lassen, die nicht mehr passen. Tipp auf × bei einem Wort, um seine Buchstaben zurückzulegen.</li>
        </ul>
        <p>Jeden Tag ein neues Rätsel, auf Deutsch, Englisch, Französisch oder Spanisch. Du kannst auch die Tastatur benutzen.</p>`,
    },
  },
};

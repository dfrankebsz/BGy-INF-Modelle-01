export const CHAPTERS=[
 {id:'einstieg',title:'1 · Zwei Karten, zwei Zwecke',subtitle:'Wie Modelle dieselbe Wirklichkeit unterschiedlich darstellen',intro:'Stellen Sie sich vor, Sie sind in London unterwegs. Sie möchten erst die passende Verbindung finden und anschließend wissen, wie weit zwei Stationen tatsächlich auseinanderliegen. Zwei reale Kartentypen führen zu unterschiedlichen Antworten.',models:['tube','geo'],takeaway:'Ein Modell kann für eine Frage sehr nützlich und für eine andere ungeeignet sein.'},
 {id:'begriff',title:'2 · Was ist ein Modell?',subtitle:'Original, Abstraktion, Zweck und Nutzen',intro:'Ein Modell ist eine <strong>vereinfachte, zweckgerichtete Darstellung eines Originals</strong>. Das Original kann ein realer oder gedachter Gegenstand oder Sachverhalt sein. Modelle helfen bei der <strong>Veranschaulichung, Erklärung, Planung, Analyse und Vorhersage</strong>.',models:['building','org'],takeaway:'Das Modell ist nicht die Wirklichkeit selbst, sondern zeigt ausgewählte Aspekte für eine bestimmte Fragestellung.'},
 {id:'arten',title:'3 · Vier Modellarten erkennen',subtitle:'Gegenständlich, grafisch, mathematisch, informatisch',intro:'<strong>Gegenständliche Modelle</strong> sind körperliche Nachbildungen. <strong>Grafische Modelle</strong> nutzen Bilder oder Diagramme. <strong>Mathematische Modelle</strong> beschreiben Beziehungen mit Gleichungen und Funktionen. <strong>Informatische Modelle</strong> stellen Daten oder Abläufe formal und digital verarbeitbar dar. Die Kategorien können sich überschneiden, zum Beispiel wenn ein informatisches Modell grafisch dargestellt wird.',models:['building','realorg','supply','er'],takeaway:'Die Modellart erkennen Sie nicht nur an der Optik: Prüfen Sie auch die formale Struktur und den Verwendungszweck.'},
 {id:'galerie',title:'4 · Echte Modelle untersuchen',subtitle:'U-Bahn-Netz, Organisation, Projektplan und BPMN',intro:'Analysieren Sie veröffentlichte Beispiele aus der Praxis. Lesen Sie die Modellabbildungen genau: Was ist ausdrücklich dargestellt, was lässt sich nur vermuten und was fehlt?',models:['tube','geo','realorg','ganttReal','bpmnReal'],takeaway:'Auch echte, professionell veröffentlichte Modelle liefern nur die Informationen, für die sie gestaltet wurden.'},
 {id:'eigenschaften',title:'5 · Drei Eigenschaften',subtitle:'Abbildung, Verkürzung und Zweckorientierung',intro:'Das <strong>Abbildungsmerkmal</strong> beschreibt den Bezug zwischen Modell und Original. Das <strong>Verkürzungsmerkmal</strong> bedeutet, dass nur ausgewählte Merkmale dargestellt werden. Das <strong>pragmatische Merkmal</strong> bedeutet: Modelle werden für bestimmte Zwecke und Nutzergruppen entwickelt.',models:['org','bpmn','gantt'],takeaway:'Dass Modelle etwas weglassen, ist häufig beabsichtigt und kein Fehler.'},
 {id:'wirtschaft',title:'6 · Wirtschaftliche Modelle anwenden',subtitle:'Angebot, Nachfrage, Kosten und Projektzeiten',intro:'Verändern Sie die Eingangsgrößen echter Modelltypen und beobachten Sie die Ergebnisse. Wichtig: Die Zahlen sind <strong>didaktisch gewählt</strong> und keine Messwerte eines tatsächlichen Unternehmens oder Marktes.',models:['supply','cost','gantt'],takeaway:'Ein rechnerisch korrektes Modellergebnis kann trotzdem unzutreffend sein, wenn die Annahmen nicht zur Wirklichkeit passen.'},
 {id:'grenzen',title:'7 · Grenzen von Modellen',subtitle:'Unvollständigkeit, Ungenauigkeit, Zweckgebundenheit, Annahmen',intro:'<strong>Unvollständigkeit:</strong> Nicht alle Faktoren werden erfasst. <strong>Ungenauigkeit:</strong> Eingaben oder vereinfachte Zusammenhänge können abweichen. <strong>Zweckgebundenheit:</strong> Nicht jedes Modell eignet sich für jede Frage. <strong>Abhängigkeit von Annahmen:</strong> Ergebnisse gelten nur unter bestimmten Voraussetzungen, zum Beispiel beim idealisierten vollkommenen Markt.',models:['supply','org','gantt'],takeaway:'Bewerten heißt: Nutzen und Grenzen für eine konkrete Fragestellung gegeneinander abwägen.'},
 {id:'beurteilen',title:'8 · Ein Modell auswählen und beurteilen',subtitle:'Praxisfälle mit begründeten Entscheidungen',intro:'Für dieselbe Situation stehen oft mehrere Modelle zur Auswahl. Prüfen Sie zuerst die Fragestellung, wählen Sie dann ein geeignetes Modell und benennen Sie dessen Grenzen.',models:['org','bpmn','er','gantt'],takeaway:'Eine gute Beurteilung erklärt nicht nur, warum ein Modell geeignet ist, sondern auch, welche Fragen damit offenbleiben.'},
 {id:'test',title:'9 · Abschluss-Check',subtitle:'Wichtige Kompetenzen an neuen Beispielen prüfen',intro:'Bearbeiten Sie die Abschlussaufgaben ohne Hilfe. Anschließend können Sie Ihre Einschätzung in der Kompetenzcheckliste festhalten.',models:[],takeaway:'Sie können Modellarten, Merkmale und Grenzen nicht nur wiedergeben, sondern Modelle für konkrete Zwecke beurteilen.'}
];
export const GLOSSARY=[
 ['Original','Realer oder gedachter Gegenstand bzw. Sachverhalt, auf den sich ein Modell bezieht.'],
 ['Modell','Vereinfachte, zweckgerichtete Darstellung ausgewählter Eigenschaften eines Originals.'],
 ['Abstraktion','Gezielte Auswahl und Vereinfachung wichtiger Merkmale.'],
 ['Abbildungsmerkmal','Ein Modell bezieht sich auf ein Original.'],
 ['Verkürzungsmerkmal','Ein Modell lässt bewusst Eigenschaften des Originals weg.'],
 ['Pragmatisches Merkmal','Ein Modell wird für einen Zweck, eine Zielgruppe und eine Anwendung erstellt.'],
 ['Gegenständliches Modell','Körperliche Nachbildung, beispielsweise ein Architekturmodell.'],
 ['Grafisches Modell','Darstellung durch Bilder, Symbole, Karten oder Diagramme.'],
 ['Mathematisches Modell','Beschreibung von Zusammenhängen durch Formeln, Funktionen oder Gleichungen.'],
 ['Informatisches Modell','Formal dargestellte Daten, Strukturen oder Abläufe für informatische Verarbeitung oder Analyse.'],
 ['Gleichgewichtspreis','Preis, bei dem angebotene und nachgefragte Menge in einem idealisierten Modell übereinstimmen.'],
 ['Vollkommener Markt','Idealisiertes Marktmodell mit strengen Annahmen, etwa vollständiger Markttransparenz und homogenen Gütern.'],
 ['Organigramm','Grafisches Modell formaler Aufbauorganisation und Zuständigkeiten.'],
 ['Gantt-Diagramm','Zeitbezogenes Diagramm zur Planung von Aufgaben und deren Dauer.'],
 ['BPMN','Standardisierte Notation zur Darstellung von Geschäftsprozessen.'],
 ['Datenmodell','Formale Beschreibung von Datenstrukturen und ihren Beziehungen.'],
 ['Prognose','Modellgestützte Abschätzung einer möglichen zukünftigen Entwicklung.'],
 ['Modellgrenze','Bereich, in dem ein Modell eine Frage nicht oder nur eingeschränkt zuverlässig beantworten kann.']
];
export const COMPETENCIES=[
 'Ich kann den Modellbegriff definieren und Original und Modell unterscheiden.',
 'Ich kann fünf typische Zwecke von Modellen mit Beispielen erklären.',
 'Ich kann die vier Modellarten erkennen und begründet unterscheiden.',
 'Ich kann das Abbildungs-, Verkürzungs- und pragmatische Merkmal erläutern.',
 'Ich kann reale Karten, Organigramme und Gantt-Pläne sachgerecht lesen.',
 'Ich kann einfache wirtschaftliche Modelle und ihre Ergebnisse interpretieren.',
 'Ich kann die vier Modellgrenzen erklären und Beispiele zuordnen.',
 'Ich kann für einen Praxisfall ein Modell auswählen und seine Grenzen beurteilen.'
];

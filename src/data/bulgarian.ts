import { D, Q, type Subject, type Task, type Brief } from "./types";

const g = (ref: string, title: string, guide: string) => Q(ref, title, guide);
const v = (ref: string, title: string, guide: string) => Q(ref, title, guide, "drill");
const speak = (title: string, guide: string) => v("SPEAK", title, guide);
const day = (n: number, title: string, load: string, tasks: Task[], extra: Brief[] = []) => D(title, load, tasks,
  [["Read aloud", "Read today's examples three times: slowly, in phrase chunks, then at natural pace."], ...extra, ["Night close", "Answer five self-test questions before sleep. Put repeated errors into the revision queue."]],
  n === 1 ? "First night. Skim the files and mark units green, yellow or red before starting." : `Retrieve ${[1, 3, 7].filter(lag => n > lag).map(lag => `Day ${n - lag}`).join(", ")} from memory before rereading.`);

export const bulgarian: Subject = {
  id: "bg", name: "Bulgarian Language", code: "CIPHER", hue: "#cba775",
  tag: "Turn recognition into a conversation.",
  protocol: [
    ["Study files", "A1-1 to A1-16 are the first-year grammar sections. G2-1 to G2-9 are the second-year, IV-semester file. Y1 U1-30 covers Semesters 1-2; Y2 U1-15 covers Semester 3."],
    ["One lesson, one quest", "Related grammar sections and the vocabulary used to practise them share a single completion. Read the vocabulary, use it in the grammar examples, then check the whole lesson once. Speaking and assessment quests remain separate. First exposure is followed by recall at D+1, D+3 and D+7."],
    ["Vocabulary numbering", "The vocabulary file jumps from V to VII. Follow its actual labels. Day 13 supplies the missing internet, bank and courier phrases."],
    ["Buffer rule", "On a difficult day, protect recall and speaking. Move unfinished grammar to Day 6 or Day 13 and keep the red list for repair. Never trade sleep for extra examples."],
  ],
  handoff: [["Semester 4", "Present perfect and passive on Day 14 are recognition-only previews, not Semester 1-3 mock material. Continue outstanding D+1, D+3 and D+7 recalls into the next week."]],
  days: [
    day(1, "Cyrillic and first contact", "Light", [
      v("V I-II", "Cyrillic sounds, greetings and introductions", "Skim the course files and colour-code the syllabus. Sound out Cyrillic, then read the greetings and acquaintance sections aloud in whole phrases: Здравейте. Казвам се ... Приятно ми е."),
      g("A1-10", "СЪМ: present tense and personal pronouns", "Y1 U1-2. Pair аз, ти, той/тя/то, ние, вие, те with съм, си, е, сме, сте, са. Say a short introduction and change its subject. Future and past forms come on Day 10."),
    ]),
    day(2, "Plurals, articles and pronouns", "Heavy", [
      g("A1-1", "Plural and count forms", "Practise regular plurals and the count form of suitable masculine nouns after a numeral. Contrast one object with several in a university setting."),
      g("A1-2", "Definite article", "Add the correct gender and plural endings. Contrast the full and short masculine article in subject and non-subject roles."),
      g("A1-9", "Question, demonstrative and relative pronouns", "Y1 U2-5, U11 and U18. Make questions with кой and какво, point with този/онзи and connect a clause with който."),
      v("V III", "University vocabulary", "Use lecture, exam, library and course vocabulary in complete phrases rather than isolated translations."),
      speak("Introduce yourself", "Give your name, origin and course of study. Ask and answer a follow-up question, using today's pronouns."),
    ]),
    day(3, "Adjectives, comparison and numbers", "Heavy", [
      g("A1-3", "Adjective agreement", "Match gender, number and definiteness. Use your adjective list to describe people and everyday objects."),
      g("A1-4", "Comparatives and superlatives", "Use по- and най- in short comparisons. Contrast the weather on two days."),
      g("A1-16", "Cardinal and ordinal numbers", "Y1 U3, U6, U11, U17; Y2 U2. Say quantities, dates and ordinal numbers aloud."),
      v("V VII", "Time, seasons and weather", "Retrieve days, months and seasons, then pair the appropriate weather adjectives with each. Include the adjective list."),
      speak("Your week and the weather", "Describe your week using a date, a comparison and an agreed adjective in connected speech."),
    ]),
    day(4, "Present tense: conjugations I and II", "Standard", [
      g("A1-11 I-II", "Present tense: -Е and -И", "Y1 U3 and U7. Contrast the endings of the first two conjugations. Actively use the core verbs; recognise the longer lists."),
      v("V IV", "At home", "Read the furniture and home vocabulary, then describe where objects are in your apartment."),
      speak("Your routine and apartment", "Describe a normal day at home, alternating first- and second-conjugation verbs."),
    ]),
    day(5, "Third conjugation and reflexive verbs", "Standard", [
      g("A1-11 III", "Present tense: -АМ and -ЯМ", "Y1 U7. Complete the third conjugation and compare its endings with yesterday's verb groups."),
      g("A1-12", "Reflexive verbs", "Y1 U9. Use се and си correctly in the course examples. Contrast a reflexive form with its non-reflexive partner."),
      v("V VIII", "Food and drinks", "Combine common food and drink names with quantities and polite requests."),
      speak("At the restaurant", "Y1 U12-14. Play both guest and server: greet, order food and a drink, clarify the order and ask for the bill."),
    ]),
    day(6, "Compound predicates and repair", "Light", [
      g("A1-14", "Compound predicate", "Y1 U24-26. Build да + present constructions with искам, мога, трябва, обичам and харесвам."),
      v("RECALL", "Week-one grammar consolidation", "Retrieve the whole first week, repair yellow units, and re-test their troublesome examples. This is the first buffer day."),
      speak("Hobbies and plans", "Describe what you like, want and are able to do. Give one activity you need to do."),
    ]),
    day(7, "Motion, prepositions and the accusative", "Standard", [
      g("A1-13", "Verbs of motion and prepositions", "Y1 U22. Contrast motion towards, into and away from a place. Use the course's motion verbs with в, на, до and от."),
      g("A1-6", "Full and short accusative", "Y1 U11 and U21. Replace a direct object with the appropriate full or short pronoun; rehearse the changes aloud."),
      v("V V", "In the town", "Connect street, square, pharmacy and destination vocabulary into a route."),
      speak("Give directions", "Ask for a destination, describe the route and confirm the final turn using motion verbs."),
    ]),
    day(8, "Dative and pronoun placement", "Standard", [
      g("A1-7", "Full and short dative", "Y1 U11 and U21. Give, show and explain something to a person using dative forms."),
      g("A1-8 / G2-8", "Placement of short pronouns", "Y2 U6. Compare affirmative, negative and question patterns, placing the short pronoun with its verb."),
      v("V IX", "Clothes and accessories", "Practise garments, size, colour, shoes and accessories as phrases for a shop."),
      speak("Shopping dialogue", "Ask a shop assistant to show you an item. Respond about size and colour, using direct and indirect objects."),
    ]),
    day(9, "Possession and the language of pain", "Heavy", [
      g("A1-5 / G2-9", "Short, long and reflexive possessives", "Y1 U18-20; Y2 U3. Compare short and full possessives with си/свой. Make the owner unambiguous in a family description."),
      g("G2-7", "Impersonal pain sentences", "Y1 U21; Y2 U6. Contrast Боли ме главата with Болят ме краката. Ask Какво ти е? and respond naturally."),
      v("BODY", "Body parts and organs", "Connect body terms with singular and plural pain expressions rather than learning a bare list."),
      speak("Family and describing pain", "Introduce two family members, then role-play one person asking where the other feels pain."),
    ]),
    day(10, "Future tense and verbal aspect", "Heavy", [
      g("G2-1 / A1-15", "Future tense", "Y1 U16-17 and U27; Y2 U4-5 and U7. Use ще + present and няма да + present to contrast a plan and a negative intention."),
      g("A1-10 II", "СЪМ in the future and past", "Return to Day 1's present forms. Contrast ще бъда with бях and the corresponding forms for other persons."),
      g("G2-2", "Perfective and imperfective aspect", "Y2 U2-3 and U7. Compare process or repeated activity with a bounded result; choose the appropriate aspect for a future plan."),
      speak("Next week's plans", "Describe next week, then write a short essay using future forms and aspect. Read the essay aloud as connected phrases."),
    ]),
    day(11, "Past simple: the first four groups", "Standard", [
      g("G2-3 I", "Aorist: -АХ, -ИХ, -ЯХ and -ЕХ", "Y2 U11-12. Reproduce the four group tables, checking stems and stress against your grammar file. Actively use a core verb from each group."),
      speak("What you did yesterday", "Tell yesterday's events in sequence, staying in the past. Repeat without reading your first version."),
    ]),
    day(12, "Past simple, aspect and exceptions", "Standard", [
      g("G2-3 II", "Aorist: -УХ, -ОХ and exceptions", "Y2 U12-14. Complete the remaining groups and exceptions. Compare past forms shared by aorist and imperfect in context; review past with aspect, болеше and боляха."),
      speak("Tell a story from your day", "Connect a background situation to completed events. Include a past pain expression where it fits naturally."),
    ]),
    day(13, "Imperatives and medical instructions", "Standard", [
      g("G2-5", "Imperative forms and indirect speech", "Y2 U8-10. Work through all six rules and exceptions in the prescribed file. Compare direct commands with да, нека да and недей. Report an instruction indirectly."),
      v("Y2 U1", "Internet, bank and courier phrases", "Internet: интернет връзка (connection), парола (password), Как да се свържа? (How do I connect?). Bank: банкова сметка (account), превод (transfer), Искам да направя превод. Courier: пратка (parcel), доставка (delivery), Къде е пратката ми? (Where is my parcel?)."),
      speak("A doctor giving instructions", "Play doctor and patient. Give clear commands, then report the instructions in indirect speech."),
    ], [["Buffer", "Use remaining capacity to repair deferred grammar before the final mock."]]),
    day(14, "The consultation and final mock", "Final", [
      speak("Doctor-patient consultation", "Y2 U15. Mix present symptoms, past history and future plans in one conversation, switching roles once."),
      Q("MOCK", "Three-semester mixed mock", "Test Semesters 1-3 without notes: grammar, vocabulary, reading, writing and speaking. Repair the red list. Do not test the two Semester 4 previews as mastered content.", "exam"),
      g("G2-4", "Present perfect: first look", "Semester 4 preview, recognition only. Recognise съм + past active participle and contrast its meaning with a completed past event."),
      g("G2-6", "Passive voice: first look", "Semester 4 preview, recognition only. Identify the affected subject and compare a passive example with its active partner."),
    ]),
  ],
};
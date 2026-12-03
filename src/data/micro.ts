import { D, Q, type Subject, type Task } from "./types";

const theory = (ref: string, title: string, guide: string) => Q(ref, title, guide);
const lab = (n: number, title: string, guide: string) => Q(`P${n}`, title, guide, "lab");
function night(day: number, title: string, tasks: Task[], rehearsal: string, output: string) {
  const recall = [[1, "blank-page recall"], [3, "comparison tables and look-alikes"], [7, "one-page summary and key numbers"]] as const;
  return D(title, [3, 9, 10].includes(day) ? "Heavy" : day === 14 ? "Light" : "Standard", tasks,
    [["Practical rehearsal", rehearsal], ["Output", `Write eight original MCQ stems. ${output}`], ["Night close", "Write today's headings on a blank page. Add errors to your running log and re-test them at the next retrieval."]],
    day === 1 ? "No earlier material. Set up an error log and a blank bacterial master map." : recall.filter(([lag]) => day > lag).map(([lag, type]) => `Day ${day - lag} (D+${lag}): ${type}.`).join(" "));
}

export const micro: Subject = {
  id: "micro", name: "Microbiology", code: "BIOHAZARD", hue: "#78ca96",
  tag: "Build clinical recognition, from the first slide to the final case.",
  protocol: [
    ["Daily order", "Retrieval first. Study new theory and its paired practical in the listed order. Rehearse earlier practicals using course images and recorded results, then complete the output and a short before-sleep brain dump."],
    ["Clubbed theory", "All 58 theory references are covered. Closely related theory forms one quest: the supplied foundational ranges stay together, related organisms are grouped by the day's theme, and each of the 28 practicals remains independently checkable. A bundle is complete only when every listed theory part is finished."],
    ["Organism card", "Use eight headings: identity; antigens and virulence; diseases; clinical specimen and diagnosis; key tests; important look-alikes; interpretation; treatment and prevention in one line."],
    ["Practical rehearsal", "Use your supervised course material: principle, materials, course method, expected report, interpretation and pitfalls. Sketch the supplied slide or result, then interpret a fictional report from memory. These are study objectives, not bench protocols."],
    ["Overflow rule", "Protect retrieval, new practicals and sleep. Cut extra output first, then table polishing, then low-yield detail. Re-test every logged error, rather than repeating the whole day."],
  ],
  handoff: [["Part 2 retrieval", "Part 2 remains 11-25 December. Retain the D+14 and D+28 retrieval obligations from all 14 Part 1 nights; later D+28 reviews extend beyond 25 December."]],
  days: [
    night(1, "Bacterial structure and the first slide", [
      theory("T1-T4", "General microbiology I", "Compare cellular and non-cellular organisms, principles of taxonomy, bacterial shapes and arrangements, and the main parts of a bacterial cell. Build one labelled overview."),
      lab(1, "Unstained microscopy", "Use supplied microscopy recordings to distinguish true movement from Brownian motion. Compare what bright-field, phase contrast and dark-field images reveal. State one limitation of an unstained image."),
      theory("T5", "Cell wall and special structures", "Draw and compare Gram-positive and Gram-negative envelopes. Explain the roles of capsules, surface appendages and endospores; relate structure to staining appearances."),
    ], "None. P1 is introduced today.", "Essay outline: cell walls of Gram-positive and Gram-negative bacteria."),
    night(2, "Growth, staining and genetics", [
      theory("T6-T7", "Nutrition, metabolism and growth", "Explain the phases on a supplied bacterial growth curve. Compare nutritional roles, respiration and fermentation conceptually."),
      lab(2, "Loeffler methylene blue and Gram staining", "On prepared teaching images, identify the stain and describe the appearance of cells. Explain how staining artefacts can mislead interpretation."),
      lab(3, "Ziehl-Neelsen and spore staining", "Compare prepared acid-fast and spore-stained images. Describe the contrast, identify the visible structures and note a lookalike or artefact."),
      theory("T8-T9", "Bacterial genome, variation and gene transfer", "Contrast chromosome and plasmid, mutation and inheritance. Summarise the conceptual differences between transformation, transduction and conjugation."),
    ], "P1 from memory.", "Outline the bacterial growth curve and start the master map."),
    night(3, "Cultivation, identification and antimicrobial targets", [
      theory("T10", "Cultivation and identification of bacteria", "Compare the roles of phenotypic, biochemical and molecular information in a diagnostic report. Discuss controls and the limits of a single finding."),
      lab(4, "Cultivation: media, aerobic and anaerobic methods", "Classify the media categories in your lab guide by purpose. Interpret supplied comparison images and explain why a negative report needs clinical context."),
      lab(5, "Conventional biochemical identification", "Read a provided biochemical result table. Explain what a positive, negative or invalid control means, and distinguish observation from conclusion."),
      lab(6, "Rapid biochemical tests", "Match each rapid-test principle in your course to its clinical question. Interpret prepared results, including an inconclusive report."),
      lab(10, "Disinfection and sterilization", "Distinguish cleaning, disinfection and sterilization. Compare physical and chemical controls, and explain what process indicators can and cannot demonstrate."),
      theory("T11-T12", "Antimicrobial classes and mechanisms", "Map each drug class to cell-wall, protein, nucleic-acid, metabolic or membrane targets. Link selective toxicity to the structure studied on Day 1."),
    ], "P2 and P3.", "Outline peptidoglycan synthesis and antibiotic targets."),
    night(4, "Infection and virulence", [
      theory("T13-T18", "Infection and pathogenicity", "Distinguish colonisation, infection and disease. Explain the roles of host response, virulence factors, toxins and normal microbiota in clinical presentations. Compare exotoxin and endotoxin at a conceptual level."),
    ], "P4, P5, P6 and P10. No new practical.", "Outline bacterial virulence factors and compare exotoxin with endotoxin."),
    night(5, "Immunity I and serology", [
      theory("T19-T20", "Innate immunity and antigens", "Map physical barriers, phagocytes and complement. Distinguish antigen, epitope, immunogen and hapten with a clinical example."),
      lab(7, "Immunological methods and agglutination", "Compare the principles of agglutination, precipitation, ELISA and immunofluorescence. Interpret supplied paired antibody titres and distinguish a result from its clinical significance."),
      theory("T21-T23", "Immunoglobulins and the antibody response", "Diagram antibody structure and compare the five immunoglobulin classes. Explain primary and secondary responses and the limitations of a single antibody result."),
    ], "P1, P2 and P3.", "Outline antibody classes, structure and function."),
    night(6, "Immunity II and hypersensitivity", [
      theory("T24-T29", "Adaptive immunity and immunoprophylaxis", "Compare humoral and cellular responses. Explain hypersensitivity types I-IV, immunodeficiency and the principles of vaccination and passive immunity. Use a four-column hypersensitivity comparison."),
    ], "P7, P4, P5, P6 and P10. No new practical.", "Outline hypersensitivity types I-IV, with a comparison table."),
    night(7, "Susceptibility testing and staphylococci", [
      theory("T30", "Antimicrobial susceptibility and resistance", "Distinguish susceptibility categories and resistance mechanisms in published clinical reports. Relate antibiotic stewardship to empiric versus targeted treatment."),
      lab(8, "Broth dilution: MIC", "Read an instructor-provided dilution result and identify the MIC. Explain the role of the reported controls, distinguish MIC from MBC and use the course's interpretation guide."),
      lab(9, "Disk diffusion", "Interpret zone measurements from a prepared example against the applicable reporting standard. Explain why zone size alone cannot compare different drugs."),
      theory("T31", "Staphylococci", "Compare clinical patterns of S. aureus, S. epidermidis and S. saprophyticus. Use a course case to distinguish infection from colonisation or contamination."),
      lab(11, "Staphylococcal diagnosis", "Interpret a supplied staphylococcal report, including the clinical significance of a coagulase-negative finding. Note what additional patient context is needed."),
      theory("T32", "Streptococci: characteristics and classification", "Organise medically important streptococci by haemolysis and serological classification. Use the framework for tomorrow's clinical comparisons."),
    ], "P7, P2 and P3.", "Outline mechanisms of antibiotic resistance. Tabulate classes by target, spectrum and adverse effect."),
    night(8, "Streptococci and Gram-positive cocci", [
      theory("T33", "S. pyogenes and beta-haemolytic streptococci", "Compare group A and B clinical disease, important sequelae and prevention. Link the nature of the immune response to post-infectious complications."),
      lab(12, "Beta-haemolytic streptococci", "Interpret a course case with an antigen or serology result. Distinguish an acute infection result from evidence of prior exposure."),
      theory("T34", "Streptococcus pneumoniae", "Relate capsule, morphology, typical infections and vaccine protection. Compare pneumococcal disease with the important clinical look-alikes."),
      lab(13, "Pneumococcal diagnosis", "Use a prepared report to distinguish pneumococcus from viridans streptococci. State the diagnostic limitations of the reported finding."),
      theory("T35", "Viridans streptococci and enterococci", "Contrast oral flora, endocarditis, enterococcal urinary infections and clinical resistance patterns. Explain the significance of repeated positive reports."),
      lab(14, "Viridans streptococci and enterococci", "Compare provided diagnostic reports and interpret them in the context of endocarditis. Explain why a single positive result is not the entire diagnosis."),
    ], "P8, P9 and P11.", "Two short outlines: S. aureus and S. pneumoniae. Build the Gram-positive cocci table and complete the clinical flowchart."),
    night(9, "Neisseria, Haemophilus and meningitis agents", [
      theory("T37", "Neisseria meningitidis", "Review meningitis and meningococcal sepsis, carriage, vaccination and public health follow-up. Connect a case presentation to a reference-laboratory report."),
      lab(17, "Meningococcal diagnosis", "Interpret a supplied CSF and molecular diagnostic report. Discuss urgent clinical notification, uncertainty and the role of the accredited laboratory."),
      theory("T36", "Neisseria gonorrhoeae", "Compare localised and disseminated presentations, complications and prevention. Explain the clinical role of nucleic-acid testing."),
      lab(18, "Gonococcal diagnosis", "Interpret a provided NAAT or microscopy result in its clinical context. Compare the limits of the available report types."),
      theory("T50", "Haemophilus influenzae", "Contrast encapsulated and non-typeable disease and the effect of Hib vaccination. Explain key clinical presentations."),
      lab(19, "H. influenzae diagnosis", "Read a teaching case and its diagnostic report. Explain how serotype and vaccination history affect interpretation."),
      theory("T38", "Enterobacteriaceae: general characteristics", "Build a family-level overview of the enteric organisms and their clinical syndromes. Use this map to organise Days 10 and 11."),
    ], "P12, P13 and P14.", "Outline N. meningitidis and compare Neisseria with Haemophilus."),
    night(10, "E. coli, Shigella and Salmonella", [
      theory("T39", "Escherichia coli", "Compare diarrhoeal syndromes, urinary infection and neonatal disease. Distinguish pathotype-specific clinical patterns without assuming every E. coli result is pathogenic."),
      lab(23, "E. coli diagnosis", "Interpret provided urine and enteric case reports. Discuss clinical context, symptoms and the limitations of a numerical result alone."),
      theory("T40", "Shigella", "Review the principal species, dysentery, complications and public health significance. Contrast clinical presentation with other enteric disease."),
      lab(20, "Shigellosis diagnosis", "Interpret a supplied enteric diagnostic report, noting relevant look-alikes, uncertainty and appropriate clinical follow-up."),
      theory("T41", "Salmonella", "Distinguish typhoid, paratyphoid and non-typhoidal enterocolitis. Compare systemic and intestinal disease, carriage and prevention."),
      lab(21, "Typhoid diagnosis", "Compare the evidential weight of provided clinical microbiology and serology reports. Explain the limitations of a single antibody titre."),
      lab(22, "Salmonella enterocolitis", "Interpret a published teaching case of enterocolitis. Compare clinical findings and reports across Salmonella, Shigella and E. coli."),
    ], "P17, P18 and P19.", "Outline Salmonella Typhi. Compare E. coli, Shigella and Salmonella."),
    night(11, "Other enterics and Vibrio", [
      theory("T42", "Klebsiella", "Review respiratory, urinary and invasive clinical presentations. Discuss the implications of a susceptibility report for stewardship."),
      theory("T43", "Proteus and related genera", "Relate urinary tract disease to stone formation. Compare the clinical roles of Proteus, Providencia and Morganella."),
      theory("T44", "Serratia, Enterobacter and opportunistic enterics", "Compare healthcare-associated infections, patient risk factors and interpretation of reported isolates."),
      theory("T45", "Yersinia", "Contrast enteric yersiniosis with plague as clinical and public health entities. Review recognition, prevention and referral to specialist services."),
      theory("T46", "Vibrio cholerae", "Explain watery diarrhoea, dehydration, the importance of rehydration and prevention through safe water and sanitation."),
      lab(24, "Cholera diagnosis", "Interpret a supplied reference-laboratory report alongside a clinical case. Distinguish presumptive from confirmed findings and explain public health notification."),
    ], "P20, P21, P22 and P23.", "Outline V. cholerae and compare Klebsiella, Proteus, Serratia, Yersinia and Vibrio."),
    night(12, "Pseudomonas, anthrax and diphtheria", [
      theory("T49", "Pseudomonas aeruginosa", "Review opportunistic infection in burns, respiratory disease and healthcare settings. Distinguish clinical infection from colonisation."),
      lab(25, "P. aeruginosa diagnosis", "Interpret a supplied report in two different clinical contexts. Explain why a reported organism does not, by itself, establish disease."),
      theory("T60", "Bacillus anthracis and B. cereus", "Compare clinical syndromes of anthrax and foodborne B. cereus disease. Review prevention, recognition and the need for specialist public health assessment."),
      lab(15, "Anthrax", "Use an instructor-provided case and reference-laboratory report. Explain the difference between suspicion and confirmation, biosafety responsibilities and the notification pathway. This objective requires no organism handling."),
      theory("T55", "Corynebacterium diphtheriae", "Review respiratory and cutaneous disease, complications, immunity and vaccination. Relate clinical urgency to the limits of waiting for confirmation."),
      lab(16, "Diphtheria", "Interpret a provided report and explain the distinction between organism identification and confirmation of toxigenic disease. Review referral and public health follow-up."),
    ], "P24, plus P20-P23 in one comparison table.", "Outline C. diphtheriae. Compare B. anthracis, B. cereus, C. diphtheriae and diphtheroids."),
    night(13, "Clostridia and tuberculosis", [
      theory("T61", "C. perfringens and gas gangrene", "Compare soft-tissue and foodborne clinical syndromes. Explain the significance of rapidly progressive soft-tissue disease."),
      lab(26, "C. perfringens diagnosis", "Read an instructor-provided case and report. State which findings support the clinical diagnosis and which are insufficient alone."),
      theory("T62", "Clostridium tetani", "Relate disinhibition to spastic paralysis. Review the clinical diagnosis, vaccination and prevention of neonatal tetanus."),
      theory("T63", "C. botulinum and C. difficile", "Compare the clinical picture of botulism with tetanus. Separately, relate antibiotic exposure to C. difficile colitis and distinguish colonisation from symptomatic disease."),
      theory("T57", "Mycobacterium tuberculosis", "Compare primary, reactivation, disseminated and extrapulmonary TB. Review host response, screening versus diagnosis, treatment principles and prevention."),
      lab(27, "Tuberculosis", "Interpret supplied smear, molecular and immune-test reports. Explain why a negative smear does not exclude TB and why latent infection tests alone do not diagnose active disease."),
    ], "P25, P15, P16 and P24.", "Outline M. tuberculosis and compare the clostridial species."),
    night(14, "Mycobacteria, fungi and the practical sweep", [
      theory("T58", "Mycobacterium leprae", "Compare tuberculoid and lepromatous disease, host response, skin and nerve findings, disability prevention and treatment principles."),
      theory("T59", "Nontuberculous mycobacteria", "Organise the major groups and patient risk factors. Explain how clinical interpretation differs from tuberculosis."),
      theory("T70", "Medical mycology", "Compare yeasts, moulds and dimorphic fungi, then classify superficial, cutaneous and subcutaneous disease by affected tissue."),
      theory("T71", "Opportunistic fungi", "Compare Candida, Aspergillus, Cryptococcus and Pneumocystis by risk factors, clinical findings and the interpretation of published diagnostic reports."),
      lab(28, "Candida", "Compare prepared teaching images and reports. Explain how the meaning of a Candida finding changes with the specimen site and the patient's clinical context."),
    ], "Revisit P26, P27, P15 and P16. Then give the title and one key interpretation for all 28 practicals; log anything you could not recall.", "Two short outlines: fungal infections and Candida. Finish the mycobacteria and fungi tables; update the master map."),
  ],
};
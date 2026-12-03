import { D, Q, type Brief, type Subject, type Task } from "./types";

const q = (n: number, title: string, guide: string) => Q(String(n), title, guide);
let slideNo = 0;
const s = (title: string, guide: string) => Q(String(++slideNo), title, guide, "slide");
const exam = (n: number, guide: string) => Q(`MIX ${n}`, `Mixed test ${n}`, guide, "exam");
const day = (n: number, title: string, units: number, tasks: Task[], recall: string, draw: string, brief: Brief[] = []) => D(title,
  [11, 14].includes(n) ? "Light" : [2, 3, 9, 10].includes(n) ? "Heavy" : "Standard", tasks,
  [["Load", `${units} content units. Theory = 2 units; slide = 1. Units describe workload, not additional quests.`], ["Draw from memory", draw], ...brief], recall, [8, 11, 14].includes(n));

export const organs: Subject = {
  id: "organs", name: "Organs & Histology", code: "THE ENGINE", hue: "#d88787",
  tag: "Feed. Breathe. Pump. Structure in service of function.",
  protocol: [
    ["Internal Organs and Histology", "Begin with closed-book recall, then gross anatomy, embryology, vessels and nerves, slides, blind diagrams and revision queue. Use 2-2.75 hours only as a planning estimate. Protect sleep; if needed, move only the drawing step."],
    ["Slide standard", "All 31 slides are retained. Related comparison sets share one quest on the set's final study day: study every included slide, name its stain and diagnosis, give three features, one electron microscopy finding and a distinction from a lookalike. Earlier days retain their other quests; the comparison check is not due until all its slides have been introduced."],
    ["Stain key", "H&E: blue-purple nuclei, pink cytoplasm and collagen. Azan: collagen blue, nuclei red and muscle red-pink. Van Gieson: collagen red-pink, muscle/cytoplasm yellow, dark nuclei. Mucicarmine: mucus pink-red against a pale background."],
    ["Mixed tests", "Days 8, 11 and 14 replace that day's recall, rather than adding a second review quota. Day 14 uses all 31 slides; results below 85% enter the revision queue."],
  ],
  handoff: [
    ["Unchanged Part 2 dates", "11-25 December. Combined day numbers are 15-29: teaching 15-25 (11-21 December), consolidation 26-29 (22-25 December), final rehearsal Day 29."],
    ["Revised cross-references", "Cloaca: Day 7. Thyroglossal duct: Day 2. Cricothyroid: Day 11. Dorsal mesogastrium: Day 4. Pancreatic buds: Day 9. Ileum/appendix: Days 6-7. Mixed Test 4 draws on Days 6 and 9."],
    ["11-17 December recall pairs", "11 Dec: 1 and 14; 12 Dec: 2 and 13; 13 Dec: 3 and 12; 14 Dec: 4 and 11; 15 Dec: 5 and 10; 16 Dec: 6 and 9 in Mixed Test 4; 17 Dec: 7 and 8. Each pair includes its slides, an embryology reconstruction and vessel map."],
    ["18-25 December", "18: digestive vascular map and portal system. 19: weakest slides. 20: weakest theory, embryology and vessels. 21: ten random Part 1 slides in Mixed Test 5. 22-25: full consolidation."],
  ],
  days: [
    day(1, "Oral cavity and tongue", 5, [
      q(46, "Oral cavity, hard and soft palate", "Identify stomodeum, pharyngeal arches, primary/secondary palates and incisive foramen. Relate cleft lip and palate to development. Trace facial, lingual and greater palatine arteries and submental, submandibular and deep cervical drainage."),
      q(47, "Tongue", "Trace lateral lingual swellings and tuberculum impar, posterior pharyngeal contribution and occipital somites. Compare lingual/IX sensation, chorda tympani/IX taste and XII motor supply, except palatoglossus via X. Relate anatomy to ankyloglossia."),
      s("Lip: H&E", "Compare skin with hair and adnexal glands, vermilion with thin keratin and tall papillae, and oral mucosa with nonkeratinised epithelium and minor mixed glands. Identify the orbicularis oris core. EM: keratohyalin granules, tonofilaments and desmosomes."),
    ], "No earlier material. Create the revision queue, slide flashcard template and stain-key flashcard.", "Sagittal lip and an inferior view of the palate with its nerves."),
    day(2, "Tonsils and pharynx", 6, [
      q(48, "Isthmus faucium and tonsils", "Identify palatoglossal/palatopharyngeal arches and Waldeyer ring. Trace facial tonsillar, ascending palatine and ascending pharyngeal supply, paratonsillar vein and jugulodigastric node. State IX and lesser palatine innervation."),
      q(50, "Pharynx", "Compare naso-, oro- and laryngopharynx. Identify constrictors, longitudinal muscles, Killian triangle and piriform recesses; explain swallowing. Stylopharyngeus is IX, other pharyngeal muscles mainly X. Contrast respiratory and stratified squamous linings."),
      s("Tongue: H&E", "Identify filiform papillae without taste buds, fungiform with apical buds, circumvallate with lateral buds and von Ebner ducts, and rudimentary foliate papillae. Find skeletal muscle in three planes. EM: receptor, supporting and basal cells at the taste pore."),
      s("Palatine tonsil: H&E", "Find nonkeratinised stratified squamous epithelium, deep crypts, lymphoid follicles, germinal centres and partial capsule. Explain lymphocyte infiltration of the crypt lining and absence of afferent lymphatics."),
    ], "Day 1.", "Tongue papillae and innervation, Waldeyer ring, and pharyngeal muscles from behind.", [["Embryology", "Pouch 1: middle ear and auditory tube; 2: tonsil epithelium; 3: thymus and inferior parathyroid; 4: superior parathyroid. Relate anomalies to branchial cyst/fistula, thyroglossal cyst and lingual thyroid."]]),
    day(3, "Salivary glands and oesophagus", 7, [
      q(49, "Principal salivary glands", "Trace Stensen duct to the upper second molar, Wharton duct to the sublingual caruncle and the many small sublingual ducts. Trace IX, lesser petrosal, otic and auriculotemporal to parotid; chorda tympani, lingual and submandibular ganglion to the other glands. Review epithelial buds, aplasia and arterial supply."),
      q(51, "Oesophagus", "Locate cricoid, aortic/bronchial and diaphragmatic constrictions. Trace inferior thyroid, thoracic aortic and left gastric supply and the lower portal-systemic link. Map vagal, recurrent laryngeal and sympathetic innervation and regional nodes. Review tracheo-oesophageal separation, atresia and fistula; the slide is tomorrow."),
      s("Parotid: H&E", "Identify predominantly serous acini, abundant adipose tissue and striated ducts. EM: zymogen granules and rough ER; duct basal infoldings contain mitochondria."),
      s("Submandibular gland: H&E", "Identify mixed, mostly serous acini and serous demilunes. Compare the relative proportion of pale mucous cells with the other two glands."),
      s("Sublingual gland: H&E", "Find mixed, mostly mucous acini, pale foamy cytoplasm and fewer striated ducts. EM: mucin droplets and flattened basal nuclei. Recognise myoepithelial cells and IgA-producing plasma cells."),
    ], "Day 2, plus the weakest Day 1 items.", "Acinus and duct system, parasympathetic pathways and oesophageal constrictions."),
    day(4, "Stomach and epithelial transitions", 5, [
      q(52, "Stomach", "Identify cardia, fundus, body, antrum and pylorus. Explain rotation, anterior left vagus and formation of the greater omentum/lesser sac. Trace both gastric, gastro-omental and short gastric vessels, vagal trunks, celiac plexus and lymph. Relate pyloric stenosis and posterior ulcer to anatomy."),
      s("Oesophagus: H&E", "Identify nonkeratinised stratified squamous epithelium, muscularis mucosae, submucosal mucous glands and skeletal-to-mixed-to-smooth muscularis externa."),
      s("Stomach fundus: H&E", "Identify shallow pits, fundic glands, eosinophilic parietal cells, basophilic chief cells, mucous neck and enteroendocrine cells. EM: parietal canaliculi, tubulovesicles and mitochondria; chief-cell zymogen granules."),
      s("Stomach pylorus: H&E", "Compare deep pits, coiled mucous glands, G cells and thick circular sphincter with the shallow pits and distinctive fundic gland cells. Identify the epithelial transition from oesophagus to stomach."),
    ], "Days 3 and 1.", "Oesophageal wall at three levels, fundic versus pyloric gland and stomach arteries."),
    day(5, "Duodenum and small intestine", 5, [
      q(53, "Duodenum", "Place four parts, ligament of Treitz, papillae, ampulla and sphincter of Oddi. Relate foregut-midgut boundary to the major papilla and the pancreaticoduodenal arcades to celiac/SMA supply. Explain retroperitoneal fixation, double-bubble atresia, annular pancreas and the posterior ulcer relationship."),
      q(54, "Small intestine", "Compare jejunum and ileum by folds, vasa recta, arcades and Peyer patches. Trace SMA/SMV, mesenteric root, lymph and vagal/sympathetic supply. Explain physiological herniation and 270-degree counterclockwise rotation, Meckel diverticulum, omphalocele, malrotation and volvulus."),
      s("Duodenum: H&E", "Identify villi, crypts, goblet cells and diagnostic submucosal Brunner glands. EM: microvilli, glycocalyx, tight junctions and Paneth-cell secretory granules. Compare with oesophagus, fundus and pylorus."),
    ], "Days 4 and 2.", "Duodenal papilla and arterial arcades, jejunum against ileum, and three stages of gut rotation."),
    day(6, "Large intestine and intestinal slides", 5, [
      q(55, "Caecum, appendix and colon", "Differentiate midgut and hindgut territories. Identify taeniae, haustra, appendices epiploicae, ileocaecal valve, appendix positions and McBurney point. Map SMA/IMA branches, marginal artery and splenic-flexure watershed. Explain vagal versus pelvic splanchnic innervation, caecal descent and Hirschsprung disease."),
      s("Small intestine: H&E", "Identify plicae, villi with central lacteals, crypts and goblet cells. Find ileal Peyer patches and distinguish from duodenum by absence of Brunner glands. EM: brush border and M-cell microfolds."),
      s("Small intestine: mucicarmine", "Identify pink-red mucin in goblet cells and compare density along the intestine. Explain the stain's purpose relative to H&E."),
      s("Large intestine: H&E", "Identify abundant straight crypts, numerous goblet cells and no villi. Compare colonocyte microvilli and goblet-cell mucin granules with small intestinal epithelium."),
    ], "Days 5 and 3.", "A villus and crypt with blood and lymph. Start the digestive vascular map: aorta, celiac, SMA, IMA and their territories."),
    day(7, "Rectum, liver and portal connections", 5, [
      q(56, "Rectum", "Describe curvatures, Houston valves, peritoneal relations and the pectinate line. Trace superior, middle and inferior rectal arteries and portal/systemic venous drainage. Relate innervation to inferior hypogastric plexus and pelvic splanchnics. Review cloacal division and fistulas."),
      q(57, "Liver", "Identify lobes, ligaments, porta hepatis and Couinaud segments. Explain dual inflow (approximately 75% portal, 25% arterial) and hepatic veins to IVC. Connect hepatic diverticulum/septum transversum to development. Learn classic lobule, triad and sinusoids before tomorrow's slides."),
      s("Appendix: H&E", "Recognise abundant lymphoid follicles, narrow irregular lumen, sparse crypts, no villi and continuous outer longitudinal muscle. Compare with yesterday's colon. Relate enteroendocrine cells to appendiceal neuroendocrine tumours."),
    ], "Days 6 and 4.", "Finish the digestive vascular map with portal-caval anastomoses; draw a liver lobule."),
    day(8, "Biliary tree and liver stains", 5, [
      q(58, "Biliary ducts and gall bladder", "Trace right/left hepatic ducts, common hepatic, cystic and common bile duct to the ampulla. Identify spiral valve, Hartmann pouch, Calot triangle and cystic artery. Link referred shoulder pain, Murphy sign and biliary anomalies to the anatomy."),
      s("Liver: H&E", "Identify central vein, hepatocyte plates, sinusoids, portal triad, Kupffer cells and binucleate hepatocytes. EM: fenestrated endothelium, space of Disse, Ito cells and tight-junction-sealed canaliculi."),
      s("Liver: Azan", "Identify blue collagen in capsule, portal tracts and vessel walls. Compare these structures directly with the H&E and Van Gieson sections."),
      s("Liver: Van Gieson", "Identify red-pink collagen in capsule and portal tracts. Distinguish the stain from Azan by examining equivalent fields."),
      exam(1, "Ten random slides from Days 1-7: stain, diagnosis and three features. Reconstruct the digestive vascular map on a blank page. This replaces recall."),
    ], "Mixed test 1 replaces ordinary recall.", "Extrahepatic biliary tree with Calot triangle. The gall bladder slide follows tomorrow."),
    day(9, "Exocrine pancreas and peritoneum", 6, [
      q(59, "Exocrine pancreas", "Trace ventral/dorsal buds, main and accessory ducts. Relate annular pancreas, divisum and ectopic tissue to development. Orient head, uncinate process, neck, body and tail with splenic and mesenteric vessels. Explain pancreaticoduodenal/splenic supply and painless jaundice with head masses."),
      q(60, "Peritoneum", "Distinguish parietal and visceral layers, greater and lesser sacs, epiploic foramen, omenta, mesenteries and dependent pouches. Compare intra- and retroperitoneal organs, secondary fixation and parietal/visceral pain."),
      s("Gall bladder: H&E", "Identify tall folds, columnar microvilli, no muscularis mucosae or submucosa, and Rokitansky-Aschoff sinuses. EM: microvilli, interdigitations and mitochondria relate to absorption."),
      s("Pancreas: H&E", "Find serous acini, centroacinar cells, no striated ducts and pale islets. Compare with all three salivary glands. EM: apical zymogen, basal rough ER and prominent Golgi; relate ductal cells to bicarbonate secretion."),
    ], "Days 8, 6 and 3.", "Pancreatic ducts and midsagittal peritoneal reflections."),
    day(10, "Respiratory development, nose and larynx", 7, [
      q(61, "Respiratory system: review and growth", "Trace laryngotracheal groove and lung bud. Compare pseudoglandular (5-17 weeks), canalicular (16-26), terminal sac (about 26 weeks to birth) and alveolar stages. Relate surfactant development to prematurity. Distinguish conducting/respiratory portions and pulmonary/bronchial circulations."),
      q(62, "Nose, nasal cavity and paranasal sinuses", "Map placodes, pits and choanae, septum, conchae, meatuses and sinus drainage. Identify Kiesselbach plexus, sphenopalatine/ethmoidal/palatine supply, I for smell, V1/V2 for sensation and pterygopalatine parasympathetics. Explain choanal atresia."),
      q(63, "Laryngeal skeleton and structure", "Name thyroid, cricoid, arytenoid, corniculate, cuneiform and epiglottic cartilages. Contrast hyaline and elastic components. Identify thyrohyoid, cricothyroid and quadrangular membranes and joints. Link development to arches 4 and 6 and laryngeal web."),
      s("Lateral nasal wall: H&E", "Identify ciliated respiratory epithelium, goblet cells, seromucous glands and venous plexuses. Contrast olfactory epithelium with Bowman glands and no goblet cells. EM: motile 9+2 cilia versus largely nonmotile olfactory cilia."),
    ], "Days 9, 7 and 4.", "Lateral nasal wall, laryngeal cartilages and a lung-development timeline."),
    day(11, "Laryngeal muscles and cavity", 4, [
      q(64, "Laryngeal muscles and cavity", "Locate vestibule, ventricle, infraglottis, true/false folds and rima glottidis. Cricothyroid uses external laryngeal nerve; posterior cricoarytenoid is the only abductor. Compare superior and recurrent laryngeal sensory territories, arterial supply and postoperative hoarseness. Review recanalisation and stenosis."),
      s("Epiglottis: H&E", "Find elastic cartilage and the transition from stratified squamous to respiratory epithelium. Identify lingual versus laryngeal surfaces."),
      s("Larynx: H&E", "False fold: respiratory epithelium and glands. True fold: stratified squamous epithelium, vocal ligament and vocalis. Find the ventricle. EM: desmosomes and microridges; locate Reinke space."),
      exam(2, "Identify all 19 digestive slides within 60 seconds each. Rebuild the digestive vascular map and one foregut embryology reconstruction. This replaces recall."),
    ], "Mixed test 2 replaces ordinary recall.", "Laryngeal muscles with their nerves and a coronal section of the larynx."),
    day(12, "Trachea, bronchi and lungs", 5, [
      q(65, "Trachea and bronchi", "Identify 16-20 cartilaginous rings, trachealis, T4/T5 bifurcation and carina. Explain why the right main bronchus is a common aspiration route. Review bronchial arteries, vagal/sympathetic supply, branching, stenosis and tracheo-oesophageal fistula."),
      q(66, "Lungs", "Orient apex, base, surfaces, hilum and root, fissures, three right lobes and two left with lingula. Compare bronchopulmonary segments, pulmonary/bronchial blood supply, plexus and hilar-to-bronchomediastinal lymph. Link diaphragmatic hernia to hypoplasia."),
      s("Trachea: H&E", "Identify ciliated pseudostratified epithelium, goblet cells, thick basement membrane, seromucous glands, C-shaped hyaline cartilage and trachealis. Distinguish from larynx by airway wall architecture and lack of vocalis."),
    ], "Days 11, 10 and 8.", "Bronchial tree with segments, lung surfaces and structures at the hilum."),
    day(13, "Pleura and adult-fetal lung comparison", 6, [
      q(67, "Pleura and pleural cavity", "Identify parietal parts, visceral pleura, recesses and surface markings. Compare pain sensitivity and relate pleural anatomy to pneumothorax and effusion. Use Day 10's developmental stages to date fetal slides; link surfactant deficiency with neonatal respiratory distress."),
      s("Lung: H&E", "Distinguish bronchus with cartilage and glands, bronchiole without them, club cells, terminal/respiratory bronchioles, ducts, sacs and alveoli. Identify type I/II pneumocytes and macrophages. EM: blood-air barrier and lamellar bodies."),
      s("Lung: Azan", "A quick comparison: trace blue collagen in pleura, alveolar septa and bronchial walls. Compare with adult lung H&E."),
      s("Fetal lung: H&E", "Recognise gland-like cuboidal tubes in thick mesenchyme versus later thin-walled saccules. Relate the appearance to developmental stage, rather than simply naming fetal lung."),
      s("Fetal lung: Azan", "A quick comparison: identify blue mesenchymal collagen and describe its distribution as saccules mature. Contrast the adult Azan slide."),
    ], "Days 12, 10 and 6.", "The respiratory progression from trachea to alveolus with epithelium at each level, plus pleural recesses.", [["Load note", "The two familiar Azan comparisons are approximately ten minutes each. Link pulmonary circulation to tomorrow's heart."]]),
    day(14, "Cardiovascular slides and final mixed test", 4, [
      s("Heart: H&E", "Identify endocardium, branching myocardium with central nuclei and intercalated discs, and epicardium. Connect heart tube, foramen ovale and ductus arteriosus to fetal circulation and congenital shunts."),
      s("Cardiac conducting tissue: H&E", "Identify larger, pale, glycogen-rich subendocardial Purkinje fibres. Contrast with ordinary myocardium and small pale nodal cells. EM: fascia adherens, desmosomes, gap junctions and T-tubules at Z-lines."),
      s("Aorta: H&E", "Identify numerous fenestrated elastic lamellae within the thick media of an elastic artery. Contrast the muscular artery's media."),
      s("Artery and vein: H&E", "Compare muscular media and prominent internal elastic lamina in artery with larger lumen, thinner wall and relatively thick adventitia in vein. Review endothelial Weibel-Palade bodies."),
      exam(3, "All 31 slides in random order, 60 seconds each. Reproduce respiratory progression, digestive vascular map and two embryological reconstructions. Put every result below 85% in the revision queue for Part 2."),
    ], "Mixed test 3 replaces ordinary recall. No new theory topic.", "Part 1 vascular map: aorta, celiac, SMA, IMA, portal system and bronchial/pulmonary circuits."),
  ],
};
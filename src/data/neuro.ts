import { D, Q, type Subject } from "./types";

const A = (n: number, title: string, guide: string) => Q(String(n), title, guide, "theory", "A");
const B = (n: number, title: string, guide: string) => Q(String(n), title, guide, "theory", "B");
const pin = (title: string, guide: string) => Q("PIN", title, guide, "practical");
const slide = (n: number, title: string, guide: string) => Q(`S${n}`, title, `${guide} Name the stain and five structures, give a three-sentence description, then distinguish its closest lookalike.`, "slide");

export const neuro: Subject = {
  id: "neuro", name: "Neuroanatomy", code: "THE GRID", hue: "#78baff",
  tag: "Map the nervous system, one pathway at a time.",
  protocol: [
    ["Three gates, one quest", "Related topics in the same cluster form one quest. Pass the three gates across every included topic: recall at least 80% of the key points, reproduce the required diagrams, and explain each topic in sequence. The gates do not earn separate XP; practicals and slide sets remain separate quests."],
    ["Traffic-light review", "All three gates passed: green. One failed: amber. Two or more failed: red. Amber and red topics appear in the following night's recall queue until re-tested successfully."],
    ["Daily order", "Begin with 15-20 minutes of cumulative recall. Finish Cluster A before Cluster B. If a dense day overruns, carry unfinished Cluster B into the next recall; never skip the gates."],
    ["Specimens and slides", "Cover all labels on a course image, model or supervised specimen. For a slide: state the stain, name five structures, write three sentences and distinguish a lookalike."],
    ["Essay structure", "CNS: definition and position, gross structure, microscopic architecture, connections and function, blood supply, clinical correlation. Nerves: nuclei, exit, course, branches, territory, lesion."],
    ["Course verification", "Check Brodmann areas, Rexed groupings, slide 3 and silver-stain targets, the prescribed skin receptors, peroneal/fibular terminology and sacral segment levels in your course text."],
  ],
  handoff: [
    ["11-25 December", "Part 2 is unchanged. On 11 December, use the Day 14 mini-mock shaky list, then revisit Days 14 and 13. Elite revision remains 21-25 December."],
    ["Old to revised day references", "1 to 1; 2 to 2; 3 to 2-3; 4 to 3-4; 5 to 4-5; 6 to 5; 7 to 6; 8 to 7; 9 to 8; 10 to 9; 11 to 10; 12 to 11; 13 to 12; 14 to 13; 15 to 14. The old Day 16 revision is now the Day 14 mini-mock and Part 2 elite revision."],
  ],
  days: [
    D("The container", "Standard", [
      A(122, "Organisation and development of the nervous system", "Distinguish CNS from PNS and somatic from autonomic organisation. Trace neural tube, three primary vesicles, five secondary vesicles and adult derivatives. Relate ventricles to the neural tube cavity. Contrast grey and white matter and summarise phylogenesis in a paragraph. Glia return on Day 3, neuron types on Day 9."),
      B(149, "Meninges", "Identify periosteal and meningeal dura, falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae and cavum trigeminale. Compare arachnoid, granulations and pia, then define the epidural, subdural and subarachnoid spaces."),
      B(150, "CSF circulation and cerebral cisterns", "Draw the route from choroid plexuses in the lateral ventricles through interventricular foramina, third ventricle, aqueduct, fourth ventricle and its apertures to the subarachnoid space. Finish at arachnoid granulations and the superior sagittal sinus. Place the cerebral cisterns on the drawing."),
      pin("Cranial fossae, foramina and dural folds", "Identify three fossae. Recreate this table: cribriform plate I; optic canal II and ophthalmic artery; superior orbital fissure III, IV, V1, VI; rotundum V2; ovale V3; spinosum middle meningeal artery; internal acoustic meatus VII and VIII; jugular IX-XI; hypoglossal canal XII; foramen magnum medulla, vertebral arteries and spinal roots of XI. Point to the folds and cisterns on the macro preparation."),
    ], [["Output", "A blind CSF circuit and a blank-then-filled foramen table. Recite all 12 cranial nerve exits, then identify each fossa and dural fold without labels."], ["Clinical links", "Epidural versus subdural haematoma, tentorial herniation and the anatomical basis of lumbar puncture."]], "No earlier material. Set up your recall queue."),
    D("Blood supply and cortical surface", "Standard", [
      A(151, "Cerebral and cerebellar arteries", "Trace ICA branches: ophthalmic, posterior communicating, anterior choroidal, ACA and MCA. Follow the vertebral-basilar system, PICA, AICA, SCA and PCA. Reconstruct the circle of Willis and locate lenticulostriate branches."),
      A(152, "Dural venous sinuses and cerebral veins", "Follow superficial and deep drainage to the internal cerebral veins, great cerebral vein, dural sinuses and jugular foramen. In the cavernous sinus, III, IV, V1 and V2 occupy the lateral wall; VI and the ICA travel within the sinus."),
      B(135, "Telencephalon: sulci and gyri", "Locate central, lateral, parieto-occipital, calcarine, cingulate and collateral sulci. Identify gyri of each lobe, opercula and insula on lateral, medial and inferior views. Shade ACA, MCA and PCA territories directly on these gyri."),
      pin("Basal vessels and cortical landmarks", "On the basal preparation, follow vertebrals to basilar, ICA and the arterial circle. Name the neighbouring cranial nerve at each vessel. Identify the opercula and underlying insula and label all three cortical surfaces."),
    ], [["Output", "Draw the arterial circle and lateral and medial cortex with territories from memory."], ["Essay ladder", "Five-minute outline: 149 Meninges and 150 CSF circulation."], ["Clinical links", "Posterior communicating artery aneurysm and III palsy, MCA stroke, cavernous sinus thrombosis."]], "Day 1: the CSF circuit, skull exits and dural folds."),
    D("Cortex, microscopy and corpus callosum", "Standard", [
      A(137, "Cortical function and cerebral asymmetry", "Map Brodmann areas 4, 6, 8, 3-1-2, 5/7, 17, 18/19, 41/42, 44/45, 22 and 39/40. Relate each to a gyrus and function; explain hemispheric dominance."),
      A(136, "Microscopic structure of cerebral cortex", "Draw six cortical layers and their cell types. Compare granular and agranular cortex, radial fibres and bands of Baillarger. Complete the glia deferred from 122: astrocytes, oligodendrocytes, microglia and ependyma."),
      slide(1, "Cerebrum: H&E", "Identify the cortical layers and pyramidal neurons."),
      slide(2, "Cerebrum: silver stain", "Identify pyramidal cells, dendrites and neurofibrils; confirm your laboratory's AgNO3 preparation."),
      slide(3, "Cerebrum: gold sublimate", "Locate astrocytes and verify the target against the laboratory guide."),
      B(141, "Corpus callosum, commissures and fornix", "Identify rostrum, genu, trunk and splenium; indusium griseum and longitudinal striae. Trace anterior and posterior commissures, columns, body and crura of the fornix and septum pellucidum."),
      pin("Callosal surface and fornix", "Use the macro cerebrum preparation to identify indusium and striae, then name all parts of the callosum and the fornix on the exposed specimen."),
    ], [["Output", "Cortical-layer diagram, Brodmann map and the fornix C-loop. The outline on 141 is written tomorrow."]], "Day 2: arterial territories on named gyri."),
    D("Lateral ventricle, limbic system and basal nuclei", "Standard", [
      A(142, "Lateral ventricle", "Identify anterior horn, body, collateral trigone, posterior horn with calcar avis, and inferior horn. Locate choroid plexus, interventricular foramen, pes hippocampi, dentate gyrus and gyrus fasciolaris."),
      A(140, "Rhinencephalon and limbic system", "Trace olfactory bulb, tract, trigone, anterior perforated substance, piriform lobe, paraterminal gyrus and subcallosal area. Connect hippocampal formation, amygdala and septal area. Draw the Papez circuit and place the parahippocampal and occipitotemporal gyri."),
      B(139, "Basal nuclei of the telencephalon", "Identify caudate head, body and tail, putamen, globus pallidus, claustrum and amygdala. Distinguish striatum from lentiform nucleus. Relate caudate head to the anterior horn and tail to the inferior horn."),
      pin("Ventricular neighbours and horizontal sections", "On the opened lateral ventricles, identify horns and their neighbours. On the horizontal sections, distinguish caudate, putamen, pallidum, claustrum and capsules."),
    ], [["Output", "Label each ventricular part and its neighbours. Reproduce the Papez circuit without notes."], ["Essay ladder", "Outline 141: corpus callosum, commissures and fornix."], ["Clinical links", "Transcallosal approach, temporal lobectomy and memory loss after fornix injury."]], "Days 3 and 1."),
    D("Internal capsule and diencephalon", "Heavy", [
      A(138, "White-matter fibres and internal capsule", "Contrast association, commissural and projection fibres. Place frontopontine and anterior thalamic fibres in the anterior limb, corticonuclear fibres in the genu, and corticospinal and sensory thalamocortical fibres in the posterior limb. Optic radiation is retrolenticular; auditory radiation sublenticular. Link supply to lenticulostriate and anterior choroidal arteries."),
      A(132, "Thalamus, epithalamus and metathalamus", "Build a nucleus/input/output/cortical-target table for VPL, VPM, VA/VL, pulvinar and anterior group. Identify epithalamic structures and both geniculate bodies."),
      B(133, "Subthalamus and hypothalamus", "Place the subthalamic nucleus, zona incerta, hypothalamic nuclei and infundibulum. Explain connections to the pituitary."),
      B(134, "Third ventricle", "Name the walls and recesses, interthalamic adhesion, hypothalamic sulcus, lamina terminalis and tela choroidea. Relate each landmark to the surrounding diencephalon."),
      pin("Fibre systems, capsule and third ventricle", "Trace arcuate and longitudinal fasciculi, uncinate, cingulum and optic radiation on the hemisphere. Identify the capsule limbs on a horizontal section and the boundaries of the third ventricle."),
    ], [["Output", "Draw the capsule as a V with its genu facing medially. Place every tract and reconstruct the thalamic nuclei table."], ["Clinical links", "Posterior-limb lacunar infarct, colloid cyst and pituitary masses near the optic chiasm."]], "Days 4 and 2."),
    D("Brainstem", "Standard", [
      A(131, "Midbrain", "Draw tectum, tegmentum and crus cerebri. Locate red nucleus, substantia nigra, oculomotor and trochlear nuclei; explain the dorsal exit of IV."),
      A(127, "Pons", "Separate basilar pons, including pontine nuclei and corticospinal fibres, from tegmentum. Place trapezoid body, medial lemniscus and cranial nerve nuclei V-VIII."),
      B(126, "Medulla oblongata", "Distinguish open and closed medulla. Identify pyramids, decussation, olive, gracile and cuneate nuclei, internal arcuate fibres and cranial nerve nuclei IX-XII."),
      pin("Brainstem sections and cranial nerve exits", "III: interpeduncular fossa. IV: dorsal below inferior colliculus. V: lateral pons. VI: medial pontomedullary junction. VII/VIII: lateral junction. IX/X and cranial XI rootlets: postolivary sulcus. XII: preolivary sulcus. Trace exits on a sagittal preparation and three cross-sections."),
    ], [["Output", "Three blind cross-sections with nuclei, medial lemniscus and pyramidal tract."], ["Essay ladder", "Outline 138: internal capsule."], ["Clinical links", "Localise Weber and lateral medullary syndromes."]], "Days 5 and 3."),
    D("Fourth ventricle and cerebellum", "Standard", [
      A(130, "Fourth ventricle", "Map rhomboid fossa landmarks, roof, median and lateral apertures. Project cranial nerve nuclei onto the floor."),
      A(129, "Cerebellar fibres and deep nuclei", "Identify lobes, fastigial, globose, emboliform and dentate nuclei. Compare the three peduncles, their connections and functional subdivisions."),
      B(128, "Microscopic structure of cerebellar cortex", "Draw molecular, Purkinje and granular layers. Follow mossy, climbing and parallel fibres. Mark inhibitory Purkinje output."),
      pin("Cerebellum and fourth ventricular floor", "Identify external landmarks, peduncles and the exposed ventricular floor on the macro preparation. Relate sagittal and horizontal sections to the deep nuclei."),
      slide(4, "Cerebellum: H&E", "Identify the layered cortex and Purkinje cells."),
      slide(5, "Cerebellum: silver stain", "Use the silver-stained neurons to reconstruct the cerebellar microcircuit."),
    ], [["Output", "Draw the microcircuit blind and write a peduncle-by-peduncle connection table."], ["Clinical links", "Medulloblastoma, ependymoma and obstructive hydrocephalus."]], "Days 6 and 4."),
    D("Spinal cord", "Standard", [
      A(123, "Spinal cord: form, coverings and blood supply", "Segments, enlargements, conus, filum and cauda equina. Locate meninges, spaces, S2 end of dural sac and denticulate ligaments. Trace anterior and paired posterior spinal arteries, radicular arteries and venous plexuses."),
      B(124, "Spinal cord grey matter", "Identify horns, Rexed laminae, substantia gelatinosa, Clarke's nucleus, intermediolateral column and phrenic nucleus. Check segment levels against your text."),
      B(125, "White-matter funiculi", "Place ascending and descending tracts in anterior, lateral and posterior funiculi. Relate their positions to the grey horns on a blank section."),
      pin("Cord specimen and four regional sections", "Pin the cord, meninges, roots and ganglia. Distinguish cervical, thoracic, lumbar and sacral cross-sections by their grey and white matter."),
      slide(6, "Spinal cord: H&E", "Identify horns, central canal and surrounding white matter."),
      slide(7, "Spinal cord: silver stain", "Compare neuronal processes and fibre patterns with the H&E preparation."),
    ], [["Output", "Draw a labelled cross-section with laminae and tract positions."], ["Essay ladder", "Timed half page, 15 minutes: 124 Grey matter."], ["Clinical links", "Lumbar puncture anatomy, cauda equina and anterior spinal artery syndromes."]], "Days 7, 5 and 1."),
    D("Skin, receptors and the touch pathway", "Standard", [
      A(194, "Skin, hair and nails", "Identify epidermal and dermal layers, hair follicles and nail structures. Compare multipolar, bipolar and pseudounipolar neurons, completing the material deferred from 122."),
      A(195, "Cutaneous sensory receptors", "For each prescribed receptor, relate its location to stimulus and adaptation. Identify a lamellated Pacinian corpuscle. Verify your course's receptor list."),
      B(143, "Touch and pressure pathways", "Trace fine touch via the dorsal columns and medial lemniscus. Contrast crude touch via the anterior spinothalamic system. Name the first-order cell, crossing, thalamic relay and cortical target."),
      slide(13, "Skin: Vater-Pacini corpuscle, H&E", "Find the layered capsule and central nerve ending."),
      slide(8, "Spinal ganglion: H&E", "Identify pseudounipolar neurons, satellite cells and fibre bundles."),
      slide(9, "Spinal ganglion: silver stain", "Compare neuronal processes with slide 8 and contrast the ganglion with spinal grey matter."),
    ], [["Output", "Draw the touch pathway, label its decussation and give one lesion sign at each level."], ["Clinical links", "Dorsal column lesions and Brown-Sequard syndrome."]], "Days 8, 6 and 2."),
    D("Pain, proprioception and trigeminal pathways", "Standard", [
      A(144, "Temperature and pain", "Trace Lissauer's tract, dorsal horn, crossing in the anterior white commissure and lateral spinothalamic tract. Explain the sensory pattern of syringomyelia."),
      A(146, "Deep sensation and proprioception", "Contrast conscious dorsal-column proprioception with dorsal and ventral spinocerebellar and cuneocerebellar pathways. Locate receptors and crossings."),
      B(145, "Trigeminal touch and pressure", "Identify trigeminal ganglion, principal, spinal and mesencephalic nuclei, trigeminal lemniscus, thalamic relay and sensory cortex. Distinguish afferent and efferent limbs of the corneal reflex."),
    ], [["Output", "Reproduce a four-system comparison: receptor, first-order neuron, decussation, tract, thalamic nucleus, cortex and lesion sign. Add a trigeminal diagram."], ["Essay ladder", "Timed half page: 128 Cerebellar cortex."], ["Clinical links", "Cape-distribution sensory loss and the anatomical basis of cordotomy."]], "Days 9, 7 and 3."),
    D("Motor systems and CNS checkpoint", "Medium-heavy", [
      A(147, "Pyramidal and oculomotor systems", "Trace corticospinal and corticonuclear pathways, then contrast upper and lower motor neuron signs. Connect frontal eye field, pontine gaze centre, MLF and superior colliculus. Explain the light reflex."),
      B(148, "Extrapyramidal motor systems", "Draw basal ganglia loops, substantia nigra and subthalamic nucleus. Compare rubrospinal, reticulospinal, vestibulospinal and tectospinal tracts."),
      Q("CNS", "Cumulative CNS checkpoint", "Second half of the day: pin fossae, foramina, folds, vessels, cortex, ventricles, fornix, nuclei, capsule, brainstem, fourth ventricle, cerebellum and cord. Give three sentences for slides 1-9 and 13. Write one 30-minute full CNS essay on 138, 136, 142, 126 or 128. Record amber and red topics.", "exam"),
    ], [["Output", "A corticospinal diagram and a motor-tract comparison table. The full CNS essay is part of the checkpoint, not another quest."]], "Days 10, 8 and 4."),
    D("Spinal nerves and upper plexuses", "Heavy", [
      A(153, "Spinal nerve formation and ganglia", "Trace dorsal and ventral roots, spinal ganglion, mixed nerve and rami. Identify the sensory cell bodies and territories."),
      A(154, "Dorsal rami", "Follow medial and lateral branches to deep back muscles and skin. Distinguish a dorsal ramus from a dorsal root."),
      A(162, "Intercostal nerves", "Trace a typical thoracic ventral ramus, its course and branches, then identify motor and cutaneous territories."),
      B(155, "Cervical plexus", "Map the cutaneous branches, ansa cervicalis and phrenic nerve. Explain the consequences of phrenic injury."),
      B(156, "Brachial plexus", "Draw C5-T1 roots, trunks, divisions, cords and terminal branches. Use cord and trunk lesions to explain Erb and Klumpke patterns."),
      slide(10, "Peripheral nerve: osmium tetroxide", "Locate myelinated fibres and the organisation of fascicles."),
      slide(11, "Peripheral nerve: Azan", "Identify endoneurium, perineurium and epineurium and contrast with slide 10."),
    ], [["Output", "A complete brachial plexus from a blank page. Protect Cluster A and both slide identifications on this dense day."]], "Days 11, 9 and 5."),
    D("Upper limb nerves", "Heavy", [
      A(160, "Axillary and musculocutaneous nerves", "Axillary is a posterior-cord branch; musculocutaneous comes from the lateral cord. For both, state roots, course, branches, muscles, skin and lesion."),
      A(158, "Median nerve", "Trace the two roots from lateral and medial cords, course, branches, muscle targets, hand territory and lesion signs."),
      B(157, "Ulnar nerve", "Trace this medial-cord branch from arm to hand. Relate its course behind the medial epicondyle to motor and cutaneous deficits."),
      B(159, "Radial nerve", "Trace posterior cord to radial groove and superficial and deep branches. Link injury level to lost extension and sensory territory."),
      B(161, "Upper limb innervation review", "Synthesize all upper limb nerves in one table: segments, course, branches, muscles, skin and lesion. Draw the hand cutaneous map and recite each territory."),
      Q("ESSAY", "Full PNS essay", "Write for 30 minutes on 156 Brachial plexus or 158 Median nerve. Use origin, course, branches, distribution and lesion; check relationships against the table.", "exam"),
    ], [["Output", "One master nerve table, one hand map and the timed PNS essay."]], "Days 12, 10 and 6."),
    D("Lower limb nerves and Part 1 mini-mock", "Final", [
      A(163, "Lumbar plexus", "Draw the plexus and its named branches. Relate the femoral and obturator nerves to their routes, muscle groups and skin territories."),
      B(164, "Sacral plexus, sciatic and tibial nerves", "Trace the sacral plexus into the sciatic nerve and its divisions. Follow the tibial nerve to plantar branches and relate lesions to movement and skin."),
      B(165, "Peroneal nerve", "Compare common, deep and superficial branches. A common peroneal lesion weakens dorsiflexion and eversion, causing foot drop and a steppage gait. Verify resting posture and terminology in the course text."),
      B(166, "Lower limb innervation review", "Reconstruct a nerve, root, muscle, skin and lesion table. Reproduce lumbar and sacral plexus diagrams and identify the nerve in a clinical pattern."),
      Q("MOCK", "Part 1 mini-mock", "Use 20 random pins at about 45 seconds each, six random slides from 1-11 and 13 with stain, five structures and three sentences, then three blind pathway drawings. Save your shaky list for Part 2.", "exam"),
    ], [["Essay ladder", "Timed half page on 164: sciatic nerve."], ["Handoff", "Carry the final shaky list and Days 14 and 13 to 11 December. There is no separate grand revision night."]], "Days 13, 11 and 7, plus every unresolved amber or red topic."),
  ],
};
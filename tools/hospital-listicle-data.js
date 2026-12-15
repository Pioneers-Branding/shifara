// Shifara Health - shared slug resolution, speciality definitions, and hybrid
// clinical-relevance ranking for Top 10 / Best Hospitals listicle pages.
// Consumed by tools/top10-hospitals.js and tools/detail-templates.js.

const SLUG_OVERRIDES = {
    'in-vitro-fertilisation': 'ivf',
    'iui': 'iui',
    'tlif-1-level-transforaminal-lumbar-interbody-fusion': 'tlif-1-level',
};

function treatmentHospitalSlug(t) {
    if (SLUG_OVERRIDES[t.id]) return SLUG_OVERRIDES[t.id];
    return t.name
        .toLowerCase()
        .replace(/['’]/g, '')
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .replace(/-and-/g, '-');
}

const treatmentListiclePath = t => `/top-10-hospitals-for-${treatmentHospitalSlug(t)}-in-india/`;

const OVERALL_LISTICLE = {
    slug: 'best-hospitals-in-india',
    path: '/best-hospitals-in-india/',
    h1: 'Top 10 Best Hospitals in India',
    metaTitle: 'Top 10 Best Hospitals in India (2026)',
    title: 'Top 10 Best Hospitals in India (2026)',
    description: 'Compare the top 10 best JCI and NABH accredited multispeciality hospitals in India for international patients across Delhi NCR, Mumbai, Chennai & Hyderabad.',
    lead: 'Explore India\'s leading JCI and NABH accredited multispeciality and quaternary care hospitals trusted by international patients for complex cardiac, cancer, orthopaedic, neurosurgery, and organ transplant treatment.',
    lsiTerms: [
        'best multispeciality hospitals in India',
        'JCI and NABH accredited hospitals in India',
        'top medical tourism hospitals in India',
        'leading tertiary care centres for international patients',
    ],
};

// 20 major clinical and surgical specialities with >=10 relevant accredited hospitals
const SPECIALITY_LISTICLES = [
    {
        slug: 'top-10-cardiac-hospitals-in-india',
        department: 'cardiology',
        label: 'Cardiac & Heart Hospitals',
        shortName: 'Cardiac Care',
        h1: 'Top 10 Cardiac & Heart Hospitals in India',
        metaTitle: 'Top 10 Heart & Cardiac Hospitals in India (2026)',
        description: 'Compare the top 10 heart & cardiac surgery hospitals in India accredited by JCI & NABH. View CABG, valve & TAVI centres and get free estimates.',
        lead: 'Compare India\'s leading accredited heart institutes and cardiac surgery hospitals equipped with hybrid cath labs, robotic cardiac suites, and dedicated cardiac ICUs for bypass, valve replacement, and TAVI procedures.',
        doctorTop10Slug: 'top-10-cardiac-surgeons-in-india',
        doctorTop3Slug: 'top-3-cardiac-surgeons-in-india',
        matchRe: /cardiac|cardiolog|cardio.?thoracic|cvts|bypass|cabg|valve|tavi|tavr|pacemaker|heart transplant|cath lab/i,
        techNote: 'hybrid digital cath labs, minimally invasive & robotic cardiac surgery, and specialized cardiothoracic ICUs',
        lsiTerms: ['best heart hospitals in India', 'cardiac surgery hospitals in India', 'CABG & heart valve replacement centres', 'interventional cardiology & cath lab hospitals'],
    },
    {
        slug: 'top-10-cancer-hospitals-in-india',
        department: 'oncology',
        label: 'Cancer & Oncology Hospitals',
        shortName: 'Oncology',
        h1: 'Top 10 Cancer & Oncology Hospitals in India',
        metaTitle: 'Top 10 Cancer Hospitals in India (2026)',
        description: 'Compare the top 10 JCI and NABH accredited cancer hospitals in India for proton therapy, robotic surgical oncology, CyberKnife, TrueBeam, and BMT.',
        lead: 'Discover India\'s top accredited cancer hospitals featuring multidisciplinary tumor boards, Proton Beam Therapy, TrueBeam STx, CyberKnife radiosurgery, robotic cancer surgery, and bone marrow transplant units.',
        doctorTop10Slug: 'top-10-oncologists-in-india',
        doctorTop3Slug: 'top-3-oncologists-in-india',
        matchRe: /oncolog|cancer|proton|cyberknife|truebeam|chemotherapy|radiation|tumor board|car-?t|hipec|pet-?ct/i,
        techNote: 'multidisciplinary tumor boards, Proton Therapy, TrueBeam & CyberKnife radiation, and robotic surgical oncology',
        lsiTerms: ['best cancer treatment hospitals in India', 'top oncology centres in India', 'surgical, medical & radiation oncology institutes', 'proton therapy & CyberKnife cancer centres'],
    },
    {
        slug: 'top-10-orthopedic-hospitals-in-india',
        department: 'orthopedics',
        label: 'Orthopaedic & Joint Replacement Hospitals',
        shortName: 'Orthopaedics',
        h1: 'Top 10 Orthopaedic & Joint Replacement Hospitals in India',
        metaTitle: 'Top 10 Orthopaedic Hospitals in India (2026)',
        description: 'Compare the top 10 orthopaedic hospitals in India for robotic knee replacement, hip replacement, arthroscopy & revision joint surgery. Free written estimates.',
        lead: 'Find India\'s best accredited orthopaedic and robotic joint replacement centres performing high-volume knee replacement, hip replacement, arthroscopy, and complex trauma reconstruction.',
        doctorTop10Slug: 'top-10-orthopedic-surgeons-in-india',
        doctorTop3Slug: 'top-3-orthopedic-surgeons-in-india',
        matchRe: /orthop|joint replacement|knee replacement|hip replacement|arthroscop|arthroplasty|musculoskeletal|laminar/i,
        techNote: 'robotic joint replacement suites, laminar-flow modular operating theatres, and dedicated rehabilitation units',
        lsiTerms: ['best orthopaedic hospitals in India', 'joint replacement hospitals in India', 'robotic knee & hip replacement centres', 'arthroscopy & sports injury hospitals'],
    },
    {
        slug: 'top-10-neurology-hospitals-in-india',
        department: 'neurology',
        label: 'Neurology & Neurosurgery Hospitals',
        shortName: 'Neurosciences',
        h1: 'Top 10 Neurology & Neurosurgery Hospitals in India',
        metaTitle: 'Top 10 Neurology Hospitals in India (2026)',
        description: 'Compare the top 10 neurology and brain & spine neurosurgery hospitals in India with intraoperative MRI, CyberKnife, DBS, and dedicated neuro-ICUs.',
        lead: 'Explore India\'s top accredited neurosciences institutes equipped with intraoperative MRI (iMRI), neuronavigation, CyberKnife, and dedicated neuro-ICUs for brain tumor, DBS, stroke, and epilepsy surgery.',
        doctorTop10Slug: 'top-10-neurosurgeons-in-india',
        doctorTop3Slug: 'top-3-neurosurgeons-in-india',
        matchRe: /neuro|brain|stroke|epilepsy|deep brain stimulation|cyberknife|gamma knife|imri|intraoperative mri|neuronavigation/i,
        techNote: 'intraoperative MRI BrainSuite, neuronavigation, CyberKnife radiosurgery, and dedicated neuro-ICUs',
        lsiTerms: ['best neurology hospitals in India', 'top neurosurgery centres in India', 'brain tumor & stroke treatment hospitals', 'DBS & epilepsy surgery centres'],
    },
    {
        slug: 'top-10-spine-surgery-hospitals-in-india',
        department: 'spine-surgery',
        relatedDepts: ['neurology', 'orthopedics'],
        label: 'Spine Surgery Hospitals',
        shortName: 'Spine Surgery',
        h1: 'Top 10 Spine Surgery Hospitals in India',
        metaTitle: 'Top 10 Spine Surgery Hospitals in India (2026)',
        description: 'Compare the top 10 spine surgery hospitals in India for scoliosis correction, endoscopic spine surgery, TLIF, microdiscectomy & spinal tumor care.',
        lead: 'Compare India\'s leading accredited spine centres performing minimally invasive endoscopic spine surgery, scoliosis deformity correction, TLIF, and spinal cord tumor surgery.',
        doctorTop3Slug: 'top-3-spine-surgeons-in-india',
        matchRe: /\bspine\b|\bspinal\b|scoliosis|microdiscectomy|tlif|neuro.?spine|decompression/i,
        techNote: 'minimally invasive spine robotics, neuromonitoring, O-arm navigation, and neuro-rehabilitation teams',
        lsiTerms: ['best spine surgery hospitals in India', 'minimally invasive & endoscopic spine centres', 'scoliosis & spinal deformity hospitals', 'slip disc, TLIF & spinal fusion hospitals'],
    },
    {
        slug: 'top-10-organ-transplant-hospitals-in-india',
        department: 'transplant',
        relatedDepts: ['gastroenterology', 'nephrology', 'urology', 'cardiology'],
        label: 'Organ Transplant Hospitals',
        shortName: 'Organ Transplants',
        h1: 'Top 10 Organ Transplant Hospitals in India',
        metaTitle: 'Top 10 Organ Transplant Hospitals in India (2026)',
        description: 'Compare the top 10 liver, kidney, heart & multi-organ transplant hospitals in India accredited by JCI & NABH. Get transparent package estimates free.',
        lead: 'Review India\'s highest-volume JCI and NABH accredited organ transplant hospitals offering living-donor liver, kidney, heart, lung, and paediatric transplant programs with dedicated isolation ICUs.',
        matchRe: /organ transplant|liver transplant|kidney transplant|renal transplant|heart transplant|multi-organ/i,
        techNote: 'HEPA-filtered transplant ICUs, HLA cross-matching labs, and dedicated hepatobiliary and renal transplant teams',
        lsiTerms: ['best organ transplant hospitals in India', 'living-donor liver & kidney transplant centres', 'multi-organ transplant institutes', 'heart & lung transplant hospitals in India'],
    },
    {
        slug: 'top-10-gastroenterology-hospitals-in-india',
        department: 'gastroenterology',
        label: 'Gastroenterology & Liver Hospitals',
        shortName: 'Gastro & Liver',
        h1: 'Top 10 Gastroenterology & Liver Hospitals in India',
        metaTitle: 'Top 10 Gastroenterology Hospitals in India (2026)',
        description: 'Compare the top 10 gastroenterology, hepatobiliary and liver care hospitals in India. Find JCI & NABH accredited GI surgery and liver transplant centres.',
        lead: 'Compare India\'s top accredited digestive sciences and hepatology centres offering advanced ERCP, endoscopic ultrasound, GI oncology surgery, and comprehensive liver transplant care.',
        doctorTop10Slug: 'top-10-gastroenterologists-in-india',
        doctorTop3Slug: 'top-3-gastroenterologists-in-india',
        matchRe: /gastro|hepat|liver|digestive|biliary|pancrea|ercp|endoscop/i,
        techNote: 'advanced therapeutic endoscopy suites, FibroScan, HPB surgical teams, and hepatobiliary ICUs',
        lsiTerms: ['best gastroenterology hospitals in India', 'liver & hepatobiliary surgery centres', 'GI cancer & therapeutic endoscopy hospitals', 'digestive diseases hospitals in India'],
    },
    {
        slug: 'top-10-urology-hospitals-in-india',
        department: 'urology',
        label: 'Urology & Robotic Prostate Hospitals',
        shortName: 'Urology',
        h1: 'Top 10 Urology & Robotic Surgery Hospitals in India',
        metaTitle: 'Top 10 Urology Hospitals in India (2026)',
        description: 'Compare the top 10 urology hospitals in India for robotic prostatectomy (RARP), kidney stone laser RIRS/PCNL, urethroplasty & kidney transplant.',
        lead: 'Find India\'s leading accredited urology institutes offering Da Vinci robotic prostatectomy, holmium laser RIRS/PCNL stone removal, reconstructive urethroplasty, and renal transplantation.',
        doctorTop10Slug: 'top-10-urologists-in-india',
        doctorTop3Slug: 'top-3-urologists-in-india',
        matchRe: /\burolog|prostate|kidney|renal|rirs|pcnl|turp|urethroplasty|da vinci/i,
        techNote: 'Da Vinci robotic urology platforms, holmium laser lithotripsy, and dedicated uro-oncology units',
        lsiTerms: ['best urology hospitals in India', 'robotic prostate surgery (RARP) centres', 'kidney stone RIRS & PCNL hospitals', 'reconstructive urology & renal care centres'],
    },
    {
        slug: 'top-10-nephrology-hospitals-in-india',
        department: 'nephrology',
        label: 'Nephrology & Kidney Care Hospitals',
        shortName: 'Nephrology',
        h1: 'Top 10 Nephrology & Kidney Care Hospitals in India',
        metaTitle: 'Top 10 Nephrology Hospitals in India (2026)',
        description: 'Compare the top 10 nephrology and kidney transplant hospitals in India. View JCI & NABH centres for CKD, dialysis & ABO-incompatible transplants.',
        lead: 'Consult India\'s top accredited kidney care centres specializing in living-donor and ABO-incompatible kidney transplantation, CRRT, dialysis, and complex glomerular disease care.',
        doctorTop10Slug: 'top-10-nephrologists-in-india',
        doctorTop3Slug: 'top-3-nephrologists-in-india',
        matchRe: /nephrolog|kidney|renal|dialysis|transplant/i,
        techNote: 'HLA tissue-typing laboratories, dedicated renal transplant ICUs, and advanced hemodialysis units',
        lsiTerms: ['best kidney hospitals in India', 'nephrology & dialysis centres in India', 'ABO-incompatible kidney transplant hospitals', 'chronic kidney disease (CKD) care hospitals'],
    },
    {
        slug: 'top-10-gynecology-hospitals-in-india',
        department: 'gynecology',
        label: 'Gynaecology & Women\'s Care Hospitals',
        shortName: 'Gynaecology',
        h1: 'Top 10 Gynaecology & Women\'s Care Hospitals in India',
        metaTitle: 'Top 10 Gynaecology Hospitals in India (2026)',
        description: 'Compare the top 10 gynaecology and laparoscopic surgery hospitals in India for hysterectomy, myomectomy, endometriosis, high-risk obstetrics & gyne-oncology.',
        lead: 'Compare India\'s leading accredited hospitals for minimally invasive 3D laparoscopic and robotic gynaecologic surgery, fibroid myomectomy, endometriosis care, and high-risk obstetrics.',
        doctorTop10Slug: 'top-10-gynecologists-in-india',
        doctorTop3Slug: 'top-3-gynecologists-in-india',
        matchRe: /gyn(a)?ec|obstetric|hysterectomy|myomectomy|women|maternity|fetal|endometriosis/i,
        techNote: '3D laparoscopy, robotic gynaecologic surgery suites, fetal medicine units, and Level III/IV NICUs',
        lsiTerms: ['best gynaecology hospitals in India', 'laparoscopic hysterectomy & myomectomy centres', 'endometriosis & fibroid surgery hospitals', 'high-risk obstetrics & women\'s care hospitals'],
    },
    {
        slug: 'top-10-ivf-hospitals-in-india',
        department: 'ivf',
        relatedDepts: ['gynecology'],
        label: 'IVF & Fertility Hospitals',
        shortName: 'IVF & Fertility',
        h1: 'Top 10 IVF & Fertility Hospitals in India',
        metaTitle: 'Top 10 IVF & Fertility Hospitals in India (2026)',
        description: 'Compare the top 10 IVF and fertility centres in India for IVF, ICSI, IUI, PGT genetic testing & donor programmes. Transparent packages from Shifara Health.',
        lead: 'Explore India\'s top accredited IVF clinics and hospital fertility departments equipped with closed-working-chamber embryology labs, ICSI, time-lapse embryo monitoring, and PGT screening.',
        doctorTop3Slug: 'top-3-ivf-specialists-in-india',
        matchRe: /\bivf\b|infertility|fertility|reproductive|embryolog|icsi|\biui\b|art\b/i,
        techNote: 'RI Witness / cleanroom IVF embryology labs, ICSI, cryopreservation, and fertility-preserving laparoscopy',
        lsiTerms: ['best IVF centres in India', 'top fertility & assisted reproduction clinics', 'ICSI, IUI & PGT genetic screening centres', 'fertility hospitals for international patients'],
    },
    {
        slug: 'top-10-pediatric-hospitals-in-india',
        department: 'pediatrics',
        label: 'Paediatric & Children\'s Hospitals',
        shortName: 'Paediatrics',
        h1: 'Top 10 Paediatric & Children\'s Hospitals in India',
        metaTitle: 'Top 10 Paediatric Hospitals in India (2026)',
        description: 'Compare the top 10 paediatric hospitals in India for child cardiac surgery, PICU/NICU care & paediatric transplants. Free estimates from Shifara Health.',
        lead: 'Find India\'s best accredited children\'s hospitals and paediatric tertiary centres offering Level III/IV NICUs, paediatric cardiac surgery, congenital anomaly repair, and paediatric transplants.',
        doctorTop10Slug: 'top-10-pediatricians-in-india',
        doctorTop3Slug: 'top-3-pediatricians-in-india',
        matchRe: /p(a)?ediatric|children|nicu|picu|neonat|perinatal|congenital/i,
        techNote: 'Level III/IV NICUs, dedicated PICUs, paediatric cardiac surgical units, and child-friendly inpatient wards',
        lsiTerms: ['best children\'s hospitals in India', 'paediatric cardiac & surgery centres', 'Level III/IV NICU & PICU hospitals', 'congenital care & paediatric transplant centres'],
    },
    {
        slug: 'top-10-bariatric-surgery-hospitals-in-india',
        department: 'bariatric',
        relatedDepts: ['general-surgery', 'gastroenterology'],
        label: 'Bariatric & Weight-Loss Surgery Hospitals',
        shortName: 'Bariatric Surgery',
        h1: 'Top 10 Bariatric & Weight-Loss Surgery Hospitals in India',
        metaTitle: 'Top 10 Bariatric Hospitals in India (2026)',
        description: 'Compare the top 10 bariatric and metabolic surgery hospitals in India for sleeve gastrectomy, gastric bypass & minimally invasive obesity treatment.',
        lead: 'Compare India\'s leading accredited bariatric and metabolic surgery centres performing laparoscopic and robotic sleeve gastrectomy, Roux-en-Y gastric bypass, and diabetes metabolic surgery.',
        doctorTop3Slug: 'top-3-bariatric-surgeons-in-india',
        matchRe: /bariatric|metabolic|weight.?loss|obesity|sleeve|gastric bypass/i,
        techNote: '4K laparoscopic & robotic bariatric suites, multidisciplinary nutritionist & endocrinology support',
        lsiTerms: ['best bariatric surgery hospitals in India', 'weight-loss & metabolic surgery centres', 'laparoscopic sleeve gastrectomy & gastric bypass hospitals'],
    },
    {
        slug: 'top-10-vascular-surgery-hospitals-in-india',
        department: 'vascular',
        relatedDepts: ['cardiology', 'general-surgery'],
        label: 'Vascular & Endovascular Hospitals',
        shortName: 'Vascular Surgery',
        h1: 'Top 10 Vascular & Endovascular Surgery Hospitals in India',
        metaTitle: 'Top 10 Vascular Surgery Hospitals in India (2026)',
        description: 'Compare the top 10 vascular and endovascular surgery hospitals in India for aortic aneurysm repair, carotid stenting, varicose vein laser & bypass surgery.',
        lead: 'Review India\'s top accredited hospitals for vascular and endovascular surgery, treating peripheral artery disease, aneurysms, varicose veins, and deep vein thrombosis with hybrid suites.',
        doctorTop3Slug: 'top-3-vascular-surgeons-in-india',
        matchRe: /\bvascular\b|endovascular|aortic|varicose|angiograph|thrombectomy|catheter/i,
        techNote: 'hybrid endovascular cath labs, laser vein ablation systems, and multidisciplinary vascular-cardiac care',
        lsiTerms: ['best vascular surgery hospitals in India', 'endovascular & aortic aneurysm repair centres', 'varicose vein laser & arterial bypass hospitals'],
    },
    {
        slug: 'top-10-cosmetic-surgery-hospitals-in-india',
        department: 'cosmetic',
        label: 'Cosmetic, Plastic & Reconstructive Hospitals',
        shortName: 'Cosmetic Surgery',
        h1: 'Top 10 Cosmetic & Plastic Surgery Hospitals in India',
        metaTitle: 'Top 10 Cosmetic Surgery Hospitals in India (2026)',
        description: 'Compare the top 10 accredited cosmetic, plastic and reconstructive surgery hospitals in India for liposuction, tummy tuck, hair transplant & microvascular surgery.',
        lead: 'Explore India\'s safest JCI and NABH accredited hospital plastic & reconstructive surgery departments for body contouring, facial aesthetic surgery, hair restoration, and microvascular reconstruction.',
        doctorTop10Slug: 'top-10-plastic-surgeons-in-india',
        doctorTop3Slug: 'top-3-plastic-surgeons-in-india',
        matchRe: /plastic|cosmetic|aesthetic|reconstructive|microvascular|hair transplant|liposuction|abdominoplasty/i,
        techNote: 'sterile hospital operating suites, microvascular microscopes, and private international recovery rooms',
        lsiTerms: ['best cosmetic & plastic surgery hospitals in India', 'reconstructive & microvascular surgery centres', 'liposuction, tummy tuck & hair transplant hospitals'],
    },
    {
        slug: 'top-10-ent-hospitals-in-india',
        department: 'ent',
        label: 'ENT & Cochlear Implant Hospitals',
        shortName: 'ENT Surgery',
        h1: 'Top 10 ENT & Head & Neck Hospitals in India',
        metaTitle: 'Top 10 ENT Hospitals in India (2026)',
        description: 'Compare the top 10 ENT and head & neck surgery hospitals in India for cochlear implants, endoscopic sinus surgery (FESS), skull-base & micro-ear surgery.',
        lead: 'Find India\'s leading accredited ENT and skull-base centres performing paediatric and adult cochlear implantation, image-guided FESS, tympanoplasty, and head & neck surgical oncology.',
        doctorTop10Slug: 'top-10-ent-specialists-in-india',
        doctorTop3Slug: 'top-3-ent-specialists-in-india',
        matchRe: /\bent\b|otorhino|otolaryng|cochlear|sinus|head (&|and) neck|audiolog/i,
        techNote: 'navigation-guided endoscopic sinus systems, laser microsurgery, and audiology rehabilitation centres',
        lsiTerms: ['best ENT hospitals in India', 'cochlear implant & audiology centres', 'endoscopic sinus surgery (FESS) & skull-base hospitals'],
    },
    {
        slug: 'top-10-hematology-hospitals-in-india',
        department: 'hematology',
        label: 'Haematology & Bone Marrow Transplant Hospitals',
        shortName: 'Haematology & BMT',
        h1: 'Top 10 Haematology & Bone Marrow Transplant Hospitals in India',
        metaTitle: 'Top 10 BMT & Haematology Hospitals in India',
        description: 'Compare the top 10 haematology and bone marrow transplant (BMT) hospitals in India for leukemia, lymphoma, thalassemia, sickle cell & CAR-T cell therapy.',
        lead: 'Compare India\'s top accredited haematology and stem cell transplant hospitals featuring HEPA-filtered positive-pressure BMT units for allogeneic, haploidentical, and CAR-T therapies.',
        doctorTop10Slug: 'top-10-hematologists-in-india',
        doctorTop3Slug: 'top-3-hematologists-in-india',
        matchRe: /h(a)?ematolog|bone marrow|\bbmt\b|stem cell|leukemia|thalassemia|car-?t|apheresis/i,
        techNote: 'HEPA-filtered BMT isolation units, apheresis blood centres, and molecular hematopathology labs',
        lsiTerms: ['best bone marrow transplant (BMT) hospitals in India', 'haematology & blood cancer centres', 'leukemia, thalassemia & CAR-T therapy hospitals'],
    },
    {
        slug: 'top-10-pulmonology-hospitals-in-india',
        department: 'pulmonology',
        label: 'Pulmonology & Chest Care Hospitals',
        shortName: 'Pulmonology',
        h1: 'Top 10 Pulmonology & Lung Care Hospitals in India',
        metaTitle: 'Top 10 Pulmonology Hospitals in India (2026)',
        description: 'Compare the top 10 pulmonology, respiratory & lung transplant hospitals in India with ECMO, EBUS bronchoscopy, ILD clinics & critical care ICUs.',
        lead: 'Explore India\'s leading accredited chest, respiratory, and lung transplant centres equipped with EBUS interventional bronchoscopy, ECMO support, sleep labs, and pulmonary rehabilitation.',
        doctorTop10Slug: 'top-10-pulmonologists-in-india',
        doctorTop3Slug: 'top-3-pulmonologists-in-india',
        matchRe: /pulmonolog|respiratory|chest|lung transplant|\becmo\b|bronchoscop|sleep/i,
        techNote: 'interventional EBUS bronchoscopy, ECMO critical care support, and thoracic surgery programs',
        lsiTerms: ['best lung & chest hospitals in India', 'pulmonology & interventional bronchoscopy centres', 'ILD, ECMO & lung transplant hospitals'],
    },
    {
        slug: 'top-10-general-surgery-hospitals-in-india',
        department: 'general-surgery',
        label: 'General, Laparoscopic & Robotic Surgery Hospitals',
        shortName: 'General & Robotic Surgery',
        h1: 'Top 10 General & Robotic Surgery Hospitals in India',
        metaTitle: 'Top 10 General Surgery Hospitals in India (2026)',
        description: 'Compare the top 10 accredited general, laparoscopic and robotic surgery hospitals in India for hernia, gallbladder, colorectal, GI & minimal access procedures.',
        lead: 'Compare India\'s top accredited surgical hospitals performing robotic and 4K laparoscopic cholecystectomy, complex hernia repair, thyroid surgery, and minimally invasive GI procedures.',
        doctorTop10Slug: 'top-10-general-surgeons-in-india',
        doctorTop3Slug: 'top-3-general-surgeons-in-india',
        matchRe: /minimal access|laparoscop|robotic|general surgery|da vinci|hernia|colorectal/i,
        techNote: 'Da Vinci robotic systems, 4K laparoscopic surgical towers, and rapid-recovery modular OTs',
        lsiTerms: ['best laparoscopic & robotic surgery hospitals in India', 'minimally invasive GI, hernia & gallbladder centres', 'accredited surgical hospitals in India'],
    },
    {
        slug: 'top-10-internal-medicine-hospitals-in-india',
        department: 'internal-medicine',
        relatedDepts: ['general-surgery'],
        label: 'Internal Medicine & Diagnostic Hospitals',
        shortName: 'Internal Medicine',
        h1: 'Top 10 Internal Medicine & Multi-Specialty Hospitals in India',
        metaTitle: 'Top 10 Internal Medicine Hospitals in India (2026)',
        description: 'Compare the top 10 accredited internal medicine and diagnostic referral hospitals in India for complex multi-system conditions, autoimmune & infectious diseases.',
        lead: 'Find India\'s leading accredited tertiary hospitals for complex diagnostic workups, multi-system autoimmune disorders, infectious diseases, and coordinated chronic care.',
        doctorTop10Slug: 'top-10-internal-medicine-doctors-in-india',
        doctorTop3Slug: 'top-3-internal-medicine-doctors-in-india',
        matchRe: /internal medicine|infectious|autoimmune|diabet|quaternary|multi-specialty|diagnostic/i,
        techNote: 'comprehensive NABL diagnostics, PET-CT imaging, and multidisciplinary medical panels',
        lsiTerms: ['best diagnostic & internal medicine hospitals in India', 'complex multi-system care centres', 'accredited tertiary referral hospitals'],
    },
];

const SPECIALITY_BY_DEPT = Object.fromEntries(SPECIALITY_LISTICLES.map(s => [s.department, s]));

// Treatment-specific relevance regexes (complementing department & doctor expertise matching)
const TREATMENT_RE = {
    'proton-therapy': /proton/i,
    'car-t-cell-therapy': /car.?t\b/i,
    'cyberknife-surgery': /cyber ?knife/i,
    'gamma-knife-radiosurgery': /gamma knife|neuro.?radiosurgery|stereotactic/i,
    'hipec': /\bhipec\b|cytoreductive|surgical oncology|cancer institute/i,
    'adult-bone-marrow-transplant': /bone marrow|\bbmt\b|stem cell/i,
    'paediatric-bone-marrow-transplant': /(p(a)?ediatric.*(bone marrow|bmt))|bone marrow|\bbmt\b/i,
    'liver-transplant': /liver transplant|hepatobiliary/i,
    'kidney-transplant': /(kidney|renal) transplant/i,
    'heart-transplant': /(heart|cardiac) transplant/i,
    'tavi-procedure': /\btavi\b|\btavr\b|valve|cath lab|structural heart/i,
    'tavr-procedure-2': /\btavi\b|\btavr\b|valve|cath lab|structural heart/i,
    'tavr-procedure': /angioplasty|cath lab|coronary|interventional cardiolog/i,
    'angioplasty-stent': /angioplasty|cath lab|interventional cardiolog/i,
    'coronary-artery-bypass-cabg': /bypass|\bcabg\b|beating.heart|cardio.?thoracic|cvts/i,
    'heart-valve-replacement-avr-mvr': /valve|cardio.?thoracic|cvts|beating.heart/i,
    'paediatric-heart-surgery': /\blvad\b|ventricular assist|heart failure|heart transplant/i,
    'paediatric-heart-surgery-2': /mitraclip|valve|interventional cardiolog|structural heart/i,
    'angioplasty-stent-2': /(p(a)?ediatric|congenital) (cardiac|heart)/i,
    'bentall-surgery': /aortic|bentall|cardio.?thoracic|cvts/i,
    'eps-rfa-procedure': /electrophysiolog|arrhythmia|ablation|cath lab/i,
    'icd-implantation': /electrophysiolog|pacemaker|defibrillator|cath lab/i,
    'pacemaker-surgery': /pacemaker|electrophysiolog|cath lab/i,
    'fontan-procedure': /(p(a)?ediatric|congenital) (cardiac|heart)/i,
    'paediatric-glenn-procedure': /(p(a)?ediatric|congenital) (cardiac|heart)/i,
    'atrial-septal-defect-asd-closure': /\basd\b|septal defect|congenital.*heart|cardiac/i,
    'tumour-removal-surgery': /cardiac.*tumo|cardio.?thoracic|cvts/i,
    'total-knee-replacement': /knee replacement|joint replacement|robotic.*orthop|arthroplasty/i,
    'hip-replacement': /hip replacement|joint replacement|robotic.*orthop|arthroplasty/i,
    'joint-revision-surgery': /revision|joint replacement|arthroplasty/i,
    'arthroplasty': /arthroplasty|joint replacement/i,
    'anterior-cruciate-ligament-surgery': /arthroscop|sports|orthop/i,
    'shoulder-arthroscopy': /arthroscop|sports|orthop/i,
    'ankle-arthroscopy': /arthroscop|sports|orthop/i,
    'elbow-arthroscopy': /arthroscop|sports|orthop/i,
    'foot-ankle-surgery': /orthop|trauma|reconstructive/i,
    'limb-salvage-surgery': /orthop.*onco|limb.?salvage|musculoskeletal|trauma/i,
    'deep-brain-stimulation-dbs': /deep brain stimulation|\bdbs\b|movement disorder|parkinson|neurosurg/i,
    'brain-tumor-neuronavigation-surgery': /neuronavigation|imri|intraoperative mri|brain tumo|neurosurg/i,
    'epilepsy-surgery': /epilepsy|neurosurg|neurosciences/i,
    'parkinsons-disease-management': /parkinson|movement disorder|\bdbs\b|neurolog/i,
    'motor-neuron-disease-mnd-care': /motor neuron|neuromuscular|neuro.?rehab|neurolog/i,
    'neuro-rehabilitation': /neuro.?rehab|stroke|neurosciences/i,
    'speech-language-therapy': /neuro.?rehab|speech|neurosciences/i,
    'pituitary-tumour-surgery': /pituitary|skull base|neurosurg/i,
    'tnts-surgery-transnasal-transsphenoidal-surgery': /pituitary|skull base|neurosurg/i,
    'dsa-angioplasty-digital-subtraction-angiography-neurovascular-stenting': /neuro.?interven|stroke|cath lab|neurosurg/i,
    'scoliosis-surgery': /scoliosis|\bspine\b|\bspinal\b/i,
    'tlif-1-level-transforaminal-lumbar-interbody-fusion': /\btlif\b|\bspine\b|\bspinal\b/i,
    'lumbar-microdiscectomy': /microdiscectomy|\bspine\b|\bspinal\b/i,
    'spine-endoscopic-surgery': /endoscopic.*spine|\bspine\b|\bspinal\b/i,
    'decompression-fusion': /\bspine\b|\bspinal\b|neurosurg/i,
    'spinal-cord-surgery': /\bspine\b|\bspinal\b|neurosurg/i,
    'spinal-foramen-magnum-decompression': /\bspine\b|\bspinal\b|neurosurg/i,
    'tumor-in-spinal-cord': /\bspine\b|\bspinal\b|neurosurg/i,
    'robotic-prostatectomy': /robotic|da vinci|uro.?oncolog|prostate/i,
    'robotic-radical-prostatectomy': /robotic|da vinci|uro.?oncolog|prostate/i,
    'rarp': /robotic|da vinci|uro.?oncolog|prostate/i,
    'robotic-nephrectomy': /robotic|da vinci|uro.?oncolog|nephrectomy/i,
    'nephrectomy': /nephrectomy|uro.?oncolog|robotic.*urolog|urolog/i,
    'auto-transplant-surgery': /renal transplant|kidney transplant|urolog|nephrolog/i,
    'pcnl-procedure': /\bpcnl\b|stone|laser|urolog/i,
    'rirs-stenting': /\brirs\b|stone|laser|urolog/i,
    'turp': /\bturp\b|prostate|urolog/i,
    'urethroplasty': /urethroplasty|reconstructive urolog|urolog/i,
    'cystoscopy': /urolog|endoscop/i,
    'microscopic-varicocelectomy': /androlog|varicocele|microscop|urolog/i,
    'in-vitro-fertilisation': /\bivf\b|infertility|fertility|reproductive|art\b/i,
    'iui': /\biui\b|\bivf\b|infertility|fertility|reproductive/i,
    'laparoscopic-hysterectomy': /laparoscopic|robotic|gyn(a)?ec/i,
    'hysterectomy': /gyn(a)?ec|laparoscopic|robotic/i,
    'myomectomy': /gyn(a)?ec|laparoscopic|fibroid/i,
    'ovarian-surgery': /gyn(a)?ec|ovarian|laparoscopic/i,
    'uterine-surgery': /gyn(a)?ec|uterine|laparoscopic/i,
    'urinary-bladder-surgery': /uro.?gyn|urolog|gyn(a)?ec/i,
    'hair-transplant': /hair transplant|hair restoration/i,
    'pectoral-implant-surgery': /beard transplant|hair restoration|aesthetic/i,
    'liposuction': /liposuction|body contour|cosmetic|aesthetic/i,
    'abdominoplasty': /abdominoplasty|tummy tuck|body contour|cosmetic|aesthetic/i,
    'tummy-tuck': /abdominoplasty|tummy tuck|body contour|cosmetic|aesthetic/i,
    'mommy-makeover': /mommy makeover|body contour|cosmetic|aesthetic/i,
    'arm-lift': /body contour|cosmetic|aesthetic|plastic/i,
    'body-lift-surgery': /body lift|body contour|bariatric|cosmetic|plastic/i,
    'brow-lift': /facial|cosmetic|aesthetic|plastic/i,
    'calf-implant-surgery': /aesthetic|cosmetic|plastic/i,
    'fillers': /aesthetic|cosmetic|dermatolog/i,
    'laser-treatment': /aesthetic|cosmetic|laser/i,
    'scar-revision': /scar|reconstructive|plastic|cosmetic/i,
    'bone-grafting': /reconstructive|microvascular|maxillofacial|plastic/i,
    'cranioplasty': /cranio|neurosurg|reconstructive|plastic/i,
    'ear-neck-reconstruction': /reconstructive|microvascular|head.*neck|plastic/i,
    'lymph-node-transfer': /lymphedema|microvascular|reconstructive|plastic/i,
    'nerve-transfer': /nerve.*reconstruct|microvascular|plastic/i,
    'tendon-transfer': /hand.*reconstruct|microvascular|orthop|plastic/i,
    'skull-base-reconstruction': /skull base|microvascular|neurosurg|plastic/i,
    'gender-affirmation-surgery': /gender|reconstructive|plastic|cosmetic/i,
    'vaginal-rejuvenation-tightening-procedures': /cosmetic.*gyn|aesthetic|plastic/i,
    'vascular-bypass-surgery': /vascular|reconstructive|microvascular|cardio.?thoracic/i,
    'endovascular-surgery': /\bvascular\b|endovascular|hybrid cath|interventional radiolog/i,
    'open-bypass-surgery': /\bvascular\b|bypass|cardio.?thoracic/i,
    'laser-treatment-for-varicose-veins': /varicose|\bvascular\b|endovascular/i,
    'laser-ablation-therapy': /varicose|\bvascular\b|endovascular/i,
    'phlebectomy': /varicose|\bvascular\b/i,
    'thrombectomy': /thrombectomy|stroke|\bvascular\b|interventional/i,
    'venous-angioplasty': /\bvascular\b|endovascular|angioplasty/i,
};

// Broad multi-specialty quaternary flagships (boosted when catalog.js has doctors:0 due to inferred metadata)
const QUATERNARY_FLAGSHIPS = new Set([
    'medanta-the-medicity',
    'indraprastha-apollo-hospitals',
    'fortis-memorial-research-institute',
    'max-super-speciality-hospital',
    'apollo-hospitals-chennai',
    'blk-max-super-speciality-hospital-delhi',
    'artemis',
    'nanavati-max-super-speciality-hospital-vile-parle',
    'apollo-hospital-jubilee-hills',
    'gleneagles-healthcity-chennai',
    'continental-hospitals-gachibowli-hyderabad',
    'fortis-hospital-mulund',
    'apollo-hospitals-bannerghatta-road-bangalore',
    'fortis-hospital-bannerghatta-road-bangalore',
    'max-super-speciality-hospital-patparganj',
    'marengo-asia-cims-hospital',
    'manipal-hospital-hebbal-bangalore',
    'rela-institute-medical-centre',
]);

function classifyFocus(h) {
    const id = h.id;
    if (/fertility|ivf/i.test(id)) return 'ivf';
    if (/sight-avenue/i.test(id)) return 'eye';
    if (/american-oncology|hcg-cancer|millennium-cancer/i.test(id)) return 'cancer';
    if (/rainbow-childrens/i.test(id)) return 'pediatric';
    if (/cloudnine|la-femme/i.test(id)) return 'maternity';
    if (/fortis-escorts-heart|asian-heart-institute/i.test(id)) return 'cardiac';
    if (/indian-spinal-injuries/i.test(id)) return 'spine';
    if (/asian-institute-of-nephrology-and-urology/i.test(id)) return 'renal';
    if (/rela-institute-medical-centre/i.test(id)) return 'liver-quaternary';
    return 'general';
}

// Hospital group key for chain-diversity balancing on Top 10 lists
function chainGroup(h) {
    const n = h.name.toLowerCase();
    if (n.includes('apollo')) return 'apollo';
    if (n.includes('fortis')) return 'fortis';
    if (n.includes('max')) return 'max';
    if (n.includes('manipal')) return 'manipal';
    if (n.includes('marengo')) return 'marengo';
    if (n.includes('art fertility')) return 'art-fertility';
    if (n.includes('nova ivf')) return 'nova-ivf';
    if (n.includes('birla fertility')) return 'birla-fertility';
    if (n.includes('cloudnine')) return 'cloudnine';
    if (n.includes('rainbow')) return 'rainbow';
    if (n.includes('yatharth')) return 'yatharth';
    return h.id;
}

function createHospitalAnalyzer({ UI, detailData }) {
    const { D } = UI;

    const cleanBullet = b => {
        if (b.lead) return b.lead.trim();
        const s = (b.text || '').trim();
        const colon = s.indexOf(':');
        if (colon > 2 && colon < 48) return s.slice(0, colon).trim();
        return s.length <= 58 ? s : s.slice(0, 56).replace(/\s+\S*$/, '') + '…';
    };

    const profiles = new Map();
    const doctorsByHosp = new Map();
    for (const d of D.doctors) {
        if (!d.hospitalId) continue;
        if (!doctorsByHosp.has(d.hospitalId)) doctorsByHosp.set(d.hospitalId, []);
        doctorsByHosp.get(d.hospitalId).push(d);
    }

    for (const h of D.hospitals) {
        const det = detailData('hospitals', h.id);
        const tabs = Array.isArray(det.tabs) ? det.tabs : [];
        const findTab = re => tabs.find(t => re.test(t.title || ''));

        const aboutTab = findTab(/about/i);
        const highlightsTab = findTab(/highlight/i);
        const specTab = findTab(/specialit/i);

        const aboutText = aboutTab?.blocks?.find(b => b.t === 'p' && b.text)?.text || '';
        const allBlocks = tabs.flatMap(t => (t.blocks || []).map(b => `${b.lead || ''} ${b.text || ''}`));
        // Exclude awards boilerplate when scanning clinical capabilities
        const clinicalText = [
            aboutTab,
            highlightsTab,
            specTab,
            findTab(/international/i),
        ].filter(Boolean).flatMap(t => (t.blocks || []).map(b => `${b.lead || ''} ${b.text || ''}`)).join(' ');
        const fullText = allBlocks.join(' ');

        const isJci = /\bJCI\b|Joint Commission International/i.test(clinicalText);
        const isNabh = /\bNABH\b/i.test(clinicalText);
        const isNabl = /\bNABL\b/i.test(clinicalText);
        const accreditations = [
            ...(isJci ? ['JCI'] : []),
            ...(isNabh ? ['NABH'] : []),
            ...(isNabl ? ['NABL'] : []),
        ];

        const highlightTags = (highlightsTab?.blocks || []).filter(b => b.text || b.lead).map(cleanBullet);
        const specTags = (specTab?.blocks || []).filter(b => b.t === 'h' && b.text).map(b => b.text.trim());
        const focusType = classifyFocus(h);
        const isQuaternary = QUATERNARY_FLAGSHIPS.has(h.id) || /\bquaternary\b/i.test(clinicalText);

        let baseScore = 0;
        if (tabs.length) baseScore += 40;
        if (det.image) baseScore += 10;
        if (h.logo) baseScore += 6;
        if (isJci) baseScore += 22;
        if (isNabh) baseScore += 10;
        if (isNabl) baseScore += 4;
        if (QUATERNARY_FLAGSHIPS.has(h.id)) baseScore += 32;
        else if (/\bquaternary\b/i.test(clinicalText)) baseScore += 12;
        if (/Newsweek/i.test(fullText) && focusType !== 'maternity') baseScore += 8;
        if (/robotic|da vinci/i.test(clinicalText)) baseScore += 8;
        if (/organ transplant|liver transplant|kidney transplant/i.test(clinicalText)) baseScore += 6;
        if (/cyberknife|proton|truebeam|gamma knife/i.test(clinicalText)) baseScore += 5;
        if (/air ambulance/i.test(clinicalText)) baseScore += 3;
        if (h.doctors > 0) baseScore += Math.min(22, Math.round(Math.sqrt(h.doctors) * 3));
        baseScore += Math.min(8, Math.floor((h.departments || []).length / 2));

        const hospDocs = doctorsByHosp.get(h.id) || [];

        profiles.set(h.id, {
            hospital: h,
            det,
            aboutText,
            clinicalText,
            fullText,
            accreditations,
            isJci,
            isNabh,
            isNabl,
            isQuaternary,
            focusType,
            highlightTags,
            specTags,
            hospDocs,
            baseScore,
        });
    }

    function isCompatibleFocus(focusType, dept, treatment) {
        const isPaedProc = treatment && /paediatric|pediatric/i.test(treatment.name);
        const isIvfProc = dept === 'ivf' || (treatment && /\bivf\b|\biui\b|fertil/i.test(treatment.name));
        const isEyeProc = dept === 'ophthalmology';
        const isCancerProc = dept === 'oncology' || dept === 'hematology';
        const isCardiacProc = dept === 'cardiology' || dept === 'vascular';
        const isSpineProc = dept === 'spine-surgery' || (treatment && /spine|spinal|scoliosis|tlif|lumbar|decompression/i.test(treatment.name));
        const isRenalProc = dept === 'urology' || dept === 'nephrology' || (treatment && /kidney|renal|prostate|rarp|pcnl|rirs|turp|urethroplasty|auto transplant/i.test(treatment.name));

        if (focusType === 'ivf') return isIvfProc;
        if (focusType === 'eye') return isEyeProc;
        if (focusType === 'pediatric') return dept === 'pediatrics' || isPaedProc;
        if (focusType === 'maternity') return dept === 'gynecology' || dept === 'pediatrics' || isIvfProc;
        if (focusType === 'cancer') return isCancerProc;
        if (focusType === 'cardiac') return isCardiacProc;
        if (focusType === 'spine') return isSpineProc || dept === 'orthopedics';
        if (focusType === 'renal') return isRenalProc;
        return true;
    }

    function focusBoost(focusType, dept, treatment) {
        const isPaedProc = treatment && /paediatric|pediatric/i.test(treatment.name);
        const isIvfProc = dept === 'ivf' || (treatment && /\bivf\b|\biui\b|fertil/i.test(treatment.name));
        if (focusType === 'ivf' && isIvfProc) return 85;
        if (focusType === 'maternity' && isIvfProc) return 45;
        if (focusType === 'pediatric' && (dept === 'pediatrics' || isPaedProc)) return 75;
        if (focusType === 'cancer' && (dept === 'oncology' || dept === 'hematology')) return 75;
        if (focusType === 'cardiac' && (dept === 'cardiology' || dept === 'vascular')) return 95;
        if (focusType === 'spine' && (dept === 'spine-surgery' || (treatment && /spine|scoliosis|tlif|lumbar/i.test(treatment.name)))) return 75;
        if (focusType === 'renal' && (dept === 'urology' || dept === 'nephrology' || (treatment && /kidney|renal|prostate|pcnl|rirs|turp|urethroplasty/i.test(treatment.name)))) return 70;
        if (focusType === 'liver-quaternary' && (dept === 'transplant' || dept === 'gastroenterology' || (treatment && /liver/i.test(treatment.name)))) return 60;
        return 0;
    }

    function treatmentRegexFor(t) {
        if (TREATMENT_RE[t.id]) return TREATMENT_RE[t.id];
        const clean = t.name.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
        if (!clean) return null;
        return new RegExp(clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    }

    function rankHospitals({ mode = 'overall', speciality = null, treatment = null, limit = 10 } = {}) {
        const dept = treatment?.department || speciality?.department || null;
        const relatedDepts = speciality?.relatedDepts || (dept === 'spine-surgery' ? ['neurology', 'orthopedics'] : dept === 'transplant' ? ['gastroenterology', 'nephrology', 'urology', 'cardiology'] : dept === 'vascular' ? ['cardiology'] : []);
        const matchRe = treatment ? treatmentRegexFor(treatment) : speciality?.matchRe || null;
        const hasSpecificTechRule = !!(treatment && TREATMENT_RE[treatment.id]);

        const candidates = [];
        for (const h of D.hospitals) {
            const p = profiles.get(h.id);
            if (!p) continue;
            if (mode === 'overall') {
                if (p.focusType !== 'general' && p.focusType !== 'liver-quaternary') continue;
                if (!p.det.tabs?.length) continue;
            } else if (!isCompatibleFocus(p.focusType, dept, treatment)) {
                continue;
            }

            const inCatalogDept = !dept || (h.departments || []).includes(dept);
            const inRelatedDept = relatedDepts.some(rd => (h.departments || []).includes(rd));
            const hasSpecialityText = matchRe ? matchRe.test(p.clinicalText) : false;
            const hasDeptDoctor = dept ? p.hospDocs.some(d => (d.departments || []).includes(dept)) : false;
            const hasRelatedDoctor = relatedDepts.some(rd => p.hospDocs.some(d => (d.departments || []).includes(rd)));

            if (mode !== 'overall' && !inCatalogDept && !hasSpecialityText && !hasDeptDoctor && !inRelatedDept && !hasRelatedDoctor) {
                continue;
            }

            let score = p.baseScore;
            let tier = 0; // 3 = exact procedure/tech, 2 = dept match, 1 = related dept fallback
            if (mode === 'overall') {
                tier = 3;
            } else {
                if (hasSpecialityText) {
                    score += hasSpecificTechRule ? 75 : 35;
                    tier = 3;
                }
                if (inCatalogDept) { score += 22; tier = Math.max(tier, 2); }
                if (hasDeptDoctor) { score += 14; tier = Math.max(tier, 2); }
                if (!inCatalogDept && (inRelatedDept || hasRelatedDoctor)) { score += 8; tier = Math.max(tier, 1); }
                score += focusBoost(p.focusType, dept, treatment);
                if (treatment && /paediatric|pediatric/i.test(treatment.name) && (h.departments || []).includes('pediatrics')) score += 18;
            }

            // Require a rich detail profile to enter Top 10 unless pool is short
            const detailTier = p.det.tabs?.length ? 1 : 0;
            candidates.push({ profile: p, score, tier, detailTier, hasExactMatch: hasSpecialityText });
        }

        candidates.sort((a, b) =>
            (b.detailTier - a.detailTier) ||
            (b.score - a.score) ||
            ((b.profile.hospital.doctors || 0) - (a.profile.hospital.doctors || 0))
        );

        const maxPerChain = mode === 'overall' ? 2 : 3;
        const selected = [];
        const deferred = [];
        const chainCounts = new Map();

        for (const c of candidates) {
            if (selected.length >= limit) break;
            const grp = chainGroup(c.profile.hospital);
            const cnt = chainCounts.get(grp) || 0;
            if (cnt < maxPerChain || (c.hasExactMatch && selected.length < 3)) {
                selected.push(c);
                chainCounts.set(grp, cnt + 1);
            } else {
                deferred.push(c);
            }
        }
        for (const c of deferred) {
            if (selected.length >= limit) break;
            selected.push(c);
        }

        return {
            top: selected.map(c => ({ ...c.profile, rankScore: c.score, hasExactMatch: c.hasExactMatch })),
            poolCount: candidates.length,
        };
    }

    return {
        profiles,
        rankHospitals,
        treatmentHospitalSlug,
        treatmentListiclePath,
    };
}

// Same-intent LSI keywords (synonyms, medical acronyms, and patient search phrases) per treatment
const TREATMENT_LSI = {
    'angioplasty-stent': ['coronary angioplasty', 'PTCA stenting', 'heart stent surgery hospitals', 'interventional cardiology centres'],
    'atrial-septal-defect-asd-closure': ['ASD device closure', 'hole in heart surgery', 'congenital heart defect repair'],
    'bentall-surgery': ['aortic root replacement', 'composite valve graft surgery', 'ascending aortic aneurysm repair'],
    'tumour-removal-surgery': ['cardiac myxoma removal', 'heart tumor excision surgery', 'cardiothoracic oncology centres'],
    'tavr-procedure': ['heart stenting (PTCA)', 'balloon angioplasty', 'blocked coronary artery treatment'],
    'coronary-artery-bypass-cabg': ['heart bypass surgery', 'CABG surgery', 'beating-heart bypass grafting', 'open heart surgery hospitals'],
    'eps-rfa-procedure': ['electrophysiology study', 'radiofrequency catheter ablation', 'cardiac arrhythmia treatment'],
    'fontan-procedure': ['single-ventricle congenital heart surgery', 'paediatric cardiothoracic surgery', 'Fontan palliation'],
    'heart-transplant': ['cardiac transplantation', 'end-stage heart failure surgery', 'donor heart transplant centres'],
    'heart-valve-replacement-avr-mvr': ['AVR and MVR surgery', 'aortic and mitral valve replacement', 'minimally invasive heart valve repair'],
    'icd-implantation': ['implantable cardioverter defibrillator', 'sudden cardiac arrest prevention device', 'cardiac rhythm centres'],
    'paediatric-heart-surgery': ['left ventricular assist device (LVAD)', 'mechanical heart pump implant', 'advanced heart failure centres'],
    'paediatric-heart-surgery-2': ['transcatheter mitral valve repair (TMVR)', 'non-surgical mitral regurgitation treatment', 'structural heart centres'],
    'pacemaker-surgery': ['permanent pacemaker implantation', 'bradycardia heart device surgery', 'dual-chamber pacemaker centres'],
    'paediatric-glenn-procedure': ['bidirectional Glenn shunt', 'paediatric congenital heart surgery', 'cyanotic heart defect repair'],
    'angioplasty-stent-2': ['children heart surgery', 'congenital heart defect repair', 'paediatric cardiothoracic centres'],
    'tavi-procedure': ['transcatheter aortic valve implantation', 'non-surgical aortic valve replacement', 'minimally invasive TAVR/TAVI'],
    'tavr-procedure-2': ['transcatheter aortic valve replacement', 'keyhole aortic valve replacement (TAVI)', 'structural heart centres'],
    'abdominoplasty': ['tummy tuck surgery', 'abdominal wall reconstruction', 'excess skin & fat removal'],
    'arm-lift': ['brachioplasty', 'upper arm contouring surgery', 'post-weight-loss arm lift'],
    'pectoral-implant-surgery': ['FUE beard restoration', 'facial hair transplant', 'moustache and beard grafting'],
    'body-lift-surgery': ['circumferential lower body lift', 'post-bariatric body contouring', 'panniculectomy & skin tightening'],
    'bone-grafting': ['reconstructive bone graft', 'maxillofacial & orthopaedic grafting', 'microsurgical bone reconstruction'],
    'brow-lift': ['forehead lift surgery', 'endoscopic brow rejuvenation', 'facial aesthetic surgery'],
    'calf-implant-surgery': ['calf augmentation', 'lower leg contouring surgery', 'aesthetic plastic surgery'],
    'cranioplasty': ['skull defect reconstruction', 'cranial implant surgery', 'neuro-reconstructive plastic surgery'],
    'ear-neck-reconstruction': ['head and neck microvascular reconstruction', 'otoplasty & auricular repair', 'post-cancer reconstructive surgery'],
    'fillers': ['dermal fillers', 'non-surgical facial rejuvenation', 'hyaluronic acid aesthetic treatments'],
    'gender-affirmation-surgery': ['gender reassignment surgery', 'transgender reconstructive surgery', 'affirmation surgery centres'],
    'hair-transplant': ['FUE and FUT hair restoration', 'follicular unit hair grafting', 'hair loss & scalp transplant centres'],
    'laser-treatment': ['aesthetic laser resurfacing', 'cosmetic skin laser therapy', 'scar & pigmentation laser care'],
    'liposuction': ['VASER and laser liposuction', 'body sculpting and fat removal', 'liposculpture surgery centres'],
    'lymph-node-transfer': ['vascularized lymph node transfer (VLNT)', 'lymphedema microsurgery', 'supermicrosurgery lymphatic care'],
    'mommy-makeover': ['post-pregnancy body contouring', 'combined tummy tuck & breast lift', 'cosmetic body surgery'],
    'nerve-transfer': ['peripheral nerve reconstruction', 'brachial plexus microsurgery', 'nerve grafting & repair'],
    'scar-revision': ['surgical scar correction', 'keloid & burn scar reconstruction', 'plastic & laser scar treatment'],
    'skull-base-reconstruction': ['cranial base microvascular repair', 'post-tumor skull base flap surgery', 'ENT & neuro-plastic reconstruction'],
    'tendon-transfer': ['hand & upper-limb tendon reconstruction', 'functional tendon repair microsurgery', 'orthoplastic reconstruction'],
    'tummy-tuck': ['abdominoplasty', 'diastasis recti & loose skin repair', 'abdominal contouring surgery'],
    'vaginal-rejuvenation-tightening-procedures': ['vaginoplasty & labiaplasty', 'cosmetic gynaecology procedures', 'pelvic floor aesthetic repair'],
    'vascular-bypass-surgery': ['microvascular free flap & bypass repair', 'limb & arterial bypass reconstruction'],
    'hysterectomy': ['uterus removal surgery', 'abdominal & vaginal hysterectomy', 'fibroid & uterine surgery centres'],
    'laparoscopic-hysterectomy': ['total laparoscopic hysterectomy (TLH)', 'keyhole uterus removal', 'minimally invasive & robotic hysterectomy'],
    'myomectomy': ['uterine fibroid removal surgery', 'fertility-preserving fibroid surgery', 'laparoscopic & hysteroscopic myomectomy'],
    'ovarian-surgery': ['ovarian cystectomy & oophorectomy', 'laparoscopic ovarian tumor surgery', 'gynaecologic laparoscopy'],
    'urinary-bladder-surgery': ['urogynaecology & bladder repair', 'pelvic organ prolapse & sling surgery', 'bladder reconstruction'],
    'uterine-surgery': ['hysteroscopic uterine repair', 'uterine septum & polyp surgery', 'reproductive gynaecology'],
    'iui': ['intrauterine insemination', 'fertility & ovulation induction', 'assisted conception clinics'],
    'in-vitro-fertilisation': ['IVF and ICSI treatment', 'test tube baby centres', 'assisted reproductive technology (ART) & PGT'],
    'brain-tumor-neuronavigation-surgery': ['craniotomy & brain tumor excision', 'intraoperative MRI (iMRI) neurosurgery', 'awake brain mapping surgery'],
    'cyberknife-surgery': ['CyberKnife robotic radiosurgery', 'frameless stereotactic body radiotherapy (SBRT/SRS)', 'non-invasive tumor radiation'],
    'deep-brain-stimulation-dbs': ['DBS surgery', 'Parkinson\'s & dystonia neurosurgery', 'stereotactic brain electrode implant'],
    'dsa-angioplasty-digital-subtraction-angiography-neurovascular-stenting': ['digital subtraction angiography', 'neurovascular aneurysm coiling & carotid stenting', 'interventional neuroradiology'],
    'epilepsy-surgery': ['refractory epilepsy resection', 'seizure focus neurosurgery', 'video-EEG & stereo-EEG epilepsy centres'],
    'gamma-knife-radiosurgery': ['stereotactic brain radiosurgery', 'non-invasive AVM & acoustic neuroma treatment', 'Gamma Knife centres'],
    'motor-neuron-disease-mnd-care': ['ALS & MND multidisciplinary care', 'neuromuscular neurology centres', 'respiratory & neuro-rehabilitation'],
    'neuro-rehabilitation': ['stroke & spinal injury rehabilitation', 'robotic gait & neuro-physiotherapy', 'post-neurosurgery recovery'],
    'parkinsons-disease-management': ['Parkinson\'s & movement disorder clinics', 'DBS evaluation & levodopa pump therapy'],
    'pituitary-tumour-surgery': ['endoscopic pituitary adenoma removal', 'skull-base neurosurgery', 'transsphenoidal pituitary resection'],
    'speech-language-therapy': ['post-stroke dysphagia & aphasia therapy', 'paediatric & adult speech rehabilitation'],
    'tnts-surgery-transnasal-transsphenoidal-surgery': ['endoscopic transnasal pituitary surgery', 'scarless nasal skull-base tumor removal'],
    'adult-bone-marrow-transplant': ['haematopoietic stem cell transplant (HSCT)', 'allogeneic & autologous BMT', 'haploidentical BMT & HEPA isolation'],
    'car-t-cell-therapy': ['chimeric antigen receptor T-cell therapy', 'relapsed leukemia & lymphoma immunotherapy', 'cellular cancer therapy centres'],
    'hipec': ['hyperthermic intraperitoneal chemotherapy', 'cytoreductive cancer surgery (CRS-HIPEC)', 'peritoneal & ovarian cancer centres'],
    'paediatric-bone-marrow-transplant': ['children stem cell transplant', 'thalassemia, sickle cell & paediatric leukemia BMT', 'paediatric BMT units'],
    'proton-therapy': ['proton beam therapy (PBT)', 'pencil-beam scanning cancer radiation', 'paediatric & skull-base proton centres'],
    'ankle-arthroscopy': ['keyhole ankle joint surgery', 'ankle impingement & cartilage repair', 'sports orthopaedic centres'],
    'anterior-cruciate-ligament-surgery': ['ACL reconstruction surgery', 'arthroscopic knee ligament repair', 'sports medicine & knee injury centres'],
    'arthroplasty': ['joint replacement surgery', 'robotic knee, hip & shoulder arthroplasty', 'orthopaedic implant centres'],
    'elbow-arthroscopy': ['keyhole elbow surgery', 'loose body & tennis elbow arthroscopy', 'upper-limb orthopaedic centres'],
    'foot-ankle-surgery': ['foot and ankle reconstruction', 'achilles tendon, bunion & deformity surgery', 'orthopaedic foot specialists'],
    'hip-replacement': ['total hip replacement (THR)', 'hip arthroplasty', 'bilateral & robotic hip implant surgery'],
    'joint-revision-surgery': ['revision knee & hip replacement', 'failed implant & periprosthetic joint surgery', 'complex arthroplasty centres'],
    'limb-salvage-surgery': ['orthopaedic oncology limb preservation', 'bone sarcoma megaprosthesis reconstruction', 'musculoskeletal cancer surgery'],
    'shoulder-arthroscopy': ['rotator cuff & Bankart repair', 'keyhole shoulder stabilization surgery', 'sports shoulder orthopaedics'],
    'total-knee-replacement': ['TKR surgery', 'total knee arthroplasty', 'robotic & bilateral knee replacement', 'knee implant surgery hospitals'],
    'decompression-fusion': ['spinal stenosis decompression', 'lumbar & cervical spinal fusion', 'laminectomy & stabilization'],
    'lumbar-microdiscectomy': ['slip disc & herniated disc surgery', 'sciatica nerve decompression', 'microscopic spine surgery'],
    'scoliosis-surgery': ['spinal deformity & curvature correction', 'paediatric & adult scoliosis fusion', 'neuromonitoring spine centres'],
    'spinal-cord-surgery': ['intradural & intramedullary spine surgery', 'complex spinal cord decompression', 'neuro-spine institutes'],
    'spinal-foramen-magnum-decompression': ['craniovertebral junction (CVJ) surgery', 'Chiari malformation decompression', 'posterior fossa & C1-C2 spine care'],
    'spine-endoscopic-surgery': ['keyhole endoscopic discectomy', 'minimally invasive spine surgery (MISS)', 'stitchless slip disc surgery'],
    'tlif-1-level-transforaminal-lumbar-interbody-fusion': ['transforaminal lumbar interbody fusion', 'MIS-TLIF single-level spine fusion', 'spondylolisthesis stabilization'],
    'tumor-in-spinal-cord': ['spinal cord tumor excision', 'microsurgical spine oncology', 'intraoperative neuromonitoring spine centres'],
    'kidney-transplant': ['renal transplantation', 'living donor & ABO-incompatible kidney transplant', 'swap & HLA cross-match renal centres'],
    'liver-transplant': ['living donor liver transplantation (LDLT)', 'adult & paediatric liver transplant', 'hepatobiliary (HPB) transplant centres'],
    'auto-transplant-surgery': ['renal autotransplantation', 'kidney-sparing bench surgery', 'complex renovascular & ureteric repair'],
    'cystoscopy': ['diagnostic & therapeutic bladder endoscopy', 'TURBT & urethral stricture evaluation'],
    'microscopic-varicocelectomy': ['microsurgical varicocele repair', 'male infertility & subinguinal varicocelectomy', 'andrology centres'],
    'nephrectomy': ['partial & radical kidney removal', 'laparoscopic & open renal cancer surgery'],
    'pcnl-procedure': ['percutaneous nephrolithotomy', 'keyhole large kidney stone removal', 'mini-PCNL urology centres'],
    'rarp': ['robot-assisted radical prostatectomy', 'Da Vinci prostate cancer surgery', 'nerve-sparing robotic urology'],
    'rirs-stenting': ['retrograde intrarenal surgery', 'flexible ureteroscopy & holmium laser kidney stone removal', 'DJ stenting'],
    'robotic-nephrectomy': ['Da Vinci partial nephrectomy', 'nephron-sparing robotic kidney cancer surgery'],
    'robotic-prostatectomy': ['robot-assisted prostate cancer surgery (RARP)', 'Da Vinci robotic urology centres'],
    'robotic-radical-prostatectomy': ['nerve-sparing RARP', 'Da Vinci Xi prostate cancer removal', 'robotic uro-oncology institutes'],
    'turp': ['transurethral resection of the prostate', 'enlarged prostate (BPH) laser & bipolar TURP', 'HoLEP centres'],
    'urethroplasty': ['urethral stricture reconstruction', 'buccal mucosal graft urethroplasty', 'reconstructive urology centres'],
    'endovascular-surgery': ['EVAR & TEVAR aortic repair', 'minimally invasive catheter vascular surgery', 'hybrid angioplasty centres'],
    'laser-ablation-therapy': ['endovenous laser ablation (EVLA/EVLT)', 'varicose vein thermal closure'],
    'laser-treatment-for-varicose-veins': ['EVLA / EVLT laser vein surgery', 'pain-free varicose veins & venous ulcer treatment'],
    'open-bypass-surgery': ['peripheral arterial bypass grafting', 'aorto-femoral & fem-pop bypass surgery', 'limb-saving vascular surgery'],
    'phlebectomy': ['ambulatory microphlebectomy', 'superficial varicose vein removal'],
    'thrombectomy': ['mechanical clot retrieval', 'DVT & acute stroke/arterial thrombectomy', 'emergency vascular intervention'],
    'venous-angioplasty': ['deep vein stenting & venoplasty', 'iliac & central venous stenosis treatment'],
};

function treatmentLsiTerms(t) {
    return TREATMENT_LSI[t.id] || [
        `best hospitals for ${t.name} in India`,
        `${t.name} treatment centres`,
        `accredited ${t.department} hospitals for international patients`,
    ];
}

module.exports = {
    OVERALL_LISTICLE,
    SPECIALITY_LISTICLES,
    SPECIALITY_BY_DEPT,
    treatmentHospitalSlug,
    treatmentListiclePath,
    treatmentLsiTerms,
    createHospitalAnalyzer,
};

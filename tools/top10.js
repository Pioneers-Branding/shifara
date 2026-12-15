// Shifara Health - "Top 10 [Specialist] in India" curated department pages.
// Called by tools/build.js.
const { SPECIALITY_BY_DEPT } = require('./hospital-listicle-data.js');

module.exports = function buildTop10({ UI, SITE, detailData, T, write, layout }) {
    const { D, HOME, esc, svg, asset, deptName, cityName, link, listUrl, wa, startingPrice, initials,
        hospitalCard, doctorCard, treatmentCard, hospitalLabel } = UI;

    const LEADERSHIP_RE = /\b(chairman|vice\s*chairman|director|hod|head|chief|principal)\b/i;

    const TOP10_CONFIG = [
        {
            slug: 'top-10-neurosurgeons-in-india',
            department: 'neurology',
            title: 'Top 10 Neurosurgeons in India (2026) – Best Brain & Spine Doctors',
            metaTitle: 'Top 10 Neurosurgeons in India (2026)',
            description: 'Compare the top 10 neurosurgeons in India at JCI and NABH accredited hospitals. View experience, credentials, consultation fees, and all 62 neurology specialists.',
            h1: 'Top 10 Neurosurgeons in India',
            lead: 'Meet India\'s most experienced brain and spine neurosurgeons at JCI & NABH accredited hospitals. Compare surgical expertise, hospital affiliations, and request a free second opinion before you travel.',
            specialistPlural: 'Neurosurgeons',
            specialistSingular: 'Neurosurgeon',
            procedures: 'brain tumors, Deep Brain Stimulation (DBS), CyberKnife radiosurgery, aneurysms, and minimally invasive spine surgery',
            hospitalTech: 'intraoperative imaging, CyberKnife, and dedicated neuro-ICU care',
        },
        {
            slug: 'top-10-cardiac-surgeons-in-india',
            department: 'cardiology',
            title: 'Top 10 Cardiac Surgeons & Cardiologists in India (2026)',
            metaTitle: 'Top 10 Cardiac Surgeons in India (2026)',
            description: 'Compare the top 10 cardiac surgeons and cardiologists in India at JCI and NABH accredited heart hospitals. View experience, fees, and all 62 heart specialists.',
            h1: 'Top 10 Cardiac Surgeons & Cardiologists in India',
            lead: 'Consult India\'s leading heart surgeons and interventional cardiologists at JCI & NABH accredited cardiac centres. Compare bypass, valve replacement, and TAVI expertise.',
            specialistPlural: 'Cardiac Surgeons',
            specialistSingular: 'Cardiac Specialist',
            procedures: 'coronary artery bypass (CABG), heart valve replacement, TAVI/TAVR, angioplasty, and congenital heart surgery',
            hospitalTech: 'hybrid cath labs, robotic cardiac suites, and specialized cardiac ICUs',
        },
        {
            slug: 'top-10-oncologists-in-india',
            department: 'oncology',
            title: 'Top 10 Oncologists & Cancer Surgeons in India (2026)',
            metaTitle: 'Top 10 Oncologists in India (2026)',
            description: 'Compare the top 10 oncologists and cancer surgeons in India at JCI and NABH accredited cancer hospitals. View experience, fees, and all 87 oncology specialists.',
            h1: 'Top 10 Oncologists & Cancer Surgeons in India',
            lead: 'Connect with India\'s top surgical, medical, and radiation oncologists at accredited cancer centres. Get multidisciplinary tumor board opinions before you travel.',
            specialistPlural: 'Oncologists',
            specialistSingular: 'Oncologist',
            procedures: 'robotic cancer surgery, HIPEC, proton therapy, immunotherapy, targeted therapy, and bone marrow transplantation',
            hospitalTech: 'multidisciplinary tumor boards, proton therapy, TrueBeam radiation, and robotic surgical systems',
        },
        {
            slug: 'top-10-orthopedic-surgeons-in-india',
            department: 'orthopedics',
            title: 'Top 10 Orthopedic & Joint Replacement Surgeons in India (2026)',
            metaTitle: 'Top 10 Orthopedic Surgeons in India (2026)',
            description: 'Compare the top 10 orthopedic and joint replacement surgeons in India at accredited hospitals. View experience, fees, and all 67 orthopedic specialists.',
            h1: 'Top 10 Orthopedic & Joint Replacement Surgeons in India',
            lead: 'Find India\'s most experienced orthopedic and robotic joint replacement surgeons. Compare knee, hip, and spine surgery credentials and get a free cost estimate.',
            specialistPlural: 'Orthopedic Surgeons',
            specialistSingular: 'Orthopedic Surgeon',
            procedures: 'robotic total knee replacement, hip replacement, arthroscopy, revision joint surgery, and complex trauma reconstruction',
            hospitalTech: 'MAKO & robotic joint replacement systems, laminar-flow OTs, and dedicated physiotherapy units',
        },
        {
            slug: 'top-10-gastroenterologists-in-india',
            department: 'gastroenterology',
            title: 'Top 10 Gastroenterologists & Liver Specialists in India (2026)',
            metaTitle: 'Top 10 Gastroenterologists in India (2026)',
            description: 'Compare the top 10 gastroenterologists and hepatologists in India at accredited hospitals. View experience, fees, and all 35 GI & liver specialists.',
            h1: 'Top 10 Gastroenterologists & Liver Specialists in India',
            lead: 'Consult India\'s senior medical and surgical gastroenterologists, hepatologists, and liver transplant specialists at JCI & NABH accredited hospitals.',
            specialistPlural: 'Gastroenterologists',
            specialistSingular: 'Gastroenterologist',
            procedures: 'liver transplantation, ERCP, endoscopic ultrasound, IBD management, and minimally invasive GI cancer surgery',
            hospitalTech: 'advanced endoscopy suites, FibroScan diagnostics, and dedicated hepatobiliary ICUs',
        },
        {
            slug: 'top-10-urologists-in-india',
            department: 'urology',
            title: 'Top 10 Urologists & Kidney Transplant Surgeons in India (2026)',
            metaTitle: 'Top 10 Urologists in India (2026)',
            description: 'Compare the top 10 urologists and robotic uro-oncologists in India at accredited hospitals. View experience, fees, and all 36 urology specialists.',
            h1: 'Top 10 Urologists & Kidney Transplant Surgeons in India',
            lead: 'Compare India\'s top urologists specializing in robotic prostatectomy, kidney transplantation, PCNL, RIRS, and reconstructive urology.',
            specialistPlural: 'Urologists',
            specialistSingular: 'Urologist',
            procedures: 'robotic radical prostatectomy, kidney transplantation, RIRS, PCNL, TURP, and urethroplasty',
            hospitalTech: 'da Vinci robotic surgical systems, holmium lasers, and dedicated transplant ICUs',
        },
        {
            slug: 'top-10-gynecologists-in-india',
            department: 'gynecology',
            title: 'Top 10 Gynecologists & Obstetricians in India (2026)',
            metaTitle: 'Top 10 Gynecologists in India (2026)',
            description: 'Compare the top 10 gynecologists and laparoscopic gyne-surgeons in India at accredited hospitals. View experience, fees, and all 48 gynecology specialists.',
            h1: 'Top 10 Gynecologists & Obstetricians in India',
            lead: 'Connect with India\'s leading gynecologists, robotic gyne-surgeons, and high-risk obstetrics specialists at JCI & NABH accredited hospitals.',
            specialistPlural: 'Gynecologists',
            specialistSingular: 'Gynecologist',
            procedures: 'laparoscopic hysterectomy, myomectomy, endometriosis surgery, gynecologic oncology, and high-risk pregnancy care',
            hospitalTech: 'minimally invasive 3D laparoscopy, robotic surgery suites, and Level III NICU support',
        },
        {
            slug: 'top-10-pediatricians-in-india',
            department: 'pediatrics',
            title: 'Top 10 Pediatricians & Pediatric Surgeons in India (2026)',
            metaTitle: 'Top 10 Pediatricians in India (2026)',
            description: 'Compare the top 10 pediatricians and pediatric surgeons in India at accredited children\'s hospitals. View experience, fees, and all 38 pediatric specialists.',
            h1: 'Top 10 Pediatricians & Pediatric Surgeons in India',
            lead: 'Find India\'s most trusted pediatric specialists, pediatric cardiac surgeons, and neonatologists for international patients seeking specialized child care.',
            specialistPlural: 'Pediatricians',
            specialistSingular: 'Pediatric Specialist',
            procedures: 'pediatric cardiac surgery, neonatal intensive care, pediatric bone marrow transplant, and congenital anomaly correction',
            hospitalTech: 'Level III NICUs, pediatric ICUs, and child-friendly multi-specialty surgical units',
        },
        {
            slug: 'top-10-nephrologists-in-india',
            department: 'nephrology',
            title: 'Top 10 Nephrologists & Kidney Specialists in India (2026)',
            metaTitle: 'Top 10 Nephrologists in India (2026)',
            description: 'Compare the top 10 nephrologists and kidney transplant physicians in India at accredited hospitals. View experience, fees, and all 34 nephrology specialists.',
            h1: 'Top 10 Nephrologists & Kidney Specialists in India',
            lead: 'Consult India\'s senior nephrologists and renal transplant specialists for chronic kidney disease, ABO-incompatible transplants, and dialysis care.',
            specialistPlural: 'Nephrologists',
            specialistSingular: 'Nephrologist',
            procedures: 'living donor kidney transplant, ABO-incompatible transplant, CRRT, and complex glomerular disease management',
            hospitalTech: 'dedicated renal transplant ICUs, HLA tissue-typing labs, and advanced hemodialysis units',
        },
        {
            slug: 'top-10-ent-specialists-in-india',
            department: 'ent',
            title: 'Top 10 ENT Surgeons & Cochlear Implant Specialists in India (2026)',
            metaTitle: 'Top 10 ENT Surgeons in India (2026)',
            description: 'Compare the top 10 ENT surgeons in India at JCI and NABH accredited hospitals. View experience, fees, and all 24 ENT specialists.',
            h1: 'Top 10 ENT Surgeons in India',
            lead: 'Compare India\'s leading ENT, skull-base, and head & neck surgeons specializing in cochlear implants, endoscopic sinus surgery, and micro-ear procedures.',
            specialistPlural: 'ENT Surgeons',
            specialistSingular: 'ENT Surgeon',
            procedures: 'cochlear implantation, functional endoscopic sinus surgery (FESS), tympanoplasty, and head & neck tumor surgery',
            hospitalTech: 'navigation-guided FESS systems, laser microsurgery, and audiology rehabilitation centres',
        },
        {
            slug: 'top-10-hematologists-in-india',
            department: 'hematology',
            title: 'Top 10 Hematologists & BMT Specialists in India (2026)',
            metaTitle: 'Top 10 Hematologists in India (2026)',
            description: 'Compare the top 10 hematologists and bone marrow transplant (BMT) specialists in India at accredited hospitals. View all 18 hematology doctors.',
            h1: 'Top 10 Hematologists & BMT Specialists in India',
            lead: 'Consult India\'s senior hematologists and bone marrow transplant specialists for leukemia, lymphoma, thalassemia, sickle cell anemia, and CAR-T therapy.',
            specialistPlural: 'Hematologists',
            specialistSingular: 'Hematologist',
            procedures: 'allogeneic & autologous bone marrow transplant (BMT), haploidentical transplant, CAR-T cell therapy, and leukemia treatment',
            hospitalTech: 'HEPA-filtered BMT isolation units, apheresis centres, and molecular hematopathology labs',
        },
        {
            slug: 'top-10-internal-medicine-doctors-in-india',
            department: 'internal-medicine',
            title: 'Top 10 Internal Medicine Physicians in India (2026)',
            metaTitle: 'Top 10 Internal Medicine Doctors in India (2026)',
            description: 'Compare the top 10 internal medicine specialists in India at JCI and NABH accredited hospitals. View experience, credentials, and all 16 physicians.',
            h1: 'Top 10 Internal Medicine Physicians in India',
            lead: 'Connect with India\'s most experienced internal medicine physicians for complex multi-system diagnoses, infectious diseases, and chronic care coordination.',
            specialistPlural: 'Internal Medicine Doctors',
            specialistSingular: 'Internal Medicine Specialist',
            procedures: 'complex diagnostic evaluations, autoimmune disorder management, diabetes care, and multi-organ disease coordination',
            hospitalTech: 'comprehensive diagnostic imaging, multidisciplinary specialty panels, and intensive care support',
        },
        {
            slug: 'top-10-plastic-surgeons-in-india',
            department: 'cosmetic',
            title: 'Top 10 Cosmetic & Plastic Surgeons in India (2026)',
            metaTitle: 'Top 10 Plastic Surgeons in India (2026)',
            description: 'Compare the top 10 cosmetic, reconstructive, and plastic surgeons in India at accredited hospitals. View experience, fees, and all 15 specialists.',
            h1: 'Top 10 Cosmetic & Plastic Surgeons in India',
            lead: 'Find India\'s board-certified plastic, reconstructive, and aesthetic surgeons at accredited hospitals for safe cosmetic and microvascular procedures.',
            specialistPlural: 'Plastic Surgeons',
            specialistSingular: 'Plastic Surgeon',
            procedures: 'liposuction, tummy tuck (abdominoplasty), hair transplant, rhinoplasty, breast reconstruction, and microvascular surgery',
            hospitalTech: 'accredited sterile surgical suites, microvascular microscopes, and private international recovery wards',
        },
        {
            slug: 'top-10-pulmonologists-in-india',
            department: 'pulmonology',
            title: 'Top 10 Pulmonologists & Chest Specialists in India (2026)',
            metaTitle: 'Top 10 Pulmonologists in India (2026)',
            description: 'Compare the top 10 pulmonologists and interventional chest specialists in India at accredited hospitals. View experience and all 13 lung doctors.',
            h1: 'Top 10 Pulmonologists & Chest Specialists in India',
            lead: 'Consult India\'s leading pulmonologists and sleep medicine specialists for ILD, COPD, bronchoscopy, lung transplant evaluation, and critical care.',
            specialistPlural: 'Pulmonologists',
            specialistSingular: 'Pulmonologist',
            procedures: 'EBUS bronchoscopy, interstitial lung disease (ILD) management, sleep apnea care, and lung transplant evaluation',
            hospitalTech: 'interventional bronchoscopy suites, ECMO life support, and pulmonary rehabilitation units',
        },
        {
            slug: 'top-10-general-surgeons-in-india',
            department: 'general-surgery',
            title: 'Top 10 General & Laparoscopic Surgeons in India (2026)',
            metaTitle: 'Top 10 General Surgeons in India (2026)',
            description: 'Compare the top 10 general, laparoscopic, and robotic surgeons in India at JCI and NABH accredited hospitals. View all 152 listed surgeons.',
            h1: 'Top 10 General & Laparoscopic Surgeons in India',
            lead: 'Compare India\'s most experienced general, GI, and robotic surgeons performing minimally invasive hernia, gallbladder, colorectal, and bariatric procedures.',
            specialistPlural: 'General Surgeons',
            specialistSingular: 'General Surgeon',
            procedures: 'laparoscopic cholecystectomy, robotic hernia repair, colorectal surgery, thyroid surgery, and minimally invasive GI procedures',
            hospitalTech: '4K laparoscopic towers, robotic surgical platforms, and rapid-recovery surgical wards',
        },
    ];

    const strip = html => html.replace(/<[^>]+>/g, '').trim();
    const truncate = (s, max = 230) => s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';

    const COUNTRIES = ['Bangladesh', 'Iraq', 'Iran', 'Saudi Arabia', 'Yemen', 'Oman', 'Nigeria', 'Kenya', 'Ethiopia', 'Tanzania', 'Uganda',
        'Ghana', 'Sudan', 'South Sudan', 'Somalia', 'Rwanda', 'Zambia', 'Zimbabwe', 'Cameroon', 'DR Congo', 'Mozambique', 'Malawi', 'Egypt', 'Other'];

    function sideQuoteBox(subject) {
        return `
                    <div class="dt-quote" id="dtSideQuote">
                        <form class="dt-quote-form" data-form="Top 10 quote box" accept-charset="UTF-8" action="https://app.formester.com/forms/HmhWy3jl2/submissions" method="POST">
                            <input type="hidden" name="subject" value="${esc(subject)}">
                            <span class="dt-quote-kicker">100% free · reply within 24 hrs</span>
                            <h3>Get a free opinion</h3>
                            <p class="dt-quote-sub">from top ${esc(subject)} in India</p>
                            <div class="d-grid gap-2">
                                <input class="form-control" name="name" required placeholder="Full name" aria-label="Full name">
                                <select class="form-select" name="country" required aria-label="Country"><option value="">Your country</option>${COUNTRIES.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
                                <input class="form-control" name="phone" type="tel" required placeholder="WhatsApp / phone with country code" aria-label="Phone">
                                <input class="form-control" name="email" type="email" required placeholder="Email address" aria-label="Email">
                                <textarea class="form-control" name="message" rows="2" placeholder="Briefly describe the condition (optional)" aria-label="Message"></textarea>
                                <div class="form-check dt-consent">
                                    <input class="form-check-input" type="checkbox" id="t10Consent" required>
                                    <label class="form-check-label" for="t10Consent">I consent to Shifara Health using my details and health information to prepare a treatment plan, share it with the hospitals and doctors I choose, and contact me. <a href="/privacy-policy/" target="_blank">Privacy Policy</a></label>
                                </div>
                                <button class="btn btn-coral w-100" type="submit">Request free opinion ${svg('arrow', 'i')}</button>
                            </div>
                            <p class="dt-quote-note">${svg('shield')}Your reports are shared only with hospitals you approve.</p>
                        </form>
                    </div>`;
    }

    function doctorDetailSummary(doc) {
        const det = detailData('doctors', doc.id);
        let bio = '';
        const expertise = [];
        if (det && Array.isArray(det.tabs)) {
            const aboutTab = det.tabs.find(t => /about/i.test(t.title));
            if (aboutTab && Array.isArray(aboutTab.blocks)) {
                const p = aboutTab.blocks.find(b => b.t === 'p' && b.text);
                if (p) bio = truncate(p.text, 240);
            }
            const expTab = det.tabs.find(t => /expertise|special/i.test(t.title));
            if (expTab && Array.isArray(expTab.blocks)) {
                for (const b of expTab.blocks) {
                    if (b.t === 'li' && (b.lead || b.text)) {
                        expertise.push(b.lead || truncate(b.text, 55));
                        if (expertise.length >= 4) break;
                    }
                }
            }
        }
        return { fee: det?.fee || '', bio, expertise };
    }

    function rankDoctors(docs) {
        return [...docs].sort((a, b) => {
            const expDiff = (b.experience || 0) - (a.experience || 0);
            if (expDiff !== 0) return expDiff;
            const aLead = LEADERSHIP_RE.test(a.designation || '') ? 1 : 0;
            const bLead = LEADERSHIP_RE.test(b.designation || '') ? 1 : 0;
            return bLead - aLead;
        });
    }

    for (const cfg of TOP10_CONFIG) {
        const deptDocs = rankDoctors(D.doctors.filter(d => (d.departments || []).includes(cfg.department)));
        const top10 = deptDocs.slice(0, 10);
        const remaining = deptDocs.slice(10);

        const deptTreatments = D.treatments.filter(t => t.department === cfg.department);
        const pricedTreatments = deptTreatments.filter(t => !!startingPrice(t.cost)).slice(0, 10);
        const deptHospitals = D.hospitals
            .filter(h => (h.departments || []).includes(cfg.department))
            .sort((a, b) => (b.doctors || 0) - (a.doctors || 0))
            .slice(0, 6);

        const enriched = top10.map(d => ({ ...d, ...doctorDetailSummary(d) }));
        const expVals = enriched.map(d => d.experience || 0).filter(Boolean);
        const minTop10Exp = expVals.length ? Math.min(...expVals) : 15;

        const cities = [...new Set(deptDocs.map(d => cityName(d.city)).filter(Boolean))];
        const costNums = pricedTreatments.flatMap(t => (t.cost.match(/\$[\d,]+/g) || []).map(v => +v.replace(/[$,]/g, ''))).filter(Boolean);
        const costRange = costNums.length ? `$${Math.min(...costNums).toLocaleString('en-US')} – $${Math.max(...costNums).toLocaleString('en-US')}` : 'On request';

        const comparisonRows = enriched.map((d, i) => `
                                    <tr>
                                        <td><b>#${i + 1}</b></td>
                                        <td><a href="${link.doctor(d.id)}"><b>${esc(d.name)}</b></a></td>
                                        <td>${d.experience ? `${d.experience}+ yrs` : 'Senior'}</td>
                                        <td>${d.hospitalId ? `<a href="${link.hospital(d.hospitalId)}">${esc(d.hospital)}</a>` : esc(d.hospital)}, ${esc(cityName(d.city))}</td>
                                        <td>${d.fee ? esc(d.fee) : 'On request'}</td>
                                        <td><a href="/book-consultation/?for=${encodeURIComponent(d.name)}" class="link-arrow">Consult</a></td>
                                    </tr>`).join('');

        const rankedCards = enriched.map((d, i) => {
            const url = link.doctor(d.id);
            const photo = d.image
                ? `<img src="${esc(asset(d.image))}" alt="${esc(d.name)}" loading="${i < 2 ? 'eager' : 'lazy'}">`
                : `<span class="lc-initials">${esc(initials(d.name))}</span>`;
            const hosp = d.hospitalId ? `<a href="${link.hospital(d.hospitalId)}">${esc(d.hospital)}</a>` : esc(d.hospital);
            return `
                        <article class="t10-card" id="rank-${i + 1}">
                            <div class="t10-top">
                                <a href="${url}" class="t10-photo">${photo}</a>
                                <div class="t10-head min-w-0 flex-grow-1">
                                    <span class="t10-rank">#${i + 1} ${esc(cfg.specialistSingular)}</span>
                                    <h3><a href="${url}">${esc(d.name)}</a></h3>
                                    <p class="t10-desig">${esc(d.designation)}</p>
                                    <div class="t10-badges">
                                        ${d.experience ? `<span>${svg('clock')}${d.experience}+ years experience</span>` : ''}
                                        <span>${svg('home')}${hosp}</span>
                                        <span>${svg('pin')}${esc(cityName(d.city))}</span>
                                        ${d.fee ? `<span>${svg('shield')}Consultation: ${esc(d.fee)}</span>` : ''}
                                    </div>
                                </div>
                            </div>${d.bio ? `
                            <p class="t10-bio">${esc(d.bio)}</p>` : ''}${d.expertise.length ? `
                            <div class="t10-skills">${d.expertise.map(e => `<span>${esc(e)}</span>`).join('')}</div>` : ''}
                            <div class="t10-actions">
                                <a href="/book-consultation/?for=${encodeURIComponent(d.name)}" class="btn btn-coral">Book Free Opinion</a>
                                <a href="${wa(`Hi Shifara, I want a consultation with ${d.name} (${d.hospital})`)}" target="_blank" rel="noopener" class="btn btn-wa">${svg('wa', 'i')} Chat on WhatsApp</a>
                                <a href="${url}" class="btn btn-ghost">View Full Profile</a>
                            </div>
                        </article>`;
        }).join('\n');

        const faqs = [
            [`Who are the top 10 ${cfg.specialistPlural.toLowerCase()} in India?`,
                `Leading ${cfg.specialistPlural.toLowerCase()} on Shifara Health's panel include ${top10.slice(0, 5).map(d => d.name).join(', ')}, among ${deptDocs.length} verified specialists across India's JCI and NABH accredited hospitals.`],
            [`How does Shifara Health select the top ${cfg.specialistPlural.toLowerCase()}?`,
                `Doctors are evaluated based on total years of clinical and surgical experience (many with 30+ years), leadership roles (Chairman, HOD, Director), accredited hospital affiliation, and outcomes in complex procedures like ${cfg.procedures}.`],
            [`How much does ${deptName(cfg.department)} treatment cost in India?`,
                `Indicative package costs in India range from ${costRange} depending on the procedure, hospital, and patient's medical reports. Shifara Health provides written estimates from up to 3 accredited hospitals for free.`],
            [`How can international patients book a consultation with these ${cfg.specialistPlural.toLowerCase()}?`,
                `Share your medical reports or MRI/CT scans through WhatsApp or our booking form. A Shifara case manager replies within 24 hours with a specialist opinion, written cost estimate, and medical visa support at zero service charge.`],
        ];

        const pagePath = `/${cfg.slug}/`;
        const pageUrl = `${SITE}${pagePath}`;
        const extraHead = T.seoHead({
            url: pageUrl,
            title: cfg.metaTitle,
            description: cfg.description,
            pageType: 'CollectionPage',
            faqs,
            crumbs: [['Home', '/'], ['Doctors', '/doctors/'], [cfg.h1, pagePath]],
            nodes: [{
                '@type': 'ItemList',
                '@id': pageUrl + '#top10',
                name: cfg.h1,
                numberOfItems: top10.length,
                itemListElement: top10.map((d, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: d.name,
                    url: `${SITE}/doctor/${d.id}/`,
                })),
            }],
        });

        const main = `    <!-- ================= TOP 10: ${cfg.slug} ================= -->
    <main data-detail="top10">
        <section class="lp-hero lp-hero-page">
            <div class="container">
                <nav class="lp-crumb" aria-label="Breadcrumb"><a href="${HOME}">Home</a><span>/</span><a href="/doctors/">Doctors</a><span>/</span><span>${esc(cfg.h1)}</span></nav>
                <h1>${esc(cfg.h1)} (2026)</h1>
                <p>${esc(cfg.lead)}</p>
                <div class="d-flex flex-wrap gap-2 mt-3">
                    <a href="/book-consultation/?for=${encodeURIComponent(cfg.specialistPlural)}" class="btn btn-coral">Get Free Doctor Opinion ${svg('arrow', 'i')}</a>
                    <a href="#all-listed-doctors" class="btn btn-ghost">Browse All ${deptDocs.length} Listed ${esc(cfg.specialistPlural)}</a>
                </div>
            </div>
        </section>

        <div class="container py-4 py-lg-5">
            <div class="row g-4 g-lg-5">
                <div class="col-lg-8">
                    <section class="dt-sec">
                        <h2>Quick Comparison: Top 10 ${esc(cfg.specialistPlural)} in India</h2>
                        <div class="dt-cost">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Doctor</th>
                                        <th>Experience</th>
                                        <th>Hospital &amp; City</th>
                                        <th>Consult Fee</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>${comparisonRows}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="dt-sec">
                        <h2>Detailed Profiles: Top 10 ${esc(cfg.specialistPlural)} in India</h2>
                        <div class="t10-list">
${rankedCards}
                        </div>
                    </section>

                    <section class="dt-sec">
                        <h2>How Shifara Evaluates Top ${esc(cfg.specialistPlural)}</h2>
                        <ul class="dt-list">
                            <li>${svg('check')}<span><b>Clinical Experience:</b> Senior specialists with decades of high-volume clinical practice (the top 10 featured here each bring ${minTop10Exp}+ years of experience).</span></li>
                            <li>${svg('check')}<span><b>Department Leadership:</b> Chairmen, Directors, and Heads of Department leading specialized units.</span></li>
                            <li>${svg('check')}<span><b>Accredited Hospitals:</b> Practice restricted to JCI and NABH accredited institutions equipped with ${esc(cfg.hospitalTech)}.</span></li>
                            <li>${svg('check')}<span><b>International Patient Care:</b> Dedicated case management, free pre-travel opinions, transparent estimates, and visa assistance.</span></li>
                        </ul>
                    </section>
                </div>

                <div class="col-lg-4">
                    <aside class="dt-side">
                        <div class="dt-glance">
                            <h3>Department overview</h3>
                            <div><small>Department</small><a href="${listUrl('doctors', { department: cfg.department })}">${esc(deptName(cfg.department))}</a></div>
                            <div><small>Featured list</small><b>Top 10 ${esc(cfg.specialistPlural)}</b></div>
                            <div><small>Total listed doctors</small><a href="#all-listed-doctors">${deptDocs.length} verified doctors</a></div>
                            <div><small>Major hubs</small><b>${esc(cities.slice(0, 4).join(', '))}</b></div>
                            <div><small>Treatment range</small><b>${esc(costRange)}</b></div>
                        </div>${sideQuoteBox(cfg.specialistPlural)}
                    </aside>
                </div>
            </div>

            <section class="dt-related" id="all-listed-doctors">
                <div class="dt-related-head">
                    <h2>All Other Listed ${esc(cfg.specialistPlural)} &amp; Specialists on Shifara (${remaining.length} more)</h2>
                    <a href="${listUrl('doctors', { department: cfg.department })}" class="link-arrow">Filter by city or hospital ${svg('arrow', 'i')}</a>
                </div>
                <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-lg-4">
                    ${remaining.map(doctorCard).join('\n                    ')}
                </div>
            </section>

            ${pricedTreatments.length ? `
            <section class="dt-sec mt-5">
                <h2>${esc(deptName(cfg.department))} Procedure Costs in India</h2>
                <p>Indicative package prices at Shifara partner hospitals in USD. Your exact written estimate depends on medical reports and hospital choice.</p>
                <div class="dt-cost">
                    <table>
                        <thead><tr><th>Treatment / Procedure</th><th>Indicative Cost (USD)</th></tr></thead>
                        <tbody>${pricedTreatments.map(t => `
                            <tr><td><a href="${link.treatment(t.id)}">${esc(t.name)}</a></td><td>${esc(t.cost)}</td></tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </section>` : ''}

            ${deptHospitals.length ? `
            <section class="dt-related">
                <div class="dt-related-head">
                    <h2>Top Accredited Hospitals for ${esc(deptName(cfg.department))} in India</h2>
                    <a href="${SPECIALITY_BY_DEPT[cfg.department] ? `/${SPECIALITY_BY_DEPT[cfg.department].slug}/` : listUrl('hospitals', { department: cfg.department })}" class="link-arrow">${SPECIALITY_BY_DEPT[cfg.department] ? `Top 10 ${esc(deptName(cfg.department))} hospitals` : 'All partner hospitals'} ${svg('arrow', 'i')}</a>
                </div>
                <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-lg-4">
                    ${deptHospitals.map(hospitalCard).join('\n                    ')}
                </div>
            </section>` : ''}

            <section class="dt-sec mt-5">
                <h2>Frequently Asked Questions</h2>
                ${faqs.map(([q, a]) => `
                        <details class="dt-faq">
                            <summary>${esc(q)}</summary>
                            <p>${a}</p>
                        </details>`).join('')}
            </section>

            <section class="dt-cta">
                <div class="lp-cta d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                        <h2>Need help choosing the right ${esc(cfg.specialistSingular.toLowerCase())}?</h2>
                        <p>Send your medical reports or scans. Our case managers get opinions from up to 3 specialists within 48 hours, free.</p>
                    </div>
                    <div class="d-flex flex-wrap gap-2">
                        <a href="/book-consultation/?for=${encodeURIComponent(cfg.specialistPlural)}" class="btn btn-coral">Get free quote</a>
                        <a href="${wa(`Hi Shifara, I need help choosing a ${cfg.specialistSingular.toLowerCase()} in India`)}" target="_blank" rel="noopener" class="btn btn-wa">${svg('wa', 'i')} WhatsApp</a>
                    </div>
                </div>
            </section>
        </div>
    </main>
`;

        write(`${cfg.slug}/index.html`, layout({
            title: cfg.metaTitle,
            description: cfg.description,
            css: ['listing.css', 'detail.css'],
            js: ['/assets/js/detail.js'],
            main,
            extraHead,
        }));
    }
};

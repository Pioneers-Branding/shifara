// Shifara Health - "Best Hospitals in India" & "Top 10 Hospitals for [Surgery/Speciality] in India" listicle generator.
// Called by tools/build.js.

const {
    OVERALL_LISTICLE,
    SPECIALITY_LISTICLES,
    SPECIALITY_BY_DEPT,
    treatmentListiclePath,
    treatmentLsiTerms,
    createHospitalAnalyzer,
} = require('./hospital-listicle-data.js');

module.exports = function buildTop10Hospitals({ UI, SITE, detailData, T, write, layout }) {
    const {
        D, HOME, esc, svg, deptName, cityName, link, listUrl, wa,
        startingPrice, logo, doctorCard, hospitalLabel,
    } = UI;

    const analyzer = createHospitalAnalyzer({ UI, detailData });
    const hasPrice = t => !!startingPrice(t.cost);
    const truncate = (s, max = 235) => s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
    const andList = arr => arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')}, and ${arr.at(-1)}`;
    const fitDesc = (max, ...opts) => opts.find(o => esc(o).length <= max) || opts.at(-1).slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, '') + '…';
    const fitTitle = (max, ...opts) => opts.find(o => o.length <= max) || opts.at(-1).slice(0, max - 1).replace(/[\s,;:–-]+\S*$/, '') + '…';

    const DEPT_ADJ = {
        cardiology: 'cardiac', oncology: 'oncology', orthopedics: 'orthopaedic', neurology: 'neurosurgical',
        'spine-surgery': 'spine surgery', transplant: 'organ transplant', gastroenterology: 'gastroenterology & hepatobiliary',
        urology: 'urology & robotic', nephrology: 'nephrology & renal transplant', gynecology: 'gynaecologic',
        ivf: 'IVF & fertility', pediatrics: 'paediatric', bariatric: 'bariatric & metabolic',
        vascular: 'vascular & endovascular', cosmetic: 'cosmetic & reconstructive', ent: 'ENT & skull-base',
        hematology: 'haematology & BMT', pulmonology: 'pulmonology & thoracic',
        'general-surgery': 'general & minimally invasive', 'internal-medicine': 'internal medicine & diagnostic',
    };
    const DOCTOR_LIST_LABELS = {
        neurology: 'Neurosurgeons', cardiology: 'Cardiac Surgeons', oncology: 'Oncologists',
        orthopedics: 'Orthopaedic Surgeons', gastroenterology: 'Gastroenterologists', urology: 'Urologists',
        gynecology: 'Gynaecologists', pediatrics: 'Paediatricians', nephrology: 'Nephrologists',
        ent: 'ENT Surgeons', hematology: 'Haematologists', 'internal-medicine': 'Internal Medicine Doctors',
        cosmetic: 'Plastic Surgeons', pulmonology: 'Pulmonologists', 'general-surgery': 'General Surgeons',
        'spine-surgery': 'Spine Surgeons', vascular: 'Vascular Surgeons', bariatric: 'Bariatric Surgeons', ivf: 'IVF Specialists',
    };

    const COUNTRIES = [
        'Bangladesh', 'Iraq', 'Iran', 'Saudi Arabia', 'Yemen', 'Oman', 'Nigeria', 'Kenya', 'Ethiopia', 'Tanzania', 'Uganda',
        'Ghana', 'Sudan', 'South Sudan', 'Somalia', 'Rwanda', 'Zambia', 'Zimbabwe', 'Cameroon', 'DR Congo', 'Mozambique', 'Malawi', 'Egypt', 'Other',
    ];

    function sideQuoteBox(subject, idPrefix = 't10h') {
        return `
                    <div class="dt-quote" id="dtSideQuote">
                        <form class="dt-quote-form" data-form="Top 10 hospitals quote" accept-charset="UTF-8" action="https://app.formester.com/forms/HmhWy3jl2/submissions" method="POST">
                            <input type="hidden" name="subject" value="${esc(subject)}">
                            <span class="dt-quote-kicker">100% free · reply within 24 hrs</span>
                            <h3>Compare Top Hospitals</h3>
                            <p class="dt-quote-sub">Get estimates for ${esc(subject)}</p>
                            <div class="d-grid gap-2">
                                <input class="form-control" name="name" required placeholder="Full name" aria-label="Full name">
                                <select class="form-select" name="country" required aria-label="Country"><option value="">Your country</option>${COUNTRIES.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
                                <input class="form-control" name="phone" type="tel" required placeholder="WhatsApp / phone with country code" aria-label="Phone">
                                <input class="form-control" name="email" type="email" required placeholder="Email address" aria-label="Email">
                                <textarea class="form-control" name="message" rows="2" placeholder="Briefly describe the condition (optional)" aria-label="Message"></textarea>
                                <div class="form-check consent-check">
                                    <input class="form-check-input" type="checkbox" name="consent" value="Yes" id="${idPrefix}Consent" required>
                                    <label class="form-check-label" for="${idPrefix}Consent">I consent to Shifara Health using my details and health information to prepare a treatment plan, share it with the hospitals and doctors I choose, and contact me. If the patient is under 18, I am their parent or guardian. I can withdraw this consent at any time. <a href="/privacy-policy/" target="_blank">Privacy Policy</a></label>
                                </div>
                                <button class="btn btn-coral w-100" type="submit">Request free quotes ${svg('arrow', 'i')}</button>
                            </div>
                            <p class="dt-quote-note">${svg('shield')}Your reports are shared only with hospitals you approve.</p>
                        </form>
                    </div>`;
    }

    function pickSkillChips(profile, keywordsRe) {
        const raw = [...profile.highlightTags, ...profile.specTags];
        const unique = [];
        const seen = new Set();
        for (const item of raw) {
            const clean = item.replace(/\s+/g, ' ').trim();
            if (!clean || clean.length > 52) continue;
            const k = clean.toLowerCase();
            if (seen.has(k)) continue;
            seen.add(k);
            unique.push(clean);
        }
        if (keywordsRe) {
            unique.sort((a, b) => (keywordsRe.test(b) ? 1 : 0) - (keywordsRe.test(a) ? 1 : 0));
        }
        return unique.slice(0, 4);
    }

    // Related departments used only for pulling relevant indicative cost tables when a department has no direct treatments
    const COST_DEPT_FALLBACK = {
        nephrology: ['nephrology', 'transplant', 'urology'],
        gastroenterology: ['gastroenterology', 'transplant'],
        hematology: ['hematology', 'oncology'],
        pediatrics: ['pediatrics', 'cardiology', 'oncology'],
        bariatric: ['bariatric', 'general-surgery', 'cosmetic'],
        ent: ['ent', 'neurology'],
        pulmonology: ['pulmonology', 'cardiology'],
        'general-surgery': ['general-surgery', 'gastroenterology', 'urology'],
        'internal-medicine': ['cardiology', 'neurology', 'orthopedics'],
    };

    const OVERALL_FEATURED_IDS = [
        'coronary-artery-bypass-cabg',
        'heart-valve-replacement-avr-mvr',
        'total-knee-replacement',
        'hip-replacement',
        'liver-transplant',
        'kidney-transplant',
        'brain-tumor-neuronavigation-surgery',
        'scoliosis-surgery',
        'robotic-prostatectomy',
        'proton-therapy',
    ];

    function buildCostInfo({ mode, speciality, treatment }) {
        if (mode === 'treatment' && treatment) {
            const det = detailData('treatments', treatment.id);
            const rows = Array.isArray(det.cost?.rows) && det.cost.rows.length
                ? det.cost.rows
                : (hasPrice(treatment) ? [[treatment.name, treatment.cost]] : []);
            const siblings = D.treatments
                .filter(o => o.department === treatment.department && o.id !== treatment.id && hasPrice(o))
                .slice(0, 6);
            return {
                heading: `${treatment.name} Cost at Top Hospitals in India`,
                intro: det.cost?.intro || `Indicative package prices for ${treatment.name} at Shifara Health accredited partner hospitals in USD. Your written estimate depends on your reports, hospital choice, and room category.`,
                rows,
                note: det.cost?.note || '',
                siblings,
            };
        }
        if (mode === 'speciality' && speciality) {
            const depts = COST_DEPT_FALLBACK[speciality.department] || [speciality.department];
            const items = [];
            for (const dep of depts) {
                for (const t of D.treatments) {
                    if (t.department === dep && hasPrice(t) && !items.includes(t)) items.push(t);
                    if (items.length >= 10) break;
                }
                if (items.length >= 10) break;
            }
            return {
                heading: `${speciality.shortName} Procedure Costs in India`,
                intro: 'Indicative package costs in USD at JCI and NABH accredited partner hospitals. Send your medical reports for a personalised written estimate.',
                rows: [],
                siblings: items,
            };
        }
        const featured = OVERALL_FEATURED_IDS.map(id => D.treatments.find(t => t.id === id)).filter(t => t && hasPrice(t));
        return {
            heading: 'Indicative Treatment Costs at India\'s Top Hospitals',
            intro: 'Compare typical package prices (USD) across major specialities at JCI and NABH accredited hospitals in India.',
            rows: [],
            siblings: featured,
        };
    }

    function pickDoctors({ mode, speciality, treatment, topHospitalIds }) {
        const dept = treatment?.department || speciality?.department || null;
        const relatedDepts = speciality?.relatedDepts || (dept === 'spine-surgery' ? ['neurology', 'orthopedics'] : dept === 'transplant' ? ['gastroenterology', 'nephrology', 'urology'] : dept === 'vascular' ? ['cardiology'] : []);
        const hospSet = new Set(topHospitalIds);
        const matchWord = treatment
            ? new RegExp(
                treatment.name.replace(/[^a-zA-Z0-9\s]/g, ' ').trim().split(/\s+/)
                    .filter(w => w.length >= 4 && !/^(surgery|procedure|treatment|care|management|therapy|level)$/i.test(w))
                    .slice(0, 2).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') || '.*',
                'i',
            )
            : null;

        let pool = D.doctors.filter(d => {
            if (mode === 'overall') return hospSet.has(d.hospitalId) && (d.experience || 0) >= 25;
            return (d.departments || []).includes(dept) || relatedDepts.some(rd => (d.departments || []).includes(rd));
        });
        if (!pool.length) pool = D.doctors.filter(d => hospSet.has(d.hospitalId));

        const seen = new Set();
        return [...pool]
            .sort((a, b) => {
                const aInTop = hospSet.has(a.hospitalId) ? 1 : 0;
                const bInTop = hospSet.has(b.hospitalId) ? 1 : 0;
                const aDept = dept && (a.departments || []).includes(dept) ? 1 : 0;
                const bDept = dept && (b.departments || []).includes(dept) ? 1 : 0;
                const aMatch = matchWord && matchWord.test(a.designation || '') ? 1 : 0;
                const bMatch = matchWord && matchWord.test(b.designation || '') ? 1 : 0;
                return (bDept - aDept) || (bMatch - aMatch) || (bInTop - aInTop) || ((b.experience || 0) - (a.experience || 0));
            })
            .filter(d => {
                const k = `${d.name}|${d.designation}`;
                if (seen.has(k)) return false;
                seen.add(k);
                return true;
            })
            .slice(0, 3);
    }

    function renderListiclePage({
        mode,
        pagePath,
        filePath,
        h1,
        metaTitle,
        description,
        lead,
        subject,
        crumbParent,
        speciality = null,
        treatment = null,
        lsiTerms = [],
        relatedGuides = [],
    }) {
        const { top, poolCount } = analyzer.rankHospitals({ mode, speciality, treatment, limit: 10 });
        const dept = treatment?.department || speciality?.department || null;
        const cities = [...new Set(top.map(p => cityName(p.hospital.city)).filter(Boolean))];
        const kwWords = treatment
            ? treatment.name.replace(/[^a-zA-Z0-9\s]/g, ' ').trim().split(/\s+/)
                .filter(w => w.length > 3 && !/^(surgery|procedure|treatment|care|management|therapy|level)$/i.test(w))
                .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            : [];
        const keywordsRe = treatment
            ? new RegExp(kwWords.join('|') || 'robotic|transplant', 'i')
            : speciality?.matchRe;

        const costInfo = buildCostInfo({ mode, speciality, treatment });
        const costRangeNums = [
            ...(treatment && hasPrice(treatment) ? [treatment] : []),
            ...costInfo.siblings,
        ].flatMap(t => (t.cost.match(/\$[\d,]+/g) || []).map(v => +v.replace(/[$,]/g, ''))).filter(Boolean);
        const costRange = treatment && hasPrice(treatment)
            ? treatment.cost
            : (costRangeNums.length
                ? `$${Math.min(...costRangeNums).toLocaleString('en-US')} – $${Math.max(...costRangeNums).toLocaleString('en-US')}`
                : 'On request');

        const topHospitalIds = top.map(p => p.hospital.id);
        const topDoctors = pickDoctors({ mode, speciality, treatment, topHospitalIds });

        const comparisonRows = top.map((p, i) => {
            const h = p.hospital;
            const url = link.hospital(h.id);
            const label = hospitalLabel(h);
            const accred = p.accreditations.length ? p.accreditations.join(' · ') : 'Accredited';
            const detailCol = h.doctors > 0 ? `${h.doctors} doctors` : (h.established ? `Est. ${h.established}` : `${(h.departments || []).length} depts`);
            return `
                                    <tr>
                                        <td><b>#${i + 1}</b></td>
                                        <td><a href="${url}"><b>${esc(label)}</b></a><br><small class="text-muted">${esc(cityName(h.city))}</small></td>
                                        <td>${esc(accred)}</td>
                                        <td>${esc(detailCol)}</td>
                                        <td><a href="/book-consultation/?for=${encodeURIComponent(`${h.name} – ${subject}`)}" class="link-arrow">Estimate</a></td>
                                    </tr>`;
        }).join('');

        const rankedCards = top.map((p, i) => {
            const h = p.hospital;
            const url = link.hospital(h.id);
            const label = hospitalLabel(h);
            const bio = p.aboutText ? truncate(p.aboutText, 240) : '';
            const skills = pickSkillChips(p, keywordsRe);
            const rankLabel = mode === 'overall'
                ? `#${i + 1} Accredited Hospital in India`
                : mode === 'speciality'
                    ? `#${i + 1} for ${speciality.shortName}`
                    : `#${i + 1} for ${treatment.name}`;

            return `
                        <article class="t10-card" id="rank-${i + 1}">
                            <div class="t10-top">
                                <a href="${url}" class="t10-logo">${logo(h, `${label} logo`)}</a>
                                <div class="t10-head min-w-0 flex-grow-1">
                                    <span class="t10-rank">${esc(rankLabel)}</span>
                                    <h3><a href="${url}">${i + 1}. ${esc(label)}</a></h3>
                                    <p class="t10-desig">${esc(h.address || cityName(h.city))}, India</p>
                                    <div class="t10-badges">
                                        ${p.accreditations.map(a => `<span class="t10-accred">${svg('shield')}${esc(a)}</span>`).join('')}
                                        <span>${svg('pin')}${esc(cityName(h.city))}</span>
                                        ${h.established ? `<span>${svg('clock')}Est. ${esc(h.established)}</span>` : ''}
                                        ${h.doctors > 0 ? `<span>${svg('user')}${h.doctors} listed doctors</span>` : `<span>${svg('heart')}${(h.departments || []).length} specialities</span>`}
                                    </div>
                                </div>
                            </div>${bio ? `
                            <p class="t10-bio">${esc(bio)}</p>` : ''}${skills.length ? `
                            <div class="t10-skills">${skills.map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
                            <div class="t10-actions">
                                <a href="/book-consultation/?for=${encodeURIComponent(`${h.name} (${subject})`)}" class="btn btn-coral">Get Free Cost Estimate</a>
                                <a href="${wa(`Hi Shifara, I want a cost estimate from ${label} (${cityName(h.city)}) for ${subject}`)}" target="_blank" rel="noopener" class="btn btn-wa">${svg('wa', 'i')} Chat on WhatsApp</a>
                                <a href="${url}" class="btn btn-ghost">View Hospital Profile</a>
                            </div>
                        </article>`;
        }).join('\n');

        const allHospHref = mode === 'overall'
            ? listUrl('hospitals')
            : (dept && D.hospitals.filter(h => (h.departments || []).includes(dept)).length >= 10)
                ? (mode === 'treatment' ? listUrl('hospitals', { treatment: treatment.id }) : listUrl('hospitals', { department: speciality.department }))
                : listUrl('hospitals');

        const allDocsHref = mode === 'treatment'
            ? listUrl('doctors', { treatment: treatment.id })
            : mode === 'speciality'
                ? listUrl('doctors', { department: speciality.department })
                : listUrl('doctors');

        const allHospLabel = mode === 'overall' || allHospHref === listUrl('hospitals')
            ? `Browse All ${D.hospitals.length} Partner Hospitals`
            : `Compare All Partner Hospitals`;

        const specLink = dept && SPECIALITY_BY_DEPT[dept] && mode === 'treatment'
            ? SPECIALITY_BY_DEPT[dept]
            : null;

        const docGuideSlug = speciality?.doctorTop10Slug || speciality?.doctorTop3Slug || (dept && SPECIALITY_BY_DEPT[dept]?.doctorTop10Slug) || (dept && SPECIALITY_BY_DEPT[dept]?.doctorTop3Slug) || null;
        const docGuideLabel = docGuideSlug && dept
            ? `${docGuideSlug.startsWith('top-10-') ? 'Top 10' : 'Top 3'} ${DOCTOR_LIST_LABELS[dept] || `${deptName(dept)} Specialists`}`
            : null;

        const primaryAlias = lsiTerms[0] || subject;
        const secondaryAlias = lsiTerms[1] || primaryAlias;
        const cityList = cities.slice(0, 5).join(', ');
        const faqs = [
            [`Which are the best hospitals in India for ${subject} (${primaryAlias})?`,
                `Leading JCI and NABH accredited partner centres for ${subject} and ${primaryAlias} include ${top.slice(0, 5).map((p, idx) => `#${idx + 1} ${hospitalLabel(p.hospital)} (${cityName(p.hospital.city)})`).join(', ')}, among ${poolCount} accredited hospitals on Shifara Health's panel.`],
            [`How does Shifara Health evaluate ${secondaryAlias}?`,
                `Hospitals are evaluated using verified accreditation status (JCI, NABH, NABL), documented department and surgical infrastructure, advanced technology availability, specialist doctor depth, and dedicated international patient support.`],
            [`How much does ${subject} cost at these top hospitals in India?`,
                `Indicative package costs range around ${esc(costRange)} depending on the procedure complexity, chosen hospital, and room category. Shifara Health shares written estimates from up to 3 hospitals for free within 48 hours.`],
            [`How do international patients get a medical visa and cost estimate for these hospitals?`,
                `Share your medical reports or scans via WhatsApp or our consultation form. A Shifara case manager obtains treatment plans and written quotes from your preferred hospitals, arranges the official hospital invitation letter for your Indian e-Medical Visa, and coordinates airport pickup at zero service fee. Read our <a href="/travel-visa/">medical visa guide</a>.`],
        ];

        const pageUrl = `${SITE}${pagePath}`;
        const crumbs = [
            ['Home', '/'],
            ['Hospitals', listUrl('hospitals')],
            ...(crumbParent ? [crumbParent] : []),
            [h1, pagePath],
        ];
        const extraHead = T.seoHead({
            url: pageUrl,
            title: metaTitle,
            description,
            pageType: 'CollectionPage',
            faqs,
            crumbs,
            nodes: [{
                '@type': 'ItemList',
                '@id': pageUrl + '#top10-hospitals',
                name: h1,
                numberOfItems: top.length,
                itemListElement: top.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: `${hospitalLabel(p.hospital)}, ${cityName(p.hospital.city)}`,
                    url: `${SITE}/hospital/${p.hospital.id}/`,
                })),
            }],
        });

        const evalTechText = mode === 'speciality'
            ? speciality.techNote
            : mode === 'treatment'
                ? `${DEPT_ADJ[treatment.department] || deptName(treatment.department).toLowerCase()} surgical suites, advanced imaging, and specialized ICU support`
                : 'robotic surgical platforms, hybrid cath labs, Proton/CyberKnife radiation, and multi-organ transplant ICUs';

        const main = `    <!-- ================= TOP 10 HOSPITALS: ${esc(pagePath)} ================= -->
    <main data-detail="top10-hospitals">
        <section class="lp-hero lp-hero-page">
            <div class="container">
                <nav class="lp-crumb" aria-label="Breadcrumb"><a href="${HOME}">Home</a><span>/</span><a href="/hospitals/">Hospitals</a>${crumbParent ? `<span>/</span><a href="${crumbParent[1]}">${esc(crumbParent[0])}</a>` : ''}<span>/</span><span>${esc(h1)}</span></nav>
                <h1>${esc(h1)} (2026)</h1>
                <p>${esc(lead)}</p>
                <div class="d-flex flex-wrap gap-2 mt-3">
                    <a href="/book-consultation/?for=${encodeURIComponent(subject)}" class="btn btn-coral">Get Free Hospital Estimates ${svg('arrow', 'i')}</a>
                    <a href="${allHospHref}" class="btn btn-ghost">${esc(allHospLabel)}</a>${treatment ? `
                    <a href="${link.treatment(treatment.id)}" class="btn btn-ghost">${esc(treatment.name)} Cost &amp; Details</a>` : ''}
                </div>
            </div>
        </section>

        <div class="container py-4 py-lg-5">
            <div class="row g-4 g-lg-5">
                <div class="col-lg-8">
                    <section class="dt-sec">
                        <h2>Quick Comparison: ${esc(h1)}</h2>
                        <div class="dt-cost">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Hospital &amp; City</th>
                                        <th>Accreditation</th>
                                        <th>Doctors / Scale</th>
                                        <th>Quote</th>
                                    </tr>
                                </thead>
                                <tbody>${comparisonRows}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="dt-sec">
                        <h2>Detailed Profiles: ${esc(h1)}</h2>
                        <div class="t10-list">
${rankedCards}
                        </div>
                    </section>

                    <section class="dt-sec">
                        <h2>How Shifara Evaluates Top Hospitals</h2>${lsiTerms.length ? `
                        <p>International patients searching for <b>${esc(lsiTerms[0])}</b>${lsiTerms.length > 1 ? ` or comparing ${andList(lsiTerms.slice(1).map(x => `<b>${esc(x)}</b>`))}` : ''}${cityList ? ` across ${esc(cityList)}` : ''} evaluate hospital accreditation, surgical volume, and package transparency before travelling.</p>` : ''}
                        <ul class="dt-list">
                            <li>${svg('check')}<span><b>International Accreditation:</b> Hospitals hold recognized JCI, NABH, or NABL quality and infection-control certifications.</span></li>
                            <li>${svg('check')}<span><b>Dedicated Infrastructure:</b> Equipped with ${esc(evalTechText)}.</span></li>
                            <li>${svg('check')}<span><b>Multidisciplinary Specialists:</b> Senior surgical and medical teams experienced in treating complex international referrals.</span></li>
                            <li>${svg('check')}<span><b>International Patient Support:</b> Medical visa invitation letters, multi-lingual interpreters, airport transfers, and transparent direct-to-hospital billing at zero Shifara service fee.</span></li>
                        </ul>
                        <p class="legal-note mt-3 mb-0">Hospital profiles reflect institutional data and available specialist panels. Selection depends on your medical reports and clinical diagnosis. Read our <a href="/medical-disclaimer/">medical disclaimer</a>.</p>
                    </section>

                    ${(costInfo.rows.length || costInfo.siblings.length) ? `
                    <section class="dt-sec">
                        <h2>${esc(costInfo.heading)}</h2>
                        <p>${esc(costInfo.intro)}</p>
                        ${costInfo.rows.length ? `
                        <div class="dt-cost mb-4">
                            <table>
                                <thead><tr><th>Procedure / Package</th><th>Indicative Cost (USD)</th></tr></thead>
                                <tbody>${costInfo.rows.map(([proc, cost]) => `
                                    <tr><td>${esc(proc)}</td><td>${esc(cost)}</td></tr>`).join('')}
                                </tbody>
                            </table>
                        </div>` : ''}
                        ${costInfo.siblings.length ? `
                        <div class="dt-cost">
                            <table>
                                <thead><tr><th>${costInfo.rows.length ? 'Related Procedures' : 'Treatment / Procedure'}</th><th>Indicative Cost (USD)</th></tr></thead>
                                <tbody>${costInfo.siblings.map(st => `
                                    <tr><td><a href="${link.treatment(st.id)}">${esc(st.name)}</a> (<a href="${treatmentListiclePath(st)}">Top 10 ${esc(st.name)} Hospitals</a>)</td><td>${esc(st.cost)}</td></tr>`).join('')}
                                </tbody>
                            </table>
                        </div>` : ''}${costInfo.note ? `
                        <p class="dt-cost-note">${esc(costInfo.note)}</p>` : ''}
                    </section>` : ''}
                </div>

                <div class="col-lg-4">
                    <aside class="dt-side">
                        <div class="dt-glance">
                            <h3>Guide overview</h3>
                            ${dept ? `<div><small>Speciality</small><a href="${listUrl('hospitals', { department: dept })}">${esc(deptName(dept))}</a></div>` : '<div><small>Scope</small><b>All Major Specialities</b></div>'}
                            <div><small>Shortlist</small><b>Top 10 Hospitals</b></div>
                            <div><small>Evaluated panel</small><a href="${allHospHref}">${poolCount} relevant hospitals</a></div>
                            <div><small>Major hubs</small><b>${esc(cities.slice(0, 4).join(', '))}</b></div>
                            <div><small>Indicative cost</small><b>${esc(costRange)}</b></div>
                            ${docGuideSlug ? `<div><small>Doctor shortlist</small><a href="/${docGuideSlug}/">${esc(docGuideLabel)}</a></div>` : ''}
                            ${specLink ? `<div><small>Speciality guide</small><a href="/${specLink.slug}/">${esc(specLink.h1)}</a></div>` : ''}
                        </div>${sideQuoteBox(subject, mode === 'overall' ? 't10hAll' : mode === 'speciality' ? `t10h_${speciality.department}` : `t10h_${treatment.id}`)}
                    </aside>
                </div>
            </div>

            ${topDoctors.length ? `
            <section class="dt-related">
                <div class="dt-related-head">
                    <h2>Senior Specialists for ${esc(subject)} in India</h2>
                    <a href="${docGuideSlug ? `/${docGuideSlug}/` : allDocsHref}" class="link-arrow">${docGuideSlug ? esc(docGuideLabel) : 'View all doctors'} ${svg('arrow', 'i')}</a>
                </div>
                <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-lg-4">
                    ${topDoctors.map(doctorCard).join('\n                    ')}
                </div>
            </section>` : ''}

            ${relatedGuides.length ? `
            <section class="dt-sec mt-5">
                <h2>${mode === 'overall' ? 'Top 10 Hospitals in India by Speciality' : `Popular ${esc(speciality.shortName)} Surgery Hospital Guides`}</h2>
                <div class="lc-tags dt-tags mt-3">
                    ${relatedGuides.map(([href, text]) => `<a href="${href}">${esc(text)}</a>`).join('\n                    ')}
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
                        <h2>Not sure which hospital fits your budget and case?</h2>
                        <p>Send your medical reports. We compare up to 3 accredited hospitals and share written cost estimates within 48 hours, free.</p>
                    </div>
                    <div class="d-flex flex-wrap gap-2">
                        <a href="/book-consultation/?for=${encodeURIComponent(subject)}" class="btn btn-coral">Compare 3 Hospitals Free</a>
                        <a href="${wa(`Hi Shifara, please help me compare top hospitals in India for ${subject}`)}" target="_blank" rel="noopener" class="btn btn-wa">${svg('wa', 'i')} WhatsApp</a>
                    </div>
                </div>
            </section>
        </div>
    </main>
`;

        write(filePath, layout({
            title: metaTitle,
            description,
            css: ['listing.css', 'detail.css'],
            js: ['/assets/js/detail.js'],
            main,
            extraHead,
        }));
    }

    // 1. Overall flagship page: /best-hospitals-in-india/
    renderListiclePage({
        mode: 'overall',
        pagePath: OVERALL_LISTICLE.path,
        filePath: `${OVERALL_LISTICLE.slug}/index.html`,
        h1: OVERALL_LISTICLE.h1,
        metaTitle: OVERALL_LISTICLE.metaTitle,
        description: OVERALL_LISTICLE.description,
        lead: OVERALL_LISTICLE.lead,
        subject: 'Best Hospitals in India',
        lsiTerms: OVERALL_LISTICLE.lsiTerms,
        relatedGuides: [
            ...SPECIALITY_LISTICLES.map(s => [`/${s.slug}/`, s.label]),
            ...OVERALL_FEATURED_IDS
                .map(id => D.treatments.find(t => t.id === id))
                .filter(Boolean)
                .map(t => [treatmentListiclePath(t), `Hospitals for ${t.name}`]),
        ],
    });

    // 2. 20 Major Speciality pages: /top-10-<speciality>-hospitals-in-india/
    for (const sp of SPECIALITY_LISTICLES) {
        const deptTreatments = D.treatments
            .filter(t => t.department === sp.department)
            .map(t => [treatmentListiclePath(t), `Top 10 Hospitals for ${t.name}`]);
        const spLsi = sp.lsiTerms || [];
        const spLead = spLsi.length >= 2
            ? `${sp.lead} Compare ${andList(spLsi.slice(0, 3))} and request free written cost estimates.`
            : sp.lead;

        renderListiclePage({
            mode: 'speciality',
            pagePath: `/${sp.slug}/`,
            filePath: `${sp.slug}/index.html`,
            h1: sp.h1,
            metaTitle: sp.metaTitle,
            description: fitDesc(158, sp.description),
            lead: spLead,
            subject: sp.label,
            crumbParent: ['Best Hospitals in India', OVERALL_LISTICLE.path],
            speciality: sp,
            lsiTerms: spLsi,
            relatedGuides: deptTreatments,
        });
    }

    const SHORT_TITLE_NAME = {
        'anterior-cruciate-ligament-surgery': 'ACL Surgery',
        'brain-tumor-neuronavigation-surgery': 'Brain Tumor Surgery',
        'laser-treatment-for-varicose-veins': 'Varicose Veins Laser',
        'paediatric-bone-marrow-transplant': 'Paediatric BMT',
        'spinal-foramen-magnum-decompression': 'Foramen Magnum Spine',
    };

    // 3. All 105 Surgery / Treatment pages: /top-10-hospitals-for-<slug>-in-india/
    for (const t of D.treatments) {
        const pagePath = treatmentListiclePath(t);
        const slugFolder = pagePath.slice(1, -1);
        const spec = SPECIALITY_BY_DEPT[t.department];
        const lsiTerms = treatmentLsiTerms(t);
        const h1 = `Top 10 Hospitals for ${t.name} in India`;
        const shortTreat = SHORT_TITLE_NAME[t.id] || t.name.replace(/\s*\([^)]*\)/g, '').replace(/\s*&\s*Tightening Procedures$/i, '').trim();
        const metaTitle = fitTitle(53,
            `Top 10 Hospitals for ${shortTreat} in India (2026)`,
            `Top 10 Hospitals for ${shortTreat} in India`,
            `Top 10 ${shortTreat} Hospitals in India`,
            `Best ${shortTreat} Hospitals in India`,
            `Top ${shortTreat} Hospitals, India`
        );
        const priceBit = hasPrice(t) ? ` Indicative cost: ${t.cost}.` : '';
        const description = fitDesc(158,
            `Compare the top 10 JCI and NABH accredited hospitals in India for ${t.name} (${lsiTerms[0]}).${priceBit} Get free written quotes from Shifara Health.`,
            `Compare the top 10 accredited hospitals in India for ${t.name} & ${lsiTerms[0]}.${priceBit} Free quotes from Shifara Health.`,
            `Compare the top 10 JCI and NABH accredited hospitals in India for ${t.name}.${priceBit} Free quotes from Shifara Health.`
        );
        const lead = `Compare India's leading JCI and NABH accredited hospitals performing ${t.name} — including ${andList(lsiTerms.slice(0, 3))}.${hasPrice(t) ? ` Indicative package costs start around ${startingPrice(t.cost)} (${t.cost}).` : ''} Share your medical reports to receive up to 3 written hospital estimates free.`;

        renderListiclePage({
            mode: 'treatment',
            pagePath,
            filePath: `${slugFolder}/index.html`,
            h1,
            metaTitle,
            description,
            lead,
            subject: t.name,
            crumbParent: spec ? [spec.h1, `/${spec.slug}/`] : ['Best Hospitals in India', OVERALL_LISTICLE.path],
            treatment: t,
            lsiTerms,
        });
    }
};

// Shifara Health - "Top 3 [Specialist] in India" listicle pages.
// Called by tools/build.js.

module.exports = function buildTop3({ UI, SITE, detailData, T, write, layout }) {
    const { D, HOME, esc, svg, asset, deptName, cityName, link, listUrl, wa, startingPrice, initials,
        hospitalCard, doctorCard } = UI;

    const LEADERSHIP_RE = /\b(chairman|vice\s*chairman|director|hod|head|chief|principal)\b/i;

    const TOP3_CONFIG = [
        { slug: 'top-3-neurosurgeons-in-india', department: 'neurology', singular: 'Neurosurgeon', plural: 'Neurosurgeons', top10Slug: 'top-10-neurosurgeons-in-india' },
        { slug: 'top-3-cardiac-surgeons-in-india', department: 'cardiology', singular: 'Cardiac Surgeon', plural: 'Cardiac Surgeons', top10Slug: 'top-10-cardiac-surgeons-in-india' },
        { slug: 'top-3-oncologists-in-india', department: 'oncology', singular: 'Oncologist', plural: 'Oncologists', top10Slug: 'top-10-oncologists-in-india' },
        { slug: 'top-3-orthopedic-surgeons-in-india', department: 'orthopedics', singular: 'Orthopedic Surgeon', plural: 'Orthopedic Surgeons', top10Slug: 'top-10-orthopedic-surgeons-in-india' },
        { slug: 'top-3-gastroenterologists-in-india', department: 'gastroenterology', singular: 'Gastroenterologist', plural: 'Gastroenterologists', top10Slug: 'top-10-gastroenterologists-in-india' },
        { slug: 'top-3-urologists-in-india', department: 'urology', singular: 'Urologist', plural: 'Urologists', top10Slug: 'top-10-urologists-in-india' },
        { slug: 'top-3-gynecologists-in-india', department: 'gynecology', singular: 'Gynecologist', plural: 'Gynecologists', top10Slug: 'top-10-gynecologists-in-india' },
        { slug: 'top-3-pediatricians-in-india', department: 'pediatrics', singular: 'Pediatric Specialist', plural: 'Pediatricians', top10Slug: 'top-10-pediatricians-in-india' },
        { slug: 'top-3-nephrologists-in-india', department: 'nephrology', singular: 'Nephrologist', plural: 'Nephrologists', top10Slug: 'top-10-nephrologists-in-india' },
        { slug: 'top-3-ent-specialists-in-india', department: 'ent', singular: 'ENT Surgeon', plural: 'ENT Surgeons', top10Slug: 'top-10-ent-specialists-in-india' },
        { slug: 'top-3-hematologists-in-india', department: 'hematology', singular: 'Hematologist', plural: 'Hematologists', top10Slug: 'top-10-hematologists-in-india' },
        { slug: 'top-3-internal-medicine-doctors-in-india', department: 'internal-medicine', singular: 'Internal Medicine Doctor', plural: 'Internal Medicine Doctors', top10Slug: 'top-10-internal-medicine-doctors-in-india' },
        { slug: 'top-3-plastic-surgeons-in-india', department: 'cosmetic', singular: 'Plastic Surgeon', plural: 'Plastic Surgeons', top10Slug: 'top-10-plastic-surgeons-in-india' },
        { slug: 'top-3-pulmonologists-in-india', department: 'pulmonology', singular: 'Pulmonologist', plural: 'Pulmonologists', top10Slug: 'top-10-pulmonologists-in-india' },
        { slug: 'top-3-general-surgeons-in-india', department: 'general-surgery', singular: 'General Surgeon', plural: 'General Surgeons', top10Slug: 'top-10-general-surgeons-in-india' },
        { slug: 'top-3-eye-specialists-in-india', department: 'ophthalmology', singular: 'Eye Specialist', plural: 'Eye Specialists' },
        { slug: 'top-3-endocrinologists-in-india', department: 'endocrinology', singular: 'Endocrinologist', plural: 'Endocrinologists' },
        { slug: 'top-3-bariatric-surgeons-in-india', department: 'bariatric', singular: 'Bariatric Surgeon', plural: 'Bariatric Surgeons' },
        { slug: 'top-3-ivf-specialists-in-india', department: 'ivf', singular: 'IVF Specialist', plural: 'IVF Specialists' },
        { slug: 'top-3-dentists-in-india', department: 'dental', singular: 'Dental Specialist', plural: 'Dental Specialists' },
        { slug: 'top-3-spine-surgeons-in-india', department: 'spine-surgery', singular: 'Spine Surgeon', plural: 'Spine Surgeons' },
        { slug: 'top-3-vascular-surgeons-in-india', department: 'vascular', singular: 'Vascular Surgeon', plural: 'Vascular Surgeons' },
        { slug: 'top-3-rheumatologists-in-india', department: 'rheumatology', singular: 'Rheumatologist', plural: 'Rheumatologists' },
        { slug: 'top-3-nuclear-medicine-doctors-in-india', department: 'nuclear-medicine', singular: 'Nuclear Medicine Doctor', plural: 'Nuclear Medicine Doctors' },
    ];

    const truncate = (s, max = 260) => s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';

    const COUNTRIES = ['Bangladesh', 'Iraq', 'Iran', 'Saudi Arabia', 'Yemen', 'Oman', 'Nigeria', 'Kenya', 'Ethiopia', 'Tanzania', 'Uganda',
        'Ghana', 'Sudan', 'South Sudan', 'Somalia', 'Rwanda', 'Zambia', 'Zimbabwe', 'Cameroon', 'DR Congo', 'Mozambique', 'Malawi', 'Egypt', 'Other'];

    function sideQuoteBox(subject) {
        return `
                    <div class="dt-quote" id="dtSideQuote">
                        <form class="dt-quote-form" data-form="Top 3 listicle quote" accept-charset="UTF-8" action="https://app.formester.com/forms/HmhWy3jl2/submissions" method="POST">
                            <input type="hidden" name="subject" value="${esc(subject)}">
                            <span class="dt-quote-kicker">100% free · reply within 24 hrs</span>
                            <h3>Compare these Top 3</h3>
                            <p class="dt-quote-sub">Get opinions for ${esc(subject)}</p>
                            <div class="d-grid gap-2">
                                <input class="form-control" name="name" required placeholder="Full name" aria-label="Full name">
                                <select class="form-select" name="country" required aria-label="Country"><option value="">Your country</option>${COUNTRIES.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
                                <input class="form-control" name="phone" type="tel" required placeholder="WhatsApp / phone with country code" aria-label="Phone">
                                <input class="form-control" name="email" type="email" required placeholder="Email address" aria-label="Email">
                                <textarea class="form-control" name="message" rows="2" placeholder="Briefly describe the condition (optional)" aria-label="Message"></textarea>
                                <div class="form-check dt-consent">
                                    <input class="form-check-input" type="checkbox" id="t3Consent" required>
                                    <label class="form-check-label" for="t3Consent">I consent to Shifara Health using my details and health information to prepare a treatment plan, share it with the hospitals and doctors I choose, and contact me. <a href="/privacy-policy/" target="_blank">Privacy Policy</a></label>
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
                if (p) bio = truncate(p.text, 280);
            }
            const expTab = det.tabs.find(t => /expertise|special/i.test(t.title));
            if (expTab && Array.isArray(expTab.blocks)) {
                for (const b of expTab.blocks) {
                    if (b.t === 'li' && (b.lead || b.text)) {
                        expertise.push(b.lead || truncate(b.text, 60));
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

    for (const cfg of TOP3_CONFIG) {
        const deptDocs = rankDoctors(D.doctors.filter(d => (d.departments || []).includes(cfg.department)));
        if (deptDocs.length < 3) continue;
        const top3 = deptDocs.slice(0, 3);
        const remaining = deptDocs.slice(3);

        const deptTreatments = D.treatments.filter(t => t.department === cfg.department);
        const pricedTreatments = deptTreatments.filter(t => !!startingPrice(t.cost)).slice(0, 8);
        const deptHospitals = D.hospitals
            .filter(h => (h.departments || []).includes(cfg.department))
            .sort((a, b) => (b.doctors || 0) - (a.doctors || 0))
            .slice(0, 3);

        const enriched = top3.map(d => ({ ...d, ...doctorDetailSummary(d) }));
        const costNums = pricedTreatments.flatMap(t => (t.cost.match(/\$[\d,]+/g) || []).map(v => +v.replace(/[$,]/g, ''))).filter(Boolean);
        const costRange = costNums.length ? `$${Math.min(...costNums).toLocaleString('en-US')} – $${Math.max(...costNums).toLocaleString('en-US')}` : 'On request';

        const podiumCards = enriched.map((d, i) => {
            const url = link.doctor(d.id);
            const photo = d.image
                ? `<img src="${esc(asset(d.image))}" alt="${esc(d.name)}" loading="eager">`
                : `<span class="lc-initials">${esc(initials(d.name))}</span>`;
            return `
                            <article class="t3-pick">
                                <div class="t3-pick-top">
                                    <a href="${url}" class="t10-photo">${photo}</a>
                                    <div class="min-w-0">
                                        <span class="t10-rank">#${i + 1} Pick</span>
                                        <h3><a href="${url}">${esc(d.name)}</a></h3>
                                    </div>
                                </div>
                                <div class="t3-pick-meta">
                                    <div><b>Experience:</b> ${d.experience ? `${d.experience}+ years` : 'Senior'}</div>
                                    <div><b>Hospital:</b> ${esc(d.hospital)}</div>
                                    <div><b>City:</b> ${esc(cityName(d.city))}</div>
                                    ${d.fee ? `<div><b>Consult Fee:</b> ${esc(d.fee)}</div>` : ''}
                                </div>
                                <a href="#pick-${i + 1}" class="btn btn-ghost w-100">Read #${i + 1} Review</a>
                            </article>`;
        }).join('');

        const listicleItems = enriched.map((d, i) => {
            const url = link.doctor(d.id);
            const photo = d.image
                ? `<img src="${esc(asset(d.image))}" alt="${esc(d.name)}" loading="${i === 0 ? 'eager' : 'lazy'}">`
                : `<span class="lc-initials">${esc(initials(d.name))}</span>`;
            const hosp = d.hospitalId ? `<a href="${link.hospital(d.hospitalId)}">${esc(d.hospital)}</a>` : esc(d.hospital);
            return `
                        <article class="t10-card" id="pick-${i + 1}">
                            <div class="t10-top">
                                <a href="${url}" class="t10-photo">${photo}</a>
                                <div class="t10-head min-w-0 flex-grow-1">
                                    <span class="t10-rank">#${i + 1} ${esc(cfg.singular)} in India</span>
                                    <h3><a href="${url}">${i + 1}. ${esc(d.name)}</a></h3>
                                    <p class="t10-desig">${esc(d.designation)}</p>
                                    <div class="t10-badges">
                                        ${d.experience ? `<span>${svg('clock')}${d.experience}+ years experience</span>` : ''}
                                        <span>${svg('home')}${hosp}</span>
                                        <span>${svg('pin')}${esc(cityName(d.city))}</span>
                                        ${d.fee ? `<span>${svg('shield')}Fee: ${esc(d.fee)}</span>` : ''}
                                    </div>
                                </div>
                            </div>${d.bio ? `
                            <p class="t10-bio">${esc(d.bio)}</p>` : ''}${d.expertise.length ? `
                            <div class="t10-skills">${d.expertise.map(e => `<span>${esc(e)}</span>`).join('')}</div>` : ''}
                            <div class="t10-actions">
                                <a href="/book-consultation/?for=${encodeURIComponent(d.name)}" class="btn btn-coral">Book Free Opinion</a>
                                <a href="${wa(`Hi Shifara, I want to consult ${d.name} (${d.hospital})`)}" target="_blank" rel="noopener" class="btn btn-wa">${svg('wa', 'i')} Chat on WhatsApp</a>
                                <a href="${url}" class="btn btn-ghost">Full Profile</a>
                            </div>
                        </article>`;
        }).join('\n');

        const h1 = `Top 3 ${cfg.plural} in India`;
        const metaTitle = `Top 3 ${cfg.plural} in India (2026) – Shortlist`;
        const description = `Quick shortlist of the top 3 ${cfg.plural.toLowerCase()} in India: ${top3.map(d => d.name).join(', ')}. Compare experience, hospitals, fees & get a free opinion.`;

        const faqs = [
            [`Who are the top 3 ${cfg.plural.toLowerCase()} in India?`,
                `Based on clinical experience and leadership at accredited hospitals, our top 3 ${cfg.plural.toLowerCase()} are ${top3.map((d, i) => `#${i + 1} ${d.name} (${d.hospital}, ${cityName(d.city)})`).join(', ')}.`],
            [`How much does it cost to consult these top 3 ${cfg.plural.toLowerCase()}?`,
                `Consultation fees typically range around USD 20–40, while Shifara Health arranges pre-travel medical opinions and written treatment estimates from these specialists for free.`],
            [`Can I compare more ${cfg.plural.toLowerCase()} in India?`,
                `Yes. Shifara Health lists ${deptDocs.length} verified ${deptName(cfg.department)} specialists across India, so you can compare additional doctors by city and hospital.`],
        ];

        const pagePath = `/${cfg.slug}/`;
        const pageUrl = `${SITE}${pagePath}`;
        const extraHead = T.seoHead({
            url: pageUrl,
            title: metaTitle,
            description,
            pageType: 'CollectionPage',
            faqs,
            crumbs: [['Home', '/'], ['Doctors', '/doctors/'], [h1, pagePath]],
            nodes: [{
                '@type': 'ItemList',
                '@id': pageUrl + '#top3',
                name: h1,
                numberOfItems: top3.length,
                itemListElement: top3.map((d, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: d.name,
                    url: `${SITE}/doctor/${d.id}/`,
                })),
            }],
        });

        const main = `    <!-- ================= TOP 3 LISTICLE: ${cfg.slug} ================= -->
    <main data-detail="top3">
        <section class="lp-hero lp-hero-page">
            <div class="container">
                <nav class="lp-crumb" aria-label="Breadcrumb"><a href="${HOME}">Home</a><span>/</span><a href="/doctors/">Doctors</a><span>/</span><span>${esc(h1)}</span></nav>
                <h1>${esc(h1)} (2026)</h1>
                <p>Short on time? Here is our curated Top 3 shortlist of India's most experienced ${esc(cfg.plural.toLowerCase())} at JCI &amp; NABH accredited hospitals, selected from ${deptDocs.length} verified specialists.</p>
                <div class="d-flex flex-wrap gap-2 mt-3">
                    <a href="/book-consultation/?for=${encodeURIComponent(cfg.plural)}" class="btn btn-coral">Get Opinions from All 3 ${svg('arrow', 'i')}</a>${cfg.top10Slug ? `
                    <a href="/${cfg.top10Slug}/" class="btn btn-ghost">See Top 10 ${esc(cfg.plural)}</a>` : ''}
                    <a href="${listUrl('doctors', { department: cfg.department })}" class="btn btn-ghost">All ${deptDocs.length} ${esc(cfg.plural)}</a>
                </div>
            </div>
        </section>

        <div class="container py-4 py-lg-5">
            <div class="row g-4 g-lg-5">
                <div class="col-lg-8">
                    <section class="dt-sec">
                        <h2>At a Glance: Our Top 3 Picks</h2>
                        <div class="t3-podium">${podiumCards}
                        </div>
                    </section>

                    <section class="dt-sec">
                        <h2>Detailed Listicle: Top 3 ${esc(cfg.plural)} in India</h2>
                        <div class="t10-list">
${listicleItems}
                        </div>
                    </section>

                    <section class="dt-sec">
                        <h2>How to Choose Between These 3 Specialists</h2>
                        <ul class="dt-list">
                            <li>${svg('check')}<span><b>Match Your City Preference:</b> Choose between ${esc([...new Set(top3.map(d => cityName(d.city)))].join(', '))} based on direct international flight connectivity.</span></li>
                            <li>${svg('check')}<span><b>Send Reports to All 3:</b> Share your scans once with Shifara Health and we collect treatment opinions and written cost estimates from multiple specialists within 48 hours.</span></li>
                            <li>${svg('check')}<span><b>Zero Service Fee:</b> You pay the hospital directly as per the official estimate — our coordination and medical visa support are 100% free.</span></li>
                        </ul>
                    </section>
                </div>

                <div class="col-lg-4">
                    <aside class="dt-side">
                        <div class="dt-glance">
                            <h3>Shortlist summary</h3>
                            <div><small>Department</small><a href="${listUrl('doctors', { department: cfg.department })}">${esc(deptName(cfg.department))}</a></div>
                            <div><small>Shortlist</small><b>Top 3 ${esc(cfg.plural)}</b></div>
                            <div><small>Full panel</small><a href="${listUrl('doctors', { department: cfg.department })}">${deptDocs.length} listed doctors</a></div>
                            <div><small>Treatment range</small><b>${esc(costRange)}</b></div>
                        </div>${sideQuoteBox(cfg.plural)}
                    </aside>
                </div>
            </div>

            ${remaining.length ? `
            <section class="dt-related" id="more-doctors">
                <div class="dt-related-head">
                    <h2>More Listed ${esc(cfg.plural)} on Shifara (${remaining.length} more)</h2>${cfg.top10Slug ? `
                    <a href="/${cfg.top10Slug}/" class="link-arrow">View Top 10 ${esc(cfg.plural)} ${svg('arrow', 'i')}</a>` : `
                    <a href="${listUrl('doctors', { department: cfg.department })}" class="link-arrow">View all ${deptDocs.length} ${svg('arrow', 'i')}</a>`}
                </div>
                <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-lg-4">
                    ${remaining.slice(0, 6).map(doctorCard).join('\n                    ')}
                </div>
            </section>` : ''}

            ${deptHospitals.length ? `
            <section class="dt-related">
                <div class="dt-related-head">
                    <h2>Top Accredited Hospitals for ${esc(deptName(cfg.department))}</h2>
                    <a href="${listUrl('hospitals', { department: cfg.department })}" class="link-arrow">All partner hospitals ${svg('arrow', 'i')}</a>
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
        </div>
    </main>
`;

        write(`${cfg.slug}/index.html`, layout({
            title: metaTitle,
            description,
            css: ['listing.css', 'detail.css'],
            js: ['/assets/js/detail.js'],
            main,
            extraHead,
        }));
    }
};

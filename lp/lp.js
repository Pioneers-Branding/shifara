/* Shifara Health - Google Ads landing page (/lp/). No dependencies.
 *
 * One page, personalised from the ad's final URL. Every parameter is optional and can be combined:
 *   ?t=heart | cancer | ortho | neuro | liver | kidney | bariatric | ivf      treatment (aliases such as
 *        cardiac, bypass, knee, hip, spine, liver-transplant, kidney-transplant, oncology also work)
 *   ?city=delhi | mumbai | chennai | hyderabad | bangalore | kolkata         treatment city in India
 *        (gurgaon, gurugram, noida, ncr, bengaluru, bombay also work)
 *   ?from=lagos | nairobi | dhaka | baghdad | ... or a country (nigeria, kenya, iraq ...)
 *        patient's home city/country: shown in the hero and pre-selects the country and dialling code
 *   ?dr=dr-t-s-kler                                                          one doctor (ids in DOCTORS below)
 * Examples:
 *   /lp/?t=heart&city=delhi&from=lagos      "Heart Treatment in Delhi NCR, with senior cardiac specialists at …"
 *   /lp/?t=kidney&city=kolkata&from=dhaka
 *   /lp/?dr=dr-pradeep-chowbey
 * Google Ads click ids (gclid, gbraid, wbraid) and utm_* tags are saved with every lead for attribution.
 * Unknown values are ignored, so a typo shows the general page instead of broken text.
 *
 * Shared by index.html and index2.html. Page options on <body>:
 *   data-lp="lp2"          name sent to the thank-you page (?src=) - default "lp"
 *   data-wa-mode="doctor"  WhatsApp messages are written to the doctor ("Hello Dr. …") instead of to Shifara Health
 * The specialists section is a filterable grid when the page has #drGrid, or one scrolling row when it has #drLane.
 */
(() => {
    'use strict';

    const PAGE = document.body.dataset;
    const WA_DOCTOR = PAGE.waMode === 'doctor';

    const CONFIG = {
        formAction: 'https://app.formester.com/forms/HmhWy3jl2/submissions',
        thankYou: '../thank-you/?src=' + encodeURIComponent(PAGE.lp || 'lp'),
        whatsapp: '919971316164',
        // Google Ads conversion tracking. Fill both to switch it on, e.g. adsId: 'AW-123456789', adsLabel: 'AbC-D_efGhIj'.
        // Left empty, no Google script loads and no cookie banner is shown. When you switch it on, update the
        // Privacy Policy, which currently says the site uses no advertising cookies.
        adsId: '',
        adsLabel: '',
    };

    // ---------------------------------------------------------------- data
    // ask: how a patient names it in a WhatsApp message
    const TREAT = {
        heart: { chip: 'Heart / Cardiac', tab: 'Heart', title: 'Heart Treatment', spec: 'cardiac specialists', ask: 'heart treatment', alias: 'cardiac cardiology cardiologist heart heart-surgery bypass cabg angioplasty valve' },
        cancer: { chip: 'Cancer', tab: 'Cancer', title: 'Cancer Treatment', spec: 'cancer specialists', ask: 'cancer treatment', alias: 'oncology oncologist cancer chemo chemotherapy radiation bmt bone-marrow-transplant' },
        ortho: { chip: 'Knee / Hip / Joints', tab: 'Bones & Joints', title: 'Knee & Hip Replacement', spec: 'orthopaedic surgeons', ask: 'knee, hip or joint treatment', alias: 'ortho orthopedic orthopaedic orthopedics orthopaedics knee hip joint joints knee-replacement hip-replacement' },
        neuro: { chip: 'Brain & Spine', tab: 'Brain & Spine', title: 'Brain & Spine Treatment', spec: 'brain & spine specialists', ask: 'brain or spine treatment', alias: 'neuro neurology neurologist neurosurgery neurosurgeon brain spine stroke brain-tumour brain-tumor spine-surgery' },
        liver: { chip: 'Liver / Liver Transplant', tab: 'Liver & Digestive', title: 'Liver Transplant & Liver Care', spec: 'liver specialists', ask: 'liver treatment', alias: 'liver liver-transplant gastro gastroenterology gastroenterologist hepatology' },
        kidney: { chip: 'Kidney / Urology', tab: 'Kidney & Urology', title: 'Kidney Transplant & Urology', spec: 'kidney & urology specialists', ask: 'kidney or urology treatment', alias: 'kidney kidney-transplant urology urologist nephrology nephrologist renal prostate' },
        bariatric: { chip: 'Weight-loss Surgery', tab: 'Weight-loss Surgery', title: 'Weight-Loss Surgery', spec: 'bariatric surgeons', ask: 'weight-loss surgery', alias: 'bariatric weight-loss obesity gastric-sleeve gastric-bypass' },
        ivf: { chip: 'IVF / Fertility', tab: 'IVF', title: 'IVF & Fertility Treatment', spec: 'fertility specialists', ask: 'IVF / fertility treatment', alias: 'ivf fertility infertility' },
    };
    const OTHER = 'Other / Not sure';

    // logo file (img/logo/<key>.webp) -> short name used in headlines
    const HOSP = { apollo: 'Apollo', medanta: 'Medanta', fortis: 'Fortis', max: 'Max', 'blk-max': 'BLK-Max', manipal: 'Manipal', artemis: 'Artemis', gleneagles: 'Gleneagles', 'nanavati-max': 'Nanavati Max', marengo: 'Marengo Asia', hcg: 'HCG', rela: 'Rela', wockhardt: 'Wockhardt', kims: 'KIMS', care: 'CARE' };
    const PLACE = { delhi: 'New Delhi', gurgaon: 'Gurugram', mumbai: 'Mumbai' };

    // Senior specialists (from assets/data/catalog.js). [id, name, title, treatment, hospital, logo, city, years]
    // Order = order on the page; photos are in img/dr/<id>.webp
    const DOCTORS = [
        ['dr-pradeep-chowbey', 'Dr. Pradeep Chowbey', 'Chairman – Laparoscopic, Endoscopic & Bariatric Surgery', 'bariatric', 'Max Super Speciality Hospital', 'max', 'delhi', 45],
        ['dr-t-s-kler', 'Dr. T.S. Kler', 'Chairman – Cardiology & Electrophysiology', 'heart', 'BLK-Max Super Speciality Hospital', 'blk-max', 'delhi', 40],
        ['dr-vinod-raina', 'Dr. Vinod Raina', 'Chairman – Medical Oncology, Haematology & BMT', 'cancer', 'Fortis Memorial Research Institute', 'fortis', 'gurgaon', 40],
        ['dr-subhash-gupta', 'Dr. Subhash Gupta', 'Chairman – Centre for Liver & Biliary Sciences', 'liver', 'Max Super Speciality Hospital', 'max', 'delhi', 38],
        ['dr-prof-s-k-s-marya-2', 'Dr. (Prof.) S.K.S. Marya', 'Chairman – Max Institute of Musculoskeletal Sciences', 'ortho', 'Max Super Speciality Hospital', 'max', 'gurgaon', 40],
        ['dr-rana-patir', 'Dr. Rana Patir', 'Chairman & Head – Neurosurgery', 'neuro', 'Fortis Memorial Research Institute', 'fortis', 'gurgaon', 34],
        ['dr-anant-kumar', 'Dr. Anant Kumar', 'Chairman – Urology, Robotics & Kidney Transplant', 'kidney', 'Max Super Speciality Hospital', 'max', 'delhi', 40],
        ['dr-prof-balbir-singh', 'Dr. (Prof.) Balbir Singh', 'Chairman & Head – Cardiac Sciences, Max Network', 'heart', 'Max Super Speciality Hospital', 'max', 'delhi', 38],
        ['dr-prof-lalit-kumar', 'Dr. (Prof.) Lalit Kumar', 'Chairman – Artemis Cancer Centre', 'cancer', 'Artemis Hospital', 'artemis', 'gurgaon', 40],
        ['dr-gourdas-choudhuri', 'Dr. Gourdas Choudhuri', 'Chairman – Gastroenterology & Hepatology', 'liver', 'Fortis Memorial Research Institute', 'fortis', 'gurgaon', 40],
        ['dr-sohani-verma', 'Dr. Sohani Verma', 'Senior Consultant – IVF & Reproductive Medicine', 'ivf', 'Indraprastha Apollo Hospitals', 'apollo', 'delhi', 40],
        ['dr-yugal-kishor-mishra', 'Dr. Yugal Kishor Mishra', 'Head – Cardiac Sciences & Chief CTVS Surgeon', 'heart', 'Manipal Hospital', 'manipal', 'gurgaon', 40],
        ['dr-svs-deo', 'Dr. SVS Deo', 'Chairman – Surgical Oncology, Max Network', 'cancer', 'Max Super Speciality Hospital', 'max', 'delhi', 34],
        ['dr-prof-ips-oberoi', 'Dr. (Prof.) IPS Oberoi', 'Chief – Orthopaedics & Joint Replacement', 'ortho', 'Artemis Hospital', 'artemis', 'gurgaon', 31],
        ['dr-sanjeev-dua', 'Dr. Sanjeev Dua', 'Principal Director – Neurosurgery', 'neuro', 'Max Super Speciality Hospital', 'max', 'delhi', 38],
        ['dr-rajeev-sood', 'Dr. Rajeev Sood', 'Chairman – Urology & Renal Transplantation', 'kidney', 'Marengo Asia Hospital', 'marengo', 'gurgaon', 30],
        ['dr-ganesh-kumar-mani', 'Dr. Ganesh Kumar Mani', 'Chairman – Cardiothoracic & Vascular Surgery', 'heart', 'Max Super Speciality Hospital', 'max', 'delhi', 45],
        ['dr-ajay-kumar', 'Dr. Ajay Kumar', 'Chairman – Institute for Digestive & Liver Diseases', 'liver', 'BLK-Max Super Speciality Hospital', 'blk-max', 'delhi', 33],
        ['dr-raju-vaishya', 'Dr. Raju Vaishya', 'Senior Consultant – Orthopaedics & Joint Replacement', 'ortho', 'Indraprastha Apollo Hospitals', 'apollo', 'delhi', 40],
        ['dr-pushpinder-nath-renjen', 'Dr. Pushpinder Nath Renjen', 'Senior Consultant – Neurology & Stroke', 'neuro', 'Indraprastha Apollo Hospitals', 'apollo', 'delhi', 38],
        ['dr-dinesh-khullar', 'Dr. Dinesh Khullar', 'Chairman & Head – Nephrology & Renal Transplant Medicine', 'kidney', 'Max Super Speciality Hospital', 'max', 'delhi', 36],
        ['dr-a-k-kriplani', 'Dr. A.K. Kriplani', 'Chairman – GI, Minimal Access & Bariatric Surgery', 'bariatric', 'Fortis Memorial Research Institute', 'fortis', 'gurgaon', 40],
        ['dr-subhash-chandra', 'Dr. Subhash Chandra', 'Chairman & Head – Interventional Cardiology', 'heart', 'BLK-Max Super Speciality Hospital', 'blk-max', 'delhi', 35],
        ['dr-nikhil-kumar', 'Dr. Nikhil Kumar', 'Principal Director & Chief – Interventional Cardiology', 'heart', 'Fortis Memorial Research Institute', 'fortis', 'gurgaon', 30],
        ['dr-pradeep-b-bhosale', 'Dr. Pradeep B. Bhosale', 'Senior Director & Chief – Joint Replacement', 'ortho', 'Nanavati Max Super Speciality Hospital', 'nanavati-max', 'mumbai', 40],
        ['dr-akshay-k-mehta', 'Dr. Akshay K. Mehta', 'Senior Director – Cardiology', 'heart', 'Nanavati Max Super Speciality Hospital', 'nanavati-max', 'mumbai', 35],
        ['dr-rajan-shah', 'Dr. Rajan Shah', 'Senior Director & Head – Neurosurgery', 'neuro', 'Nanavati Max Super Speciality Hospital', 'nanavati-max', 'mumbai', 30],
        ['dr-samir-r-shah', 'Dr. Samir R. Shah', 'Director & Head – Hepatology & Liver Transplant Medicine', 'liver', 'Nanavati Max Super Speciality Hospital', 'nanavati-max', 'mumbai', 28],
    ].map(([id, name, title, t, hosp, logo, city, exp]) => ({ id, name, title, t, hosp, logo, city, exp }));
    const DOC = Object.fromEntries(DOCTORS.map(d => [d.id, d]));

    // Treatment cities. Hospital and specialist counts are from assets/data/catalog.js (update with the catalog).
    // list: [logo key or null, hospital, area, monogram when there is no logo]
    const CITY = {
        delhi: {
            name: 'Delhi NCR', match: ['delhi', 'gurgaon', 'noida', 'faridabad', 'ghaziabad'], hospitals: 56, doctors: 414,
            alias: 'new-delhi ncr delhi-ncr gurgaon gurugram noida faridabad ghaziabad',
            airport: 'Indira Gandhi International Airport (DEL)',
            note: 'The widest choice in our network: flagship hospitals across Delhi and Gurugram, and most of the senior specialists on this page.',
            list: [['medanta', 'Medanta – The Medicity', 'Sector 38, Gurugram'], ['apollo', 'Indraprastha Apollo Hospitals', 'Jasola Vihar, New Delhi'],
            ['fortis', 'Fortis Memorial Research Institute', 'Sector 44, Gurugram'], ['max', 'Max Super Speciality Hospital', 'Saket, New Delhi'],
            ['blk-max', 'BLK-Max Super Speciality Hospital', 'Rajinder Nagar, New Delhi'], ['artemis', 'Artemis Hospital', 'Sector 51, Gurugram'],
            ['manipal', 'Manipal Hospital', 'Palam Vihar, Gurugram'], ['marengo', 'Marengo Asia Hospital', 'Sector 56, Gurugram']],
        },
        mumbai: {
            name: 'Mumbai', match: ['mumbai'], hospitals: 13, doctors: 40, alias: 'bombay navi-mumbai',
            airport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
            note: 'Large private hospitals across the city, with international flights from the Gulf and Africa.',
            list: [['nanavati-max', 'Nanavati Max Super Speciality Hospital', 'Vile Parle West'], [null, 'Kokilaben Dhirubhai Ambani Hospital', 'Andheri West', 'KDAH'],
            [null, 'Sir H. N. Reliance Foundation Hospital', 'Girgaon', 'RFH'], [null, 'Jaslok Hospital', 'Pedder Road', 'JH'],
            ['gleneagles', 'Gleneagles Hospital', 'Parel'], ['fortis', 'Fortis Hospital', 'Mulund West'], ['wockhardt', 'Sterling Wockhardt Hospital', 'Vashi, Navi Mumbai']],
        },
        chennai: {
            name: 'Chennai', match: ['chennai'], hospitals: 16, doctors: 25, alias: 'madras',
            airport: 'Chennai International Airport (MAA)',
            note: 'Long-established hospitals for transplant, heart and joint care.',
            list: [['apollo', 'Apollo Hospitals', 'Chennai'], ['gleneagles', 'Gleneagles HealthCity', 'Perumbakkam'], ['rela', 'Rela Institute & Medical Centre', 'Chromepet'],
            ['fortis', 'Fortis Malar Hospital', 'Adyar'], [null, 'MIOT International', 'Manapakkam', 'MIOT'], [null, 'Kauvery Hospital', 'Chennai', 'KH']],
        },
        hyderabad: {
            name: 'Hyderabad', match: ['hyderabad'], hospitals: 19, doctors: 139, alias: 'secunderabad',
            airport: 'Rajiv Gandhi International Airport (HYD)',
            note: 'Large multi-speciality hospitals with dedicated heart, kidney and digestive-care institutes.',
            list: [['apollo', 'Apollo Hospitals', 'Jubilee Hills'], ['kims', 'KIMS Sunshine Hospitals', 'Begumpet'], ['care', 'CARE Hospitals', 'Banjara Hills'],
            [null, 'Yashoda Hospitals', 'Malakpet', 'YH'], [null, 'Asian Institute of Nephrology & Urology', 'Hyderabad', 'AINU']],
        },
        bangalore: {
            name: 'Bengaluru', match: ['bangalore'], hospitals: 10, doctors: 0, alias: 'bengaluru',
            airport: 'Kempegowda International Airport (BLR)',
            note: 'Home to large hospital groups and dedicated cancer centres.',
            list: [['manipal', 'Manipal Hospital', 'Old Airport Road'], ['apollo', 'Apollo Hospitals', 'Bannerghatta Road'], ['fortis', 'Fortis Hospital', 'Bannerghatta Road'],
            ['hcg', 'HCG Cancer Centre', 'Sampangi Rama Nagar'], [null, 'Aster CMI Hospital', 'Hebbal', 'CMI'], ['gleneagles', 'Gleneagles BGS Hospital', 'Bengaluru']],
        },
        kolkata: {
            name: 'Kolkata', match: ['kolkata'], hospitals: 10, doctors: 0, alias: 'calcutta',
            airport: 'Netaji Subhas Chandra Bose International Airport (CCU)',
            note: 'The nearest major medical hub for patients from Bangladesh, reachable by road, rail or a short flight.',
            list: [['apollo', 'Apollo Multispeciality Hospitals', 'Canal Circular Road'], ['manipal', 'Manipal Hospitals (AMRI)', 'Dhakuria'],
            [null, 'Medica Superspecialty Hospital', 'Mukundapur', 'MSH'], ['hcg', 'HCG Cancer Centre', 'New Town'], [null, 'Ruby General Hospital', 'Kolkata', 'RGH']],
        },
    };

    // Countries: [ISO code (flag file), name, dialling code], same list as the main site's forms
    const COUNTRIES = [
        ['bd', 'Bangladesh', '880'], ['iq', 'Iraq', '964'], ['ir', 'Iran', '98'], ['sa', 'Saudi Arabia', '966'], ['ye', 'Yemen', '967'], ['om', 'Oman', '968'],
        ['ng', 'Nigeria', '234'], ['ke', 'Kenya', '254'], ['et', 'Ethiopia', '251'], ['tz', 'Tanzania', '255'], ['ug', 'Uganda', '256'],
        ['gh', 'Ghana', '233'], ['sd', 'Sudan', '249'], ['ss', 'South Sudan', '211'], ['so', 'Somalia', '252'], ['rw', 'Rwanda', '250'],
        ['zm', 'Zambia', '260'], ['zw', 'Zimbabwe', '263'], ['cm', 'Cameroon', '237'], ['cd', 'DR Congo', '243'], ['mz', 'Mozambique', '258'],
        ['mw', 'Malawi', '265'], ['eg', 'Egypt', '20'],
    ];
    // Patients' home cities (?from=) -> country
    const FROM_CITIES = {
        Nigeria: 'Lagos Abuja Kano Port-Harcourt Ibadan Enugu', Kenya: 'Nairobi Mombasa Kisumu Eldoret', Bangladesh: 'Dhaka Chittagong Chattogram Sylhet Khulna Rajshahi',
        Iraq: 'Baghdad Erbil Basra Sulaymaniyah Najaf Mosul Duhok', Ethiopia: 'Addis-Ababa', Tanzania: 'Dar-es-Salaam Dodoma Arusha Zanzibar Mwanza',
        Uganda: 'Kampala Entebbe', Ghana: 'Accra Kumasi', Sudan: 'Khartoum Port-Sudan Omdurman', 'South Sudan': 'Juba', Somalia: 'Mogadishu Hargeisa',
        Oman: 'Muscat Salalah Sohar', Yemen: 'Sanaa Aden', 'Saudi Arabia': 'Riyadh Jeddah Dammam Mecca Medina', Iran: 'Tehran Mashhad',
        Rwanda: 'Kigali', Zambia: 'Lusaka Ndola', Zimbabwe: 'Harare Bulawayo', Cameroon: 'Douala Yaounde', 'DR Congo': 'Kinshasa Lubumbashi',
        Mozambique: 'Maputo', Malawi: 'Lilongwe Blantyre', Egypt: 'Cairo Alexandria',
    };

    // ---------------------------------------------------------------- helpers
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
    const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const norm = s => String(s || '').toLowerCase().trim().replace(/[\s_+.]+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 60);
    const uniq = a => [...new Set(a.filter(Boolean))];
    const joinAnd = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' & ' + a[a.length - 1] : (a[0] || '');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const icon = id => `<svg class="i"><use href="#i-${id}" /></svg>`;
    const placeOf = d => PLACE[d.city] || '';
    const cityOf = d => Object.values(CITY).find(c => c.match.includes(d.city));
    // "Dr. (Prof.) Balbir Singh" -> "Dr. Balbir Singh" (greeting), "Dr. Singh" (button)
    const greetName = d => d.name.replace(/\s*\(Prof\.\)/, '');
    const shortName = d => 'Dr. ' + d.name.split(' ').pop();

    function resolve(v, map) {
        if (!v) return '';
        if (map[v]) return v;
        const keys = Object.keys(map);
        return keys.find(k => map[k].alias.split(' ').includes(v))
            || keys.find(k => [k, ...map[k].alias.split(' ')].some(a => a.length > 2 && v.includes(a))) || '';
    }
    function resolveFrom(v) {
        if (!v) return null;
        const c = COUNTRIES.find(x => norm(x[1]) === v);
        if (c) return { label: c[1], country: c[1] };
        for (const [country, cities] of Object.entries(FROM_CITIES)) {
            const city = cities.split(' ').find(c => norm(c) === v);
            if (city) return { label: city.replace(/-/g, ' ') + ', ' + country, country };
        }
        return null;
    }

    // ---------------------------------------------------------------- read the ad URL
    const q = new URLSearchParams(location.search);
    const urlDoc = DOC[norm(q.get('dr') || q.get('doctor'))] || null;
    const urlTreat = resolve(norm(q.get('t') || q.get('treatment')), TREAT) || (urlDoc ? urlDoc.t : '');
    const urlCity = resolve(norm(q.get('city')), CITY);
    const urlFrom = resolveFrom(norm(q.get('from') || q.get('country')));

    // what the visitor is asking about; buttons on the page update it
    const state = { t: urlTreat, dr: urlDoc ? urlDoc.id : '', city: urlCity };

    // ad click ids and utm tags, kept for the session in case the page is reloaded without them
    const tracking = {};
    ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(k => {
        const v = q.get(k);
        if (v) tracking[k] = v.slice(0, 300);
    });
    try {
        if (Object.keys(tracking).length) sessionStorage.setItem('shifaraLpTrack', JSON.stringify(tracking));
        else Object.assign(tracking, JSON.parse(sessionStorage.getItem('shifaraLpTrack') || '{}'));
    } catch (e) { }

    // ---------------------------------------------------------------- hero personalisation
    (() => {
        const h1 = $('#lpH1'), lead = $('#lpLead'), pill = $('#lpPill');
        const T = TREAT[urlTreat], C = CITY[urlCity];
        if (urlDoc && WA_DOCTOR) {
            const d = urlDoc;
            h1.innerHTML = `<span class="h1-top">Consult <em>${esc(greetName(d))}</em></span> <span class="h1-bot">${esc(d.title)}, ${esc(d.hosp)}, ${esc(placeOf(d))}</span>`;
            lead.textContent = `Message ${greetName(d)} on WhatsApp with your medical reports for an opinion on your case, or use the form for a written cost estimate from ${d.hosp}. Free, with no obligation.`;
            document.title = `${greetName(d)}: Consult on WhatsApp | Shifara Health`;
        } else if (urlDoc) {
            const d = urlDoc;
            h1.innerHTML = `<span class="h1-top">Request an Opinion from <em>${esc(d.name)}</em></span> <span class="h1-bot">${esc(d.title)}, ${esc(d.hosp)}, ${esc(placeOf(d))}</span>`;
            lead.textContent = `Send your medical reports. We share them with ${d.name}'s team at ${d.hosp} and come back to you with the doctor's opinion and a written cost estimate. We can add opinions from other senior specialists for comparison. Free, with no obligation.`;
            document.title = `${d.name}: Request an Opinion | Shifara Health`;
        } else if (T || C) {
            const place = C ? C.name : 'India';
            const pool = DOCTORS.filter(d => (!T || d.t === urlTreat) && (!C || C.match.includes(d.city)));
            // hospitals of the matching specialists, then the city's other big hospitals
            let names = uniq([...pool.map(d => HOSP[d.logo]), ...(C ? C.list.map(h => HOSP[h[0]]) : [])]);
            if (!names.length) names = uniq(DOCTORS.filter(d => !T || d.t === urlTreat).map(d => HOSP[d.logo]));
            const top = T ? T.title : 'Treatment';
            h1.innerHTML = `<span class="h1-top">${esc(top)} in <em>${esc(place)}</em></span> <span class="h1-bot">with senior ${esc(T ? T.spec : 'specialists')} at ${esc(joinAnd(names.slice(0, 4)))}</span>`;
            document.title = `${top} in ${place} with Senior Specialists | Shifara Health`;
        }
        if (urlFrom) {
            const c = COUNTRIES.find(x => x[1] === urlFrom.country);
            pill.innerHTML = `<img class="flag" src="../assets/images/flags/${c[0]}.png" alt="" width="22" height="15"> Helping patients from ${esc(urlFrom.label)} · accredited hospitals in India`;
        }
        $$('[data-count-doctors]').forEach(el => { el.textContent = DOCTORS.length; });
    })();

    // ---------------------------------------------------------------- forms
    const form = $('#lpForm'), form2 = $('#lpForm2');

    // country selects + dialling code in the phone field
    const DIAL = Object.fromEntries(COUNTRIES.map(c => [c[1], c[2]]));
    $$('select[data-country]').forEach(sel => {
        sel.insertAdjacentHTML('beforeend', COUNTRIES.map(c => `<option value="${esc(c[1])}">${esc(c[1])}</option>`).join('') + '<option value="Other">Other</option>');
        const phone = sel.form.querySelector('input[name="phone"]');
        const hint = phone.placeholder;
        const sync = () => {
            const code = DIAL[sel.value];
            phone.placeholder = code ? `+${code} phone number` : hint;
            const val = phone.value.trim();
            if (!val || val === phone.dataset.prefix) {
                phone.value = code ? `+${code} ` : '';
                phone.dataset.prefix = code ? `+${code}` : '';
            }
            check();
        };
        // the pre-filled code alone is not a phone number
        const check = () => phone.setCustomValidity(phone.dataset.prefix && phone.value.trim() === phone.dataset.prefix ? 'Please enter your phone number after the country code.' : '');
        sel.addEventListener('change', sync);
        phone.addEventListener('input', check);
        if (urlFrom) { sel.value = urlFrom.country; sync(); }
    });

    // footer form: treatment select
    const tSel = $('select[data-treat-select]');
    tSel.insertAdjacentHTML('beforeend', Object.values(TREAT).map(T => `<option>${esc(T.chip)}</option>`).join('') + `<option>${OTHER}</option>`);

    // hero form, step 1: treatment chips
    const chips = $('#qfChips');
    chips.innerHTML = Object.entries(TREAT).map(([k, T]) => `<button type="button" class="chip" data-k="${k}">${esc(T.chip)}</button>`).join('')
        + `<button type="button" class="chip chip-wide" data-k="">${OTHER}</button>`;
    chips.addEventListener('click', e => {
        const b = e.target.closest('.chip');
        if (!b) return;
        const k = b.dataset.k;
        if (state.dr && DOC[state.dr].t !== k) state.dr = '';
        state.t = k;
        sync();
        setStep(2);
        focusFirstEmpty();
    });

    function setStep(n) {
        $$('.qf-pane', form).forEach(p => p.classList.toggle('on', +p.dataset.step === n));
        $('#qfStepLbl').textContent = `Step ${n} of 2`;
        $('#qfBar').style.width = n === 1 ? '50%' : '100%';
    }
    form.addEventListener('click', e => {
        const b = e.target.closest('[data-step-to]');
        if (b) setStep(+b.dataset.stepTo);
    });

    // keep both forms in line with what the visitor picked
    function sync() {
        const T = TREAT[state.t];
        form.elements.treatment.value = T ? T.chip : OTHER;
        if (T) tSel.value = T.chip;
        $$('.chip', chips).forEach(c => c.classList.toggle('on', c.dataset.k === state.t));
        const d = DOC[state.dr], C = CITY[state.city];
        $('#qfCtx').innerHTML = `<button type="button" class="ctx ctx-edit" data-step-to="1">${esc(T ? T.chip : OTHER)} ✎</button>`
            + (d ? `<span class="ctx"><img src="img/dr/${d.id}.webp" alt="">${esc(d.name)}<button type="button" data-clear="dr" aria-label="Remove doctor">${icon('x')}</button></span>` : '')
            + (C ? `<span class="ctx">${icon('pin')}${esc(C.name)}<button type="button" data-clear="city" aria-label="Remove city">${icon('x')}</button></span>` : '');
        // index2: the WhatsApp link under the form names the doctor the visitor picked
        const alt = $('#qfAltTxt');
        if (alt) alt.innerHTML = `Prefer WhatsApp? <b>${d ? 'Message ' + esc(greetName(d)) : 'Message a specialist'}</b>`;
    }
    $('#qfCtx').addEventListener('click', e => {
        const b = e.target.closest('[data-clear]');
        if (!b) return;
        state[b.dataset.clear] = '';
        sync();
    });
    function focusFirstEmpty() {
        const el = [...form.querySelectorAll('.qf-pane.on select, .qf-pane.on input:not([type="checkbox"])')].find(x => !x.value || x.value === x.dataset.prefix + ' ');
        if (el && matchMedia('(min-width: 992px)').matches) el.focus({ preventScroll: true });
    }
    sync();
    setStep(state.t || state.dr ? 2 : 1);

    // every "Get quote / Request opinion" button: remember what it was about, then open the form
    document.addEventListener('click', e => {
        const b = e.target.closest('[data-cta]');
        if (!b) return;
        e.preventDefault();
        const d = DOC[b.dataset.dr];
        if (d) { state.dr = d.id; state.t = d.t; }
        if (b.dataset.t) { state.t = b.dataset.t; if (state.dr && DOC[state.dr].t !== state.t) state.dr = ''; }
        if (b.dataset.city) state.city = b.dataset.city;
        sync();
        setStep(state.t || state.dr ? 2 : 1);
        $('#quote').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        setTimeout(focusFirstEmpty, reduced ? 0 : 600);
        track('cta_click', { cta: (b.textContent || '').trim().slice(0, 60) });
    });

    // WhatsApp links carry a ready-made first message
    // country picked in either form, else the one from the ad URL
    const countryNow = () => [form, form2].map(f => f.elements.country.value).find(v => v && v !== 'Other') || (urlFrom ? urlFrom.country : '');
    // index2: the patient writes to the doctor
    function doctorMsg(d, T, C) {
        const from = countryNow();
        const me = from ? `I am a patient from ${from}. ` : '';
        if (d) return `Hello ${greetName(d)},\n\n${me}I would like your opinion on my case, and I can share my medical reports here. `
            + `Please guide me on the next steps for a consultation with you at ${d.hosp}${placeOf(d) ? ', ' + placeOf(d) : ''}.\n\nThank you.`;
        return `Hello Doctor,\n\n${me}I would like a specialist's opinion on ${T ? T.ask : 'my treatment'} in ${C ? C.name : 'India'}, and I can share my medical reports here. `
            + 'Please guide me on the next steps.\n\nThank you.';
    }
    document.addEventListener('click', e => {
        const a = e.target.closest('a[data-wa]');
        if (!a) return;
        // a doctor card's button asks about that doctor; other buttons use what the visitor picked
        const own = DOC[a.dataset.dr];
        const d = own || DOC[state.dr], T = TREAT[own ? own.t : state.t];
        const C = own ? cityOf(own) : CITY[state.city];
        const msg = WA_DOCTOR ? doctorMsg(d, T, C)
            : `Hello Shifara Health, I would like a free treatment plan in ${C ? C.name : 'India'}.`
            + (T ? ` Treatment: ${T.chip}.` : '')
            + (d ? ` Doctor: ${d.name}, ${d.hosp}.` : '')
            + ' I can share my medical reports.';
        a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    }, true);

    // ---------------------------------------------------------------- submit (same flow as the main site)
    function setField(f, name, value) {
        let el = f.querySelector(`input[type="hidden"][name="${name}"]`);
        if (!el) el = f.appendChild(Object.assign(document.createElement('input'), { type: 'hidden', name }));
        el.value = value;
    }
    function thankYouUrl() {
        const u = new URL(CONFIG.thankYou, location.href);
        if (location.protocol === 'file:' && u.pathname.endsWith('/')) u.pathname += 'index.html';
        return u.href;
    }
    function onSubmit(e) {
        e.preventDefault();
        const f = e.target;
        if (f.dataset.sending) return;
        f.dataset.sending = '1';
        const d = DOC[state.dr], C = CITY[state.city];
        setField(f, 'form', f.dataset.form);
        setField(f, 'page', location.href);
        setField(f, 'doctor', d ? `${d.name} (${d.hosp})` : '');
        setField(f, 'preferred_city', C ? C.name : '');
        Object.entries(tracking).forEach(([k, v]) => setField(f, k, v));
        // DPDP Act: the consent box is required, so every lead carries consent = Yes and this timestamp as proof
        setField(f, 'submitted_at', new Date().toISOString());
        const btn = f.querySelector('[type="submit"]');
        btn.disabled = true; btn.dataset.label = btn.innerHTML; btn.textContent = 'Sending…';
        const data = new URLSearchParams();
        for (const [k, v] of new FormData(f)) data.append(k, String(v).trim() || 'Not provided');
        fetch(CONFIG.formAction, { method: 'POST', body: data, mode: 'no-cors' })
            .then(() => {
                track('lp_lead', { form: f.dataset.form, treatment: f.elements.treatment.value });
                conversion(() => { location.href = thankYouUrl(); });
            })
            .catch(() => HTMLFormElement.prototype.submit.call(f));
    }
    form.addEventListener('submit', onSubmit);
    form2.addEventListener('submit', onSubmit);
    form2.elements.treatment.addEventListener('change', () => {
        const k = Object.keys(TREAT).find(x => TREAT[x].chip === tSel.value) || '';
        if (state.dr && DOC[state.dr].t !== k) state.dr = '';
        state.t = k;
    });
    // back button from the thank-you page may restore this page as it was: make the forms usable again
    addEventListener('pageshow', e => {
        if (!e.persisted) return;
        $$('form[data-sending]').forEach(f => {
            delete f.dataset.sending;
            const btn = f.querySelector('[type="submit"]');
            if (btn.dataset.label) { btn.innerHTML = btn.dataset.label; btn.disabled = false; }
        });
    });

    // ---------------------------------------------------------------- specialists
    const grid = $('#drGrid'), tabs = $('#drTabs'), more = $('#drMore'), lane = $('#drLane');
    const FEATURED = 12;
    let filter = DOCTORS.some(d => d.t === urlTreat) ? urlTreat : 'all', showAll = false;

    // in the single row there are no filter tabs, so each card names its speciality
    const drCard = d => `<article class="dr">
        <div class="dr-ph"><img src="img/dr/${d.id}.webp" alt="${esc(d.name)}" width="320" height="320" loading="lazy">${lane ? `<span class="dr-tag">${esc(TREAT[d.t].tab)}</span>` : ''}<span class="dr-exp">${d.exp} yrs<span class="x"> experience</span></span></div>
        <div class="dr-bd"><h3>${esc(d.name)}</h3><p class="dr-ti">${esc(d.title)}</p>
        <div class="dr-hs"><img src="img/logo/${d.logo}.webp" alt="" loading="lazy" height="26"><span><b>${esc(d.hosp)}</b>${esc(placeOf(d))}</span></div>
        <a href="https://wa.me/${CONFIG.whatsapp}" class="btn btn-wa" target="_blank" rel="noopener" data-wa data-dr="${d.id}" data-track="whatsapp_click">${icon('wa')} ${WA_DOCTOR ? 'WhatsApp ' + esc(shortName(d)) : 'Chat on WhatsApp'}</a></div></article>`;

    if (lane) renderLane();
    else renderGrid();

    // index2: every specialist in one scrolling row. The doctor from the ad first, then the ad's treatment, then its city.
    function renderLane() {
        const C = CITY[urlCity];
        const rank = d => (urlDoc && d.id === urlDoc.id ? -4 : 0) + (urlTreat && d.t !== urlTreat ? 2 : 0) + (C && !C.match.includes(d.city) ? 1 : 0);
        lane.innerHTML = DOCTORS.map((d, i) => [d, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => drCard(x[0])).join('');

        const prev = $('#lanePrev'), next = $('#laneNext'), bar = $('#laneBar');
        // one "page" = as many whole cards as fit
        const page = () => {
            const card = lane.querySelector('.dr'), gap = parseFloat(getComputedStyle(lane).columnGap) || 0, w = card.offsetWidth + gap;
            return Math.max(1, Math.floor((lane.clientWidth + gap) / w)) * w;
        };
        const go = dir => lane.scrollBy({ left: dir * page(), behavior: reduced ? 'auto' : 'smooth' });
        prev.addEventListener('click', () => go(-1));
        next.addEventListener('click', () => go(1));
        let raf = 0;
        const update = () => {
            raf = 0;
            const max = lane.scrollWidth - lane.clientWidth, x = lane.scrollLeft;
            prev.disabled = x <= 2;
            next.disabled = x >= max - 2;
            bar.style.width = (lane.clientWidth / lane.scrollWidth * 100) + '%';
            bar.style.left = (x / lane.scrollWidth * 100) + '%';
        };
        const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
        lane.addEventListener('scroll', queue, { passive: true });
        addEventListener('resize', queue);
        update();
    }

    function renderGrid() {
        const count = k => DOCTORS.filter(d => d.t === k).length;
        tabs.innerHTML = `<button type="button" class="tab" role="tab" data-f="all">All <small>${DOCTORS.length}</small></button>`
            + Object.entries(TREAT).filter(([k]) => count(k)).map(([k, T]) => `<button type="button" class="tab" role="tab" data-f="${k}">${esc(T.tab)} <small>${count(k)}</small></button>`).join('');
        tabs.addEventListener('click', e => {
            const b = e.target.closest('.tab');
            if (!b) return;
            filter = b.dataset.f; showAll = false;
            renderDoctors();
        });
        more.addEventListener('click', () => { showAll = true; renderDoctors(); });
        renderDoctors();
    }

    function renderDoctors() {
        let list = DOCTORS.filter(d => filter === 'all' || d.t === filter);
        // the doctor from the ad first, then doctors in the city from the ad
        const C = CITY[urlCity];
        const rank = d => (urlDoc && d.id === urlDoc.id ? 0 : C && C.match.includes(d.city) ? 1 : 2);
        list = list.map((d, i) => [d, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]);
        const shown = filter === 'all' && !showAll ? list.slice(0, FEATURED) : list;
        grid.innerHTML = shown.map(drCard).join('');
        more.hidden = shown.length === list.length;
        $$('.tab', tabs).forEach(t => t.setAttribute('aria-selected', String(t.dataset.f === filter)));
    }

    // ---------------------------------------------------------------- cities
    const cTabs = $('#cityTabs'), cPanel = $('#cityPanel');
    let city = urlCity || 'delhi';
    cTabs.innerHTML = Object.entries(CITY).map(([k, C]) => `<button type="button" class="tab" role="tab" data-c="${k}">${icon('pin')}${esc(C.name)} <small>${C.hospitals}</small></button>`).join('');
    function renderCity() {
        const C = CITY[city];
        const docs = DOCTORS.filter(d => C.match.includes(d.city));
        cPanel.innerHTML = `<div class="city-info">
            <h3>${esc(C.name)}</h3>
            <p class="air">${icon('plane')}${esc(C.airport)}</p>
            <p class="note">${esc(C.note)}</p>
            <div class="city-nums"><div><b>${C.hospitals}</b><span>partner hospitals</span></div>${C.doctors ? `<div><b>${C.doctors}</b><span>specialists in our network</span></div>` : ''}</div>
            ${docs.length ? `<div class="city-docs"><div class="stack-ph">${docs.slice(0, 5).map(d => `<img src="img/dr/${d.id}.webp" alt="" width="44" height="44" loading="lazy">`).join('')}</div><span>${docs.length} of the senior specialists above practise here</span></div>` : ''}
            <a href="#quote" class="btn btn-coral" data-cta data-city="${city}">Get quotes from ${esc(C.name)} hospitals ${icon('arrow')}</a>
        </div>
        <ul class="city-list">${C.list.map(([lg, name, area, mono]) => `<li class="city-h">${lg ? `<span class="lg"><img src="img/logo/${lg}.webp" alt="" loading="lazy"></span>` : `<span class="mono" aria-hidden="true">${esc(mono || '')}</span>`}<div><b>${esc(name)}</b><small>${esc(area)}</small></div></li>`).join('')}</ul>`;
        $$('.tab', cTabs).forEach(t => t.setAttribute('aria-selected', String(t.dataset.c === city)));
    }
    cTabs.addEventListener('click', e => {
        const b = e.target.closest('.tab');
        if (!b) return;
        city = b.dataset.c;
        renderCity();
    });
    renderCity();

    // ---------------------------------------------------------------- page chrome
    const hd = $('#hd');
    const onScroll = () => hd.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => entries.forEach(en => {
            if (!en.isIntersecting) return;
            en.target.classList.add('in');
            io.unobserve(en.target);
        }), { threshold: .1, rootMargin: '0px 0px -40px 0px' });
        $$('.rv').forEach(el => io.observe(el));
    } else $$('.rv').forEach(el => el.classList.add('in'));

    document.addEventListener('click', e => {
        const a = e.target.closest('[data-track]');
        if (a) track(a.dataset.track, { location: a.closest('header, nav, section, footer')?.className || '' });
    });

    // ---------------------------------------------------------------- measurement
    // Events always go to window.dataLayer (picked up by Google Tag Manager if you add it later).
    function track(event, params = {}) {
        (window.dataLayer = window.dataLayer || []).push({ event, ...params });
        if (CONFIG.adsId && typeof window.gtag === 'function') window.gtag('event', event, params);
    }
    // Google Ads conversion for a lead, then continue (never waits more than 1.2 s)
    function conversion(next) {
        if (!(CONFIG.adsId && CONFIG.adsLabel && typeof window.gtag === 'function')) return next();
        let done = false;
        const go = () => { if (!done) { done = true; next(); } };
        window.gtag('event', 'conversion', { send_to: `${CONFIG.adsId}/${CONFIG.adsLabel}`, event_callback: go });
        setTimeout(go, 1200);
    }

    // Google Ads tag with Consent Mode: cookies only after the visitor accepts
    (() => {
        if (!CONFIG.adsId) return;
        const KEY = 'shifaraLpConsent', MAX_AGE = 365 * 864e5;
        const GRANTED = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
        const read = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && Date.now() - c.at < MAX_AGE ? c : null; } catch (e) { return null; } };
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
        const choice = read();
        if (choice && choice.ads) window.gtag('consent', 'update', GRANTED);
        window.gtag('js', new Date());
        window.gtag('config', CONFIG.adsId);
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.adsId);
        document.head.appendChild(s);

        let banner;
        const show = () => {
            if (!banner) {
                banner = document.createElement('div');
                banner.className = 'cookie';
                banner.setAttribute('role', 'dialog');
                banner.setAttribute('aria-label', 'Cookie preferences');
                banner.innerHTML = `<p><b>Cookies.</b> With your permission we use Google Ads cookies to measure which ads bring enquiries. <a href="../privacy-policy/#cookies" target="_blank">Cookie Policy</a></p>
                    <div><button type="button" class="btn btn-sm btn-line" data-c="0">Decline</button><button type="button" class="btn btn-sm btn-coral" data-c="1">Accept</button></div>`;
                banner.addEventListener('click', e => {
                    const b = e.target.closest('[data-c]');
                    if (!b) return;
                    const ads = b.dataset.c === '1';
                    try { localStorage.setItem(KEY, JSON.stringify({ ads, at: Date.now() })); } catch (err) { }
                    window.gtag('consent', 'update', ads ? GRANTED : { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
                    banner.hidden = true;
                });
                document.body.appendChild(banner);
            }
            banner.hidden = false;
        };
        const settings = $('[data-cookie-settings]');
        settings.hidden = false;
        settings.addEventListener('click', show);
        if (!choice) show();
    })();
})();

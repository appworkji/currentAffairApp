import type { NewsArticle } from '@/types';

const economyImg = require('../../assets/images/economy-banking.jpg');
const spaceImg = require('../../assets/images/space-defence.jpg');
const governanceImg = require('../../assets/images/national-governance.jpg');
const environmentImg = require('../../assets/images/environment-ecology.jpg');
const scienceImg = require('../../assets/images/science-tech.jpg');
const fallbackImg = require('../../assets/images/article-fallback.jpg');

/**
 * Structured bilingual mock current affairs articles.
 * Designed to mirror a real REST API payload for effortless future integration.
 */
export const MOCK_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: {
      en: 'Central Bank Keeps Benchmark Policy Rate Unchanged to Anchor Price Stability',
      hi: 'मूल्य स्थिरता बनाए रखने हेतु केंद्रीय बैंक ने नीतिगत दर अपरिवर्तित रखी',
    },
    category: 'economy',
    image: economyImg,
    date: '2026-12-25',
    source: 'Press Information Bureau',
    sourceUrl: 'https://pib.gov.in/',
    readTimeMinutes: 4,
    isFeatured: true,
    shortSummary: {
      en: 'The Monetary Policy Committee held the repo rate steady while projecting resilient domestic demand across manufacturing and services.',
      hi: 'मौद्रिक नीति समिति ने विनिर्माण और सेवा क्षेत्र में मजबूत मांग का अनुमान जताते हुए रेपो दर को स्थिर रखा।',
    },
    detailedExplanation: {
      en: [
        'At the conclusion of its bi-monthly review, the Monetary Policy Committee voted to maintain the benchmark repo rate at its current level, balancing inflation containment with sustainable economic momentum.',
        'Officials highlighted healthy rural consumption, improving monsoon storage levels, and disciplined fiscal spending as stabilizing factors heading into the next quarter.',
        'Banking liquidity conditions remain carefully managed through variable-rate operations so credit continues flowing smoothly to priority sectors and small enterprises.',
      ],
      hi: [
        'अपनी द्विमासिक समीक्षा के अंत में मौद्रिक नीति समिति ने मुद्रास्फीति नियंत्रण और टिकाऊ आर्थिक गति के बीच संतुलन बनाने हेतु रेपो दर को स्थिर रखने का निर्णय लिया।',
        'अधिकारियों ने मजबूत ग्रामीण खपत, बेहतर जलाशय स्तर और अनुशासित राजकोषीय व्यय को आगामी तिमाही के स्थिर आधार के रूप में रेखांकित किया।',
        'बैंकिंग तरलता को संतुलित रखा जा रहा है ताकि प्राथमिकता वाले क्षेत्रों और लघु उद्यमों को ऋण प्रवाह सुचारू बना रहे।',
      ],
    },
    importantFacts: {
      en: [
        'Repo rate is the interest rate at which commercial banks borrow short-term funds from the central bank.',
        'Monetary Policy Committee meets six times each financial year to set benchmark interest rates.',
        'Retail inflation targeting aims to anchor price growth within a defined tolerance band.',
      ],
      hi: [
        'रेपो दर वह ब्याज दर है जिस पर वाणिज्यिक बैंक केंद्रीय बैंक से अल्पकालिक ऋण लेते हैं।',
        'मौद्रिक नीति समिति प्रति वित्त वर्ष छह बार बैठक कर नीतिगत ब्याज दरें तय करती है।',
        'खुदरा मुद्रास्फीति लक्ष्य का उद्देश्य कीमतों की वृद्धि को निर्धारित सीमा में रखना है।',
      ],
    },
    whyItMatters: {
      en: 'Policy rate decisions directly affect borrowing costs, home and business loans, inflation expectations, and overall macroeconomic stability.',
      hi: 'नीतिगत दरों के निर्णय सीधे तौर पर ऋण लागत, आवास एवं व्यापार ऋण, मुद्रास्फीति और समग्र आर्थिक स्थिरता को प्रभावित करते हैं।',
    },
  },
  {
    id: 'news-2',
    title: {
      en: 'ISRO Completes Cryogenic Stage Hot Test for Upgraded Heavy-Lift Launch Vehicle',
      hi: 'ISRO ने उन्नत भारी-पेलोड प्रक्षेपण यान के क्रायोजेनिक चरण का सफल हॉट टेस्ट किया',
    },
    category: 'space-defence',
    image: spaceImg,
    date: '2026-12-24',
    source: 'ISRO Updates',
    sourceUrl: 'https://www.isro.gov.in/',
    readTimeMinutes: 3,
    isFeatured: true,
    shortSummary: {
      en: 'A full-duration static firing validated the higher-thrust engine designed to carry heavier communication and deep-space satellites.',
      hi: 'पूर्ण-अवधि के परीक्षण में अधिक क्षमता वाले इंजन को सत्यापित किया गया जो भारी उपग्रहों को ले जा सकेगा।',
    },
    detailedExplanation: {
      en: [
        'Space engineers conducted a full-duration hot test of the upgraded cryogenic propulsion stage at the Mahendragiri complex, meeting all thermal and pressure milestones.',
        'Cryogenic engines burn liquid oxygen and liquid hydrogen stored at ultra-low temperatures, delivering significantly higher specific impulse compared to solid or storable liquid stages.',
        'This qualification paves the way for heavier geostationary payloads and upcoming interplanetary scientific missions.',
      ],
      hi: [
        'महेंद्रगिरि परीक्षण परिसर में उन्नत क्रायोजेनिक चरण का पूर्ण-अवधि हॉट टेस्ट सभी तापीय और दबाव मानकों पर खरा उतरा।',
        'क्रायोजेनिक इंजन अत्यंत कम तापमान पर संग्रहीत तरल ऑक्सीजन और तरल हाइड्रोजन का उपयोग करते हैं, जिससे अधिक दक्षता मिलती है।',
        'यह सफलता भारी संचार उपग्रहों और आगामी अंतरग्रहीय वैज्ञानिक मिशनों का मार्ग प्रशस्त करती है।',
      ],
    },
    importantFacts: {
      en: [
        'Cryogenic propellants: Liquid Oxygen (LOX) and Liquid Hydrogen (LH2).',
        'Propulsion testing facility: Mahendragiri, Tamil Nadu.',
        'Higher thrust increases payload capability to geostationary transfer orbits.',
      ],
      hi: [
        'क्रायोजेनिक ईंधन: तरल ऑक्सीजन (LOX) और तरल हाइड्रोजन (LH2)।',
        'परीक्षण केंद्र: महेंद्रगिरि, तमिलनाडु।',
        'बढ़ी हुई थ्रस्ट क्षमता से भारी उपग्रह कक्षा में भेजना आसान होगा।',
      ],
    },
    whyItMatters: {
      en: 'Indigenous cryogenic propulsion reduces reliance on foreign launch providers and strengthens global competitiveness in commercial spaceflight.',
      hi: 'स्वदेशी क्रायोजेनिक तकनीक विदेशी प्रक्षेपण सेवाओं पर निर्भरता घटाती है और अंतरिक्ष क्षेत्र में आत्मनिर्भरता बढ़ाती है।',
    },
  },
  {
    id: 'news-3',
    title: {
      en: 'Parliamentary Panel Reviews Expansion of Digital Public Infrastructure',
      hi: 'संसदीय समिति ने डिजिटल पब्लिक इंफ्रास्ट्रक्चर के विस्तार की समीक्षा की',
    },
    category: 'politics',
    image: governanceImg,
    date: '2026-12-23',
    source: 'Sansad Digest',
    sourceUrl: 'https://sansad.in/',
    readTimeMinutes: 5,
    isFeatured: true,
    shortSummary: {
      en: 'Recommendations focus on interoperable citizen services, rural connectivity, and stronger data-governance safeguards.',
      hi: 'सिफारिशों में एकीकृत नागरिक सेवाएँ, ग्रामीण कनेक्टिविटी और मजबूत डेटा सुरक्षा मानकों पर जोर दिया गया।',
    },
    detailedExplanation: {
      en: [
        'The standing committee examined the rapid adoption of open, interoperable digital platforms across payments, identity verification, and public healthcare.',
        'Members recommended accelerating last-mile broadband rollout in underserved districts alongside multilingual citizen portals to ensure equitable access.',
        'Stronger cybersecurity audits and transparent grievance redressal frameworks were emphasized as pillars for sustaining public trust.',
      ],
      hi: [
        'स्थायी समिति ने भुगतान, पहचान सत्यापन और स्वास्थ्य सेवाओं में खुले डिजिटल प्लेटफॉर्म के बढ़ते उपयोग की समीक्षा की।',
        'सदस्यों ने वंचित जिलों में ब्रॉडबैंड विस्तार और बहुभाषी नागरिक पोर्टल को बढ़ावा देने की सिफारिश की।',
        'जनविश्वास बनाए रखने के लिए साइबर सुरक्षा ऑडिट और पारदर्शी शिकायत निवारण प्रणाली पर बल दिया गया।',
      ],
    },
    importantFacts: {
      en: [
        'Digital Public Infrastructure rests on three core layers: identity, fast payments, and consent-based data sharing.',
        'Standing committees provide non-partisan scrutiny of ministries and policy execution.',
        'Multilingual interfaces remain critical for inclusive rural service delivery.',
      ],
      hi: [
        'डिजिटल पब्लिक इंफ्रास्ट्रक्चर के तीन मुख्य स्तंभ: पहचान, त्वरित भुगतान और सहमति-आधारित डेटा साझाकरण।',
        'स्थायी समितियाँ मंत्रालयों और नीतिगत कार्यान्वयन की निष्पक्ष समीक्षा करती हैं।',
        'समावेशी ग्रामीण सेवाओं के लिए बहुभाषी इंटरफ़ेस आवश्यक है।',
      ],
    },
    whyItMatters: {
      en: 'Robust digital governance improves transparency, reduces leakage in public welfare delivery, and sets an international benchmark for inclusive tech.',
      hi: 'मजबूत डिजिटल सुशासन पारदर्शिता बढ़ाता है, योजनाओं का लाभ सीधे नागरिकों तक पहुँचाता है और वैश्विक मानक स्थापित करता है।',
    },
  },
  {
    id: 'news-4',
    title: {
      en: 'Coastal Ports Expand Green Hydrogen Hubs to Decarbonize Maritime Trade',
      hi: 'समुद्री व्यापार को स्वच्छ बनाने हेतु तटीय बंदरगाहों पर ग्रीन हाइड्रोजन हब का विस्तार',
    },
    category: 'environment',
    image: environmentImg,
    date: '2026-12-22',
    source: 'Ministry of Ports',
    sourceUrl: 'https://shipmin.gov.in/',
    readTimeMinutes: 4,
    isFeatured: false,
    shortSummary: {
      en: 'Major coastal ports are adding solar-powered electrolyzer capacity and clean bunkering infrastructure for green shipping corridors.',
      hi: 'प्रमुख बंदरगाह सौर ऊर्जा से संचालित इलेक्ट्रोलाइज़र और स्वच्छ ईंधन अवसंरचना जोड़ रहे हैं।',
    },
    detailedExplanation: {
      en: [
        'Under the national clean-energy transition roadmap, key east and west coast ports announced dedicated land parcels for green hydrogen and green ammonia storage.',
        'These hubs pair offshore wind and utility-scale solar arrays with electrolyzers to supply low-emission fuel for domestic shipping and overseas export.',
        'Shared pipeline corridors are expected to lower logistics costs and attract private clean-tech investment.',
      ],
      hi: [
        'राष्ट्रीय स्वच्छ ऊर्जा रोडमैप के तहत पूर्वी और पश्चिमी तट के प्रमुख बंदरगाहों ने ग्रीन हाइड्रोजन और अमोनिया भंडारण के लिए विशेष क्षेत्र आवंटित किए हैं।',
        'ये केंद्र अपतटीय पवन और सौर ऊर्जा को इलेक्ट्रोलाइज़र से जोड़कर कम-उत्सर्जन वाला समुद्री ईंधन तैयार करेंगे।',
        'साझा पाइपलाइन कॉरिडोर से लॉजिस्टिक्स लागत कम होगी और निजी निवेश आकर्षित होगा।',
      ],
    },
    importantFacts: {
      en: [
        'Green hydrogen is produced using water electrolysis powered solely by renewable electricity.',
        'Maritime green corridors connect ports committed to zero-emission shipping fuels.',
        'Coastal port hubs double as export terminals for clean industrial fuels.',
      ],
      hi: [
        'ग्रीन हाइड्रोजन केवल नवीकरणीय बिजली से जल इलेक्ट्रोलिसिस द्वारा तैयार किया जाता है।',
        'ग्रीन शिपिंग कॉरिडोर शून्य-उत्सर्जन ईंधन वाले बंदरगाहों को जोड़ते हैं।',
        'तटीय केंद्र स्वच्छ औद्योगिक ईंधन के निर्यात हब के रूप में कार्य करेंगे।',
      ],
    },
    whyItMatters: {
      en: 'Clean port infrastructure helps meet long-term net-zero commitments while creating high-value green manufacturing jobs along coastal regions.',
      hi: 'स्वच्छ बंदरगाह अवसंरचना नेट-ज़ीरो लक्ष्यों को पूरा करने और तटीय क्षेत्रों में हरित रोजगार सृजन में सहायक है।',
    },
  },
  {
    id: 'news-5',
    title: {
      en: 'National Quantum Computing Mission Inaugurates New Semiconductor Research Cluster',
      hi: 'राष्ट्रीय क्वांटम मिशन के अंतर्गत नए सेमीकंडक्टर अनुसंधान क्लस्टर का उद्घाटन',
    },
    category: 'science',
    image: scienceImg,
    date: '2026-12-21',
    source: 'Dept. of Science & Tech',
    sourceUrl: 'https://dst.gov.in/',
    readTimeMinutes: 4,
    isFeatured: false,
    shortSummary: {
      en: 'Collaborative laboratories will accelerate cryogenic chip design, quantum sensing, and secure communication hardware.',
      hi: 'संयुक्त प्रयोगशालाएँ क्रायोजेनिक चिप डिज़ाइन, क्वांटम सेंसिंग और सुरक्षित संचार हार्डवेयर पर कार्य करेंगी।',
    },
    detailedExplanation: {
      en: [
        'A multi-institutional research cluster bringing together academia and deep-tech startups was inaugurated to strengthen indigenous semiconductor and quantum-hardware capabilities.',
        'Early research tracks include ultra-low-power photonic chips, quantum encryption modules, and precision navigation sensors.',
        'Fellowships and shared fabrication access aim to nurture specialized engineering talent domestically.',
      ],
      hi: [
        'स्वदेशी सेमीकंडक्टर और क्वांटम हार्डवेयर क्षमता बढ़ाने हेतु शिक्षा जगत और स्टार्टअप्स के संयुक्त अनुसंधान क्लस्टर का उद्घाटन किया गया।',
        'प्रारंभिक शोध में फोटोनिक चिप्स, क्वांटम एन्क्रिप्शन और सटीक नेविगेशन सेंसर शामिल हैं।',
        'फेलोशिप और साझा फैब्रिकेशन सुविधाएँ देश में विशेषज्ञ इंजीनियरिंग प्रतिभा तैयार करेंगी।',
      ],
    },
    importantFacts: {
      en: [
        'Quantum computing uses qubits capable of superposition rather than classical binary bits.',
        'Four key focus domains: computing, communication, sensing, and quantum materials.',
        'Shared lab access lowers prototyping cost for early-stage hardware startups.',
      ],
      hi: [
        'क्वांटम कंप्यूटिंग सामान्य बिट्स के बजाय क्यूबिट्स का उपयोग करती है।',
        'चार मुख्य क्षेत्र: कंप्यूटिंग, संचार, सेंसिंग और क्वांटम सामग्री।',
        'साझा प्रयोगशालाओं से स्टार्टअप्स के लिए प्रोटोटाइप लागत घटती है।',
      ],
    },
    whyItMatters: {
      en: 'Self-reliance in advanced chips and quantum security is essential for future economic resilience, cybersecurity, and scientific leadership.',
      hi: 'उन्नत चिप्स और क्वांटम सुरक्षा में आत्मनिर्भरता भविष्य की आर्थिक मजबूती और साइबर सुरक्षा के लिए अत्यंत महत्वपूर्ण है।',
    },
  },
  {
    id: 'news-6',
    title: {
      en: 'Global Clean Energy Summit Concludes with Grid-Storage Cooperation Pact',
      hi: 'ग्रिड-स्टोरेज सहयोग समझौते के साथ वैश्विक स्वच्छ ऊर्जा शिखर सम्मेलन संपन्न',
    },
    category: 'international',
    image: fallbackImg,
    date: '2026-12-20',
    source: 'Global Affairs Wire',
    sourceUrl: 'https://www.un.org/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'Partner nations agreed on common technical standards and shared financing pools to scale battery storage across emerging grids.',
      hi: 'साझेदार देशों ने विकासशील ग्रिडों में बैटरी स्टोरेज बढ़ाने हेतु साझा तकनीकी मानकों और वित्तपोषण पर सहमति जताई।',
    },
    detailedExplanation: {
      en: [
        'Energy ministers from over forty countries signed a joint framework focused on grid-scale battery storage, pumped hydro integration, and cross-border transmission resilience.',
        'The agreement sets up concessional finance channels to reduce capital costs for renewable integration projects.',
        'Joint working groups will track progress on mineral recycling and safe supply-chain diversification.',
      ],
      hi: [
        'चालीस से अधिक देशों के ऊर्जा मंत्रियों ने बैटरी स्टोरेज, पंप्ड हाइड्रो और सीमा-पार ट्रांसमिशन सहयोग पर संयुक्त रूपरेखा पर हस्ताक्षर किए।',
        'समझौते के तहत नवीकरणीय परियोजनाओं की पूंजी लागत घटाने हेतु रियायती वित्तपोषण की व्यवस्था की गई है।',
        'संयुक्त कार्यसमूह खनिज रीसाइक्लिंग और आपूर्ति श्रृंखला विविधीकरण की प्रगति पर नजर रखेंगे।',
      ],
    },
    importantFacts: {
      en: [
        'Grid-scale storage solves the intermittency challenge of solar and wind power.',
        'Cross-border transmission lines balance regional peak electricity demand.',
        'Concessional finance lowers interest costs for clean-energy infrastructure.',
      ],
      hi: [
        'ग्रिड-स्केल स्टोरेज सौर और पवन ऊर्जा की अनियमितता की चुनौती को हल करता है।',
        'सीमा-पार ट्रांसमिशन लाइनें क्षेत्रीय बिजली मांग में संतुलन बनाती हैं।',
        'रियायती वित्तपोषण से स्वच्छ ऊर्जा परियोजनाओं की ब्याज लागत घटती है।',
      ],
    },
    whyItMatters: {
      en: 'International storage standards accelerate affordable clean power adoption while strengthening energy security against global supply shocks.',
      hi: 'अंतर्राष्ट्रीय स्टोरेज मानक सस्ती स्वच्छ बिजली अपनाने की गति बढ़ाते हैं और ऊर्जा सुरक्षा को मजबूत करते हैं।',
    },
  },
  {
    id: 'news-7',
    title: {
      en: 'Unified Rural Health Wellness Scheme Adds Mobile Diagnostics Across 120 Districts',
      hi: 'एकीकृत ग्रामीण स्वास्थ्य योजना के तहत 120 जिलों में मोबाइल डायग्नोस्टिक सेवाएँ शुरू',
    },
    category: 'schemes',
    image: environmentImg,
    date: '2026-12-19',
    source: 'Health Ministry Brief',
    sourceUrl: 'https://mohfw.gov.in/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'Equipped mobile vans will deliver early screening for non-communicable diseases and digital health record syncing in remote blocks.',
      hi: 'सुसज्जित मोबाइल वैन दूरस्थ क्षेत्रों में गैर-संचारी रोगों की प्रारंभिक जांच और डिजिटल रिकॉर्ड सुविधा देंगी।',
    },
    detailedExplanation: {
      en: [
        'The expanded phase deploys diagnostic vans outfitted with portable ultrasound, ECG, and rapid blood-testing kits across prioritized rural blocks.',
        'Patients receive linked digital prescriptions that connect seamlessly to district referral hospitals when specialist follow-up is required.',
      ],
      hi: [
        'विस्तारित चरण में पोर्टेबल अल्ट्रासाउंड, ईसीजी और रैपिड रक्त जांच किट से लैस वैन तैनात की गई हैं।',
        'रोगियों को डिजिटल पर्चियाँ मिलती हैं जो आवश्यकता होने पर जिला अस्पतालों से जुड़ जाती हैं।',
      ],
    },
    importantFacts: {
      en: [
        'Focuses on preventive screening for hypertension, diabetes, and maternal wellness.',
        'Digital health records reduce repeated tests during district hospital referrals.',
      ],
      hi: [
        'उच्च रक्तचाप, मधुमेह और मातृ स्वास्थ्य की प्रारंभिक जांच पर विशेष ध्यान।',
        'डिजिटल रिकॉर्ड से जिला अस्पतालों में दोबारा जांच की आवश्यकता कम होती है।',
      ],
    },
    whyItMatters: {
      en: 'Early detection at the village level cuts out-of-pocket medical expenses and relieves pressure on tertiary urban hospitals.',
      hi: 'ग्रामीण स्तर पर समय रहते जांच से चिकित्सा खर्च घटता है और बड़े शहरी अस्पतालों पर दबाव कम होता है।',
    },
  },
  {
    id: 'news-8',
    title: {
      en: 'National Rail Electrification Crosses Milestone on High-Density Freight Corridors',
      hi: 'उच्च-घनत्व मालवाहक कॉरिडोर पर राष्ट्रीय रेल विद्युतीकरण ने नया मील का पत्थर पार किया',
    },
    category: 'national',
    image: governanceImg,
    date: '2026-12-18',
    source: 'National Transport Digest',
    sourceUrl: 'https://indianrailways.gov.in/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'Electrified freight routes lower diesel imports, cut transit times, and significantly reduce direct transport carbon emissions.',
      hi: 'विद्युतीकृत मालवाहक मार्ग डीजल आयात घटाते हैं, यात्रा समय कम करते हैं और कार्बन उत्सर्जन घटाते हैं।',
    },
    detailedExplanation: {
      en: [
        'Completion of overhead electrification on key industrial freight loops enables seamless electric traction without locomotive swaps.',
        'Rail operators noted lower energy cost per tonne-kilometre and higher average corridor speed.',
      ],
      hi: [
        'प्रमुख औद्योगिक मालवाहक मार्गों पर विद्युतीकरण पूरा होने से इंजन बदलने के बिना निरंतर विद्युत संचालन संभव हुआ है।',
        'इससे प्रति टन-किलोमीटर ऊर्जा लागत घटी है और औसत गति में सुधार हुआ है।',
      ],
    },
    importantFacts: {
      en: [
        'Direct electric traction replaces fossil-fuel diesel locomotives on core corridors.',
        'Regenerative braking feeds energy back into the overhead traction grid.',
      ],
      hi: [
        'मुख्य कॉरिडोर पर डीजल इंजनों की जगह विद्युत इंजन संचालित हो रहे हैं।',
        'रीजेनरेटिव ब्रेकिंग से ऊर्जा पुनः ग्रिड में वापस भेजी जाती है।',
      ],
    },
    whyItMatters: {
      en: 'Lower logistics cost improves industrial competitiveness while accelerating the transport sector toward clean energy targets.',
      hi: 'कम लॉजिस्टिक्स लागत उद्योगों की प्रतिस्पर्धा बढ़ाती है और परिवहन क्षेत्र को स्वच्छ ऊर्जा लक्ष्यों की ओर ले जाती है।',
    },
  },
  {
    id: 'news-9',
    title: {
      en: 'National Athletics Championship Records Three New Season-Best Track Marks',
      hi: 'राष्ट्रीय एथलेटिक्स चैंपियनशिप में ट्रैक स्पर्धाओं के तीन नए सर्वश्रेष्ठ रिकॉर्ड बने',
    },
    category: 'sports',
    image: fallbackImg,
    date: '2026-12-17',
    source: 'Sports Authority Brief',
    sourceUrl: 'https://sportsauthorityofindia.nic.in/',
    readTimeMinutes: 2,
    isFeatured: false,
    shortSummary: {
      en: 'Emerging sprinters and middle-distance runners posted standout timings ahead of upcoming continental meets.',
      hi: 'आगामी महाद्वीपीय प्रतियोगिताओं से पहले युवा धावकों ने शानदार प्रदर्शन दर्ज किया।',
    },
    detailedExplanation: {
      en: [
        'Young athletes recorded personal and season-best marks across 400m hurdles, 1500m, and relay events under crisp evening track conditions.',
        'Coaches attributed steady gains to sports-science recovery protocols and year-round high-altitude training camps.',
      ],
      hi: [
        '400 मीटर बाधा दौड़, 1500 मीटर और रिले स्पर्धाओं में युवा खिलाड़ियों ने व्यक्तिगत सर्वश्रेष्ठ प्रदर्शन किए।',
        'कोचों ने इसका श्रेय आधुनिक स्पोर्ट्स-साइंस और निरंतर प्रशिक्षण शिविरों को दिया।',
      ],
    },
    importantFacts: {
      en: [
        'Three track benchmarks improved during the national finals week.',
        'Results serve as key qualification trials for continental athletics events.',
      ],
      hi: [
        'राष्ट्रीय फाइनल सप्ताह के दौरान तीन ट्रैक रिकॉर्ड बेहतर हुए।',
        'ये परिणाम महाद्वीपीय एथलेटिक्स स्पर्धाओं के लिए मुख्य चयन मानक हैं।',
      ],
    },
    whyItMatters: {
      en: 'Strong domestic track depth signals sustained progress in international Olympic and Asian-level disciplines.',
      hi: 'घरेलू स्तर पर बढ़ता प्रतिस्पर्धी स्तर ओलंपिक और एशियाई खेलों में बेहतर प्रदर्शन का संकेत देता है।',
    },
  },
];

/**
 * Separate structured mock dataset for Historical Affairs.
 * Kept strictly separate from MOCK_NEWS (Today's Affairs) so old events
 * are never mixed into today's news feed.
 */
export const MOCK_HISTORICAL_NEWS: NewsArticle[] = [
  {
    id: 'hist-2025-1',
    title: {
      en: 'Union Budget 2025-26 Raises Income Tax Exemption Limit and Expands Digital Infrastructure',
      hi: 'केंद्रीय बजट 2025-26 में आयकर छूट सीमा बढ़ाई गई और डिजिटल अवसंरचना का विस्तार',
    },
    category: 'economy',
    image: economyImg,
    date: '2025-02-02',
    eventDate: '2025-02-01',
    source: 'Press Information Bureau',
    sourceUrl: 'https://pib.gov.in/',
    readTimeMinutes: 4,
    isFeatured: false,
    shortSummary: {
      en: 'The budget focused on middle-class tax relief, MSME credit expansion, and sustained capital expenditure for connectivity.',
      hi: 'बजट में मध्यम वर्ग को कर राहत, MSME ऋण विस्तार और कनेक्टिविटी के लिए पूंजीगत व्यय पर जोर दिया गया।',
    },
    detailedExplanation: {
      en: [
        'Presented in Parliament on February 1, 2025, the Union Budget restructured personal income tax slabs to boost household consumption and savings.',
        'Capital expenditure allocations prioritized highways, rural broadband, and clean-energy grids while keeping the fiscal deficit glide path on track.',
      ],
      hi: [
        '1 फरवरी 2025 को संसद में प्रस्तुत केंद्रीय बजट में घरेलू खपत और बचत को बढ़ावा देने के लिए आयकर स्लैब का पुनर्गठन किया गया।',
        'राजकोषीय घाटे के लक्ष्य को संतुलित रखते हुए राजमार्गों, ग्रामीण ब्रॉडबैंड और स्वच्छ ऊर्जा ग्रिड के लिए पूंजीगत व्यय बढ़ाया गया।',
      ],
    },
    importantFacts: {
      en: [
        'Presented annually on February 1 before the start of the financial year.',
        'Focused on consumption-led growth alongside fiscal consolidation.',
      ],
      hi: [
        'प्रतिवर्ष वित्त वर्ष शुरू होने से पहले 1 फरवरी को प्रस्तुत किया जाता है।',
        'राजकोषीय अनुशासन के साथ खपत-आधारित विकास पर केंद्रित।',
      ],
    },
    whyItMatters: {
      en: 'Annual Union Budgets shape taxation, government spending, and macroeconomic priorities for the entire financial year.',
      hi: 'वार्षिक केंद्रीय बजट पूरे वित्त वर्ष के लिए कर नीति, सरकारी व्यय और आर्थिक प्राथमिकताओं को निर्धारित करता है।',
    },
  },
  {
    id: 'hist-2025-2',
    title: {
      en: 'ISRO Achieves Autonomous Space Docking Demonstration Under SpaDeX Mission',
      hi: 'ISRO ने SpaDeX मिशन के तहत स्वायत्त अंतरिक्ष डॉकिंग का सफल प्रदर्शन किया',
    },
    category: 'space-defence',
    image: spaceImg,
    date: '2025-01-17',
    eventDate: '2025-01-16',
    source: 'ISRO Updates',
    sourceUrl: 'https://www.isro.gov.in/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'Two small satellites successfully docked in low-Earth orbit, making India the fourth nation to master the technology.',
      hi: 'दो छोटे उपग्रहों ने निचली पृथ्वी कक्षा में सफलतापूर्वक डॉकिंग की, जिससे भारत यह तकनीक हासिल करने वाला चौथा देश बना।',
    },
    detailedExplanation: {
      en: [
        'The Space Docking Experiment (SpaDeX) demonstrated precision rendezvous, docking, and power transfer between two orbiting spacecraft.',
        'This capability is essential for future sample-return missions and building an indigenous orbital space station.',
      ],
      hi: [
        'स्पेस डॉकिंग एक्सपेरिमेंट (SpaDeX) ने कक्षा में दो अंतरिक्ष यानों के सटीक मिलन, डॉकिंग और ऊर्जा हस्तांतरण का प्रदर्शन किया।',
        'यह क्षमता भविष्य के सैंपल-रिटर्न मिशनों और स्वदेशी अंतरिक्ष स्टेशन के निर्माण के लिए अत्यंत आवश्यक है।',
      ],
    },
    importantFacts: {
      en: [
        'India became the fourth country globally to demonstrate space docking.',
        'Key milestone for the planned Bharatiya Antariksh Station.',
      ],
      hi: [
        'भारत अंतरिक्ष डॉकिंग का प्रदर्शन करने वाला विश्व का चौथा देश बना।',
        'प्रस्तावित भारतीय अंतरिक्ष स्टेशन के लिए एक महत्वपूर्ण उपलब्धि।',
      ],
    },
    whyItMatters: {
      en: 'Orbital docking is a foundational technology for deep-space exploration and long-duration human spaceflight.',
      hi: 'कक्षीय डॉकिंग गहरे अंतरिक्ष अन्वेषण और दीर्घकालिक मानव अंतरिक्ष उड़ानों के लिए आधारभूत तकनीक है।',
    },
  },
  {
    id: 'hist-2024-1',
    title: {
      en: 'India Hosts Global AI Safety & Digital Public Infrastructure Dialogue in New Delhi',
      hi: 'नई दिल्ली में वैश्विक AI सुरक्षा और डिजिटल पब्लिक इंफ्रास्ट्रक्चर संवाद का आयोजन',
    },
    category: 'science',
    image: scienceImg,
    date: '2024-11-12',
    eventDate: '2024-11-10',
    source: 'Ministry of Electronics & IT',
    sourceUrl: 'https://www.meity.gov.in/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'Delegates reviewed open-source digital public goods, multilingual AI governance, and cross-border cybersecurity standards.',
      hi: 'प्रतिनिधियों ने ओपन-सोर्स डिजिटल पब्लिक गुड्स, बहुभाषी AI शासन और साइबर सुरक्षा मानकों की समीक्षा की।',
    },
    detailedExplanation: {
      en: [
        'Policy leaders and researchers discussed interoperable digital identity, instant payment rails, and ethical guardrails for artificial intelligence.',
        'Emphasis was placed on building inclusive AI datasets supporting regional languages across developing economies.',
      ],
      hi: [
        'नीति निर्माताओं और शोधकर्ताओं ने डिजिटल पहचान, त्वरित भुगतान प्रणाली और AI के नैतिक मानकों पर चर्चा की।',
        'विकासशील अर्थव्यवस्थाओं में क्षेत्रीय भाषाओं के समर्थन हेतु समावेशी AI डेटासेट बनाने पर जोर दिया गया।',
      ],
    },
    importantFacts: {
      en: [
        'Focused on responsible AI deployment and open digital public infrastructure.',
        'Encouraged collaboration on regional language AI models.',
      ],
      hi: [
        'जिम्मेदार AI उपयोग और ओपन डिजिटल पब्लिक इंफ्रास्ट्रक्चर पर केंद्रित।',
        'क्षेत्रीय भाषा AI मॉडल पर सहयोग को बढ़ावा दिया गया।',
      ],
    },
    whyItMatters: {
      en: 'Global AI governance standards determine how emerging technologies serve education, healthcare, and public services safely.',
      hi: 'वैश्विक AI शासन मानक यह तय करते हैं कि नई तकनीक शिक्षा, स्वास्थ्य और जनसेवाओं में कितनी सुरक्षित रूप से उपयोगी होगी।',
    },
  },
  {
    id: 'hist-2024-2',
    title: {
      en: 'Supreme Court Reaffirms Constitutional Safeguards for Environmental Clearances',
      hi: 'सर्वोच्च न्यायालय ने पर्यावरणीय मंजूरी के लिए संवैधानिक सुरक्षा मानकों की पुष्टि की',
    },
    category: 'environment',
    image: environmentImg,
    date: '2024-08-21',
    eventDate: '2024-08-20',
    source: 'Legal Updates Archive',
    sourceUrl: 'https://www.sci.gov.in/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'The ruling emphasized independent ecological impact assessments before approving large infrastructure projects in eco-sensitive zones.',
      hi: 'निर्णय में पारिस्थितिक संवेदनशील क्षेत्रों में बड़ी परियोजनाओं से पहले स्वतंत्र पर्यावरण प्रभाव आकलन पर जोर दिया गया।',
    },
    detailedExplanation: {
      en: [
        'Highlighting the balance between development and ecological preservation, the bench directed authorities to maintain strict public-consultation records.',
        'The judgment reinforced citizen rights to clean air and water under Article 21 of the Constitution.',
      ],
      hi: [
        'विकास और पर्यावरण संरक्षण के संतुलन को रेखांकित करते हुए पीठ ने अधिकारियों को जन-परामर्श के सख्त रिकॉर्ड रखने का निर्देश दिया।',
        'इस निर्णय ने संविधान के अनुच्छेद 21 के तहत स्वच्छ हवा और पानी के अधिकार को सुदृढ़ किया।',
      ],
    },
    importantFacts: {
      en: [
        'Referenced Article 21 right to a clean and healthy environment.',
        'Mandated transparent ecological impact assessments in sensitive regions.',
      ],
      hi: [
        'अनुच्छेद 21 के तहत स्वच्छ और स्वस्थ पर्यावरण के अधिकार का उल्लेख किया गया।',
        'संवेदनशील क्षेत्रों में पारदर्शी पर्यावरण प्रभाव आकलन को अनिवार्य बताया गया।',
      ],
    },
    whyItMatters: {
      en: 'Environmental jurisprudence frequently appears in polity and ecology sections of competitive exams.',
      hi: 'पर्यावरण से जुड़े न्यायिक निर्णय प्रतियोगी परीक्षाओं के राजव्यवस्था और पारिस्थितिकी खंड में अक्सर पूछे जाते हैं।',
    },
  },
  {
    id: 'hist-2024-3',
    title: {
      en: 'One Nation, One Subscription Scheme Approved for Academic Research Access',
      hi: 'शैक्षणिक शोध पहुंच हेतु वन नेशन, वन सब्सक्रिप्शन योजना को मंजूरी',
    },
    category: 'national',
    image: governanceImg,
    date: '2024-11-27',
    eventDate: '2024-11-25',
    source: 'Press Information Bureau',
    sourceUrl: 'https://pib.gov.in/',
    readTimeMinutes: 3,
    isFeatured: false,
    shortSummary: {
      en: 'A unified national platform will provide students and researchers at public institutions access to global peer-reviewed journals.',
      hi: 'एकीकृत राष्ट्रीय मंच के माध्यम से सरकारी संस्थानों के छात्रों और शोधकर्ताओं को वैश्विक शोध पत्रिकाओं तक पहुंच मिलेगी।',
    },
    detailedExplanation: {
      en: [
        'The Union Cabinet approved a centralized subscription model covering thousands of international scholarly journals across science, medicine, and humanities.',
        'Researchers in tier-2 and tier-3 universities stand to benefit most from reduced institutional licensing barriers.',
      ],
      hi: [
        'केंद्रीय मंत्रिमंडल ने विज्ञान, चिकित्सा और मानविकी की हजारों अंतरराष्ट्रीय शोध पत्रिकाओं के लिए केंद्रीकृत सदस्यता मॉडल को मंजूरी दी।',
        'टियर-2 और टियर-3 विश्वविद्यालयों के शोधकर्ताओं को संस्थागत लाइसेंसिंग बाधाओं से बड़ी राहत मिलेगी।',
      ],
    },
    importantFacts: {
      en: [
        'Provides unified journal access to government higher-education institutions.',
        'Supports inclusive research ecosystems beyond metropolitan universities.',
      ],
      hi: [
        'सरकारी उच्च शिक्षण संस्थानों को एकीकृत जर्नल पहुंच प्रदान करता है।',
        'महानगरों से बाहर भी समावेशी शोध पारिस्थितिकी तंत्र को बढ़ावा देता है।',
      ],
    },
    whyItMatters: {
      en: 'Widening access to peer-reviewed literature strengthens domestic innovation and higher-education quality.',
      hi: 'शोध पत्रिकाओं तक व्यापक पहुंच घरेलू नवाचार और उच्च शिक्षा की गुणवत्ता को मजबूत बनाती है।',
    },
  },
];

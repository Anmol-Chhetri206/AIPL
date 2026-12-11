let L=0;try{L=+localStorage.getItem('aipl-lang')||0}catch(e){}
const t=s=>s.split('~')[L]||s;
const NAV={home:'Home~गृहपृष्ठ',about:'About~हाम्रो बारेमा',arsd:'ARSD~ARSD अभियान',services:'Services~सेवाहरू',products:'Products~उत्पादन',technology:'Smart farming~स्मार्ट खेती',soil:'Soil health~माटो स्वास्थ्य',production:'Production~औद्योगिक उत्पादन',process:'Process~प्रक्रिया',partners:'Partnerships~साझेदारी',gallery:'Gallery~ग्यालरी',contact:'Contact~सम्पर्क'};
const sec=(h,body)=>`<section><h2>${t(h)}</h2>${body}</section>`;
const para=s=>`<p>${t(s)}</p>`;
const grid=a=>`<div class="grid">${a.map(x=>{const[i,h,d]=x.split('|');return`<div class="item"><div class="ico" aria-hidden="true">${i}</div><h3>${t(h)}</h3>${d?para(d):''}</div>`}).join('')}</div>`;
const photo=(f,c)=>`<figure><span>📷 ${t(c)}<br><small>images/${f}.jpg</small></span><img src="images/${f}.jpg" alt="${t(c)}" loading="lazy" onerror="this.remove()"></figure>`;
const link=(p,l,c='')=>`<a class="btn ${c}" href="#${p}">${t(l)}</a>`;

const SERVICES=[
'🧪|Soil testing~माटो परीक्षण|Choose crops and fertilizer to suit your soil.~माटो अनुसार बाली र मल छान्न सहयोग।',
'💳|Digital Soil Health Card~डिजिटल माटो स्वास्थ्य कार्ड|Proposed: your soil results and advice in one record.~प्रस्तावित: माटोको नतिजा र सल्लाह एउटै अभिलेखमा।',
'📡|Smart Farming System~स्मार्ट खेती प्रणाली|Planned guidance on weather, water and crops.~मौसम, सिँचाइ र बालीबारे योजनाबद्ध जानकारी।',
'🌿|Organic farming guidance~जैविक खेती परामर्श|Learn to use biofertilizer, compost and biological protection.~जैविक मल, कम्पोस्ट र जैविक बाली संरक्षण सिक्नुहोस्।',
'🛒|Market management~बजार व्यवस्थापन|Aim: link your produce to buyers at fair prices.~लक्ष्य: उत्पादनलाई उचित मूल्यको बजारसँग जोड्ने।',
'🌱|Indigenous and hybrid seeds~रैथाने तथा हाइब्रिड बिउ|Planned supply and help choosing varieties.~बिउ उपलब्ध गराउने र जात छान्न सहयोग गर्ने योजना।',
'🔬|Crop disease management~बाली रोग व्यवस्थापन|Aim: help identify and manage plant diseases early.~लक्ष्य: बालीको रोग पहिचान र व्यवस्थापनमा सहयोग।',
'🚜|Agricultural equipment~कृषि औजार|Aim: better access to modern tools and training in their use.~लक्ष्य: आधुनिक औजारमा पहुँच र प्रयोग सीप।',
'🎓|Training and seminars~तालिम तथा गोष्ठी|Learn new skills and business opportunities.~नयाँ सीप र कृषि व्यवसायका अवसर सिक्नुहोस्।',
'🫙|Processing~कृषि प्रशोधन|Planned training to add value to fruit, vegetables and flowers.~फलफूल, तरकारी र फूल प्रशोधन तालिमको योजना।',
'🏔️|High Himalayan products~हिमाली कृषि उपज|Aim: wider markets and fair value for mountain farmers.~लक्ष्य: हिमाली किसानलाई बजार र उचित मूल्य।',
'🤝|Cooperative farming~सामूहिक खेती|Voluntary land pooling to share tools and water. Your ownership stays yours.~स्वेच्छिक चक्लाबन्दीबाट औजार र पानी साझा। जग्गाको स्वामित्व तपाईंकै रहन्छ।',
'🏡|Agri-tourism~कृषि पर्यटन|Extra income from home stays, local food and farm visits.~होम स्टे, स्थानीय खाना र कृषि भ्रमणबाट थप आम्दानी।'];

const PRODUCTS=[
'🟤|Solid biofertilizers~ठोस जैविक मल|May add organic matter and improve soil structure.~माटोमा प्राङ्गारिक पदार्थ थप्न र बनोट सुधार्न सक्छ।|0',
'💧|Liquid biofertilizers~तरल जैविक मल|Living microbes for seed, roots or soil, as the label directs.~बिउ, जरा वा माटोमा निर्देशन अनुसार प्रयोग हुने सूक्ष्मजीव।|0',
'🫘|Rhizobium~राइजोबियम|Helps suitable legume crops fix nitrogen.~कोसेबालीमा नाइट्रोजन स्थिरीकरणमा सहयोग।|1',
'🦠|Azotobacter~एजोटोब्याक्टर|Free-living nitrogen-fixing bacteria.~स्वतन्त्र रूपमा नाइट्रोजन स्थिर गर्ने ब्याक्टेरिया।|1',
'🎋|Acetobacter-related~एसिटोब्याक्टर सम्बन्धी|May fix nitrogen in crops such as sugarcane.~उखु जस्ता बालीमा नाइट्रोजन स्थिर गर्न सक्छ।|1',
'🧫|PSB~फस्फेट घुलाउने ब्याक्टेरिया|Helps plants take up some locked soil phosphorus.~माटोको केही फस्फोरस बिरुवालाई उपलब्ध गराउन सहयोग।|1',
'🍀|Azolla~एजोला|Water fern used as green manure in rice fields.~धान खेतमा हरियो मलको रूपमा प्रयोग हुने जलीय उन्यू।|1',
'📈|Biostimulants~बायोस्टिमुलेन्ट|May support growth and stress tolerance.~वृद्धि र प्रतिकूलता सहने क्षमतामा सहयोग गर्न सक्छ।|1',
'🐛|Biopesticides~जैविक विषादी|Manage specific pests and diseases, e.g. Trichoderma.~निश्चित कीरा र रोग व्यवस्थापन, जस्तै ट्राइकोडर्मा।|1',
'🌾|Plant booster~प्लान्ट बुस्टर|Supports plant growth and development.~बिरुवाको वृद्धि र विकासमा सहयोग।|1',
'♻️|Compost~कम्पोस्ट|May improve soil structure and water holding.~माटोको बनोट र पानी धान्ने क्षमता सुधार्न सक्छ।|1',
'🍃|Foliar residue solution~पातमा छर्ने अवशेष व्यवस्थापन घोल|Potential product. Safety and effect must first be proven by testing.~सम्भावित उत्पादन। सुरक्षा र प्रभाव पहिले परीक्षणबाट प्रमाणित हुनुपर्छ।|2'];
const STATUS=['Production focus~उत्पादन प्राथमिकता','Confirm availability~उपलब्धता बुझ्नुहोस्','Potential product~सम्भावित उत्पादन'];
const products=n=>`<div class="grid">${PRODUCTS.slice(0,n).map(x=>{const[i,h,d,s]=x.split('|');return`<div class="item"><div class="ico">${i}</div><h3>${t(h)}</h3><div class="tag">${t(STATUS[s])}</div><details><summary>${t('Learn more~थप जान्नुहोस्')}</summary>${para(d)}<a href="#contact">${t('Ask about this~यसबारे सोध्नुहोस्')}</a></details></div>`}).join('')}</div>`;

const STEPS=['Farmer registration~किसान दर्ता|Your details, Farmer ID and farm record.~विवरण, किसान परिचय नम्बर र खेतको अभिलेख।','Soil testing~माटो परीक्षण|Samples are tested in a laboratory.~माटोको नमुना प्रयोगशालामा जाँचिन्छ।','Soil Health Card~माटो स्वास्थ्य कार्ड|Results and practical advice.~नतिजा र व्यावहारिक सल्लाह।','Biofertilizer and inputs~जैविक मल र कृषि सामग्री|Guidance to suit your soil and crop.~माटो र बाली अनुसार सल्लाह।','Smart farming~स्मार्ट खेती|Weather, water and crop information.~मौसम, सिँचाइ र बाली जानकारी।','Monitoring and training~अनुगमन र तालिम|Field follow-up and technical advice.~खेत अनुगमन र प्राविधिक सल्लाह।','Processing and market~प्रशोधन र बजार|Links to processors and buyers.~प्रशोधक र खरिदकर्तासँग सम्पर्क।'];
const steps=()=>`<ol class="steps">${STEPS.map(x=>{const[h,d]=x.split('|');return`<li><h3>${t(h)}</h3>${para(d)}</li>`}).join('')}</ol>`;
const figures=()=>grid(['🗺️|7 provinces~७ प्रदेश','📍|77 districts~७७ जिल्ला','🏘️|6,743 ward service areas~६,७४३ वडा सेवा क्षेत्र'])+para('These figures describe planned coverage.~यी अङ्कले योजना गरिएको विस्तारलाई जनाउँछन्।');
const intro=()=>sec('Who we are~हामी को हौं',para('AIPL is a Nepalese company focused on industrial-scale solid and liquid biofertilizer production, indigenous organic resources and fertilizer from treated Digested Sewage Sludge. We encourage smallholder and low-income families to take up productive, sustainable farming.~AIPL औद्योगिक स्तरमा ठोस तथा तरल जैविक मल उत्पादन, रैथाने जैविक स्रोत र प्रशोधित Digested Sewage Sludge बाट मल बनाउने कार्यमा केन्द्रित नेपाली कम्पनी हो। हामी साना तथा आर्थिक रूपमा कमजोर परिवारलाई दिगो र उत्पादनशील कृषिमा प्रोत्साहित गर्छौं।')+photo('hero2','Nepali farmers in the field~खेतमा नेपाली किसान'));

const GALLERY=[
{src:'hero.jpeg',category:'farms',label:'Sustainable agriculture~दिगो कृषि'},
{src:'hero1.jpg',category:'farms',label:'Agriculture in Nepal~नेपालको कृषि'},
{src:'hero2.jpg',category:'farms',label:'Farmers in the field~खेतमा किसान'},
{src:'irrigation.jpg',category:'technology',label:'Smart irrigation~स्मार्ट सिँचाइ'},
{src:'products.jpg',category:'products',label:'Agricultural products~कृषि उत्पादन'},
{src:'services.jpg',category:'farms',label:'Farm services~कृषि सेवा'},
{src:'soil.jpg',category:'soil',label:'Soil testing~माटो परीक्षण'},
{src:'lab.jpg',category:'soil',label:'Laboratory and bioreactor~प्रयोगशाला र बायोरिएक्टर'}
];
const gallery=()=>sec('Gallery~ग्यालरी',para('Choose a category, then select an image to view it larger.~कुनै श्रेणी छान्नुहोस्, त्यसपछि ठूलो आकारमा हेर्न तस्बिर छान्नुहोस्.')+`<div class="gallery-filters" role="group" aria-label="${t('Filter gallery~ग्यालरी छान्नुहोस्')}">${[['all','All~सबै'],['farms','Farming~खेती'],['technology','Technology~प्रविधि'],['products','Products~उत्पादन'],['soil','Soil & lab~माटो र प्रयोगशाला']].map(([key,label],i)=>`<button class="gallery-filter" type="button" data-category="${key}" aria-pressed="${i===0}">${t(label)}</button>`).join('')}</div><div class="gallery-grid">${GALLERY.map(({src,category,label})=>`<button class="gallery-card" type="button" data-category="${category}" aria-label="${t('View image:~तस्बिर हेर्नुहोस्:')} ${t(label)}"><img src="images/${src}" alt="${t(label)}" loading="lazy"><span>${t(label)}</span></button>`).join('')}</div><dialog class="gallery-dialog" id="gallery-dialog" aria-label="${t('Gallery image~ग्यालरीको तस्बिर')}"><button class="gallery-close" type="button" aria-label="${t('Close image~तस्बिर बन्द गर्नुहोस्')}">×</button><img alt=""><p></p></dialog>`);

const PAGES={
home:()=>intro()+sec('Services for your farm~तपाईंको खेतका लागि सेवा',grid(SERVICES.slice(0,6))+link('services','All services~सबै सेवा'))+sec('Biological products~जैविक उत्पादन',products(3)+link('products','All products~सबै उत्पादन'))+sec('ARSD campaign~ARSD अभियान',figures()+link('arsd','About ARSD~ARSD बारे'))+sec('Smart farming and IoT~स्मार्ट खेती र IoT',para('Sensors and weather data can help decide when to water.~सेन्सर र मौसम तथ्याङ्कले सिँचाइको समय तय गर्न मद्दत गर्न सक्छ।')+link('technology','See how it works~कसरी चल्छ हेर्नुहोस्'))+sec('Farmers deserve respect~किसानको सम्मान',para('The food we eat every day comes from farmers’ work. We want farmers recognised as skilled agricultural entrepreneurs.~हामीले दिनहुँ खाने खाना किसानकै मेहनतको फल हो। किसानलाई दक्ष कृषि व्यवसायीका रूपमा स्थापित गर्न हामी प्रतिबद्ध छौं।')+link('contact','Work with us~हामीसँग जोडिनुहोस्')),
about:()=>intro()+sec('Vision~हाम्रो सोच',para('Agriculture as a respected, modern, organised and rewarding profession.~सम्मानित, आधुनिक, व्यवस्थित र आम्दानीमूलक कृषि पेशा।'))+sec('Mission and objectives~लक्ष्य र उद्देश्य',grid(['🌿|Organic production~जैविक उत्पादन|Make biofertilizers and promote organic farming.~जैविक मल उत्पादन र जैविक खेती प्रवर्द्धन।','🧪|Knowledge and technology~ज्ञान र प्रविधि|Soil testing, training, SFMS and IoT.~माटो परीक्षण, तालिम, SFMS र IoT।','🛒|Markets and income~बजार र आम्दानी|Processing, fair prices, cooperatives and agri-tourism.~प्रशोधन, उचित मूल्य, सहकारी खेती र कृषि पर्यटन।']))+sec('What we value~हाम्रा मूल्य',grid(['🙏|Respect for farmers~किसानको सम्मान','♻️|Sustainability~दिगोपन','🏘️|Rural livelihoods~ग्रामीण जीविकोपार्जन']))+sec('Registration~कम्पनी दर्ता',para('Company reg. no. 241861/077/078; industry reg. no. 2503/36/062/063.~कम्पनी दर्ता नं. २४१८६१/०७७/०७८; उद्योग दर्ता नं. २५०३/३६/०६२/०६३।')+para('Corporate office: Kathmandu Metropolitan City, Ward 3. Factory: Bungmati, Lalitpur Ward 22.~कर्पोरेट कार्यालय: काठमाडौं महानगरपालिका वडा ३। कारखाना: बुङमती, ललितपुर वडा २२।')),
arsd:()=>sec('Agriculture Revitalizing Sustainable Development~कृषिको पुनरुत्थानमार्फत दिगो विकास',para('A nationwide campaign for smallholder and low-income farmers, connecting them with organic farming, soil testing, technology, training and markets.~साना र न्यून आय भएका किसानलाई जैविक खेती, माटो परीक्षण, प्रविधि, तालिम र बजारसँग जोड्ने राष्ट्रव्यापी अभियान।')+figures())+sec('Independent freelance representatives~स्वतन्त्र फ्रिलान्स प्रतिनिधि',para('Representatives are independent freelancers. They are not government employees or ward office staff.~प्रतिनिधिहरू स्वतन्त्र फ्रिलान्सर हुन्। उनीहरू सरकारी कर्मचारी वा वडा कार्यालयका कर्मचारी होइनन्।')+grid(['📝|Register farmers~किसान दर्ता|Record farms, crops and input needs.~खेत, बाली र आवश्यक सामग्रीको अभिलेख।','🧪|Coordinate soil tests~माटो परीक्षण समन्वय|Sampling and Soil Health Cards.~नमुना सङ्कलन र माटो स्वास्थ्य कार्ड।','🎓|Connect support~सेवासँग जोड्ने|Inputs, SFMS, training and technical help.~कृषि सामग्री, SFMS, तालिम र प्राविधिक सहयोग।','📣|Report and link~प्रतिवेदन र सम्पर्क|Share farmer concerns; link cooperatives and markets.~किसानका समस्या पुर्‍याउने; सहकारी र बजारसँग समन्वय।'])+link('contact','Apply as a representative~प्रतिनिधि बन्न सम्पर्क गर्नुहोस्')),
services:()=>sec('Farmer services~किसान सेवाहरू',para('Some services are goals or plans. Contact us to learn what is available now.~केही सेवा लक्ष्य वा योजनाका चरणमा छन्। हाल उपलब्ध सेवाबारे सम्पर्क गर्नुहोस्।')+photo('services','Farm services~कृषि सेवा')+grid(SERVICES)),
products:()=>sec('Biological agricultural products~जैविक कृषि उत्पादन',para('A listing here does not mean the item is on sale. Please confirm with AIPL.~यहाँ सूचीमा हुनु बिक्रीमा उपलब्ध हुनु होइन। कृपया AIPL सँग बुझ्नुहोस्।')+photo('products','Organic fertilizer~जैविक मल')+products(12)),
technology:()=>sec('Smart Farming Management System~स्मार्ट खेती व्यवस्थापन प्रणाली',para('SFMS connects field sensors to digital farm management. Features depend on equipment, network and rollout.~SFMS ले खेतका सेन्सरलाई डिजिटल व्यवस्थापनसँग जोड्छ। सुविधा उपकरण, नेटवर्क र कार्यान्वयनमा निर्भर हुन्छ।')+grid(['📟|1. Sense~१. मापन|Soil moisture sensors and weather stations.~माटोको चिस्यान सेन्सर र मौसम केन्द्र।','📊|2. Analyse~२. विश्लेषण|Data analytics and farm software.~तथ्याङ्क विश्लेषण र फार्म सफ्टवेयर।','📱|3. Inform~३. सूचना|SMS advice and forecasts up to seven days (planned).~SMS सल्लाह र सात दिनसम्मको मौसम पूर्वानुमान (योजना)।'])+photo('irrigation','Smart irrigation~स्मार्ट सिँचाइ')+grid(['💧|Smart irrigation and pumps~स्मार्ट सिँचाइ र पम्प','🌱|Soil monitoring~माटो अनुगमन','🌦️|Weather and environment~मौसम र वातावरण','🍃|Crop health~बाली स्वास्थ्य','🐄|Livestock monitoring~पशु अनुगमन','🚁|Agricultural drones~कृषि ड्रोन','🗂️|Digital office~डिजिटल कार्यालय'])),
soil:()=>sec('Soil testing and Digital Soil Health Card~माटो परीक्षण र डिजिटल माटो स्वास्थ्य कार्ड',para('A soil test shows what your soil has and lacks, so you can choose crops and fertilizer wisely. Each farmer gets a Farmer ID linked to results.~माटो परीक्षणले माटोमा के छ र के कमी छ देखाउँछ, जसले बाली र मल छान्न सघाउँछ। प्रत्येक किसानको परिचय नम्बर नतिजासँग जोडिन्छ।')+photo('soil','Soil testing~माटो परीक्षण')+grid(['⚗️|pH~पीएच|How sour or alkaline the soil is.~माटो कति अम्लीय वा क्षारीय छ।','🟤|Organic carbon~प्राङ्गारिक कार्बन|A sign of organic matter.~प्राङ्गारिक पदार्थको सूचक।','🍃|Nitrogen (N)~नाइट्रोजन|Leaf growth.~पात र वृद्धि।','🌱|Phosphorus (P)~फस्फोरस|Roots and flowering.~जरा र फूल।','🍅|Potassium (K)~पोटासियम|Strength and fruit quality.~बलियोपन र फलको गुणस्तर।','⚡|Conductivity (EC)~विद्युतीय चालकता|Level of salts.~लवणको मात्रा।','🔹|Micronutrients~सूक्ष्म पोषकतत्त्व|Needed in small amounts.~थोरै तर आवश्यक।']))+sec('From sample to advice~नमुनादेखि सल्लाहसम्म',steps().replace(/<li>(?:(?!<\/li>).)*<\/li>/g,(m)=>STEPS.slice(0,3).some(s=>m.includes(t(s.split('|')[0])+'</h3>'))?m:'')),
production:()=>sec('Industrial organic fertilizer production~औद्योगिक जैविक मल उत्पादन',para('The company identifies itself as Nepal’s first to produce organic fertilizer from Digested Sewage Sludge at industrial scale.~कम्पनीले आफूलाई Digested Sewage Sludge बाट औद्योगिक स्तरमा जैविक मल उत्पादन गर्ने नेपालको पहिलो कम्पनीका रूपमा चिनाउँछ।')+para('⚠️ Sludge must be properly treated, tested for pathogens and heavy metals, and meet regulations before farm use.~⚠️ खेतमा प्रयोग अघि लेदोको उचित प्रशोधन, रोगजनक र भारी धातु परीक्षण तथा सरकारी मापदण्ड पालना अनिवार्य छ।')+photo('lab','Laboratory and bioreactor~प्रयोगशाला र बायोरिएक्टर')+grid(['🪵|Indigenous resources~रैथाने स्रोत','🧫|Laboratory and bioreactors~प्रयोगशाला र बायोरिएक्टर','🫧|Fermentation~किण्वन','✅|Quality testing~गुणस्तर परीक्षण','📦|Packaging~प्याकेजिङ'])),
process:()=>sec('Seven steps for farmers~किसानका लागि सात चरण',steps()+link('contact','Ask to register~दर्ताबारे सोध्नुहोस्')),
partners:()=>sec('Partnerships and investment~साझेदारी र लगानी',para('We seek to work with farmers, cooperatives, businesses, government agencies, researchers and private partners. This is not a public investment offer and promises no returns. ISO, GMP and organic certification are future objectives.~हामी किसान, सहकारी, व्यवसाय, सरकारी निकाय, अनुसन्धान संस्था र निजी क्षेत्रसँग सहकार्य गर्न चाहन्छौं। यो सार्वजनिक लगानी प्रस्ताव होइन र प्रतिफलको कुनै वाचा छैन। ISO, GMP र अर्गानिक प्रमाणीकरण भविष्यका लक्ष्य हुन्।')+grid(['🔬|Research and products~अनुसन्धान र उत्पादन विकास','📡|Agri-technology~कृषि प्रविधि','🤝|Cooperatives~सहकारी','🛒|Market development~बजार विकास'])+link('contact','Become our partner~साझेदार बन्नुहोस्')),
gallery:()=>gallery(),
contact:()=>sec('Contact us~सम्पर्क गर्नुहोस्',`<p><b>Agriculture Investment Private Limited</b><br>${t('Chakrapath, Kathmandu, Nepal~चक्रपथ, काठमाडौं, नेपाल')}<br>📞 <a href="tel:+9779761725171">9761725171</a><br>✉️ <a href="mailto:aiplarsd@gmail.com">aiplarsd@gmail.com</a><br><a href="https://www.google.com/maps/search/?api=1&query=Chakrapath+Kathmandu" target="_blank" rel="noopener">🗺️ ${t('Open area in Google Maps~Google Maps मा क्षेत्र हेर्नुहोस्')}</a></p><form id="f" novalidate>${[['name','Name~नाम','text'],['email','Email~इमेल','email'],['phone','Phone~फोन','tel'],['subject','Subject~विषय','text']].map(([n,l,y])=>`<label>${t(l)}<input name="${n}" type="${y}" required></label>`).join('')}<label>${t('Message~सन्देश')}<textarea name="message" rows="5" required></textarea></label><button>${t('Open in email app~इमेल एपमा खोल्नुहोस्')}</button><p id="st" role="status"></p></form>`)};

const $=s=>document.querySelector(s);
const IC=Object.fromEntries('🧪 flask-conical,💳 credit-card,📡 satellite-dish,🌿 leaf,🛒 shopping-cart,🌱 sprout,🔬 microscope,🚜 tractor,🎓 graduation-cap,🫙 package,🏔 mountain,🤝 handshake,🏡 home,🟤 layers,💧 droplet,🫘 bean,🦠 circle-dot,🎋 wheat,🧫 test-tube,🍀 clover,📈 trending-up,🐛 bug,🌾 wheat,♻ recycle,🗺 map,📍 map-pin,🏘 home,📝 file-text,📣 megaphone,🙏 heart-handshake,📟 gauge,📊 bar-chart-3,📱 smartphone,🌦 cloud-sun,🐄 activity,🚁 plane,🗂 folder,⚗ flask-conical,⚡ zap,🪵 layers,🫧 test-tube,✅ check-circle,📦 package'.split(',').map(x=>x.split(' ')));
function icons(){if(!window.lucide)return;document.querySelectorAll('.ico').forEach(e=>{e.innerHTML=`<i data-lucide="${IC[e.textContent.trim().replace('\uFE0F','')]||'leaf'}"></i>`});lucide.createIcons()}
function render(){
const p=PAGES[location.hash.slice(1)]?location.hash.slice(1):'home';
document.documentElement.lang=L?'ne':'en';
document.title=t(NAV[p])+' | AIPL';
$('nav').innerHTML=Object.keys(NAV).map(k=>`<a href="#${k}" ${k==p?'aria-current="page"':''}>${t(NAV[k])}</a>`).join('');
$('nav').className='';
$('#lang').textContent=L?'English':'नेपाली';
$('main').innerHTML=(p=='home'?`<div class="hero"><h1>${t('Human civilization developed through agriculture.~मानव सभ्यताको विकास नै कृषिबाट भएको हो।')}</h1><p>${t('Sustainable agriculture for smallholder farmers: biofertilizers, soil testing, technology and market links.~साना किसानका लागि दिगो कृषि: जैविक मल, माटो परीक्षण, प्रविधि र बजार सम्पर्क।')}</p>${link('services','Explore our services~हाम्रा सेवा हेर्नुहोस्')}${link('partners','Become our partner~साझेदार बन्नुहोस्','alt')}</div><div class="soil"></div>`:'')+PAGES[p]();
if(p!='contact')$('main').innerHTML+=`<div class="cta"><h2>${t('Let’s grow Nepal’s agriculture together~नेपालको कृषिलाई सँगै अघि बढाऔं')}</h2><p>${t('Farmers, representatives and partners are welcome to talk with us.~किसान, प्रतिनिधि र साझेदारलाई हामीसँग कुरा गर्न स्वागत छ।')}</p>${link('contact','Contact AIPL~AIPL लाई सम्पर्क गर्नुहोस्','alt')}</div>`;
$('footer').innerHTML=`<div><b>Agriculture Investment Private Limited</b><p>${t('Sustainable agriculture for smallholder farmers.~सामान्य किसानहरूका लागि दिगो कृषि प्रणाली।')}</p></div><div>${['about','services','products','gallery','partners'].map(k=>`<a href="#${k}">${t(NAV[k])}</a>`).join('')}</div><div>${t('Chakrapath, Kathmandu, Nepal~चक्रपथ, काठमाडौं, नेपाल')}<a href="tel:+9779761725171">9761725171</a><a href="mailto:aiplarsd@gmail.com">aiplarsd@gmail.com</a></div>`;
icons();
document.querySelectorAll('.gallery-filter').forEach(button=>button.onclick=()=>{
document.querySelectorAll('.gallery-filter').forEach(filter=>filter.setAttribute('aria-pressed',filter===button));
document.querySelectorAll('.gallery-card').forEach(card=>card.hidden=button.dataset.category!=='all'&&card.dataset.category!==button.dataset.category);
});
const dialog=$('#gallery-dialog');
if(dialog){
const image=dialog.querySelector('img');
const caption=dialog.querySelector('p');
document.querySelectorAll('.gallery-card').forEach(card=>card.onclick=()=>{
const thumbnail=card.querySelector('img');
image.src=thumbnail.src;
image.alt=thumbnail.alt;
caption.textContent=thumbnail.alt;
dialog.showModal();
});
dialog.querySelector('.gallery-close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
const f=$('#f');
if(f){
f.action='https://formsubmit.co/aiplarsd@gmail.com';
f.method='POST';
f.removeAttribute('novalidate');
f.querySelector('[name="subject"]').name='_subject';
f.querySelector('button').textContent=t('Send message~सन्देश पठाउनुहोस्');
}
}
$('#lang').onclick=()=>{L=1-L;try{localStorage.setItem('aipl-lang',L)}catch(e){}render()};
$('#menu').onclick=()=>$('nav').classList.toggle('open');
$('#up').onclick=()=>scrollTo(0,0);
onhashchange=()=>{render();scrollTo(0,0)};
render();
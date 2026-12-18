export type Language = 'en' | 'te' | 'hi';

export interface Translations {
  brandName: string;
  shortBrandName: string;
  brandTitleUpper: string;
  splashSubtitle: string;
  ratePillLabel: string;
  navCollections: string;
  navCatalog: string;
  navHeritage: string;
  ownerSignIn: string;
  ownerManage: string;
  signOut: string;
  locationEyebrow: string;
  establishedLine: string;
  tagline: string;
  heroDescription: string;
  exploreCollections: string;
  chatWhatsApp: string;
  trustedSince: string;
  houseEyebrow: string;
  ourCollections: string;
  collection01: string;
  silverTitle: string;
  silverSubtitle: string;
  collection02: string;
  goldTitle: string;
  goldSubtitle: string;
  collection03: string;
  bespokeTitle: string;
  bespokeSubtitle: string;
  piecesLabel: (count: number) => string;
  viewAction: string;
  searchPlaceholder: string;
  productsLabel: (count: number) => string;
  enquireAction: string;
  emptyTitle: string;
  emptyDescription: string;
  searchAllCollections: string;
  heritageEyebrow: string;
  heritageP1: string;
  heritageP2: string;
  addressLabel: string;
  addressValue: string;
  phoneLabel: string;
  instagramLabel: string;
  hoursLabel: string;
  hoursValue: string;
  specialityLabel: string;
  specialityValue: string;
  certificationLabel: string;
  certificationValue: string;
  footerTitle: string;
  footerMeta: string;
  gridView: string;
  listView: string;
  addOrnament: string;
  seedCatalog: string;
  seedingCatalog: string;
  editPiece: string;
  deletePiece: string;
  draftBadge: string;
  viewDetails: string;
  inquireWhatsApp: string;
  askDetailsWhatsApp: string;
  enquiryBag: string;
  addToBag: string;
  inBagCount: (count: number) => string;
  clearBag: string;
  bagEmptyTitle: string;
  bagEmptyDescription: string;
  browseCatalog: string;
  optionalNoteLabel: string;
  optionalNotePlaceholder: string;
  enquireAllWhatsApp: (count: number) => string;
  copyEnquiryList: string;
  copiedList: string;
  piecesSelected: (count: number) => string;
  filterPurity: string;
  filterWeight: string;
  allPurities: string;
  allWeights: string;
  weightUnder50: string;
  weight50to250: string;
  weight250to500: string;
  weightOver500: string;
  resetFilters: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'K. Gangadhar Jewellers',
    shortBrandName: 'K. Gangadhar',
    brandTitleUpper: 'K GANGADHAR JEWELLERS',
    splashSubtitle: 'Since 1967',
    ratePillLabel: '22K 916',
    navCollections: 'Collections',
    navCatalog: 'Catalog',
    navHeritage: 'Heritage',
    ownerSignIn: 'Owner Login',
    ownerManage: 'Owner Mode',
    signOut: 'Sign Out',
    locationEyebrow: 'Nizamabad, Telangana',
    establishedLine: 'Since 1967 · Nizamabad, Telangana',
    tagline: 'Tradition. Craftsmanship. Legacy.',
    heroDescription:
      "Nizamabad's trusted jewellers since 1967 — Gold, Diamond, Antique, Bridal, Pure Silver Articles & Watches.",
    exploreCollections: 'Explore Collections',
    chatWhatsApp: 'Chat on WhatsApp',
    trustedSince: "Nizamabad's Trusted Jewellers Since 1967",
    houseEyebrow: 'The House of K. Gangadhar',
    ourCollections: 'Our Collections',
    collection01: 'Collection 01',
    silverTitle: 'Silver Articles',
    silverSubtitle: 'Idols · Murti · Plain & Fancy Silverware',
    collection02: 'Collection 02',
    goldTitle: 'Gold Jewellery',
    goldSubtitle: 'Antique · Bridal · Diamond · Rings & Chains',
    collection03: 'Collection 03',
    bespokeTitle: 'Made-to-Order',
    bespokeSubtitle: 'Bespoke creations · By order only',
    piecesLabel: (count) => `${count} ${count === 1 ? 'Piece' : 'Pieces'}`,
    viewAction: 'View',
    searchPlaceholder: 'Search products by name, purity, or SKU...',
    productsLabel: (count) => `${count} ${count === 1 ? 'Product' : 'Products'}`,
    enquireAction: 'Enquire',
    emptyTitle: 'No matching pieces found',
    emptyDescription:
      'Try adjusting your purity or weight filters, or enquire directly on WhatsApp for custom designs.',
    searchAllCollections: 'Clear Search',
    heritageEyebrow: 'Since 1967 · Nizamabad',
    heritageP1:
      "K. Gangadhar Jewellers has been Nizamabad's trusted destination for fine jewellery and watches since 1967. Located on R.P. Road in Nizamabad, Telangana, we specialize in Gold, Diamond, Antique, Bridal ornaments, and pure silver articles.",
    heritageP2:
      'Our showroom spans handcrafted BIS 916 hallmarked gold, uncut diamond & bridal sets, casting silver idols, hollow murtis, and ceremonial silverware in 65%, 81%, and 92.5% purity.',
    addressLabel: 'Address',
    addressValue: 'M/s K. Gangadhar Jewellers, 2-7-62, R.P. Road, Nizamabad, Telangana – 503001',
    phoneLabel: 'WhatsApp / Phone',
    instagramLabel: 'Instagram',
    hoursLabel: 'Business Hours',
    hoursValue: 'Monday – Sunday: 10:30 AM – 8:30 PM',
    specialityLabel: 'Speciality',
    specialityValue: 'Gold · Diamond · Antique · Bridal · Silver Articles · Watches',
    certificationLabel: 'Certification',
    certificationValue: 'BIS 916 Hallmarked Gold · 92.5% Pure Silver',
    footerTitle: 'KG — K. Gangadhar Jewellers',
    footerMeta: 'Nizamabad · Since 1967 · @k_gangadhar_jewellers',
    gridView: 'Grid view',
    listView: 'List view',
    addOrnament: 'Add Ornament',
    seedCatalog: 'Publish 8 Heritage Pieces',
    seedingCatalog: 'Publishing...',
    editPiece: 'Edit',
    deletePiece: 'Delete',
    draftBadge: 'Draft',
    viewDetails: 'View Details',
    inquireWhatsApp: 'Inquire on WhatsApp',
    askDetailsWhatsApp: 'Ask Price & Details on WhatsApp',
    enquiryBag: 'Enquiry Bag',
    addToBag: 'Add to Bag',
    inBagCount: (count) => `In Bag (${count})`,
    clearBag: 'Clear All',
    bagEmptyTitle: 'Your enquiry bag is empty',
    bagEmptyDescription:
      'Add silver idols, 916 gold jewellery, or bespoke pieces to enquire about multiple items at once.',
    browseCatalog: 'Browse Catalog',
    optionalNoteLabel: 'Message / Custom Requirements (Optional)',
    optionalNotePlaceholder:
      'e.g., Need gift box packaging, custom bangle size, or delivery timeline...',
    enquireAllWhatsApp: (count) =>
      `Enquire ${count} ${count === 1 ? 'Piece' : 'Pieces'} on WhatsApp`,
    copyEnquiryList: 'Copy List',
    copiedList: 'Copied!',
    piecesSelected: (count) => `${count} ${count === 1 ? 'Piece' : 'Pieces'} Selected`,
    filterPurity: 'Purity',
    filterWeight: 'Weight',
    allPurities: 'All Purities',
    allWeights: 'All Weights',
    weightUnder50: 'Under 50g',
    weight50to250: '50g – 250g',
    weight250to500: '250g – 500g',
    weightOver500: '500g+',
    resetFilters: 'Reset Filters',
  },
  te: {
    brandName: 'కె. గంగాధర్ జ్యువెలర్స్',
    shortBrandName: 'కె. గంగాధర్',
    brandTitleUpper: 'K GANGADHAR JEWELLERS',
    splashSubtitle: 'స్థాపన 1967',
    ratePillLabel: '22K 916',
    navCollections: 'కలెక్షన్లు',
    navCatalog: 'కేటలాగ్',
    navHeritage: 'వారసత్వం',
    ownerSignIn: 'యజమాని లాగిన్',
    ownerManage: 'యజమాని మోడ్',
    signOut: 'సైన్ అవుట్',
    locationEyebrow: 'నిజామాబాద్, తెలంగాణ',
    establishedLine: 'స్థాపన 1967 · నిజామాబాద్, తెలంగాణ',
    tagline: 'సంప్రదాయం. శిల్పకళ. వారసత్వం.',
    heroDescription:
      '1967 నుండి నిజామాబాద్‌లో విశ్వసనీయమైన జ్యువెలర్స్ — బంగారం, వజ్రాలు, యాంటిక్, పెళ్లి ఆభరణాలు, వెండి వస్తువులు & వాచీలు.',
    exploreCollections: 'కలెక్షన్లను చూడండి',
    chatWhatsApp: 'వాట్సాప్‌లో సంప్రదించండి',
    trustedSince: '1967 నుండి నిజామాబాద్ కుటుంబాల విశ్వాసం',
    houseEyebrow: 'కె. గంగాధర్ వారసత్వం',
    ourCollections: 'మా కలెక్షన్లు',
    collection01: 'కలెక్షన్ 01',
    silverTitle: 'వెండి వస్తువులు',
    silverSubtitle: 'విగ్రహాలు · మూర్తులు · పూజా & ఫ్యాన్సీ వెండి సామాగ్రి',
    collection02: 'కలెక్షన్ 02',
    goldTitle: 'బంగారు ఆభరణాలు',
    goldSubtitle: 'యాంటిక్ · పెళ్లి · వజ్రాల ఆభరణాలు · గొలుసులు',
    collection03: 'కలెక్షన్ 03',
    bespokeTitle: 'ఆర్డర్ మేరకు తయారీ',
    bespokeSubtitle: 'ప్రత్యేక డిజైన్లు · ఆర్డర్‌పై మాత్రమే',
    piecesLabel: (count) => `${count} డిజైన్లు`,
    viewAction: 'చూడండి',
    searchPlaceholder: 'పేరు, స్వచ్ఛత లేదా SKU ద్వారా వెతకండి...',
    productsLabel: (count) => `${count} ఆభరణాలు`,
    enquireAction: 'విచారించండి',
    emptyTitle: 'సరిపోయే ఆభరణాలు కనుగొనబడలేదు',
    emptyDescription:
      'మరొక ఫిల్టర్‌తో ప్రయత్నించండి లేదా ప్రత్యేక డిజైన్ల కోసం వాట్సాప్‌లో నేరుగా సంప్రదించండి.',
    searchAllCollections: 'శోధన క్లియర్ చేయండి',
    heritageEyebrow: 'స్థాపన 1967 · నిజామాబాద్',
    heritageP1:
      'కె. గంగాధర్ జ్యువెలర్స్ 1967 నుండి నిజామాబాద్‌లో బంగారు, వెండి మరియు వాచీల షోరూమ్‌గా కుటుంబాల విశ్వాసాన్ని పొందింది. R.P. రోడ్ నడిబొడ్డున బంగారం, వజ్రాలు, యాంటిక్, పెళ్లి ఆభరణాలు మరియు వెండి కళాఖండాలను అందిస్తున్నాము.',
    heritageP2:
      'మా సేకరణలో BIS 916 హాల్‌మార్క్ బంగారు ఆభరణాలు, వజ్రాలు, కాస్టింగ్ విగ్రహాలు, హాలో మూర్తులు మరియు 65%, 81%, 92.5% స్వచ్ఛత గల వెండి వస్తువులు లభిస్తాయి.',
    addressLabel: 'చిరునామా',
    addressValue: 'M/s కె. గంగాధర్ జ్యువెలర్స్, 2-7-62, R.P. రోడ్, నిజామాబాద్, తెలంగాణ – 503001',
    phoneLabel: 'వాట్సాప్ / ఫోన్',
    instagramLabel: 'ఇన్‌స్టాగ్రామ్',
    hoursLabel: 'పని వేళలు',
    hoursValue: 'సోమవారం – ఆదివారం: ఉ. 10:30 – రా. 8:30',
    specialityLabel: 'ప్రత్యేకతలు',
    specialityValue: 'బంగారం · వజ్రాలు · యాంటిక్ · పెళ్లి ఆభరణాలు · వెండి · వాచీలు',
    certificationLabel: 'ధృవీకరణ',
    certificationValue: 'BIS 916 హాల్‌మార్క్ బంగారం · 92.5% స్వచ్ఛమైన వెండి',
    footerTitle: 'KG — కె. గంగాధర్ జ్యువెలర్స్',
    footerMeta: 'నిజామాబాద్ · స్థాపన 1967 · @k_gangadhar_jewellers',
    gridView: 'గ్రిడ్ వీక్షణ',
    listView: 'జాబితా వీక్షణ',
    addOrnament: 'ఆభరణం జోడించండి',
    seedCatalog: '8 హెరిటేజ్ ఆభరణాలను ప్రచురించండి',
    seedingCatalog: 'ప్రచురిస్తోంది...',
    editPiece: 'సవరించండి',
    deletePiece: 'తొలగించండి',
    draftBadge: 'డ్రాఫ్ట్',
    viewDetails: 'వివరాలు చూడండి',
    inquireWhatsApp: 'వాట్సాప్‌లో అడగండి',
    askDetailsWhatsApp: 'ధర & వివరాల కోసం వాట్సాప్ చేయండి',
    enquiryBag: 'విచారణ బ్యాగ్',
    addToBag: 'బ్యాగ్‌లో వేయండి',
    inBagCount: (count) => `బ్యాగ్‌లో (${count})`,
    clearBag: 'అన్నీ తొలగించండి',
    bagEmptyTitle: 'మీ విచారణ బ్యాగ్ ఖాళీగా ఉంది',
    bagEmptyDescription:
      'ఒకేసారి అనేక ఆభరణాల గురించి తెలుసుకోవడానికి వెండి, బంగారు లేదా ప్రత్యేక డిజైన్లను బ్యాగ్‌లో చేర్చండి.',
    browseCatalog: 'కేటలాగ్ చూడండి',
    optionalNoteLabel: 'సందేశం / ప్రత్యేక అవసరాలు (ఐచ్ఛికం)',
    optionalNotePlaceholder: 'ఉదా., గిఫ్ట్ బాక్స్ ప్యాకింగ్, గాజుల సైజు లేదా డెలివరీ వివరాలు...',
    enquireAllWhatsApp: (count) => `${count} ఆభరణాలపై వాట్సాప్‌లో అడగండి`,
    copyEnquiryList: 'జాబితా కాపీ',
    copiedList: 'కాపీ అయింది!',
    piecesSelected: (count) => `${count} ఆభరణాలు ఎంపిక చేయబడ్డాయి`,
    filterPurity: 'స్వచ్ఛత',
    filterWeight: 'బరువు',
    allPurities: 'అన్నీ',
    allWeights: 'అన్నీ',
    weightUnder50: '50g లోపు',
    weight50to250: '50g – 250g',
    weight250to500: '250g – 500g',
    weightOver500: '500g+',
    resetFilters: 'ఫిల్టర్లు క్లియర్',
  },
  hi: {
    brandName: 'के. गंगाधर ज्वेलर्स',
    shortBrandName: 'के. गंगाधर',
    brandTitleUpper: 'K GANGADHAR JEWELLERS',
    splashSubtitle: 'स्थापना 1967',
    ratePillLabel: '22K 916',
    navCollections: 'कलेक्शन',
    navCatalog: 'कैटलॉग',
    navHeritage: 'विरासत',
    ownerSignIn: 'ओनर लॉगिन',
    ownerManage: 'ओनर मोड',
    signOut: 'साइन आउट',
    locationEyebrow: 'निज़ामाबाद, तेलंगाना',
    establishedLine: 'स्थापना 1967 · निज़ामाबाद, तेलंगाना',
    tagline: 'परंपरा. शिल्पकला. विरासत.',
    heroDescription:
      '1967 से निज़ामाबाद के विश्वसनीय ज्वेलर्स — सोना, हीरे, एंटीक, ब्राइडल आभूषण, चांदी के उत्पाद और घड़ियाँ।',
    exploreCollections: 'कलेक्शन देखें',
    chatWhatsApp: 'व्हाट्सएप पर बात करें',
    trustedSince: '1967 से निज़ामाबाद के परिवारों का विश्वास',
    houseEyebrow: 'के. गंगाधर की विरासत',
    ourCollections: 'हमारे कलेक्शन',
    collection01: 'कलेक्शन 01',
    silverTitle: 'चांदी के उत्पाद',
    silverSubtitle: 'मूर्तियाँ · पूजा थाली · सादा एवं फैंसी चांदी',
    collection02: 'कलेक्शन 02',
    goldTitle: 'स्वर्ण आभूषण',
    goldSubtitle: 'एंटीक · दुल्हन · हीरे के आभूषण · चेन',
    collection03: 'कलेक्शन 03',
    bespokeTitle: 'ऑर्डर पर निर्माण',
    bespokeSubtitle: 'विशेष डिज़ाइन · केवल ऑर्डर पर',
    piecesLabel: (count) => `${count} आभूषण`,
    viewAction: 'देखें',
    searchPlaceholder: 'नाम, शुद्धता या SKU से खोजें...',
    productsLabel: (count) => `${count} उत्पाद`,
    enquireAction: 'पूछताछ करें',
    emptyTitle: 'कोई मेल खाता आभूषण नहीं मिला',
    emptyDescription:
      'कृपया शुद्धता या वज़न फ़िल्टर बदलें या कस्टम डिज़ाइन के लिए सीधे व्हाट्सएप पर संपर्क करें।',
    searchAllCollections: 'खोज साफ़ करें',
    heritageEyebrow: 'स्थापना 1967 · निज़ामाबाद',
    heritageP1:
      'के. गंगाधर ज्वेलर्स 1967 से निज़ामाबाद, तेलंगाना में सोने, चांदी और घड़ियों का एक विश्वसनीय नाम है। आर.पी. रोड स्थित हमारे शोरूम में हम गोल्ड, डायमंड, एंटीक, ब्राइडल आभूषण और शुद्ध चांदी के उत्पाद प्रस्तुत करते हैं।',
    heritageP2:
      'हमारे संग्रह में BIS 916 हॉलमार्क सोना, हीरे, कास्टिंग मूर्तियाँ, हॉलो मूर्तियाँ और 65%, 81% तथा 92.5% शुद्धता वाली चांदी उपलब्ध है।',
    addressLabel: 'पता',
    addressValue: 'M/s के. गंगाधर ज्वेलर्स, 2-7-62, आर.पी. रोड, निज़ामाबाद, तेलंगाना – 503001',
    phoneLabel: 'व्हाट्सएप / फ़ोन',
    instagramLabel: 'इंस्टाग्राम',
    hoursLabel: 'व्यापार समय',
    hoursValue: 'सोमवार – रविवार: सुबह 10:30 – रात 8:30',
    specialityLabel: 'विशेषता',
    specialityValue: 'सोना · हीरे · एंटीक · ब्राइडल · चांदी · घड़ियाँ',
    certificationLabel: 'प्रमाणन',
    certificationValue: 'BIS 916 हॉलमार्क सोना · 92.5% शुद्ध चांदी',
    footerTitle: 'KG — के. गंगाधर ज्वेलर्स',
    footerMeta: 'निज़ामाबाद · स्थापना 1967 · @k_gangadhar_jewellers',
    gridView: 'ग्रिड दृश्य',
    listView: 'सूची दृश्य',
    addOrnament: 'आभूषण जोड़ें',
    seedCatalog: '8 हेरिटेज आभूषण प्रकाशित करें',
    seedingCatalog: 'प्रकाशित हो रहा है...',
    editPiece: 'संपादित करें',
    deletePiece: 'हटाएं',
    draftBadge: 'ड्राफ्ट',
    viewDetails: 'विवरण देखें',
    inquireWhatsApp: 'व्हाट्सएप पर पूछें',
    askDetailsWhatsApp: 'कीमत और विवरण व्हाट्सएप पर पूछें',
    enquiryBag: 'पूछताछ बैग',
    addToBag: 'बैग में जोड़ें',
    inBagCount: (count) => `बैग में (${count})`,
    clearBag: 'सभी हटाएं',
    bagEmptyTitle: 'आपका पूछताछ बैग खाली है',
    bagEmptyDescription:
      'एक साथ कई आभूषणों के बारे में पूछने के लिए चांदी, 916 सोना या कस्टम डिज़ाइन बैग में जोड़ें।',
    browseCatalog: 'कैटलॉग देखें',
    optionalNoteLabel: 'संदेश / विशेष आवश्यकताएं (वैकल्पिक)',
    optionalNotePlaceholder: 'जैसे: गिफ्ट पैकेजिंग, चूड़ी का नाप या डिलीवरी समय...',
    enquireAllWhatsApp: (count) => `${count} आभूषणों पर व्हाट्सएप पर पूछें`,
    copyEnquiryList: 'सूची कॉपी करें',
    copiedList: 'कॉपी हो गया!',
    piecesSelected: (count) => `${count} आभूषण चयनित`,
    filterPurity: 'शुद्धता',
    filterWeight: 'वज़न',
    allPurities: 'सभी',
    allWeights: 'सभी',
    weightUnder50: '50g से कम',
    weight50to250: '50g – 250g',
    weight250to500: '250g – 500g',
    weightOver500: '500g+',
    resetFilters: 'फ़िल्टर रीसेट करें',
  },
};

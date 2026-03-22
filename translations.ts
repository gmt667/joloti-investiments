import { Locale, TranslationSchema } from './types';

export const translations: Record<Locale, TranslationSchema> = {
  en: {
    nav: { home: "Home", products: "Products", resources: "Resources", services: "Services", sustainability: "Sustainability", contact: "Contact" },
    hero: { title: "Sustainable Timber from Malawi", subtitle: "Premium Pine, Blue Gums, and Gmelina planks harvested with precision.", cta: "Explore Catalog" },
    products: {
      title: "Malawi's Premium Timber, Delivered to Your Vision",
      tagline: "Premium Malawi Timber, Expertly Sourced & Sustainably Harvested — Your Vision, Crafted to Perfection.",
      categories: { hardwood: "Hardwood & Clears", softwood: "Softwood", panels: "Panel Range", laminated: "Laminated & Modified", cladding: "Cladding", decking: "Decking & Landscaping" },
      description: "Premium Malawi Timber, Expertly Sourced & Sustainably Harvested — Your Vision, Crafted to Perfection.",
      technicalSpecs: "Technical Specs", downloadDatasheet: "Download Datasheet", getQuote: "Get Quote via WhatsApp",
      whatsappTemplate: "Hello Rose Phiri, I am interested in {product} ({size}). Could you please provide a quote? (Inquiry from Joloti Website)",
      bulkDiscounts: "Bulk Discounts Available",
      woodTypes: { pine: "Malawi Pine", bluegum: "Blue Gum", gmelina: "Gmelina" },
      imageAlts: { pine: "Stacks of high-grade Malawian Pine planks ready for construction", bluegum: "Heavy-duty structural Blue Gum beams for industrial framing", gmelina: "Premium polished Gmelina hardwood suitable for high-end furniture", panels: "Industrial grade plywood and timber panels for structural use", laminated: "Glulam beams and laminated timber for architectural support", cladding: "Protective exterior wood cladding for modern buildings", decking: "Durable outdoor timber decking for regional landscaping" },
      specLabels: { density: "Wood Density", moisture: "Moisture Content", strength: "Bending Strength", certifications: "Certifications", expand: "Technical Specifications" }
    },
    ai: {
      assistantTitle: "Timber AI Assistant", welcomeMessage: "How can I help you with your timber project today?", inputPlaceholder: "Ask about species, quality, or usage...",
      analyzeTitle: "AI Timber Analyzer", analyzeDesc: "Upload a photo of wood to identify species and quality.", dropImage: "Click or drop image here", analyzing: "AI is analyzing...", resultTitle: "AI Analysis Result"
    },
    locations: { title: "Strategic Locations", luwinga: "Luwinga Stage", bishop: "Tchengautuwa (Bishop)", pa5: "pa 5, Mzimba", luwawa: "Luwawa Forest", distFromMzuzu: "Distance from Mzuzu" },
    contact: { title: "Contact Us", formName: "Full Name", formEmail: "Email", formMessage: "Message", formSubmit: "Send", salesInquiries: "Sales & Quotes", whatsappRose: "Chat with us" },
    resourcesPage: { technicalLibrary: "Technical Resource Library", datasheetDesc: "Download official technical datasheets with full structural specifications.", downloadPdf: "Download PDF Datasheet" },
    sustainabilityPage: {
      title: "Our Sustainability Pillars",
      subtitle: "As a Malawian company, we understand our responsibility to protect the natural resources that make our business possible.",
      promiseTitle: "Our Promise",
      promiseText: "We pledge to continue improving our environmental practices, supporting local communities, and contributing to a greener future for Malawi. When you choose Joloti Investments, you're choosing timber that's good for your projects and good for the planet.",
      metrics: { sites: "Operational Sites", legal: "Legal Timber Sourcing", species: "Premium Wood Species", coverage: "Forest Reserve Coverage" },
      pillars: {
        forestry: { title: "Responsible Forestry", desc: "We source timber only from sustainably managed forests, ensuring the long-term health of forest ecosystems in Malawi." },
        waste: { title: "Waste Reduction", desc: "Our processing facilities minimize waste through efficient cutting techniques and repurposing of wood byproducts." },
        reforestation: { title: "Reforestation Programs", desc: "For every tree harvested, we participate in replanting initiatives to maintain forest coverage in Northern Malawi." },
        legal: { title: "Legal Compliance", desc: "All our timber is legally sourced with proper documentation, supporting Malawi's forestry regulations." },
        community: { title: "Community Support", desc: "We work closely with local communities, providing employment and supporting sustainable livelihoods." },
        stewardship: { title: "Environmental Stewardship", desc: "Our commitment extends beyond timber - we actively protect biodiversity and water resources in our operational areas." }
      }
    }
  },
  ny: {
    nav: { home: "Pakhomo", products: "Zogulitsa", resources: "Zothandiza", services: "Ntchito", sustainability: "Kusamalira Malo", contact: "Lumikizanani" },
    hero: { title: "Matabwa Olimba a ku Malawi", subtitle: "Pine, Blue Gums, ndi Gmelina odulidwa mwaluso.", cta: "Onani Katulogu" },
    products: {
      title: "Ukhuni Wabwino wa ku Malawi, Lilenga Mwamatsenga",
      tagline: "Ukhuni Wabwino wa ku Malawi, Wopezeka Mwa Luntha ndi Kusengedwa Mwaulemu — Lingano Lanu, Lilenga Mwamatsenga.",
      categories: { hardwood: "Matabwa Olimba", softwood: "Matabwa Ofewa", panels: "Mapulagi", laminated: "Opindika", cladding: "Zokutira Makoma", decking: "Zopangira Pansi" },
      description: "Ukhuni Wabwino wa ku Malawi, Wopezeka Mwa Luntha ndi Kusengedwa Mwaulemu — Lingano Lanu, Lilenga Mwamatsenga.",
      technicalSpecs: "Zambiri", downloadDatasheet: "Tsitsani Zambiri", getQuote: "Pezani Mtengo pa WhatsApp",
      whatsappTemplate: "Moni a Rose Phiri, ndikufuna kudziwa mtengo wa {product} ({size}). Kodi mungandiwuzireko? (Kuchokera ku Joloti Website)",
      bulkDiscounts: "Kuchotsera kwa Zambiri",
      woodTypes: { pine: "Pine wa ku Malawi", bluegum: "Bulugamu", gmelina: "Gmelina" },
      imageAlts: { pine: "Matabwa a Pine ochuluka okonzekera zomangamanga", bluegum: "Matabwa a Bulugamu olimba a ntchito zamakampani", gmelina: "Matabwa a Gmelina osalala abwino kwa mipando yapamwamba", panels: "Mapulagi a ntchito zomanga", laminated: "Matabwa ogwirizanitsidwa a mapulani a nyumba", cladding: "Zokutira makoma akunja kwa nyumba zamakono", decking: "Pansi pa matabwa a m'malo otseguka" },
      specLabels: { density: "Kulemera kwa Thabwa", moisture: "Mulingo wa Madzi", strength: "Mphamvu ya Thabwa", certifications: "Zikalata", expand: "Zambiri za Matabwa" }
    },
    ai: {
      assistantTitle: "Wothandizira wa AI", welcomeMessage: "Ndingakuthandizeni bwanji lero?", inputPlaceholder: "Funsani za matabwa...",
      analyzeTitle: "AI Woona Matabwa", analyzeDesc: "Tumizani chithunzi kuti AI izindikire mtundu ndi khalidwe.", dropImage: "Ikani chithunzi pano", analyzing: "AI ikuunika...", resultTitle: "Zotsatira za AI"
    },
    locations: { title: "Malo Omwe Tikupezeka", luwinga: "Luwinga Stage", bishop: "Tchengautuwa (Bishop)", pa5: "pa 5, Mzimba", luwawa: "Luwawa Forest", distFromMzuzu: "Mtunda kuchokera ku Mzuzu" },
    contact: { title: "Lumikizanani Nafe", formName: "Dzina", formEmail: "Imelo", formMessage: "Uthenga", formSubmit: "Tumizani", salesInquiries: "Zogulitsa", whatsappRose: "Lankhulani nafe" },
    resourcesPage: { technicalLibrary: "Laibulale ya Zambiri", datasheetDesc: "Tsitsani zikalata za zambiri za matabwa athu.", downloadPdf: "Tsitsani PDF ya Zambiri" },
    sustainabilityPage: {
      title: "Zipilala Zathu Zosamalira Chilengedwe",
      subtitle: "Monga kampani ya ku Malawi, tikudziwa udindo wathu woteteza zinthu zachilengedwe zomwe zimathandiza bizinesi yathu.",
      promiseTitle: "Lonjezo Lathu",
      promiseText: "Tikulonjeza kupitiriza kukonza njira zathu zosamalira chilengedwe, kuthandiza madera a m'deralo, ndi kuthandizira kuti Malawi akhale wobiriwira. Mukasankha Joloti Investments, mukusankha matabwa omwe ali abwino pantchito zanu komanso dziko lapansi.",
      metrics: { sites: "Malo Ogwirira Ntchito", legal: "Matabwa Odulidwa Movomerezeka", species: "Mitundu ya Matabwa Opambana", coverage: "Malo Otetezedwa a Nkhalango" },
      pillars: {
        forestry: { title: "Kusamalira Nkhalango", desc: "Timatenga matabwa m'nkhalango zomwe zimayendetsedwa bwino, kuonetsetsa kuti chilengedwe cha m'nkhalango ku Malawi chikhale chabwino kwanthawi yayitali." },
        waste: { title: "Kuchepetsa Zinyalala", desc: "Malo athu opangira zinthu amachepetsa zinyalala pogwiritsa ntchito njira zabwino zodulira ndi kugwiritsanso ntchito zinthu zina zamitengo." },
        reforestation: { title: "Mapulogalamu Obzala Mitengo", desc: "Pa mtengo uliwonse womwe wadulidwa, timatengapo gawo pa ntchito zobzalanso mitengo kuti nkhalango zisathe ku Northern Malawi." },
        legal: { title: "Kutsatira Lamulo", desc: "Matabwa athu onse amatengedwa movomerezeka ndi zikalata zoyenera, potsatira malamulo a nkhalango a ku Malawi." },
        community: { title: "Kuthandiza Madera", desc: "Timagwira ntchito limodzi ndi madera a m'deralo, kupereka ntchito ndi kuthandiza moyo wokhazikika." },
        stewardship: { title: "Udindo pa Chilengedwe", desc: "Lonjezo lathu limapita kupitirira matabwa - timateteza zachilengedwe ndi madzi m'madera omwe timagwirira ntchito." }
      }
    }
  },
  tum: {
    nav: { home: "Pakhomo", products: "Vinthu", resources: "Vyakovwira", services: "Milimo", sustainability: "Kupwelelerako", contact: "Yowoyani Nase" },
    hero: { title: "Makuni Ghawemi kufuma ku Malawi", subtitle: "Pine, Blue Gums, na Gmelina ghakudulika mwamahara.", cta: "Wonani Katulogu" },
    products: {
      title: "Vyakumera Vyakumalawi vyapamwamba",
      tagline: "Vyakumera Vyakumalawi vyapamwamba, Vyasangangika na ŵakumanya na kusengwa mwaluŵiro — Maghanoghano ghanyu, ghakupangika mwakupela.",
      categories: { hardwood: "Makuni Ghankhongono", softwood: "Makuni Ghafuchefuche", panels: "Mapulagi", laminated: "Opangika", cladding: "Vyakuvimbira", decking: "Vyakupangira Pansi" },
      description: "Vyakumera Vyakumalawi vyapamwamba, Vyasangangika na ŵakumanya na kusengwa mwaluŵiro — Maghanoghano ghanyu, ghakupangika mwakupela.",
      technicalSpecs: "Vyakukhwaskana", downloadDatasheet: "Tolani Vyakukhwaskana", getQuote: "Fumbani Mtengo pa WhatsApp",
      whatsappTemplate: "Moni Rose Phiri, nkhukhumba kumanya mtengo wa {product} ({size}). Kasi mungandiphalirako? (Kufuma ku Joloti Website)",
      bulkDiscounts: "Kuchotsera pa Vinthu Vinandi",
      woodTypes: { pine: "Pine wa ku Malawi", bluegum: "Bulugamu", gmelina: "Gmelina" },
      imageAlts: { pine: "Makuni gha Pine ghanandi ghakukwana kuzenga", bluegum: "Makuni gha Bulugamu ghankhongono gha milimo yikuru", gmelina: "Makuni gha Gmelina ghawemi chomene gha mipando yapamwamba", panels: "Mapulagi gha kuzengera", laminated: "Makuni ghakupangika gha mapulani gha nyumba", cladding: "Vyakuvimbira makoma ghakuwaro", decking: "Pansi pa makuni gha m'malo ghakuwaro" },
      specLabels: { density: "Uzito wa Khuni", moisture: "Maji mu Khuni", strength: "Nkhongono ya Khuni", certifications: "Vikalata", expand: "Vyakukhwaskana na Khuni" }
    },
    ai: {
      assistantTitle: "Wovwiri wa AI", welcomeMessage: "Kasi tingamovwirani uli lero?", inputPlaceholder: "Fumbani za makuni...",
      analyzeTitle: "AI Woona Makuni", analyzeDesc: "Tumizani chithunzi kuti AI imanye mtundu na khalidwe.", dropImage: "Ikani chithunzi pano", analyzing: "AI ikuunika...", resultTitle: "Vyakufuma kwa AI"
    },
    locations: { title: "Malo Ghithu", luwinga: "Luwinga Stage", bishop: "Tchengautuwa (Bishop)", pa5: "pa 5, Mzimba", luwawa: "Luwawa Forest", distFromMzuzu: "Kufuma ku Mzuzu" },
    contact: { title: "Yowoyani Nase", formName: "Zina", formEmail: "Imelo", formMessage: "Uthenga", formSubmit: "Tumizani", salesInquiries: "Vyakuguliska", whatsappRose: "Yowoyani nase" },
    resourcesPage: { technicalLibrary: "Laibulale ya Vyakukhwaskana", datasheetDesc: "Tolani vikalata vyakukhwaskana na makuni ghithu.", downloadPdf: "Tolani PDF ya Zambiri" },
    sustainabilityPage: {
      title: "Zipilala Zithu Zosamalira Chilengiwa",
      subtitle: "Monga kampani ya ku Malawi, tikumanya udindo withu wakuvikilira vinthu vachilengiwa ivyo vikuthuska bizinesi yithu.",
      promiseTitle: "Layizgo Lithu",
      promiseText: "Tikulayizga kulutilira kunozga nthowa zithu zakusungira chilengiwa, kovwira madera gha m'dera, na kovwirapo kuti Malawi waŵe wakubiriŵira. Para mwasankha Joloti Investments, mukusankha makuni agho ni ghawemi ku milimo yinu na ku charu chose.",
      metrics: { sites: "Malo Ghakugwirirapo Ntchito", legal: "Makuni Ghakudulika Mwakuzomerezgeka", species: "Mitundu ya Makuni Ghawemi", coverage: "Malo Ghakuvikilirika gha Nkhalango" },
      pillars: {
        forestry: { title: "Kusamalira Nkhalango", desc: "Tikutora makuni mu nkhalango izo zikupwelelereka makora, kuwoneskeska kuti chilengiwa cha mu nkhalango mu Malawi chikhale chiwemi nyengo yitali." },
        waste: { title: "Kuchepeska Vyonyansa", desc: "Malo ghithu ghakupangira vinthu ghakuchepeska vyonyansa mwa kugwiliskira ntchito nthowa ziwemi zakudulira." },
        reforestation: { title: "Mapulogalamu Ghakupandika Mitengo", desc: "Pa khuni lililose ilo ladulika, tikupandikapo ghanyake kuti nkhalango zileke kumala ku Northern Malawi." },
        legal: { title: "Kupulikira Dango", desc: "Makuni ghithu ghose ghakutoleka mwalamulo na vikalata vyakwenelera, kulondezga malango gha nkhalango gha Malawi." },
        community: { title: "Kovwira Madera", desc: "Tikugwira ntchito lumoza na madera gha m'dera, kupereka ntchito na kovwira umoyo uwemi." },
        stewardship: { title: "Udindo pa Chilengiwa", desc: "Layizgo lithu likujumpha makuni - tikuvikilira vyamoyo na maji mu madera agho tikugwirirapo ntchito." }
      }
    }
  },
  yao: {
    nav: { home: "Kumalo", products: "Isyosumisya", resources: "Isyokamuchila", services: "Masengo", sustainability: "Kulolela Chilambo", contact: "Tuungane" },
    hero: { title: "Sitimba Syambone Sya ku Malawi", subtitle: "Pine, Blue Gums, ni Gmelina syatafika ni lunda.", cta: "Lolani Katulogu" },
    products: {
      title: "Malawi matela gakulungwa, Lyajinjile mu kusalala",
      tagline: "Malawi matela gakulungwa, Gakupatikana mu mtima na kutemwa — Liganiso lyenu, Lyajinjile mu kusalala.",
      categories: { hardwood: "Sitimba Syakulimba", softwood: "Sitimba Syoloŵa", panels: "Mapulagi", laminated: "Syopanganyika", cladding: "Syakuvimbila", decking: "Syapansi" },
      description: "Malawi matela gakulungwa, Gakupatikana mu mtima na kutemwa — Liganiso lyenu, Lyajinjile mu kusalala.",
      technicalSpecs: "Indu syose", downloadDatasheet: "Tolani Indu Syose", getQuote: "Pezani Mtengo pa WhatsApp",
      whatsappTemplate: "Moni Rose Phiri, ngusaka kumanya mtengo wa {product} ({size}). Ana mpaka munjulile? (Kutyoka ku Joloti Website)",
      bulkDiscounts: "Kuchotseledwa kwa Isyosivandi",
      woodTypes: { pine: "Pine jwa ku Malawi", bluegum: "Bulugamu", gmelina: "Gmelina" },
      imageAlts: { pine: "Sitimba sya Pine syasivandi syosonjeledwa kutaŵila nyumba", bluegum: "Sitimba sya Bulugamu syakulimba sya masengo gamakulungwa", gmelina: "Sitimba sya Gmelina syakusalala syambone sya mipando ja mtengo", panels: "Mapulagi ga kutaŵila", laminated: "Sitimba syopanganyika sya mapulani ga nyumba", cladding: "Syakuvimbila makoma ga kutyoka kwinani", decking: "Syapansi pa sitimba sya kutyoka kwinani" },
      specLabels: { density: "Kusitopa kwa Sitimba", moisture: "Mesi mu Sitimba", strength: "Machili ga Sitimba", certifications: "Chikalata", expand: "Indu ya Sitimba" }
    },
    ai: {
      assistantTitle: "Wokamuchila jwa AI", welcomeMessage: "Tukamuchichite uli lero?", inputPlaceholder: "Funsani za sitimba...",
      analyzeTitle: "AI Woona Sitimba", analyzeDesc: "Tumisyani chithunzi kuti AI imanye mtundu ni khalidwe.", dropImage: "Ikani chithunzi pano", analyzing: "AI ikulola...", resultTitle: "Yayakufuma mu AI"
    },
    locations: { title: "Malo Getu", luwinga: "Luwinga Stage", bishop: "Tchengautuwa (Bishop)", pa5: "pa 5, Mzimba", luwawa: "Luwawa Forest", distFromMzuzu: "Kutyoka ku Mzuzu" },
    contact: { title: "Tuungane", formName: "Mena", formEmail: "Imelo", formMessage: "Uthenga", formSubmit: "Tumisyani", salesInquiries: "Syausumisye", whatsappRose: "Lankhulani ni uwe" },
    resourcesPage: { technicalLibrary: "Libulale ya Indu Syose", datasheetDesc: "Tolani zikalata sya indu syose sya sitimba syetu.", downloadPdf: "Tolani PDF ya Indu Syose" },
    sustainabilityPage: {
      title: "Masengo Getu Ga Kulolela Chilambo",
      subtitle: "Monga kampani ja ku Malawi, tukumanyilila udindo wetu wakulolela indu ya chilambo yayikusakamuchila masengo getu.",
      promiseTitle: "Chilangano Chetu",
      promiseText: "Tukuchilangana kulutilila kulinganya njila syetu syakulolela chilambo, kukamuchila madela getu, ni kukamuchila kuti Malawi aŵe jwakusalala. Patimusagwile Joloti Investments, mukuŵa musagwile sitimba syambone sya masengo genu ni chilambo chose.",
      metrics: { sites: "Malo Ga Masengo", legal: "Sitimba Syataŵidwe Mwalamulo", species: "Mitundu Jambone Ja Sitimba", coverage: "Malo Ga Nkhalango Syololeledwa" },
      pillars: {
        forestry: { title: "Kulolela Nkhalango", desc: "Tukutola sitimba m'nkhalango syosamalidwa ŵele, kuloleta kuti chilambo cha nkhalango m'Malawi chiŵe chambone kwa ndaŵi jele." },
        waste: { title: "Kupunguya Isakusi", desc: "Malo getu ga masengo gakupunguya isakusi pakugwilichila njila syambone syakuchetela ni kugwilichila soisose ya mitela." },
        reforestation: { title: "Mapulogalamu Gwakupanda Mitela", desc: "Pa mtela uliose wauchitidwe, tukupandilapo jine kuti nkhalango sikamala ku Northern Malawi." },
        legal: { title: "Kwapochela Malamulo", desc: "Sitimba syetu syose sikusatolewa mwalamulo ni machikalata gayenera, kulolela malamulo ga nkhalango ga Malawi." },
        community: { title: "Kukamuchila Madela", desc: "Tukukola masengo pampepe ni madela getu, kukola masengo ni kukamuchila umi owambone." },
        stewardship: { title: "Udindo Pa Chilambo", desc: "Chilangano chetu chikuguluka kwinani kwa sitimba - tukusateteza yakumi ni mesi mu madela getu ga masengo." }
      }
    }
  },
  fr: {
    nav: { home: "Accueil", products: "Produits", resources: "Ressources", services: "Services", sustainability: "Durabilité", contact: "Contact" },
    hero: { title: "Bois Durable du Malawi", subtitle: "Pin, Eucalyptus et Gmelina de première qualité récoltés avec intégrité.", cta: "Explorer" },
    products: {
      title: "Bois Premium du Malawi, Artisanée à la Perfection",
      tagline: "Bois Premium du Malawi, Sourcé Expertement et Récolté Durablement — Votre Vision, Artisanée à la Perfection.",
      categories: { hardwood: "Bois Durs", softwood: "Bois Tendres", panels: "Panneaux", laminated: "Laminés", cladding: "Bardage", decking: "Terrasse" },
      description: "Bois Premium du Malawi, Sourcé Expertement et Récolté Durablement — Votre Vision, Artisanée à la Perfection.",
      technicalSpecs: "Specs", downloadDatasheet: "Télécharger Fiche", getQuote: "Devis via WhatsApp",
      whatsappTemplate: "Bonjour Rose Phiri, je suis intéressé par {product} ({size}). Pourriez-vous me donner un devis ? (Demande via le site Joloti)",
      bulkDiscounts: "Remises sur Volume",
      woodTypes: { pine: "Pin du Malawi", bluegum: "Eucalyptus", gmelina: "Gmelina" },
      imageAlts: { pine: "Piles de planches de pin du Malawi de haute qualité prêtes pour la construction", bluegum: "Poutres structurelles robustes en Eucalyptus pour les charpentes industrielles", gmelina: "Bois dur de Gmelina poli de première qualité pour meubles haut de gamme", panels: "Panneaux de contreplaqué industriels pour usage structurel", laminated: "Poutres en lamellé-collé pour support architectural", cladding: "Bardage extérieur protecteur en bois pour bâtiments modernes", decking: "Terrasse extérieure durable en bois pour aménagement paysager" },
      specLabels: { density: "Densité du Bois", moisture: "Taux d'Humidité", strength: "Résistance à la Flexion", certifications: "Certifications", expand: "Spécifications Techniques" }
    },
    ai: {
      assistantTitle: "Assistant IA", welcomeMessage: "Comment puis-je vous aider aujourd'hui ?", inputPlaceholder: "Questions sur le bois...",
      analyzeTitle: "Analyseur IA", analyzeDesc: "Téléchargez une photo pour identifier l'espèce et la qualité.", dropImage: "Déposez l'image ici", analyzing: "Analyse en cours...", resultTitle: "Résultat de l'analyse"
    },
    locations: { title: "Emplacements", luwinga: "Luwinga Stage", bishop: "Tchengautuwa (Bishop)", pa5: "pa 5, Mzimba", luwawa: "Forêt de Luwawa", distFromMzuzu: "Distance de Mzuzu" },
    contact: { title: "Contact", formName: "Nom", formEmail: "Email", formMessage: "Message", formSubmit: "Envoyer", salesInquiries: "Ventes & Devis", whatsappRose: "Chat avec nous" },
    resourcesPage: { technicalLibrary: "Bibliothèque de Ressources Techniques", datasheetDesc: "Téléchargez les fiches techniques officielles avec les spécifications structurelles.", downloadPdf: "Télécharger la fiche PDF" },
    sustainabilityPage: {
      title: "Nos Piliers de Durabilité",
      subtitle: "En tant qu'entreprise malawienne, nous comprenons notre responsabilité de protéger les ressources naturelles qui rendent notre entreprise possible.",
      promiseTitle: "Notre Promesse",
      promiseText: "Nous nous engageons à continuer d'améliorer nos pratiques environnementales, à soutenir les communautés locales et à contribuer à un avenir plus vert pour le Malawi. En choisissant Joloti Investments, vous choisissez un bois qui est bon pour vos projets et bon pour la planète.",
      metrics: { sites: "Sites Opérationnels", legal: "Approvisionnement Légal", species: "Espèces de Bois Premium", coverage: "Couverture de Réserve Forestière" },
      pillars: {
        forestry: { title: "Foresterie Responsable", desc: "Nous ne nous approvisionnons en bois qu'auprès de forêts gérées durablement, assurant la santé à long terme des écosystèmes forestiers du Malawi." },
        waste: { title: "Réduction des Déchets", desc: "Nos installations de transformation minimisent les déchets grâce à des techniques de coupe efficaces et à la valorisation des sous-produits du bois." },
        reforestation: { title: "Programmes de Reboisement", desc: "Pour chaque arbre récolté, nous participons à des initiatives de replantation pour maintenir la couverture forestière dans le nord du Malawi." },
        legal: { title: "Conformité Légale", desc: "Tout notre bois est d'origine légale avec une documentation appropriée, soutenant les réglementations forestières du Malawi." },
        community: { title: "Soutien à la Communauté", desc: "Nous travaillons en étroite collaboration avec les communautés locales, en fournissant des emplois et en soutenant des moyens de subsistance durables." },
        stewardship: { title: "Gestion Environnementale", desc: "Notre engagement va au-delà du bois - nous protégeons activement la biodiversité et les ressources en eau dans nos zones opérationnelles." }
      }
    }
  },
  es: {
    nav: { home: "Inicio", products: "Productos", resources: "Recursos", services: "Services", sustainability: "Sostenibilidad", contact: "Contacto" },
    hero: { title: "Madera Sostenible de Malawi", subtitle: "Pino, Eucalipto y Gmelina de primera calidad.", cta: "Explorar" },
    products: {
      title: "Madera Premium de Malawi, Elaborada a la Perfección",
      tagline: "Madera Premium de Malawi, Origen Experto y Cosecha Sostenible — Su Visión, Elaborada a la Perfección.",
      categories: { hardwood: "Maderas Duras", softwood: "Maderas Blandas", panels: "Paneles", laminated: "Laminados", cladding: "Revestimiento", decking: "Cubiertas" },
      description: "Madera Premium de Malawi, Origen Experto y Cosecha Sostenible — Su Visión, Elaborada a la Perfección.",
      technicalSpecs: "Especificaciones", downloadDatasheet: "Descargar Ficha", getQuote: "Cotizar por WhatsApp",
      whatsappTemplate: "Hola Rose Phiri, estoy interesado en {product} ({size}). ¿Podría darme un presupuesto? (Consulta desde el sitio web de Joloti)",
      bulkDiscounts: "Descuentos por Volumen",
      woodTypes: { pine: "Pino de Malawi", bluegum: "Eucalipto", gmelina: "Gmelina" },
      imageAlts: { pine: "Pilas de tablones de pino de Malawi de alta calidad listos para la construcción", bluegum: "Vigas estructurales de Eucalipto de alta resistencia para marcos industriales", gmelina: "Madera dura de Gmelina pulida de primera calidad para muebles de alta gama", panels: "Paneles de madera contrachapada industrial para uso estructural", laminated: "Vigas laminadas para soporte arquitectónico", cladding: "Revestimiento exterior de madera para edificios modernos", decking: "Cubiertas exteriores duraderas para paisajismo regional" },
      specLabels: { density: "Densidad de Madera", moisture: "Contenido de Humedad", strength: "Resistencia a la Flexion", certifications: "Certifications", expand: "Especificaciones Técnicas" }
    },
    ai: {
      assistantTitle: "Asistente IA", welcomeMessage: "¿Cómo puedo ayudarle hoy?", inputPlaceholder: "Pregunte sobre madera...",
      analyzeTitle: "Analizador IA", analyzeDesc: "Suba una foto para identificar especie y calidad.", dropImage: "Suelte la imagen aquí", analyzing: "Analizando...", resultTitle: "Resultado del análisis"
    },
    locations: { title: "Ubicaciones", luwinga: "Luwinga Stage", bishop: "Tchengautuwa (Bishop)", pa5: "pa 5, Mzimba", luwawa: "Bosque de Luwawa", distFromMzuzu: "Distancia desde Mzuzu" },
    contact: { title: "Contacto", formName: "Nombre", formEmail: "Email", formMessage: "Message", formSubmit: "Enviar", salesInquiries: "Ventas y Cotizaciones", whatsappRose: "Chatea con nosotros" },
    resourcesPage: { technicalLibrary: "Biblioteca de Recursos Técnicos", datasheetDesc: "Descargue las fichas técnicas oficiales con especificaciones estructurales completas.", downloadPdf: "Descargar Ficha Técnica PDF" },
    sustainabilityPage: {
      title: "Nuestros Pilares de Sostenibilidad",
      subtitle: "Como empresa malauí, entendemos nuestra responsabilidad de proteger los recursos naturales que hacen posible nuestro negocio.",
      promiseTitle: "Nuestra Promesa",
      promiseText: "Nos comprometemos a seguir mejorando nuestras prácticas ambientales, apoyando a las comunidades locales y contribuyendo a un futuro más verde para Malawi. Cuando elige Joloti Investments, está eligiendo madera que es buena para sus proyectos y buena para el planeta.",
      metrics: { sites: "Sitios Operativos", legal: "Abastecimiento Legal de Madera", species: "Especies de Madera Premium", coverage: "Cobertura de Reserva Forestal" },
      pillars: {
        forestry: { title: "Silvicultura Responsable", desc: "Obtenemos madera solo de bosques gestionados de forma sostenible, garantizando la salud a largo plazo de los ecosistemas forestales en Malawi." },
        waste: { title: "Reducción de Residuos", desc: "Nuestras instalaciones de procesamiento minimizan los residuos mediante técnicas de corte eficientes y la reutilización de subproductos de madera." },
        reforestation: { title: "Programmas de Reforestación", desc: "Por cada árbol cosechado, participamos en iniciativas de replantación para mantener la cobertura forestal en el norte de Malawi." },
        legal: { title: "Cumplimiento Legal", desc: "Toda nuestra madera es de origen legal con la documentación adecuada, apoyando las regulaciones forestales de Malawi." },
        community: { title: "Apoyo a la Comunidad", desc: "Trabajamos estrechamente con las comunidades locales, proporcionando empleo y apoyando medios de vida sostenibles." },
        stewardship: { title: "Gestión Ambiental", desc: "Nuestro compromiso va más allá de la madera: protegemos activamente la biodiversidad y los recursos hídricos en nuestras áreas operativas." }
      }
    }
  }
};
export type Locale = "en" | "tr" | "it" | "fr";

export interface StopContent {
  id: string;
  number: string;
  landmark: string;
  discipline: string;
  intro: string;
  steps: [string, string, string];
  inPractice: string;
  accent?: "amber" | "turquoise";
}

export interface SheetProjectCard {
  id: string;
  number: string;
  name: string;
  monogram: string;
  category: string;
  role: string;
  tone: "ink" | "accent" | "sand";
  year: string;
  description: string;
}

export const SASANIUM_CONTENT = {
  ui: {
    brandMark: "SASANIUM",
    brandTagline: "Art Director & Creative Technologist",
    howIWorkLabel: "How I work",
    inPracticeLabel: "In practice",
  },

  hero: {
    name: "SASANIUM",
    title: "Art Director & Creative Technologist",
    subtitle: "Design Manager · AI Media · Automation",
    statement:
      "I direct **cinematic commercial visuals**, build **AI-powered media pipelines**, and engineer practical **automation and mobile tools**, bridging high-contrast art direction with systems-level execution.",
    location: "İzmir, Turkey. Working worldwide.",
    handle: "@sasanium",
    handleUrl: "https://instagram.com/sasanium",
  },

  stops: [
    {
      id: "persepolis",
      number: "01",
      landmark: "Persepolis",
      discipline: "Art Direction",
      intro:
        "I shape the look and story of commercial campaigns, turning a brief into a clear visual direction before the first frame is made.",
      steps: [
        "Define the idea, tone and audience.",
        "Build the visual language: palette, framing, pacing.",
        "Direct every format, from 16:9 films to 9:16 social cuts.",
      ],
      inPractice: "León Y Sol · Certified Habanero · SASANIUM",
      accent: "amber",
    },
    {
      id: "pasargadae",
      number: "02",
      landmark: "Pasargadae",
      discipline: "Motion Design",
      intro:
        "I bring identities and campaigns to life with motion graphics, from cinematic logo reveals to full video sequences.",
      steps: [
        "Storyboard the rhythm and key moments.",
        "Design and animate type, shapes and transitions.",
        "Refine the timing until every cut feels deliberate.",
      ],
      inPractice: "León Y Sol · SASANIUM",
      accent: "amber",
    },
    {
      id: "isfahan",
      number: "03",
      landmark: "Naqsh-e Jahan",
      discipline: "Sound & Voice",
      intro:
        "Sound carries half the story. I produce voiceover, sound design and original music so every film feels finished.",
      steps: [
        "Shape the script and voice, including multilingual versions.",
        "Layer custom sound design and effects.",
        "Create an original score and mix it to the picture.",
      ],
      inPractice: "León Y Sol",
      accent: "turquoise",
    },
    {
      id: "hafez",
      number: "04",
      landmark: "Hafez Tomb",
      discipline: "AI Media Production",
      intro:
        "I build AI-assisted production pipelines that take an idea to finished video, voice and music at commercial quality.",
      steps: [
        "Plan shot by shot, with clear references and intent.",
        "Generate with tools such as Kling, Runway, Luma and Midjourney.",
        "Direct, edit and grade so the result reads as one piece.",
      ],
      inPractice: "Certified Habanero · León Y Sol",
      accent: "amber",
    },
    {
      id: "rasht",
      number: "05",
      landmark: "Rasht",
      discipline: "Automation & AI Engineering",
      intro:
        "I design autonomous workflows and AI agents that handle repetitive work, so teams can focus on creative decisions.",
      steps: [
        "Map the process and find what can run on its own.",
        "Connect the APIs and triggers in n8n.",
        "Test and refine until it runs reliably.",
      ],
      inPractice: "Autonomous Lead-Gen & Outreach Engine",
      accent: "amber",
    },
    {
      id: "azadi",
      number: "06",
      landmark: "Azadi Tower",
      discipline: "Mobile Product Design",
      intro:
        "I design and build mobile products, from the first architecture sketch to a working Android or React Native prototype.",
      steps: [
        "Define the problem and its constraints, such as no internet.",
        "Design clear, editorial interfaces made for fast use.",
        "Build and test a working prototype.",
      ],
      inPractice: "Sayeh · Tahlilium",
      accent: "amber",
    },
  ] satisfies StopContent[],

  sheet: {
    topBar: {
      pill: "SASANIUM",
      centerWordmark: "Selected Works · 2026",
      location: "İzmir · Worldwide",
      cta: "Let's talk",
    },
    headlineLine1: "PROJECTS I'M",
    headlineLine2: "PROUD OF",
    pill1: "Six of them",
    pill2: "All 2026",
    intro:
      "A selection of campaigns, identities, automations and apps built across art direction, AI and engineering. Different briefs, one standard: make it sharp.",
    cards: [
      {
        id: "leon-y-sol",
        number: "01",
        name: "León Y Sol",
        monogram: "LS",
        category: "COMMERCIAL VIDEO",
        role: "Art Director, Motion Designer & Audio Producer",
        tone: "ink",
        year: "2026",
        description:
          "An end-to-end promotional video suite in 16:9 and 9:16, with motion graphics, multilingual voiceover, custom sound design and an original AI-assisted score.",
      },
      {
        id: "certified-habanero",
        number: "02",
        name: "Certified Habanero",
        monogram: "CH",
        category: "LAUNCH VIDEO",
        role: "Video Producer & Visual Director",
        tone: "accent",
        year: "2026",
        description:
          "Shot-by-shot commercial launch assets and high-impact visual sequences for digital brand positioning and audience engagement.",
      },
      {
        id: "sasanium",
        number: "03",
        name: "SASANIUM",
        monogram: "SA",
        category: "BRAND & MOTION",
        role: "Founder & Designer",
        tone: "sand",
        year: "2026",
        description:
          "A dark, high-contrast identity system with a custom emblem and cinematic logo reveal animations.",
      },
      {
        id: "autonomous-lead-gen",
        number: "04",
        name: "Autonomous Lead-Gen & Outreach Engine",
        monogram: "AL",
        category: "AI AUTOMATION",
        role: "Automation Engineer",
        tone: "accent",
        year: "2026",
        description:
          "An end-to-end AI workflow connecting Telegram bot triggers, SerpAPI, Hunter, Google Drive and automated SMTP outreach.",
      },
      {
        id: "sayeh",
        number: "05",
        name: "Sayeh",
        monogram: "SY",
        category: "ANDROID APP",
        role: "Product Architect & Android Developer",
        tone: "sand",
        year: "2026",
        description:
          "Offline messaging routed through Wi-Fi, Bluetooth mesh hopping, optical scanning, ultrasound and SMS.",
      },
      {
        id: "tahlilium",
        number: "06",
        name: "Tahlilium",
        monogram: "TH",
        category: "MOBILE PROTOTYPE",
        role: "UI/UX & Mobile Developer",
        tone: "ink",
        year: "2026",
        description:
          "An editorial mobile interface prototype for fast reading and analytical content discovery.",
      },
    ] satisfies SheetProjectCard[],
    toolsTicker: [
      "KLING AI",
      "RUNWAY",
      "LUMA",
      "MIDJOURNEY",
      "ELEVENLABS",
      "SUNO AI",
      "N8N",
      "CAPCUT",
      "REACT NATIVE",
      "EXPO",
      "ANDROID",
    ],
  },

  contact: {
    headline: "LET'S BUILD SOMETHING SHARP.",
    text: "Available for commercial direction, AI production pipelines and select creative-tech collaborations.",
    handle: "INSTAGRAM @sasanium",
    handleUrl: "https://instagram.com/sasanium",
    email: "FLYARTG@GMAIL.COM",
    copyright: "© 2026 SASANIUM",
  },
  extra: {
    globeRingTop: "İZMİR, TURKEY · WORKING WORLDWIDE",
    globeRingBottom: "AVAILABLE GLOBALLY · SASANIUM",
    stage4Kicker: "SOME SELECTED WORKS",
    stage5Headline: "And still building plenty more.",
    stage6Kicker: "GET IN TOUCH",
  },
} as const;

export const SASANIUM_CONTENT_TR = {
  ui: {
    brandMark: "SASANIUM",
    brandTagline: "Sanat Yönetmeni & Yaratıcı Teknolog",
    howIWorkLabel: "Nasıl çalışırım",
    inPracticeLabel: "Pratikte",
  },

  hero: {
    name: "SASANIUM",
    title: "Sanat Yönetmeni & Yaratıcı Teknolog",
    subtitle: "Tasarım Yöneticisi · Yapay Zeka Medya · Otomasyon",
    statement:
      "**Sinematik ticari görseller** yönetiyor, **yapay zeka destekli medya hatları** kuruyor ve pratik **otomasyon ile mobil araçlar** geliştiriyorum; yüksek kontrastlı sanat yönetimini sistem düzeyinde uygulamayla birleştiriyorum.",
    location: "İzmir, Türkiye. Dünya çapında çalışıyor.",
    handle: "@sasanium",
    handleUrl: "https://instagram.com/sasanium",
  },

  stops: [
    {
      id: "persepolis",
      number: "01",
      landmark: "Persepolis",
      discipline: "Sanat Yönetimi",
      intro:
        "İlk kare üretilmeden önce brief'i net bir görsel yöne dönüştürerek ticari kampanyaların görünümünü ve hikayesini şekillendiriyorum.",
      steps: [
        "Fikri, tonu ve hedef kitleyi belirle.",
        "Görsel dili kur: palet, kadraj, ritim.",
        "16:9 filmlerden 9:16 sosyal kesitlere her formatı yönet.",
      ],
      inPractice: "León Y Sol · Certified Habanero · SASANIUM",
      accent: "amber",
    },
    {
      id: "pasargadae",
      number: "02",
      landmark: "Pasargad",
      discipline: "Hareket Tasarımı",
      intro:
        "Sinematik logo açılışlarından tam video sekanslarına kadar marka kimliklerine ve kampanyalara hareketli grafiklerle hayat veriyorum.",
      steps: [
        "Ritmi ve kilit anları storyboard ile planla.",
        "Tipografi, şekiller ve geçişleri tasarla ve canlandır.",
        "Her kesit bilinçli hissedilene kadar zamanlamayı incelt.",
      ],
      inPractice: "León Y Sol · SASANIUM",
      accent: "amber",
    },
    {
      id: "isfahan",
      number: "03",
      landmark: "Nakş-ı Cihan",
      discipline: "Ses & Seslendirme",
      intro:
        "Ses hikayenin yarısını taşır. Her filmin tamamlanmış hissettirmesi için seslendirme, ses tasarımı ve özgün müzik üretiyorum.",
      steps: [
        "Çok dilli versiyonlar dahil metni ve sesi şekillendir.",
        "Özel ses tasarımı ve efektleri katmanla.",
        "Özgün bir beste oluştur ve görüntüyle miksle.",
      ],
      inPractice: "León Y Sol",
      accent: "turquoise",
    },
    {
      id: "hafez",
      number: "04",
      landmark: "Hafız Türbesi",
      discipline: "Yapay Zeka Medya Üretimi",
      intro:
        "Bir fikri ticari kalitede tamamlanmış video, ses ve müziğe dönüştüren yapay zeka destekli üretim hatları kuruyorum.",
      steps: [
        "Net referanslar ve amaçla kare kare planla.",
        "Kling, Runway, Luma ve Midjourney gibi araçlarla üret.",
        "Sonucun tek bir bütün olarak okunması için yönet, kurgula ve renk düzenle.",
      ],
      inPractice: "Certified Habanero · León Y Sol",
      accent: "amber",
    },
    {
      id: "rasht",
      number: "05",
      landmark: "Reşt",
      discipline: "Otomasyon & Yapay Zeka Mühendisliği",
      intro:
        "Ekiplerin yaratıcı kararlara odaklanabilmesi için tekrarlayan işleri üstlenen otonom iş akışları ve yapay zeka ajanları tasarlıyorum.",
      steps: [
        "Süreci haritala ve kendi başına çalışabilecek adımları bul.",
        "API'leri ve tetikleyicileri n8n üzerinde bağla.",
        "Güvenilir biçimde çalışana kadar test et ve iyileştir.",
      ],
      inPractice: "Otonom Müşteri Adayı & İletişim Motoru",
      accent: "amber",
    },
    {
      id: "azadi",
      number: "06",
      landmark: "Azadi Kulesi",
      discipline: "Mobil Ürün Tasarımı",
      intro:
        "İlk mimari eskizden çalışan bir Android veya React Native prototipine kadar mobil ürünler tasarlıyor ve geliştiriyorum.",
      steps: [
        "Problemi ve internet olmaması gibi kısıtları tanımla.",
        "Hızlı kullanım için net, editoryal arayüzler tasarla.",
        "Çalışan bir prototip geliştir ve test et.",
      ],
      inPractice: "Sayeh · Tahlilium",
      accent: "amber",
    },
  ] satisfies StopContent[],

  sheet: {
    topBar: {
      pill: "SASANIUM",
      centerWordmark: "Seçili İşler · 2026",
      location: "İzmir · Dünya Çapında",
      cta: "Konuşalım",
    },
    headlineLine1: "GURUR DUYDUĞUM",
    headlineLine2: "PROJELER",
    pill1: "Altı proje",
    pill2: "Hepsi 2026",
    intro:
      "Sanat yönetimi, yapay zeka ve mühendislik ekseninde üretilmiş kampanyalar, kimlikler, otomasyonlar ve uygulamalardan bir seçki. Farklı brief'ler, tek standart: keskin olsun.",
    cards: [
      {
        id: "leon-y-sol",
        number: "01",
        name: "León Y Sol",
        monogram: "LS",
        category: "TİCARİ VİDEO",
        role: "Sanat Yönetmeni, Hareket Tasarımcısı & Ses Yapımcısı",
        tone: "ink",
        year: "2026",
        description:
          "Hareketli grafikler, çok dilli seslendirme, özel ses tasarımı ve yapay zeka destekli özgün müzikle 16:9 ve 9:16 uçtan uca tanıtım video serisi.",
      },
      {
        id: "certified-habanero",
        number: "02",
        name: "Certified Habanero",
        monogram: "CH",
        category: "LANSMAN VİDEOSU",
        role: "Video Yapımcısı & Görsel Yönetmen",
        tone: "accent",
        year: "2026",
        description:
          "Dijital marka konumlandırması ve izleyici etkileşimi için kare kare ticari lansman materyalleri ve yüksek etkili görsel sekanslar.",
      },
      {
        id: "sasanium",
        number: "03",
        name: "SASANIUM",
        monogram: "SA",
        category: "MARKA & HAREKET",
        role: "Kurucu & Tasarımcı",
        tone: "sand",
        year: "2026",
        description:
          "Özel bir amblem ve sinematik logo açılış animasyonlarına sahip karanlık, yüksek kontrastlı bir kimlik sistemi.",
      },
      {
        id: "autonomous-lead-gen",
        number: "04",
        name: "Autonomous Lead-Gen & Outreach Engine",
        monogram: "AL",
        category: "YAPAY ZEKA OTOMASYONU",
        role: "Otomasyon Mühendisi",
        tone: "accent",
        year: "2026",
        description:
          "Telegram bot tetikleyicilerini, SerpAPI, Hunter, Google Drive ve otomatik SMTP gönderimini birbirine bağlayan uçtan uca yapay zeka iş akışı.",
      },
      {
        id: "sayeh",
        number: "05",
        name: "Sayeh",
        monogram: "SY",
        category: "ANDROID UYGULAMASI",
        role: "Ürün Mimarı & Android Geliştirici",
        tone: "sand",
        year: "2026",
        description:
          "Wi-Fi, Bluetooth mesh atlaması, optik tarama, ultrason ve SMS üzerinden yönlendirilen çevrimdışı mesajlaşma.",
      },
      {
        id: "tahlilium",
        number: "06",
        name: "Tahlilium",
        monogram: "TH",
        category: "MOBİL PROTOTİP",
        role: "UI/UX & Mobil Geliştirici",
        tone: "ink",
        year: "2026",
        description:
          "Hızlı okuma ve analitik içerik keşfi için editoryal bir mobil arayüz prototipi.",
      },
    ] satisfies SheetProjectCard[],
    toolsTicker: [
      "KLING AI",
      "RUNWAY",
      "LUMA",
      "MIDJOURNEY",
      "ELEVENLABS",
      "SUNO AI",
      "N8N",
      "CAPCUT",
      "REACT NATIVE",
      "EXPO",
      "ANDROID",
    ],
  },

  contact: {
    headline: "KESKİN BİR ŞEY İNŞA EDELİM.",
    text: "Ticari yönetim, yapay zeka üretim hatları ve seçili yaratıcı-teknoloji iş birlikleri için uygun.",
    handle: "INSTAGRAM @sasanium",
    handleUrl: "https://instagram.com/sasanium",
    email: "FLYARTG@GMAIL.COM",
    copyright: "© 2026 SASANIUM",
  },
  extra: {
    globeRingTop: "İZMİR, TÜRKİYE · DÜNYA ÇAPINDA",
    globeRingBottom: "KÜRESEL OLARAK UYGUN · SASANIUM",
    stage4Kicker: "SEÇİLİ İŞLERDEN BAZILARI",
    stage5Headline: "Ve daha nicelerini üretmeye devam.",
    stage6Kicker: "İLETİŞİME GEÇ",
  },
} as const;

export const SASANIUM_CONTENT_IT = {
  ui: {
    brandMark: "SASANIUM",
    brandTagline: "Art Director & Creative Technologist",
    howIWorkLabel: "Come lavoro",
    inPracticeLabel: "In pratica",
  },

  hero: {
    name: "SASANIUM",
    title: "Art Director & Creative Technologist",
    subtitle: "Design Manager · AI Media · Automazione",
    statement:
      "Dirigo **immagini commerciali cinematografiche**, costruisco **pipeline media basate su AI** e progetto **automazioni e strumenti mobile** concreti, unendo direzione artistica ad alto contrasto ed esecuzione sistemica.",
    location: "Smirne, Turchia. Operativo in tutto il mondo.",
    handle: "@sasanium",
    handleUrl: "https://instagram.com/sasanium",
  },

  stops: [
    {
      id: "persepolis",
      number: "01",
      landmark: "Persepoli",
      discipline: "Direzione Artistica",
      intro:
        "Definisco l'estetica e il racconto delle campagne commerciali, trasformando il brief in una direzione visiva chiara prima del primo fotogramma.",
      steps: [
        "Definire l'idea, il tono e il pubblico.",
        "Costruire il linguaggio visivo: palette, inquadratura, ritmo.",
        "Dirigere ogni formato, dai film 16:9 ai tagli social 9:16.",
      ],
      inPractice: "León Y Sol · Certified Habanero · SASANIUM",
      accent: "amber",
    },
    {
      id: "pasargadae",
      number: "02",
      landmark: "Pasargade",
      discipline: "Motion Design",
      intro:
        "Do vita a identità e campagne con la motion graphics, dai reveal cinematografici del logo alle sequenze video complete.",
      steps: [
        "Creare lo storyboard di ritmo e momenti chiave.",
        "Progettare e animare tipografia, forme e transizioni.",
        "Affinare i tempi finché ogni taglio risulti intenzionale.",
      ],
      inPractice: "León Y Sol · SASANIUM",
      accent: "amber",
    },
    {
      id: "isfahan",
      number: "03",
      landmark: "Naqsh-e Jahan",
      discipline: "Suono & Voce",
      intro:
        "Il suono porta metà della storia. Produco voiceover, sound design e musica originale perché ogni film risulti compiuto.",
      steps: [
        "Modellare testo e voce, incluse versioni multilingua.",
        "Stratificare sound design ed effetti su misura.",
        "Comporre una colonna sonora originale e mixarla sulle immagini.",
      ],
      inPractice: "León Y Sol",
      accent: "turquoise",
    },
    {
      id: "hafez",
      number: "04",
      landmark: "Tomba di Hafez",
      discipline: "Produzione Media AI",
      intro:
        "Costruisco pipeline di produzione assistite da AI che portano un'idea fino a video, voce e musica finiti di qualità commerciale.",
      steps: [
        "Pianificare inquadratura per inquadratura, con riferimenti e intenti chiari.",
        "Generare con strumenti come Kling, Runway, Luma e Midjourney.",
        "Dirigere, montare e fare color grading per un risultato unitario.",
      ],
      inPractice: "Certified Habanero · León Y Sol",
      accent: "amber",
    },
    {
      id: "rasht",
      number: "05",
      landmark: "Rasht",
      discipline: "Automazione & Ingegneria AI",
      intro:
        "Progetto flussi di lavoro autonomi e agenti AI che gestiscono il lavoro ripetitivo, lasciando ai team le decisioni creative.",
      steps: [
        "Mappare il processo e individuare ciò che può girare in autonomia.",
        "Collegare API e trigger su n8n.",
        "Testare e rifinire fino a un'esecuzione affidabile.",
      ],
      inPractice: "Autonomous Lead-Gen & Outreach Engine",
      accent: "amber",
    },
    {
      id: "azadi",
      number: "06",
      landmark: "Torre Azadi",
      discipline: "Product Design Mobile",
      intro:
        "Progetto e sviluppo prodotti mobile, dal primo schizzo architetturale a un prototipo funzionante Android o React Native.",
      steps: [
        "Definire il problema e i suoi vincoli, come l'assenza di rete.",
        "Progettare interfacce editoriali chiare e pensate per l'uso rapido.",
        "Costruire e testare un prototipo funzionante.",
      ],
      inPractice: "Sayeh · Tahlilium",
      accent: "amber",
    },
  ] satisfies StopContent[],

  sheet: {
    topBar: {
      pill: "SASANIUM",
      centerWordmark: "Opere Selezionate · 2026",
      location: "Smirne · Nel mondo",
      cta: "Parliamone",
    },
    headlineLine1: "PROGETTI DI CUI",
    headlineLine2: "SONO FIERO",
    pill1: "Sei progetti",
    pill2: "Tutti 2026",
    intro:
      "Una selezione di campagne, identità, automazioni e app realizzate tra direzione artistica, AI e ingegneria. Brief diversi, un solo standard: renderlo nitido.",
    cards: [
      {
        id: "leon-y-sol",
        number: "01",
        name: "León Y Sol",
        monogram: "LS",
        category: "VIDEO COMMERCIALE",
        role: "Art Director, Motion Designer & Audio Producer",
        tone: "ink",
        year: "2026",
        description:
          "Suite promozionale end-to-end in 16:9 e 9:16 con motion graphics, voiceover multilingua, sound design su misura e colonna sonora originale assistita da AI.",
      },
      {
        id: "certified-habanero",
        number: "02",
        name: "Certified Habanero",
        monogram: "CH",
        category: "VIDEO DI LANCIO",
        role: "Video Producer & Visual Director",
        tone: "accent",
        year: "2026",
        description:
          "Asset di lancio commerciale inquadratura per inquadratura e sequenze visive ad alto impatto per posizionamento digitale e coinvolgimento del pubblico.",
      },
      {
        id: "sasanium",
        number: "03",
        name: "SASANIUM",
        monogram: "SA",
        category: "BRAND & MOTION",
        role: "Fondatore & Designer",
        tone: "sand",
        year: "2026",
        description:
          "Un sistema di identità scuro ad alto contrasto con emblema personalizzato e animazioni cinematografiche di reveal del logo.",
      },
      {
        id: "autonomous-lead-gen",
        number: "04",
        name: "Autonomous Lead-Gen & Outreach Engine",
        monogram: "AL",
        category: "AUTOMAZIONE AI",
        role: "Automation Engineer",
        tone: "accent",
        year: "2026",
        description:
          "Flusso AI end-to-end che collega trigger bot Telegram, SerpAPI, Hunter, Google Drive e invio SMTP automatizzato.",
      },
      {
        id: "sayeh",
        number: "05",
        name: "Sayeh",
        monogram: "SY",
        category: "APP ANDROID",
        role: "Product Architect & Android Developer",
        tone: "sand",
        year: "2026",
        description:
          "Messaggistica offline instradata tramite Wi-Fi, mesh hopping Bluetooth, scansione ottica, ultrasuoni e SMS.",
      },
      {
        id: "tahlilium",
        number: "06",
        name: "Tahlilium",
        monogram: "TH",
        category: "PROTOTIPO MOBILE",
        role: "UI/UX & Mobile Developer",
        tone: "ink",
        year: "2026",
        description:
          "Prototipo di interfaccia mobile editoriale per una lettura rapida e scoperta analitica dei contenuti.",
      },
    ] satisfies SheetProjectCard[],
    toolsTicker: [
      "KLING AI",
      "RUNWAY",
      "LUMA",
      "MIDJOURNEY",
      "ELEVENLABS",
      "SUNO AI",
      "N8N",
      "CAPCUT",
      "REACT NATIVE",
      "EXPO",
      "ANDROID",
    ],
  },

  contact: {
    headline: "COSTRUIAMO QUALCOSA DI NITIDO.",
    text: "Disponibile per direzione commerciale, pipeline di produzione AI e collaborazioni creative-tech selezionate.",
    handle: "INSTAGRAM @sasanium",
    handleUrl: "https://instagram.com/sasanium",
    email: "FLYARTG@GMAIL.COM",
    copyright: "© 2026 SASANIUM",
  },
  extra: {
    globeRingTop: "SMIRNE, TURCHIA · NEL MONDO",
    globeRingBottom: "DISPONIBILE GLOBALMENTE · SASANIUM",
    stage4Kicker: "ALCUNE OPERE SELEZIONATE",
    stage5Headline: "E molto altro ancora in costruzione.",
    stage6Kicker: "CONTATTAMI",
  },
} as const;

export const SASANIUM_CONTENT_FR = {
  ui: {
    brandMark: "SASANIUM",
    brandTagline: "Directeur Artistique & Technologue Créatif",
    howIWorkLabel: "Ma méthode",
    inPracticeLabel: "En pratique",
  },

  hero: {
    name: "SASANIUM",
    title: "Directeur Artistique & Technologue Créatif",
    subtitle: "Design Manager · Médias IA · Automatisation",
    statement:
      "Je dirige des **visuels commerciaux cinématographiques**, conçois des **pipelines médias propulsés par l'IA** et développe des **outils d'automatisation et mobiles** concrets, reliant direction artistique contrastée et exécution système.",
    location: "İzmir, Turquie. Projets à l'international.",
    handle: "@sasanium",
    handleUrl: "https://instagram.com/sasanium",
  },

  stops: [
    {
      id: "persepolis",
      number: "01",
      landmark: "Persépolis",
      discipline: "Direction Artistique",
      intro:
        "Je façonne l'esthétique et le récit des campagnes commerciales, transformant le brief en une direction visuelle claire avant la première image.",
      steps: [
        "Définir l'idée, le ton et le public.",
        "Bâtir le langage visuel : palette, cadrage, rythme.",
        "Diriger chaque format, du film 16:9 aux coupes sociales 9:16.",
      ],
      inPractice: "León Y Sol · Certified Habanero · SASANIUM",
      accent: "amber",
    },
    {
      id: "pasargadae",
      number: "02",
      landmark: "Pasargades",
      discipline: "Motion Design",
      intro:
        "Je donne vie aux identités et campagnes grâce au motion design, de la révélation de logo cinématographique aux séquences vidéo complètes.",
      steps: [
        "Établir le storyboard du rythme et des temps forts.",
        "Concevoir et animer typographie, formes et transitions.",
        "Affiner le minutage jusqu'à ce que chaque coupe soit juste.",
      ],
      inPractice: "León Y Sol · SASANIUM",
      accent: "amber",
    },
    {
      id: "isfahan",
      number: "03",
      landmark: "Naqsh-e Jahan",
      discipline: "Son & Voix",
      intro:
        "Le son porte la moitié du récit. Je produis voix off, sound design et musique originale pour que chaque film soit achevé.",
      steps: [
        "Façonner le script et la voix, y compris en multilingue.",
        "Superposer sound design et effets sur mesure.",
        "Créer une bande originale et la mixer à l'image.",
      ],
      inPractice: "León Y Sol",
      accent: "turquoise",
    },
    {
      id: "hafez",
      number: "04",
      landmark: "Tombeau de Hafez",
      discipline: "Production Média IA",
      intro:
        "Je construis des pipelines de production assistés par IA qui mènent une idée vers une vidéo, une voix et une musique de qualité commerciale.",
      steps: [
        "Planifier plan par plan, avec références et intentions précises.",
        "Générer avec des outils tels que Kling, Runway, Luma et Midjourney.",
        "Diriger, monter et étalonner pour un rendu parfaitement unifié.",
      ],
      inPractice: "Certified Habanero · León Y Sol",
      accent: "amber",
    },
    {
      id: "rasht",
      number: "05",
      landmark: "Rasht",
      discipline: "Automatisation & Ingénierie IA",
      intro:
        "Je conçois des workflows autonomes et des agents IA qui prennent en charge les tâches répétitives pour libérer la création.",
      steps: [
        "Cartographier le processus et isoler ce qui peut tourner seul.",
        "Connecter les API et déclencheurs sous n8n.",
        "Tester et affiner jusqu'à une fiabilité totale.",
      ],
      inPractice: "Autonomous Lead-Gen & Outreach Engine",
      accent: "amber",
    },
    {
      id: "azadi",
      number: "06",
      landmark: "Tour Azadi",
      discipline: "Design Produit Mobile",
      intro:
        "Je conçois et développe des produits mobiles, de la première esquisse d'architecture jusqu'au prototype fonctionnel Android ou React Native.",
      steps: [
        "Définir le problème et ses contraintes, comme l'absence d'internet.",
        "Concevoir des interfaces éditoriales claires pour un usage rapide.",
        "Développer et tester un prototype fonctionnel.",
      ],
      inPractice: "Sayeh · Tahlilium",
      accent: "amber",
    },
  ] satisfies StopContent[],

  sheet: {
    topBar: {
      pill: "SASANIUM",
      centerWordmark: "Œuvres Choisies · 2026",
      location: "İzmir · International",
      cta: "Discutons",
    },
    headlineLine1: "PROJETS DONT",
    headlineLine2: "JE SUIS FIER",
    pill1: "Six projets",
    pill2: "Tous 2026",
    intro:
      "Une sélection de campagnes, identités, automatisations et applications conçues entre direction artistique, IA et ingénierie. Des briefs variés, une exigence unique : la précision.",
    cards: [
      {
        id: "leon-y-sol",
        number: "01",
        name: "León Y Sol",
        monogram: "LS",
        category: "VIDÉO COMMERCIALE",
        role: "Directeur Artistique, Motion Designer & Producteur Audio",
        tone: "ink",
        year: "2026",
        description:
          "Une suite promotionnelle complète en 16:9 et 9:16 avec motion graphics, voix off multilingue, sound design sur mesure et musique originale assistée par IA.",
      },
      {
        id: "certified-habanero",
        number: "02",
        name: "Certified Habanero",
        monogram: "CH",
        category: "VIDÉO DE LANCEMENT",
        role: "Producteur Vidéo & Directeur Visuel",
        tone: "accent",
        year: "2026",
        description:
          "Assets de lancement commercial plan par plan et séquences visuelles percutantes pour le positionnement digital et l'engagement.",
      },
      {
        id: "sasanium",
        number: "03",
        name: "SASANIUM",
        monogram: "SA",
        category: "MARQUE & MOTION",
        role: "Fondateur & Designer",
        tone: "sand",
        year: "2026",
        description:
          "Un système d'identité sombre à fort contraste doté d'un emblème sur mesure et d'animations de révélation cinématographiques.",
      },
      {
        id: "autonomous-lead-gen",
        number: "04",
        name: "Autonomous Lead-Gen & Outreach Engine",
        monogram: "AL",
        category: "AUTOMATISATION IA",
        role: "Ingénieur Automatisation",
        tone: "accent",
        year: "2026",
        description:
          "Workflow IA complet reliant déclencheurs bot Telegram, SerpAPI, Hunter, Google Drive et envoi SMTP automatisé.",
      },
      {
        id: "sayeh",
        number: "05",
        name: "Sayeh",
        monogram: "SY",
        category: "APPLICATION ANDROID",
        role: "Architecte Produit & Développeur Android",
        tone: "sand",
        year: "2026",
        description:
          "Messagerie hors ligne routée via Wi-Fi, maillage Bluetooth, lecture optique, ultrasons et SMS.",
      },
      {
        id: "tahlilium",
        number: "06",
        name: "Tahlilium",
        monogram: "TH",
        category: "PROTOTYPE MOBILE",
        role: "UI/UX & Développeur Mobile",
        tone: "ink",
        year: "2026",
        description:
          "Un prototype d'interface mobile éditoriale conçu pour la lecture rapide et la découverte analytique de contenus.",
      },
    ] satisfies SheetProjectCard[],
    toolsTicker: [
      "KLING AI",
      "RUNWAY",
      "LUMA",
      "MIDJOURNEY",
      "ELEVENLABS",
      "SUNO AI",
      "N8N",
      "CAPCUT",
      "REACT NATIVE",
      "EXPO",
      "ANDROID",
    ],
  },

  contact: {
    headline: "BÂTISSONS QUELQUE CHOSE D'AFFÛTÉ.",
    text: "Disponible pour direction commerciale, pipelines de production IA et collaborations créatives-tech choisies.",
    handle: "INSTAGRAM @sasanium",
    handleUrl: "https://instagram.com/sasanium",
    email: "FLYARTG@GMAIL.COM",
    copyright: "© 2026 SASANIUM",
  },
  extra: {
    globeRingTop: "İZMİR, TURQUIE · PROJETS MONDIAUX",
    globeRingBottom: "DISPONIBLE PARTOUT · SASANIUM",
    stage4Kicker: "QUELQUES ŒUVRES CHOISIES",
    stage5Headline: "Et bien d'autres projets en cours.",
    stage6Kicker: "PRENDRE CONTACT",
  },
} as const;

export function getSasaniumContent(locale: Locale) {
  switch (locale) {
    case "tr":
      return SASANIUM_CONTENT_TR;
    case "it":
      return SASANIUM_CONTENT_IT;
    case "fr":
      return SASANIUM_CONTENT_FR;
    default:
      return SASANIUM_CONTENT;
  }
}

export interface Stage5ToolItem {
  number: string;
  label: string;
}

export const STAGE5_TOOLS_LIST: readonly Stage5ToolItem[] = [
  { number: "01", label: "Figma, Sketch, Framer" },
  { number: "02", label: "Adobe Photoshop, Illustrator, CorelDRAW" },
  { number: "03", label: "ChatGPT, Claude, Gemini" },
  { number: "04", label: "TypeScript, React, Next.js" },
  { number: "05", label: "After Effects, Premiere Pro, CapCut" },
  { number: "06", label: "Midjourney, Adobe Firefly, DALL·E" },
  { number: "07", label: "Kling AI, Runway, Luma" },
  { number: "08", label: "Cursor, GitHub Copilot" },
  { number: "09", label: "n8n, Make" },
  { number: "10", label: "ElevenLabs, Suno" },
  { number: "11", label: "Blender, Spline, Cinema 4D" },
  { number: "12", label: "Adobe InDesign, Lightroom" },
  { number: "13", label: "Android Studio" },
];

/**
 * Shared horizontal offset (as fraction of viewport width, ~[-0.28, +0.28])
 * for the continuous unbroken Stage 5 winding particle line and its 13 badges.
 */
export function getStage5LineOffsetX(u: number): number {
  return (
    0.17 * Math.sin(u * 14.2 - 0.5) +
    0.08 * Math.cos(u * 23.7 + 1.1) +
    0.04 * Math.sin(u * 38.5 + 2.3)
  );
}

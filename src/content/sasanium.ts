export type Locale = "en" | "tr";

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
    handle: "@sasanium",
    handleUrl: "https://instagram.com/sasanium",
    unifiedLabel: "UNIFIED HANDLE ON ALL PLATFORMS",
    socials: [
      { label: "Instagram", href: "https://instagram.com/sasanium" },
      { label: "X", href: "https://x.com/sasanium" },
      { label: "LinkedIn", href: "https://linkedin.com/in/sasanium" },
      { label: "Behance", href: "https://behance.net/sasanium" },
    ],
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
    handle: "@sasanium",
    handleUrl: "https://instagram.com/sasanium",
    unifiedLabel: "TÜM PLATFORMLARDA TEK KULLANICI ADI",
    socials: [
      { label: "Instagram", href: "https://instagram.com/sasanium" },
      { label: "X", href: "https://x.com/sasanium" },
      { label: "LinkedIn", href: "https://linkedin.com/in/sasanium" },
      { label: "Behance", href: "https://behance.net/sasanium" },
    ],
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

export function getSasaniumContent(locale: Locale) {
  return locale === "tr" ? SASANIUM_CONTENT_TR : SASANIUM_CONTENT;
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

export interface AboutPageContent {
    missionTitle: string;
    missionText: string;
    aboutTitle: string;
    aboutText: string;
    whyUsTitle: string;
    whyUsList: string[];
    imageSrc: string;
    imageAlt: string;
    images: { src: string; alt: string }[]; // ✅ burayı ekledik

  }
  
  export const aboutPageContent: AboutPageContent = {
    missionTitle: "MİSYONUMUZ",
    missionText: "Sağlık ve güzellik alanında yenilikçi bakış açımızla, her müşterimizin ihtiyacına özel çözümler sunarak güven ve memnuniyet yaratmak en temel misyonumuzdur. Uzman ekibimiz ve son teknoloji cihazlarımızla; kaliteli, hijyenik ve sürdürülebilir hizmet anlayışını benimseyerek sektörde öncü bir marka olmayı hedefliyoruz.",
    aboutTitle: "HAKKIMIZDA",
    aboutText: "15 yılı aşkın tecrübemizle güzellik ve bakım sektöründe hizmet vermekteyiz. Profesyonel ekibimiz ve müşteri odaklı yaklaşımımızla, her zaman en kaliteli ve en güvenilir çözümleri sunmayı hedefliyoruz. Yenilikçi hizmet anlayışımız ve sürekli gelişime verdiğimiz önem sayesinde, sektörde öncü ve güvenilir bir marka olmanın gururunu yaşıyoruz.",
    whyUsTitle: "Neden Biz?",
    whyUsList: [
      "Uzman ve deneyimli kadro",
      "Son teknoloji cihazlar",
      "Kişiye özel bakım ve danışmanlık",
      "Hijyen ve müşteri memnuniyeti odaklı hizmet",
      "Güler yüzlü ve samimi ortam",
    ],
    imageSrc: "/images/photo.jpg",
    imageAlt: "Hatice Günel Healthy Beauty",
    images: [
    { src: "/images/photo1.jpg", alt: "Ofisimiz" },
    { src: "/images/photo.jpg", alt: "Ekibimiz" },
    { src: "/images/photo2.png", alt: "Çalışma ortamı" },
  ],
  };
  
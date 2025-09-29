export interface AboutSection {
    title?: string;
    description?: string;
    photo: string;
    photoAlt: string;
    bannerImage: string;
    bannerAlt: string;
    bannerTitle: string;
    buttonText: string;
    buttonLink: string;
  }
  
  export interface AboutContent {
    section1: AboutSection;
    section2: AboutSection;
  }
  
  export const aboutContent: AboutContent = {
    section1: {
      title: "BİZ KİMİZ?",
      description: "Mersin’in en donanımlı güzellik merkezi olarak, profesyonel ekibimiz ve son teknoloji uygulamalarımızla güzelliğinize güzellik katıyoruz. Her anınızın değerli olduğunu biliyor ve size özel çözümler sunuyoruz.",
      photo: "/images/photo.jpg",
      photoAlt: "güzellik resim",
      bannerImage: "/images/yazıarka.png",
      bannerAlt: "Yazı arka planı",
      bannerTitle: "MERSİN'İN EN DONANIMLI HİZMET KALİTESİYLE BURADAYIZ.",
      buttonText: "HAKKIMIZDA",
      buttonLink: "/hakkimizda",
    },
    section2: {
      photo: "/images/anasayfa6.jpg",
      photoAlt: "güzellik resim",
      bannerImage: "/images/yazıarka.png",
      bannerAlt: "Yazı arka planı",
      bannerTitle: "GÜZELLİK SALONUMUZDA GEÇİRDİĞİNİZ HER ANIN DEĞERİNİ OPTİMİZE ETMEYE KENDİMİZİ ADADIK.",
      buttonText: "RANDEVU OLUŞTUR",
      buttonLink: "/hakkimizda",
    }
  };
  
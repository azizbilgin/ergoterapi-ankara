export const SITE = {
  name: "Ergoterapist Aslı Değirmenci",
  title: "Ergoterapi Merkezi Ankara | Ergoterapist Aslı Değirmenci",
  description: "Ankara Yenimahalle Ostim’de çocuk ergoterapisi. Duyu bütünleme, okula hazırlık ve aile odaklı destek.",
  url: "https://ergoterapimerkeziankara.com.tr",
  phoneDisplay: "+90 538 853 49 60",
  phoneTel: "+905388534960",
  whatsappUrl: "https://wa.me/905388534960",
  address: "Prestij Plaza, Ostim, 06510 Yenimahalle / Ankara",
  instagram: "https://www.instagram.com/ergoterapistaslidegirmenci/",
} as const;

export const MAP_URL =
  "https://www.google.com/maps/place/Ergoterapist+Aslı+değirmenci/@39.9688684,32.7442009,17z";

/** Walking directions toward Ostim Metro (no unverified meter claim on site copy) */
export const METRO_WALK_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&origin=39.9688684,32.7442009&destination=Ostim+Metro+%C4%B0stasyonu,+Yenimahalle%2FAnkara&travelmode=walking";

export const APPOINTMENT_SERVICES = [
  "Duyu bütünleme",
  "Çocuk ergoterapisi / oyun temelli",
  "Okula hazırlık",
  "DEHB / dikkat desteği",
  "Günlük yaşam / beslenme",
  "Aile danışmanlığı",
  "Diğer / emin değilim",
] as const;

export const SERVICES = [
  "Çocuk ergoterapisi",
  "Duyu bütünleme",
  "Duyusal farkındalık",
  "Hiperaktivite desteği",
  "Yeme ve beslenme güçlükleri",
  "Oyun temelli ergoterapi",
  "Okula hazırlık",
  "DEHB desteği",
  "Otizm spektrumunda destek",
  "DIR Floortime",
  "Günlük yaşam becerileri",
  "İnce motor beceriler",
  "Kaba motor / denge ve koordinasyon",
  "Dikkat ve konsantrasyon desteği",
  "Sosyal iletişim becerileri",
  "Yazı yazma / okul becerileri desteği",
  "Duygu düzenleme desteği",
  "Ebeveyn danışmanlığı / aile eğitimi",
] as const;

/** Homepage grouping — every SERVICES item appears exactly once */
export const SERVICE_CATEGORIES = [
  {
    title: "Duyu ve duyusal gelişim",
    description: "Çocuğun duyusal bilgiyi düzenlemesine ve günlük ortamlara uyumuna odaklanan çalışmalar.",
    image: "/media/room-2.jpg",
    imageAlt: "Duyusal salıncak ve top havuzu bulunan terapi salonu",
    items: ["Duyu bütünleme", "Duyusal farkındalık"] as const,
  },
  {
    title: "Oyun temelli çocuk ergoterapisi",
    description: "Çocuğun ilgisiyle ilerleyen, oyun içinde beceri geliştirmeyi hedefleyen seanslar.",
    image: "/media/room-1.jpg",
    imageAlt: "Tırmanma çerçevesi ve yumuşak oyun alanı",
    items: ["Çocuk ergoterapisi", "Oyun temelli ergoterapi", "DIR Floortime"] as const,
  },
  {
    title: "Dikkat, davranış ve duygu düzenleme",
    description: "Dikkat, hiperaktivite ve duygu düzenleme alanlarında aileyle birlikte yürütülen destek.",
    image: "/media/room-6.jpg",
    imageAlt: "Motor ve dikkat çalışmaları için hazırlanmış klinik alanı",
    items: [
      "Hiperaktivite desteği",
      "DEHB desteği",
      "Dikkat ve konsantrasyon desteği",
      "Duygu düzenleme desteği",
    ] as const,
  },
  {
    title: "Motor beceriler ve okula hazırlık",
    description: "İnce-kaba motor, yazı yazma ve okul becerilerine yönelik planlı çalışmalar.",
    image: "/media/room-4.jpg",
    imageAlt: "Top havuzu ve tırmanma ekipmanları",
    items: [
      "İnce motor beceriler",
      "Kaba motor / denge ve koordinasyon",
      "Okula hazırlık",
      "Yazı yazma / okul becerileri desteği",
    ] as const,
  },
  {
    title: "Günlük yaşam ve beslenme",
    description: "Giyinme, öz bakım ve yeme-beslenme güçlüklerinde çocuğa ve aileye pratik destek.",
    image: "/media/room-5.jpg",
    imageAlt: "Masa ve oyuncak alanı",
    items: ["Günlük yaşam becerileri", "Yeme ve beslenme güçlükleri"] as const,
  },
  {
    title: "İletişim ve aile iş birliği",
    description: "Sosyal iletişim becerileri ve seanslarla ilişkili ebeveyn danışmanlığı.",
    image: "/media/room-8.jpg",
    imageAlt: "Çocuk ergoterapi salonundan görünüm",
    items: [
      "Sosyal iletişim becerileri",
      "Otizm spektrumunda destek",
      "Ebeveyn danışmanlığı / aile eğitimi",
    ] as const,
  },
] as const;

/** Premium homepage hero — do not reuse in PhotoSlider */
export const HERO_IMAGE = {
  src: "/media/hero-premium.jpg",
  alt: "Ankara Ostim’deki ergoterapi salonu: ahşap tırmanma çerçevesi, duyusal salıncaklar ve oyun alanı",
} as const;

export const GALLERY_PHOTOS = [
  { src: "/media/room-1.jpg", alt: "Duyu bütünleme odası: tırmanma çerçevesi, salıncak ve yumuşak oyun alanı" },
  { src: "/media/room-2.jpg", alt: "Kırmızı platform salıncak ve top havuzu bulunan terapi salonu" },
  { src: "/media/room-3.jpg", alt: "Ahşap tırmanma çerçevesi, ip ağı ve renkli minderlerle terapi odası" },
  { src: "/media/room-4.jpg", alt: "Top havuzu, duyusal salıncak ve tırmanma ekipmanları" },
  { src: "/media/room-5.jpg", alt: "İnce motor ve masa çalışmaları için oyuncak alanı" },
  { src: "/media/room-6.jpg", alt: "Motor beceri çalışması için halkalar, koniler ve çeviklik merdiveni" },
  { src: "/media/room-7.jpg", alt: "Ergoterapi klinik odasından bir görünüm" },
  { src: "/media/room-8.jpg", alt: "Çocuk ergoterapi salonundan ek bir görünüm" },
  { src: "/media/room-9.jpg", alt: "Oyun alanı, hoparlör topları ve tırmanma çerçevesi" },
] as const;

/** Homepage slider excludes the hero source photo (room-3 → hero-premium) */
export const HOMEPAGE_SLIDER_PHOTOS = GALLERY_PHOTOS.filter(
  (photo) => photo.src !== "/media/room-3.jpg",
);

export const GALLERY_VIDEOS = [
  {
    src: "/media/tour-1.mp4",
    title: "Klinik turu 1",
    description: "Duyu bütünleme salonu ve oyun alanlarından kısa bir klinik turu.",
    poster: "/media/room-1.jpg",
  },
  {
    src: "/media/tour-2.mp4",
    title: "Klinik turu 2",
    description: "Salıncak, top havuzu ve tırmanma alanlarından ek görüntüler.",
    poster: "/media/room-2.jpg",
  },
] as const;
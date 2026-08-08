export const business = {
  name: "Konfor Oto Lastik",
  legalCity: "Şanlıurfa",
  phoneDisplay: "0533 640 92 63",
  phoneTel: "+905336409263",
  whatsappNumber: "905336409263",
  domain: "https://www.konforotolastik.com",
  description:
    "Şanlıurfa'nın tüm ilçelerine ve otobana 7/24 hizmet veren oto lastik servisi. Sıfır ve çıkma lastik, yerinde lastik tamiri, stepne hizmeti.",
  priceRange: "₺₺",
};

export const phoneHref = `tel:${business.phoneTel}`;
export const whatsappHref = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const defaultWhatsappMessage =
  "Merhaba, lastik hizmeti için bilgi almak istiyorum.";

export type Service = {
  title: string;
  description: string;
  icon: "tire" | "wrench" | "spare" | "highway";
};

export const services: Service[] = [
  {
    title: "Sıfır ve Çıkma Lastik",
    description:
      "Otomobil, SUV, hafif ticari ve ağır vasıta dahil tüm araç tipleri için uygun fiyatlı sıfır ve orijinal çıkma lastik seçenekleri.",
    icon: "tire",
  },
  {
    title: "Yerinde Lastik Tamiri",
    description:
      "Bulunduğunuz yere gelip patlak veya hasarlı lastiğinizi yol kenarında güvenle onarıyoruz. Yolda kalmadan devam edin.",
    icon: "wrench",
  },
  {
    title: "Stepne Yoksa Bile Stepne Hizmeti",
    description:
      "Aracınızda stepne olmasa dahi 7/24 acil stepne temini ve montaj hizmeti sunuyoruz.",
    icon: "spare",
  },
  {
    title: "Otoban Acil Müdahale",
    description:
      "Şanlıurfa çevre otobanında lastik arızası yaşayan sürücülere hızlı, güvenli yol yardımı.",
    icon: "highway",
  },
];

export const districts = [
  "Haliliye",
  "Eyyübiye",
  "Karaköprü",
  "Akçakale",
  "Bozova",
  "Ceylanpınar",
  "Halfeti",
  "Harran",
  "Hilvan",
  "Siverek",
  "Suruç",
  "Viranşehir",
  "Birecik",
];

export const whyUs = [
  {
    title: "7/24 Kesintisiz Hizmet",
    description: "Gece gündüz, hafta sonu demeden her an ulaşabilirsiniz.",
  },
  {
    title: "Tüm İlçelere Ulaşım",
    description: "Şanlıurfa merkez ve 13 ilçenin tamamına yerinde hizmet.",
  },
  {
    title: "Otoban Yol Yardımı",
    description: "Otoyolda kalan sürücülere hızlı müdahale ekibi.",
  },
  {
    title: "Tüm Araç Tipleri",
    description: "Binek, SUV, hafif ticari ve ağır vasıta lastik hizmeti.",
  },
];

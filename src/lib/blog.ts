export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  content: { heading?: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "nora-psikolog-yerine-gecer-mi",
    title: "Nora Psikolog Yerine Geçer mi?",
    description:
      "Nora'nın ne olduğunu ve ne olmadığını açıkça anlatıyoruz: terapi değil, tanı değil, tedavi değil. Kendini anlamana yardımcı olan bir alan.",
    date: "2026-03-02",
    readMinutes: 4,
    content: [
      {
        paragraphs: [
          "Bu soruyu en sık alan sorulardan biri olduğu için en başta ve en açık şekilde cevaplamak istiyoruz: Hayır, Nora bir psikolog değildir ve psikolog yerine geçmez.",
          "Nora; terapi, tanı veya tedavi hizmeti sunmayan kişisel bir iyi oluş uygulamasıdır. Amacı, kendini anlamana küçük bir alan açmaktır; profesyonel bir sağlık hizmetinin yerini almak değildir.",
        ],
      },
      {
        heading: "Nora ne yapar?",
        paragraphs: [
          "Çoğu zaman ne hissettiğimizi bile tam olarak adlandıramayız. Aklımızdan geçenler birbirine girer, hangi düşüncenin hangi duyguyla ilgili olduğunu ayırt etmek zorlaşır.",
          "Nora, anlattıklarını dinler ve bunları senin için toparlar. Tekrar eden duygu ve düşünce kalıplarını fark etmene yardımcı olur. Bu, bir tanı koymak değildir; sadece kendi sözlerini sana biraz daha düzenli bir şekilde geri yansıtmaktır.",
        ],
      },
      {
        heading: "Nora ne yapmaz?",
        paragraphs: [
          "Nora tanı koymaz, tedavi planı oluşturmaz ve psikolojik danışmanlık vermez. Klinik bir değerlendirme yapmaz, ilaç önermez, bir hastalığı olup olmadığına dair yorum yapmaz.",
          "Bir kriz anında ya da acil destek gerektiren durumlarda Nora yeterli değildir. Böyle bir durumda yapılması gereken şey, profesyonel yardım almak ya da 112 Acil Çağrı Merkezi'ni aramaktır.",
        ],
      },
      {
        heading: "Peki ne zaman işe yarar?",
        paragraphs: [
          "Gününü anlatmak, içini dökmek, bir şeyleri kafanda büyütmeden bir kere dile getirmek istediğinde Nora orada olabilir. Terapiye gitmeden önce kendi düşüncelerini netleştirmek isteyenler için de bir ara adım olabilir.",
          "Ama profesyonel desteğe ihtiyaç duyduğunu hissediyorsan, bu ihtiyacı Nora ile geciktirmemen gerekir. Nora bunu sana zaten hatırlatacaktır.",
        ],
      },
    ],
  },
  {
    slug: "her-seyi-tek-basina-tasimak",
    title: "Her Şeyi Tek Başına Taşımaya Çalışmak Neden Yorucu?",
    description:
      "Güçlü görünmeye çalışırken aslında ne kadar yorulduğumuzu fark etmeyebiliriz. Duyguları fark etmenin ve anlatmanın getirdiği hafiflik üzerine.",
    date: "2026-03-09",
    readMinutes: 3,
    content: [
      {
        paragraphs: [
          "Bazı günler hiçbir şey olmamış gibi davranırız. İşler, sorumluluklar, başkalarının beklentileri sırayla üst üste biner; biz de hepsini taşımayı sürdürürüz. Çünkü çoğu zaman durup 'bu beni yoruyor' demeye bile zaman bulamayız.",
        ],
      },
      {
        heading: "Görünmez yük",
        paragraphs: [
          "Bir şeyi taşıdığımızın farkında olmamamız, onun ağırlığını ortadan kaldırmaz. Aksine, fark edilmeyen yük genellikle daha uzun süre sırtımızda kalır.",
          "Güçlü görünmek bazen, ne hissettiğimizi kendimize bile söylemekten kaçınmak anlamına gelir. Oysa bir duyguyu sadece adlandırmak, onu hafifletmenin ilk adımı olabilir.",
        ],
      },
      {
        heading: "Anlatmanın getirdiği hafiflik",
        paragraphs: [
          "İçimizden geçenleri birine -ya da bir şeye- anlattığımızda, genellikle düşüncelerimiz biraz daha düzene girer. Dağınık hissettiren şey, çoğu zaman söylenmemiş olandır.",
          "Bunun için uzun bir analiz yapmaya ya da her şeyi mükemmel kelimelerle ifade etmeye gerek yok. Sadece anlatmaya başlamak bile, taşıdığın şeyin ne olduğunu daha net görmene yardımcı olabilir.",
        ],
      },
      {
        paragraphs: [
          "Her şeyi tek başına taşımak zorunda değilsin. Bazen gereken tek şey, anlattığını dinleyen ve onu senin için toparlayan bir alan bulmaktır.",
        ],
      },
    ],
  },
  {
    slug: "yazmak-zor-geliyorsa-konusmak",
    title: "Yazmak Zor Geliyorsa Konuşmak Neden Daha Kolay Olabilir?",
    description:
      "Uzun uzun yazmak herkese doğal gelmez. Sesli anlatmanın neden daha rahatlatıcı olabileceğine ve Nora'nın bu anlatımı nasıl topladığına bakıyoruz.",
    date: "2026-03-16",
    readMinutes: 3,
    content: [
      {
        paragraphs: [
          "Günlük tutmak birçok kişiye iyi gelir. Ama herkes için aynı şekilde işlemez. Bazılarımız için boş bir sayfa, doldurulması gereken bir ödev gibi hissettirir; tam da rahatlamak istediğimiz anda ekstra bir çabaya dönüşür.",
        ],
      },
      {
        heading: "Yazmak neden bazen zorlaşır?",
        paragraphs: [
          "Yazarken düşüncelerimizi cümlelere dökmemiz, sıralamamız ve düzenlememiz gerekir. Bu, zaten dağınık hissettiğimiz bir anda fazladan bir efor ister.",
          "Sonuç olarak çoğu insan yazmaya başlamadan vazgeçer ya da yazdığı şeyi beğenmeyip siler. Anlatmak istediği şey, kelimelere dönüşmeden kaybolur.",
        ],
      },
      {
        heading: "Konuşmak neden daha doğal hissettirir?",
        paragraphs: [
          "Konuşmak, günlük hayatta zaten yaptığımız bir şey. Bir arkadaşına anlatırken nasıl cümle kuracağını düşünmezsin; düşünce aktıkça kelimeler de gelir.",
          "Sesli anlatmak, aynı doğallığı kendi başına yapabilmene izin verir. Doğru kelimeyi bulma kaygısı olmadan, sadece o an ne hissettiğini ya da ne düşündüğünü dile getirebilirsin.",
        ],
      },
      {
        heading: "Nora bu noktada ne yapar?",
        paragraphs: [
          "İnsan yazmak istemez, anlatmak ister. Nora'nın amacı da budur: sen konuş, anlat; Nora dinler ve anlattıklarını senin için toparlar.",
          "Düzgün cümleler kurma, bir sıra takip etme ya da net olma zorunluluğun yok. Aklından geçeni olduğu gibi anlatman yeterli.",
        ],
      },
    ],
  },
  {
    slug: "kendini-anlamak-ne-demek",
    title: "Kendini Anlamak Ne Demek?",
    description:
      "Kendini anlamak büyük bir kavram gibi görünse de aslında küçük fark edişlerle başlar. Neyin seni yorduğunu ve hangi düşüncelerin tekrar ettiğini görmek üzerine.",
    date: "2026-03-23",
    readMinutes: 4,
    content: [
      {
        paragraphs: [
          "'Kendini anla' demek kolay, yapmak zor gelebilir. Çünkü bu cümle bazen çok büyük, ulaşılması güç bir hedef gibi hissettirir. Oysa kendini anlamak, genelde küçük ve sıradan fark edişlerle başlar.",
        ],
      },
      {
        heading: "Tekrar eden şeyleri fark etmek",
        paragraphs: [
          "Bazı düşünceler ya da duygular hayatımızda tekrar tekrar belirir. Aynı konuda aynı şekilde yorulmak, aynı durumlarda aynı tepkiyi vermek gibi.",
          "Bu tekrarları fark etmek, kendini anlamanın önemli bir parçasıdır. Çünkü bir şeyin tekrar ettiğini görmek, onunla ilgili bir şey yapabileceğini de fark etmeni sağlar.",
        ],
      },
      {
        heading: "Neyin seni yorduğunu görmek",
        paragraphs: [
          "Bazen yorgunluğumuzun kaynağını net olarak bilmeyiz. Genel bir 'yorgunum' hissi vardır ama bunun hangi düşünce, durum ya da ilişkiden geldiğini ayırt edemeyiz.",
          "Anlattıkça, zamanla hangi konuların seni daha çok yorduğunu, hangi durumların seni rahatlattığını daha net görebilirsin. Bu, büyük bir analiz değil; küçük bir farkındalık birikimidir.",
        ],
      },
      {
        heading: "Nora bu süreçte nasıl yardımcı olur?",
        paragraphs: [
          "Nora, anlattıklarını toplar ve zaman içinde tekrar eden duygu ve düşünce örüntülerini sana yansıtır. Böylece kendini anlamak, tek seferlik bir çaba değil, küçük adımlarla ilerleyen bir süreç haline gelir.",
          "Unutma: kendini anlamaya başlamak için her şeyi bir kerede çözmen gerekmiyor. Tek gereken, anlatmaya başlamak.",
        ],
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getLatestPosts(count: number): BlogPost[] {
  return getAllPosts().slice(0, count);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

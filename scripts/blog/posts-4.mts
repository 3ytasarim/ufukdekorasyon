import type { SeedPost } from "./types.mts";

// 2026-12-30 yazıları: rakip analizinde boş kalan konular. Kapaklar public/images/blog/<slug>.webp (depoda).
export const posts4: SeedPost[] = [
  {
    slug: "tuzla-ev-tadilati-dekorasyon-rehberi",
    title: "Tuzla'da Ev Tadilatı ve Dekorasyon: Mahalleye ve Bina Yaşına Göre Rehber",
    excerpt: "Tuzla'daki binaların yarısı 2000 sonrası, yarısı daha eski. Hangi evde işe nereden başlanır, hangi iş öne alınır, bina verileriyle mahalle mahalle anlattık.",
    category: "tadilat-rehberi",
    cover: "tuzla-ev-tadilati-dekorasyon-rehberi",
    coverAlt: "Balkonu şehir manzaralı, güneş alan bir apartman dairesinin salonu",
    tags: ["Tuzla", "Tadilat", "Dekorasyon", "Rehber"],
    seoTitle: "Tuzla Ev Tadilatı ve Dekorasyon Rehberi | UFUK",
    seoDescription: "Tuzla'da ev tadilatı ve dekorasyona nereden başlanır? Aydınlı, Postane, Şifa ve Orhanlı için bina yaşına göre iş sırası, alçıpan ve boya önerileri.",
    focusKeyword: "tuzla ev tadilatı",
    keywords: ["tuzla ev tadilatı", "tuzla tadilat", "tuzla ev dekorasyon", "tuzla daire tadilatı", "aydınlı tadilat"],
    related: ["anahtar-teslim-tadilat", "alcipan-asma-tavan", "alci-siva-ve-boya"],
    daysAgo: 0,
    body: `
<p><strong>Tuzla'da ev tadilatına</strong> nereden başlanacağını en çok binanın yaşı belirler. 2000 sonrası yapılan bir sitede işler çoğunlukla tavan, duvar ve boyada kalır. Daha eski bir apartmanda ise önce tesisat ve sıva kontrol edilir, dekorasyon sonra gelir.</p>

<h2>Tuzla'daki binalar kaç yaşında?</h2>
<p>İstanbul Büyükşehir Belediyesi'nin 2017 tarihli mahalle bazlı bina verisine göre Tuzla'nın 17 mahallesinde yaklaşık 28.300 bina var. Bunların %51'i 2000 sonrasında, %39'u 1980–2000 arasında, %10'u 1980 öncesinde yapılmış. Binaların %82'si en fazla dört katlı.</p>
<table>
<thead><tr><th>Mahalle</th><th>Veride öne çıkan</th><th>Evde önce bakılacak yer</th></tr></thead>
<tbody>
<tr><td><a href="/hizmet-bolgeleri/tuzla/aydinli">Aydınlı</a></td><td>Tuzla'nın en çok binası olan mahallesi, eski ve yeni karışık</td><td>Binanın yapım yılı, tesisatın yenilenip yenilenmediği</td></tr>
<tr><td><a href="/hizmet-bolgeleri/tuzla/postane">Postane</a></td><td>Binaların yaklaşık %21'i 1980 öncesi</td><td>Sıva, elektrik hattı, rutubet izi</td></tr>
<tr><td><a href="/hizmet-bolgeleri/tuzla/sifa">Şifa</a></td><td>Binaların yaklaşık %65'i 1980–2000 arası</td><td>Su tesisatı, tavan düzgünlüğü, pencere kenarları</td></tr>
<tr><td><a href="/hizmet-bolgeleri/tuzla/orhanli">Orhanlı</a> ve <a href="/hizmet-bolgeleri/tuzla/tepeoren">Tepeören</a></td><td>Binaların yaklaşık %90'ı 2000 sonrası</td><td>Aydınlatma planı, duvar ve tavan dekorasyonu</td></tr>
</tbody>
</table>
<p>Kaynak: <a href="https://data.ibb.gov.tr/dataset/mahalle-bazli-bina-analiz-verisi">İBB Açık Veri Portalı, 2017 Yılı Mahalle Bazlı Bina Sayıları</a>. Veri mahallenin genelini gösterir. Sizin binanız için yapı ruhsatındaki yıla bakın.</p>

<h2>2000 sonrası bir sitede oturuyorsanız</h2>
<p>Bu dairelerde duvarlar genellikle kullanılabilir durumdadır. Kırım yapmadan görünümü değiştirmek mümkündür:</p>
<ul>
<li><strong>Salon tavanı:</strong> Ortayı olduğu yükseklikte bırakıp yalnız çevreye kademe yapmak, tavanı alçaltmadan gizli ışığa yer açar. Örnekler için <a href="/blog/asma-tavan-modelleri">asma tavan modelleri</a> yazımıza bakabilirsiniz.</li>
<li><strong>TV duvarı:</strong> Kabloları duvar içine almak ve niş açmak için <a href="/hizmetler/alcipan-tv-unitesi">alçıpan TV ünitesi</a> en az kırım isteyen yoldur.</li>
<li><strong>Tek vurgu duvarı:</strong> Bütün odayı kaplamak yerine bir duvara <a href="/hizmetler/duvar-citalama">çıtalama</a> yapmak hem bütçeyi hem odayı rahatlatır.</li>
</ul>

<h2>1980–2000 arası bir apartmandaysanız</h2>
<p>Bu yaştaki dairelerde boyanın altında ne olduğunu bilmeden dekorasyona geçmek pahalıya gelebilir. Şu sırayı öneririz:</p>
<ol>
<li>Su ve elektrik tesisatını ilgili ustaya kontrol ettirin.</li>
<li>Kabaran veya elle vurunca boş ses veren sıvayı söktürün.</li>
<li>Duvar ve tavan düzgünlüğüne göre alçı sıva ya da alçıpan kararı verin.</li>
<li>Kablo hatları bittikten sonra asma tavan ve bölme duvarı kapatın.</li>
<li>Saten alçı, astar ve boyayı en sona bırakın.</li>
</ol>
<p>Alçı sıva ile saten alçının farkını <a href="/blog/alci-siva-saten-alci-farki">ayrı bir yazıda</a> anlattık.</p>

<h2>Denize yakın evlerde nem konusu</h2>
<p>Sahile yakın evlerde duvardaki lekenin kaynağını boyadan önce bulmak gerekir. Dış cepheden su alan ya da tesisatı kaçıran bir duvarın önüne alçıpan kapatmak sorunu gizler, çözmez. Kaynak giderildikten ve duvar kuruduktan sonra banyo ve mutfakta neme dayanıklı levha kullanılır.</p>

<h2>İş yeri ve ofis tadilatı</h2>
<p>Tuzla'da tersaneler ve organize sanayi bölgeleri nedeniyle idari bina ve ofis işleri de vardır. Burada öncelik görünümden çok kullanımdır: toplantı odasını ayıran ses yalıtımlı bölme duvar, tesisata kolay ulaşılan taşyünü tavan ve mesaiyi durdurmayan bir çalışma takvimi. Ofis tavanları için <a href="/blog/tasyunu-asma-tavan-ofis">taşyünü asma tavan</a> yazısı ayrıntı veriyor.</p>

<h2>Keşiften önce hazırlamanız gerekenler</h2>
<ul>
<li>Binanın yapım yılı ve dairenin yaklaşık metrekaresi</li>
<li>Değişmesini istediğiniz yerlerin birkaç fotoğrafı</li>
<li>Sitenin veya apartmanın tadilat saatleri</li>
<li>Evde oturmaya devam edip etmeyeceğiniz</li>
</ul>
<p>Tuzla'daki hizmetlerimizin tamamı <a href="/hizmet-bolgeleri/tuzla">Tuzla dekorasyon ve alçıpan</a> sayfasında. Eviniz için <a href="/teklif-al">keşif talebi</a> bırakabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Tuzla'da ev tadilatı ne kadar sürer?</h3>
<p>Süre işin kapsamına bağlıdır. Tek odalık tavan ve boya işi birkaç günde bitebilir. Tesisatın yenilendiği komple daire tadilatı haftalar sürer. Kesin takvim keşiften sonra yazılı olarak verilmelidir.</p>
<h3>Eşyalı evde tadilat yapılabilir mi?</h3>
<p>Alçıpan, boya ve duvar kaplama işleri oda oda ilerleyerek eşyalı evde yapılabilir. Tesisat ve zemin değişecekse evin boşaltılması işi hızlandırır.</p>
<h3>Önce tavan mı, boya mı yapılır?</h3>
<p>Önce tavan yapılır. Asma tavanın derz ve zımpara işi toz çıkarır, bu yüzden boya en sona kalır.</p>
`,
  },
  {
    slug: "alcipan-m2-fiyati-nasil-hesaplanir",
    title: "Alçıpan m² Fiyatı Nasıl Hesaplanır? Levha, Profil ve Metraj Örneği",
    excerpt: "Bir odanın duvar ve tavanı için kaç levha gerekir, metrekare fiyatına neler dahildir? İki örnek hesapla ve teklif karşılaştırma tablosuyla anlattık.",
    category: "alcipan",
    cover: "alcipan-m2-fiyati-nasil-hesaplanir",
    coverAlt: "Baretli usta şerit metre ve gönyeyle zeminde ölçü alıyor",
    tags: ["Alçıpan", "Fiyat", "Teklif", "Rehber"],
    seoTitle: "Alçıpan m² Fiyatı Nasıl Hesaplanır? Örnekli | UFUK",
    seoDescription: "Alçıpan m² fiyatı neye göre değişir? Bölme duvar ve tavan için örnek levha hesabı, fire payı ve teklifleri doğru karşılaştırmanın yolu.",
    focusKeyword: "alçıpan m2 fiyatı",
    keywords: ["alçıpan m2 fiyatı", "alçıpan fiyatları", "alçıpan metrekare hesaplama", "alçıpan işçilik fiyatı", "alçıpan levha hesabı"],
    related: ["alcipan-bolme-duvar", "alcipan-asma-tavan", "alcipan-nis-ve-kemer"],
    daysAgo: 0,
    body: `
<p><strong>Alçıpan m² fiyatı</strong>, malzeme ile işçiliğin toplamının uygulama alanına bölünmesiyle bulunur. İki teklif arasındaki fark çoğu zaman ustadan değil, metrekarenin farklı ölçülmesinden ya da bir kalemin kapsam dışında bırakılmasından doğar.</p>
<p>Bu yazıda TL rakamı vermiyoruz. Levha, profil ve işçilik fiyatları yıl içinde birkaç kez değişiyor ve eski bir rakam sizi yanıltır. Bunun yerine her teklifte işinize yarayacak hesabı gösteriyoruz.</p>

<h2>Metrekare fiyatının içinde neler var?</h2>
<table>
<thead><tr><th>Kalem</th><th>Fiyatı ne değiştirir?</th><th>Teklifte sorun</th></tr></thead>
<tbody>
<tr><td>Levha</td><td>Tipi (standart, neme veya yangına dayanıklı) ve kat sayısı</td><td>Tek kat mı, çift kat mı?</td></tr>
<tr><td>Metal karkas</td><td>Profil genişliği ve dikme aralığı</td><td>Dikmeler kaç santimde bir?</td></tr>
<tr><td>Yalıtım</td><td>Taşyünü veya camyünü, kalınlığı</td><td>Dolgu dahil mi?</td></tr>
<tr><td>Derz ve macun</td><td>Boyaya hazır teslim edilip edilmediği</td><td>Zımpara ve saten alçı dahil mi?</td></tr>
<tr><td>İşçilik</td><td>Yükseklik, niş, kademe, kavis, küçük alan</td><td>Gizli ışık kademesi ayrıca mı ölçülüyor?</td></tr>
<tr><td>Diğer</td><td>Nakliye, kata taşıma, moloz, KDV</td><td>Hangileri fiyatın dışında?</td></tr>
</tbody>
</table>

<h2>Örnek 1: 4 metrelik bölme duvar</h2>
<p>Duvar 4 m uzunluğunda, 2,60 m yüksekliğinde ve üzerinde 0,90 × 2,10 m kapı boşluğu olsun. Yaygın levha ölçüsü olan 120 × 250 cm levha 3 m² eder.</p>
<ol>
<li><strong>Brüt alan:</strong> 4 × 2,60 = 10,40 m²</li>
<li><strong>Kapı boşluğu:</strong> 0,90 × 2,10 = 1,89 m²</li>
<li><strong>Net alan:</strong> 10,40 − 1,89 = 8,51 m²</li>
<li><strong>İki yüz:</strong> 8,51 × 2 = 17,02 m²</li>
<li><strong>%10 fire ile:</strong> yaklaşık 18,7 m²</li>
<li><strong>Levha sayısı:</strong> 18,7 ÷ 3 = 6,2, yani 7 levha</li>
</ol>
<p>Her yüze çift kat levha isterseniz aynı duvar için 13 levha gerekir. 60 cm aralıkla 8 dikme, ayrıca kapı kenarı takviyesi hesaplanır. Duvar yüksekliği levha boyunu geçtiği için bu örnekte ek yeri de çıkar. Uygulamadaki sayı kesim planına göre değişebilir.</p>

<h2>Örnek 2: 20 m² salon tavanı</h2>
<p>4 × 5 m düz bir tavanda alan 20 m², %10 fire ile 22 m² olur. Bu da 8 levha demektir. Çevre profili için oda çevresi olan 18 m ölçülür.</p>
<p>Gizli ışık kademesi eklendiğinde yatay alan değişmez, ama kademenin dikey yüzleri, köşe profilleri ve ek işçilik gelir. Bu yüzden kademe bazı tekliflerde <strong>metretül</strong> ile ayrıca yazılır. Hesaba başlamadan önce <a href="/blog/gizli-isikli-asma-tavan-rehberi">gizli ışıklı tavan</a> isteyip istemediğinize karar verin.</p>

<h2>Neden iki teklif birbirini tutmuyor?</h2>
<ul>
<li><strong>Kapı ve pencere düşülmemiş olabilir.</strong> Örnek duvarda bu fark yüzde 18'dir.</li>
<li><strong>Bir teklif duvarı tek yüz, diğeri iki yüz ölçmüş olabilir.</strong> Bölme duvarda fiyatın bitmiş duvar metrekaresi için verildiğini yazdırın.</li>
<li><strong>Boya hazırlığı dışarıda kalmış olabilir.</strong> "Alçıpan montajı" ile "boyaya hazır teslim" aynı iş değildir.</li>
<li><strong>Küçük işin taban ücreti vardır.</strong> Tek bir niş için ustanın yol ve kurulum süresi, metrekareye bölününce yüksek görünür.</li>
</ul>

<h2>Teklifi ucuzlatan ve ucuzlatmayan tercihler</h2>
<p>Kademe sayısını azaltmak, aynı gün içinde birkaç odayı birlikte yaptırmak ve düz hatlı model seçmek maliyeti düşürür. Dikme aralığını açmak, banyoda standart levha kullanmak ya da derz bandından kısmak ise ucuzluk değildir. Çatlak ve sehim olarak geri döner.</p>
<p>Asma tavana özel etkenleri <a href="/blog/asma-tavan-fiyatlarini-belirleyen-etkenler">asma tavan fiyatlarını neler belirler</a> yazısında, duvar sistemini ise <a href="/hizmetler/alcipan-bolme-duvar">alçıpan bölme duvar</a> sayfasında bulabilirsiniz. Ölçünüzü bizim almamızı isterseniz <a href="/teklif-al">keşif talebi bırakın</a>, kalemleri ayrı ayrı yazalım.</p>

<h2>Sık sorulan sorular</h2>
<h3>Bir alçıpan levha kaç metrekaredir?</h3>
<p>120 × 250 cm ölçüsündeki levha 3 m²'dir. Farklı boylarda levhalar da vardır, bu yüzden sipariş vermeden önce ölçüyü kontrol edin.</p>
<h3>Alçıpanda fire payı ne kadar alınır?</h3>
<p>Düz ve dikdörtgen alanlarda yaklaşık %10 yaygın bir başlangıç değeridir. Niş, kavis ve çok köşeli tavanlarda pay artar.</p>
<h3>Malzemeyi ben alsam daha ucuz olur mu?</h3>
<p>Olabilir, ancak eksik veya yanlış malzeme işi durdurur. Kendiniz alacaksanız listeyi ustadan yazılı isteyin ve iade koşulunu satıcıya sorun.</p>
`,
  },
  {
    slug: "anadolu-yakasi-alcipan-ustasi-secimi",
    title: "Anadolu Yakası'nda Alçıpan Ustası Seçerken Sorulacak 10 Soru",
    excerpt: "Alçıpan ustasıyla anlaşmadan önce sorulacak 10 soru, iyi cevabın nasıl olduğu, teklifte bulunması gereken maddeler ve teslimde yapılacak kontroller.",
    category: "alcipan",
    cover: "anadolu-yakasi-alcipan-ustasi-secimi",
    coverAlt: "Merdiven üzerinde tavan montajı yapan usta",
    tags: ["Alçıpan", "Usta Seçimi", "Teklif", "Rehber"],
    seoTitle: "Anadolu Yakası Alçıpan Ustası Seçimi: 10 Soru | UFUK",
    seoDescription: "Anadolu Yakası'nda alçıpan ustası ararken sorulacak 10 soru: karkas aralığı, levha tipi, derz, teklif kapsamı, ödeme planı ve teslim kontrol listesi.",
    focusKeyword: "anadolu yakası alçıpan ustası",
    keywords: ["anadolu yakası alçıpan ustası", "alçıpan ustası", "alçıpancı", "pendik alçıpan ustası", "tuzla alçıpan ustası"],
    related: ["alcipan-asma-tavan", "alcipan-bolme-duvar", "alcipan-tv-unitesi"],
    daysAgo: 0,
    body: `
<p>İyi bir <strong>alçıpan ustasını</strong> fotoğraftan ayırt etmek zordur, çünkü işin kalitesini belirleyen karkas ve derz, boyanın altında kalır. Doğru sorular bu görünmeyen kısmı anlaşmadan önce ortaya çıkarır.</p>

<h2>Anlaşmadan önce sorulacak 10 soru</h2>
<ol>
<li><strong>Yerinde ölçü alacak mısınız?</strong> Fotoğraftan verilen fiyat yalnız ön fikir olabilir. Tavan eğriliği ve tesisat yerinde görülür.</li>
<li><strong>Dikme ve askı aralığı kaç santim olacak?</strong> Net bir sayı duymalısınız. Duvarda 60 cm yaygındır, ağır kaplamada aralık daraltılır.</li>
<li><strong>Hangi levhayı kullanacaksınız?</strong> Banyo ve mutfak için cevap neme dayanıklı levha olmalı. Farkları <a href="/blog/alcipan-levha-cesitleri">alçıpan levha çeşitleri</a> yazısında açıkladık.</li>
<li><strong>TV, avize ve dolap için takviye koyacak mısınız?</strong> Takviye duvar kapanmadan yerleştirilir, sonradan eklemek kırım ister.</li>
<li><strong>Elektrik hatlarını kim, ne zaman çekecek?</strong> Elektrikçi karkastan sonra, levhadan önce gelmelidir.</li>
<li><strong>Derzi kaç katta yapıyorsunuz?</strong> Bant, dolgu ve kuruma süresi anlatılmalı. "Aynı gün boyarız" cevabı uyarı işaretidir.</li>
<li><strong>Teslimde yüzey hangi durumda olacak?</strong> Derzi yapılmış, zımparalanmış ya da boyanmış teslim farklı işlerdir.</li>
<li><strong>Toz ve moloz ne olacak?</strong> Zemin koruması ve molozun kimin tarafından atılacağı yazılmalı.</li>
<li><strong>İş kaç gün sürecek, kaç kişi çalışacak?</strong> Kuruma günleri de takvimde görünmeli.</li>
<li><strong>Sorun çıkarsa ne yapacaksınız?</strong> Derz çatlağı gibi kusurlarda dönüş süresi yazılı olsun.</li>
</ol>

<h2>Yazılı teklifte neler bulunmalı?</h2>
<ul>
<li>Her alanın ölçüsü ve metrekaresi</li>
<li>Levha tipi, kalınlığı ve kat sayısı</li>
<li>Yalıtım, gizli ışık kademesi ve niş gibi ek kalemler</li>
<li>Derz, saten alçı ve boyanın dahil olup olmadığı</li>
<li>Başlangıç günü, teslim günü ve ödeme planı</li>
<li>Fiyata dahil olmayan işlerin listesi</li>
</ul>
<p>Teklifleri aynı kapsamla karşılaştırmak için <a href="/blog/alcipan-m2-fiyati-nasil-hesaplanir">alçıpan m² fiyatı nasıl hesaplanır</a> yazısındaki tabloyu kullanabilirsiniz.</p>

<h2>Dikkat edilmesi gereken işaretler</h2>
<ul>
<li>Keşif yapmadan kesin fiyat verilmesi</li>
<li>Bedelin tamamının baştan istenmesi</li>
<li>Kapsamın yalnız telefonda konuşulup yazılmaması</li>
<li>Taşıyıcı olabilecek bir duvar için "sorun olmaz, kırarız" denmesi</li>
</ul>

<h2>Yakın usta neden işinizi kolaylaştırır?</h2>
<p>Alçıpan işi tek günde bitmez, derz kururken ustanın birkaç kez gelmesi gerekir. Aynı yakada çalışan bir ekip bu gidiş gelişleri daha rahat planlar. Biz Anadolu Yakası'ndaki 14 ilçede çalışıyoruz: <a href="/hizmet-bolgeleri/pendik">Pendik</a>, <a href="/hizmet-bolgeleri/tuzla">Tuzla</a>, <a href="/hizmet-bolgeleri/kartal">Kartal</a>, <a href="/hizmet-bolgeleri/maltepe">Maltepe</a>, <a href="/hizmet-bolgeleri/kadikoy">Kadıköy</a> ve diğerleri <a href="/hizmet-bolgeleri">hizmet bölgeleri</a> sayfasında.</p>

<h2>Teslim alırken 5 dakikalık kontrol</h2>
<ol>
<li>Telefon ışığını duvara yandan tutun. Derz izi ve dalga bu açıda görünür.</li>
<li>Uzun bir mastarı veya düz çıtayı yüzeye dayayın.</li>
<li>Köşelere ve kapı kenarlarına hafifçe bastırın, oynama olmamalı.</li>
<li>Spot ve gizli ışığı yakıp gölge ve boşluk arayın.</li>
<li>LED trafosuna ve vanalara ulaşacak servis kapağını deneyin.</li>
</ol>
<p>Bu kontrolü boyadan önce yapmak düzeltmeyi kolaylaştırır. Bizimle çalışmayı düşünüyorsanız aynı soruları bize de sorun, <a href="/teklif-al">keşif talebinizi buradan</a> iletebilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Alçıpan ustası ile boyacı aynı kişi mi olmalı?</h3>
<p>Şart değildir. Ayrı kişilerse boyacının yüzeyi hangi durumda teslim alacağı önceden yazılmalıdır. Aksi halde zımpara ve saten alçı ortada kalır.</p>
<h3>Kaç ustadan teklif almalıyım?</h3>
<p>Aynı kapsam listesiyle alınmış iki veya üç teklif karşılaştırma için yeterlidir. Kapsamları farklı olan beş teklif ise fikir vermez.</p>
<h3>Küçük bir iş için usta gelir mi?</h3>
<p>Gelir, ancak tek niş veya küçük tamirde yol ve kurulum süresi fiyata yansır. Birkaç küçük işi aynı ziyarette toplamak daha uygundur.</p>
`,
  },
  {
    slug: "ev-tadilati-izin-gerekir-mi",
    title: "Ev Tadilatı İçin İzin Gerekir mi? Ruhsat, Yönetim ve Komşu Onayı",
    excerpt: "Boya, asma tavan ve bölme duvar için ruhsat gerekir mi, duvar yıkmak ne zaman izne tabidir? İmar Kanunu ve Kat Mülkiyeti Kanunu'na göre sade bir özet.",
    category: "tadilat-rehberi",
    cover: "ev-tadilati-izin-gerekir-mi",
    coverAlt: "Duvarları ve kapıları gösteren mimari kat planı çizimi",
    tags: ["Tadilat", "Tadilat İzni", "Daire Yenileme", "Rehber"],
    seoTitle: "Ev Tadilatı İçin İzin Gerekir mi? Ruhsat Rehberi | UFUK",
    seoDescription: "Ev tadilatı için izin gerekir mi? Boya, asma tavan, bölme duvar ve duvar yıkımında ruhsat, apartman yönetimi ve kat maliki onayını özetledik.",
    focusKeyword: "ev tadilatı izin",
    keywords: ["ev tadilatı izin", "tadilat ruhsatı", "tadilat izni nasıl alınır", "duvar yıkmak için izin", "apartmanda tadilat"],
    related: ["anahtar-teslim-tadilat", "alcipan-bolme-duvar", "alci-siva-ve-boya"],
    daysAgo: 0,
    body: `
<p>Boya, sıva, tavan ve döşeme kaplaması gibi taşıyıcı sisteme dokunmayan işler için genel kural olarak <strong>yapı ruhsatı gerekmez</strong>. Kolon, kiriş veya taşıyıcı duvarı etkileyen, dairenin alanını ya da kullanım amacını değiştiren işler ise ruhsata tabidir.</p>
<p>Bu yazı Aralık 2026 itibarıyla genel bilgi verir, hukuki görüş değildir. Yönetmelikler değişebilir ve belediyelerin ek kuralları olabilir. Emin olmadığınız işi başlamadan önce ilçe belediyesinin imar müdürlüğüne sorun.</p>

<h2>Hangi iş için ne gerekir?</h2>
<table>
<thead><tr><th>Yapılacak iş</th><th>Genel durum</th></tr></thead>
<tbody>
<tr><td>Boya, badana, iç sıva, saten alçı</td><td>Ruhsat gerekmez</td></tr>
<tr><td>Asma tavan ve döşeme kaplaması</td><td>Taşıyıcıya dokunmuyorsa ruhsat gerekmez</td></tr>
<tr><td>Hafif bölme duvar</td><td>Kural olarak ruhsat gerekmez, onaylı projeyi değiştiriyorsa belediyeye sorun</td></tr>
<tr><td>Elektrik ve su tesisatı tamiri</td><td>Ruhsat gerekmez, yetkili usta gerekir</td></tr>
<tr><td>Mevcut bir duvarı kaldırmak</td><td>Önce taşıyıcı olmadığı projeden doğrulanmalı</td></tr>
<tr><td>Banyo veya mutfağın yerini değiştirmek</td><td>Basit tadilat sayılmayabilir, belediyeye sorun</td></tr>
<tr><td>Kolon, kiriş, perde duvara müdahale</td><td>Ruhsat ve statik proje olmadan yapılamaz</td></tr>
<tr><td>Dış cephe, ortak alan</td><td>Kat maliklerinin onayı gerekir</td></tr>
</tbody>
</table>

<h2>Kanun ne diyor?</h2>
<p><a href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.3194.htm">3194 sayılı İmar Kanunu'nun</a> 21. maddesi sıva, boya, badana, doğrama, döşeme ve tavan kaplaması, elektrik ve sıhhi tesisat tamiri gibi işleri ruhsat dışında tutar. Ortak koşul, taşıyıcı unsurun etkilenmemesidir.</p>
<p>Taşıyıcı sistemi, inşaat alanını, bağımsız bölüm sayısını veya kullanım amacını değiştiren işler ise yönetmelikte <strong>esaslı tadilat</strong> olarak geçer ve ruhsat ister.</p>

<h2>Apartman yönetimi ve komşular</h2>
<p><a href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.634.htm">Kat Mülkiyeti Kanunu'nun</a> 19. maddesine göre kat maliki kendi dairesinde de ana yapıya zarar verecek değişiklik yapamaz. Ortak yerlerdeki inşaat ve onarımlar ile farklı renkte dış boya için kat maliklerinin beşte dördünün yazılı rızası aranır.</p>
<p>Daire içindeki dekorasyon işlerinde pratikte şunlar istenir:</p>
<ul>
<li>Yönetime işin başlangıç ve bitiş tarihinin bildirilmesi</li>
<li>Site yönetim planındaki çalışma saatlerine uyulması</li>
<li>Asansör ve merdivenin korunması, molozun ortak alanda bekletilmemesi</li>
</ul>

<h2>Bir duvarın taşıyıcı olup olmadığı nasıl anlaşılır?</h2>
<p>Duvara vurup sesinden karar vermek güvenilir değildir. Doğru yol, binanın onaylı statik projesine bakmak ve inşaat mühendisinden görüş almaktır. Projeyi belediyenin imar arşivinden isteyebilirsiniz. Yığma binalarda, yani kolonsuz eski yapılarda, ince görünen duvarlar da yük taşıyor olabilir.</p>
<p>Biz taşıyıcı sisteme müdahale içeren iş yapmıyoruz. Odayı bölmek istiyorsanız <a href="/hizmetler/alcipan-bolme-duvar">alçıpan bölme duvar</a> hafif olduğu ve sökülebildiği için uygun bir seçenektir.</p>

<h2>İşe başlamadan önce kontrol listesi</h2>
<ol>
<li>Yapılacak işleri tek tek yazın ve tabloyla karşılaştırın.</li>
<li>Duvar kalkacaksa projeyi ve mühendis görüşünü alın.</li>
<li>Şüpheli kalemi belediyeye yazılı sorun ve cevabı saklayın.</li>
<li>Yönetime haber verin, çalışma saatlerini öğrenin.</li>
<li>Kiracıysanız mülk sahibinden yazılı onay alın.</li>
<li>İş listesini ve takvimi ustayla yazılı hale getirin.</li>
</ol>
<p>Komple yenilemede işlerin sırasını <a href="/blog/anahtar-teslim-daire-tadilati">anahtar teslim daire tadilatı</a> yazısında anlattık.</p>

<h2>Sık sorulan sorular</h2>
<h3>Asma tavan yaptırmak için belediyeden izin alınır mı?</h3>
<p>Konut içinde taşıyıcıya zarar vermeyen asma tavan için genel kural olarak ruhsat gerekmez. Tescilli eski eserlerde ayrı kurallar geçerlidir.</p>
<h3>Komşum tadilatıma itiraz edebilir mi?</h3>
<p>Ana yapıya veya ortak alana zarar veren işlerde kat malikleri mahkemeye başvurabilir. Daire içi boya ve dekorasyonda sorun genellikle gürültü ve çalışma saatinden çıkar.</p>
<h3>Tadilat hangi saatlerde yapılabilir?</h3>
<p>Saatler belediyeye ve sitenin yönetim planına göre değişir. Başlamadan önce ikisini de sorun.</p>
`,
  },
  {
    slug: "sifir-daire-dekorasyonu",
    title: "Sıfır Daire Dekorasyonu: Taşınmadan Önce Yapılacak İşler ve Sırası",
    excerpt: "Yeni teslim aldığınız dairede hangi işler eşya girmeden yapılmalı, hangileri bekleyebilir? Tavan, TV duvarı, priz ve boya için sıralı plan.",
    category: "duvar-dekorasyonu",
    cover: "sifir-daire-dekorasyonu",
    coverAlt: "Beyaz duvarlı, parke zeminli boş yeni daire salonu",
    tags: ["Dekorasyon", "Daire Yenileme", "Salon", "Duvar Dekorasyonu"],
    seoTitle: "Sıfır Daire Dekorasyonu: Taşınmadan Yapılacaklar | UFUK",
    seoDescription: "Sıfır daire dekorasyonu için taşınmadan önce yapılacak işler: tavan, gizli ışık, TV duvarı, priz planı, çıtalama ve boya. Sıralı plan ve kontrol listesi.",
    focusKeyword: "sıfır daire dekorasyonu",
    keywords: ["sıfır daire dekorasyonu", "yeni daire dekorasyonu", "yeni ev dekorasyon fikirleri", "sıfır daire tadilatı", "taşınmadan önce yapılacaklar"],
    related: ["led-gizli-isik-tavan", "alcipan-tv-unitesi", "duvar-citalama"],
    daysAgo: 0,
    body: `
<p><strong>Sıfır daire dekorasyonunda</strong> en doğru zaman, anahtarı aldığınız gün ile eşyanın geldiği gün arasıdır. Toz çıkaran ve kablo isteyen işleri bu aralıkta bitirirseniz, sonradan ev içinde kırım yapmanız gerekmez.</p>

<h2>Önce teslim kontrolü, sonra dekorasyon</h2>
<p>Dairede müteahhidin gidereceği bir kusur varsa üzerini kapatmadan önce bildirin. Asma tavan veya duvar kaplaması yapıldıktan sonra alttaki su izini ya da çatlağı göstermek zorlaşır.</p>
<ul>
<li>Duvar ve tavan birleşimlerinde çatlak, tavanda su izi var mı?</li>
<li>Bütün prizler ve anahtarlar çalışıyor mu?</li>
<li>Kapı ve pencereler rahat açılıp kapanıyor mu?</li>
<li>Musluk ve giderlerde kaçak var mı?</li>
</ul>
<p>Gördüklerinizi fotoğraflayın ve yazılı iletin. Yapacağınız işlerin garanti kapsamını etkileyip etkilemediğini de satıcıya sorun.</p>

<h2>Eşya girmeden yapılması gerekenler</h2>
<table>
<thead><tr><th>Sıra</th><th>İş</th><th>Neden önce?</th></tr></thead>
<tbody>
<tr><td>1</td><td>Mobilya yerleşimini kâğıda dökmek</td><td>Priz, TV ve ışık yeri buna göre belirlenir</td></tr>
<tr><td>2</td><td>Ek elektrik ve internet hattı</td><td>Duvar kanalı açmak toz çıkarır</td></tr>
<tr><td>3</td><td>Asma tavan ve TV duvarı karkası</td><td>Kablolar karkasın içinden geçer</td></tr>
<tr><td>4</td><td>Derz, zımpara, saten alçı</td><td>En tozlu aşamadır</td></tr>
<tr><td>5</td><td>Çıta ve duvar paneli</td><td>Boyanacak çıta, son kat boyadan önce takılır</td></tr>
<tr><td>6</td><td>Boya ve armatür montajı</td><td>Yüzey bittikten sonra yapılır</td></tr>
</tbody>
</table>
<p>Parkeniz döşeliyse zemini baştan kalın örtüyle kapatın. Bant izi kalmaması için bandı parkeye değil süpürgeliğe yapıştırın.</p>

<h2>Az işle çok şey değiştiren üç uygulama</h2>
<h3>1. Salonda çevre kademe ve gizli ışık</h3>
<p>Yeni dairelerde salonun ortasında çoğu zaman tek bir ampul çıkışı bulunur. Çevreye yapılan dar bir kademe hem dolaylı ışık verir hem perde rayını gizler. Işık rengini seçerken <a href="/blog/gizli-isikli-asma-tavan-rehberi">gizli ışıklı tavan rehberine</a> bakın.</p>
<h3>2. Kablosuz görünen TV duvarı</h3>
<p>TV'nin ölçüsünü ve duvardaki yerini baştan belirleyin. Alçıpan ünitede priz ve HDMI hattı TV'nin arkasına alınır, cihazlar için niş bırakılır. Ölçüler için <a href="/blog/alcipan-tv-unitesi-modelleri">TV ünitesi modelleri</a> yazısı yol gösterir.</p>
<h3>3. Girişte veya yatak başında çıtalama</h3>
<p>Beyaz ve düz duvarlı yeni bir dairede tek duvara yapılan <a href="/hizmetler/duvar-citalama">duvar çıtalama</a> boş görünümü giderir. Bütün duvarlara uygulandığında küçük odayı kalabalık gösterir.</p>

<h2>Bekleyebilecek işler</h2>
<p>Duvar kâğıdı, raf, perde ve tablo gibi işler taşındıktan sonra da yapılabilir. Evde birkaç hafta yaşamak, ışığın nereden geldiğini ve hangi duvarın boş kaldığını gösterir. Bütçeniz sınırlıysa önce tozlu işleri bitirin, bunları sonraya bırakın.</p>

<h2>Yeni binada küçük çatlak görürseniz</h2>
<p>Yeni yapılarda sıva kururken ince kılcal çatlaklar oluşabilir. Genişleyen, çapraz ilerleyen veya kolon ve kiriş üzerinde görünen çatlak farklıdır. Böyle bir durumda boyayla kapatmayın, inşaat mühendisine gösterin.</p>

<h2>Site kurallarını unutmayın</h2>
<p>Yeni sitelerde tadilat için yönetime form vermek, belirli saatlerde çalışmak ve asansörü örtmek istenebilir. Hangi işlerin belediye iznine girdiğini <a href="/blog/ev-tadilati-izin-gerekir-mi">ev tadilatı için izin gerekir mi</a> yazısında özetledik.</p>
<p>Dairenizin planını ve birkaç fotoğrafını <a href="/teklif-al">keşif formuyla</a> gönderebilirsiniz. İşleri tek ekiple yaptırmak isterseniz <a href="/hizmetler/anahtar-teslim-tadilat">anahtar teslim tadilat</a> sayfasına bakın.</p>

<h2>Sık sorulan sorular</h2>
<h3>Sıfır daireye asma tavan yaptırmak gerekir mi?</h3>
<p>Zorunlu değildir. Gizli ışık, ek spot veya perde rayı gizleme isteğiniz varsa taşınmadan yaptırmak en rahat zamandır. Tavanınız alçaksa yalnız çevre kademe düşünülebilir.</p>
<h3>Yeni daire hemen boyanır mı?</h3>
<p>Duvar kuruysa boyanabilir. Nemli sıva üzerine boya kabarabilir, bu yüzden önce kuruluk kontrol edilmelidir.</p>
<h3>Dekorasyon için taşınmayı ne kadar ertelemeliyim?</h3>
<p>Salon tavanı, TV duvarı ve boya için kuruma günleriyle birlikte bir iki haftalık pay bırakmak rahat olur. Kesin süre dairenin büyüklüğüne ve seçilen işlere göre keşifte belirlenir.</p>
`,
  },
  {
    slug: "alcipan-levha-cesitleri",
    title: "Alçıpan Levha Çeşitleri: Hangi Odada Hangisi Kullanılır?",
    excerpt: "Standart, neme dayanıklı, yangına dayanıklı ve darbeye dayanıklı alçıpan levhaların farkı, arkasındaki harfler ve oda oda doğru seçim tablosu.",
    category: "alcipan",
    cover: "alcipan-levha-cesitleri",
    coverAlt: "Duvar ve tavanı alçıpan levhayla kaplanmış, derzleri macunlanmış geniş mekân",
    tags: ["Alçıpan", "Malzeme", "Nem", "Rehber"],
    seoTitle: "Alçıpan Levha Çeşitleri: Hangi Odada Hangisi? | UFUK",
    seoDescription: "Alçıpan levha çeşitleri: standart, neme, yangına ve darbeye dayanıklı levhaların farkı, EN 520 tip harfleri ve oda oda hangi levhanın seçileceği.",
    focusKeyword: "alçıpan levha çeşitleri",
    keywords: ["alçıpan levha çeşitleri", "yeşil alçıpan", "kırmızı alçıpan", "neme dayanıklı alçıpan", "alçıpan ölçüleri"],
    related: ["alcipan-bolme-duvar", "alcipan-asma-tavan", "alcipan-nis-ve-kemer"],
    daysAgo: 0,
    body: `
<p><strong>Alçıpan levha çeşitleri</strong> dört ana ihtiyaca göre ayrılır: kuru odalar için standart, banyo ve mutfak için neme dayanıklı, yangın dayanımı istenen yerler için yangına dayanıklı ve çok kullanılan alanlar için darbeye dayanıklı levha. Renk ipucu verir, ama kesin bilgi levhanın üzerindeki tip harfidir.</p>

<h2>Levha tipleri ve harfleri</h2>
<p>Alçı levhalar Avrupa'da EN 520 standardına göre harflerle sınıflandırılır. Aynı levhada birden fazla harf bulunabilir.</p>
<table>
<thead><tr><th>Tip</th><th>Özelliği</th><th>Yaygın renk</th><th>Nerede kullanılır?</th></tr></thead>
<tbody>
<tr><td>A</td><td>Standart levha</td><td>Beyaz veya krem</td><td>Salon, yatak odası, koridor</td></tr>
<tr><td>H</td><td>Su emmesi azaltılmış</td><td>Yeşil</td><td>Banyo, mutfak, çamaşır odası</td></tr>
<tr><td>F</td><td>Yüksek sıcaklıkta bütünlüğünü daha uzun korur</td><td>Kırmızı veya pembe</td><td>Kaçış yolu, kazan dairesi, projede istenen duvarlar</td></tr>
<tr><td>HF</td><td>Nem ve yangın özelliği birlikte</td><td>Üreticiye göre değişir</td><td>Yangın dayanımı istenen nemli alanlar</td></tr>
<tr><td>R</td><td>Dayanımı artırılmış</td><td>Üreticiye göre değişir</td><td>Koridor, okul, ofis</td></tr>
</tbody>
</table>
<p>Renkler üreticiden üreticiye değişebilir. Satın alırken faturadaki ve levhanın arkasındaki tip bilgisine bakın.</p>

<h2>Oda oda seçim</h2>
<ul>
<li><strong>Salon ve yatak odası:</strong> Standart levha yeterlidir. Ses için levhayı değiştirmek yerine çift kat levha ve duvar içi taşyünü düşünün.</li>
<li><strong>Banyo tavanı:</strong> Neme dayanıklı levha kullanılır. Havalandırma yoksa levha tek başına küfü önlemez.</li>
<li><strong>Duş çevresi:</strong> Neme dayanıklı levha su geçirmez değildir. Suyun doğrudan geldiği yerde ayrıca su yalıtımı ve seramik gerekir.</li>
<li><strong>Mutfak:</strong> Tezgâh ve bulaşık makinesi çevresinde neme dayanıklı levha seçin. Üst dolap asılacaksa karkasa takviye koydurun.</li>
<li><strong>Ofis ve iş yeri:</strong> Yangın dayanımı isteniyorsa levhayı projede yazan sisteme göre seçin.</li>
</ul>
<p>Islak alanların ayrıntısı <a href="/blog/banyo-mutfak-asma-tavan">banyo ve mutfakta asma tavan</a> yazısında.</p>

<h2>Kalınlık ve ölçü</h2>
<p>Konut işlerinde en çok 12,5 mm kalınlık kullanılır. 9,5 mm gibi ince levhalar kavisli yüzeylerde, 15 mm ve üzeri levhalar dayanım ya da yangın performansı istenen sistemlerde tercih edilir. Yaygın levha 120 × 250 cm ölçüsündedir. <a href="https://knauf.com/tr-TR/p/urun/regular-plus-alcipan-r-12-5-mm-29587_0253">Knauf'un 12,5 mm standart levhası</a> bu ölçüde yaklaşık 27,6 kg gelir, yani tavana tek kişiyle takılacak bir parça değildir.</p>

<h2>En sık yapılan üç hata</h2>
<ol>
<li><strong>Neme dayanıklı levhayı su geçirmez sanmak.</strong> Levha nemli havaya dayanır, sürekli ıslanmaya dayanmaz.</li>
<li><strong>Yangın dayanımını yalnız levhadan beklemek.</strong> Dayanım süresi levha, karkas, dolgu ve derzin birlikte test edildiği sisteme aittir.</li>
<li><strong>Su alan duvarı levhayla kapatmak.</strong> Kaçak giderilmeden kapatılan duvarda leke geri gelir.</li>
</ol>

<h2>Alçıpan mı, alçı sıva mı?</h2>
<p>Duvar düzgünse ve yalnız boya hazırlığı gerekiyorsa sıva ve saten alçı daha az yer kaplar. Kablo gizlenecek, yalıtım eklenecek ya da yeni bir bölme yapılacaksa alçıpan daha uygundur. Karar için <a href="/hizmetler/alci-siva-ve-boya">alçı sıva ve boya</a> ile <a href="/hizmetler/alcipan-bolme-duvar">alçıpan bölme duvar</a> sayfalarını karşılaştırabilirsiniz.</p>
<p>Kaç levha gerektiğini merak ediyorsanız <a href="/blog/alcipan-m2-fiyati-nasil-hesaplanir">örnekli alçıpan hesabına</a> bakın. Seçimi yerinde yapmamızı isterseniz <a href="/teklif-al">keşif talebi</a> bırakabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Yeşil alçıpan ile beyaz alçıpan arasındaki fark nedir?</h3>
<p>Yeşil levhanın su emmesi azaltılmıştır ve nemli odalar için üretilir. Beyaz levha kuru odalar içindir. İkisi de boyanabilir ve aynı karkasa takılır.</p>
<h3>Bütün evde yeşil alçıpan kullanmak gerekir mi?</h3>
<p>Gerekmez. Kuru odalarda ek fayda sağlamaz, yalnız maliyeti artırır.</p>
<h3>Alçıpan levhanın üzerine seramik yapıştırılır mı?</h3>
<p>Evet, doğru karkas aralığı, uygun levha ve uygun yapıştırıcıyla yapılabilir. Islak alanda seramikten önce su yalıtımı uygulanmalıdır.</p>
`,
  },
];

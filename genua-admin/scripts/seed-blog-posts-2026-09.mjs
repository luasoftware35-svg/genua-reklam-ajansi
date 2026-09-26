import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const env = Object.fromEntries(
  readFileSync(resolve(__dirname, '../.env.local'), 'utf8')
    .split('\n')
    .filter((line) => line.includes('=') && !line.trim().startsWith('#'))
    .map((line) => {
      const index = line.indexOf('=');
      return [line.slice(0, index), line.slice(index + 1)];
    }),
);

const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY ?? env.SUPABASE_SECRET_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const cover = (file) => `varlıklar/resimler/blog/${file}`;

const posts = [
  {
    slug: 'instagram-tiktok-80ler-90lar-akimi',
    title: "Instagram ve TikTok'ta viral olan 80'ler / 90'lar akımı nedir, nasıl yapılır?",
    excerpt:
      'Kullanıcılar güncel fotoğraflarını yapay zekâyla retro stüdyo portresine çeviriyor. Akımın nasıl çalıştığı ve markaların nasıl değerlendirebileceği.',
    content: `<p>Son birkaç gündür Instagram ve TikTok'ta akıllarda tek bir soru var: “80'lerde ya da 90'larda yaşasaydım nasıl görünürdüm?” Bu soru, sosyal medyada hızla yayılan yeni bir yapay zekâ trendinin fitilini ateşledi. Kullanıcılar güncel fotoğraflarını yükleyip saniyeler içinde kendilerini retro bir stüdyo fotoğrafına dönüştürüyor. Peki bu akım tam olarak nedir ve markanız için neden önemli olabilir?</p>
<h2>80'ler ve 90'lar akımı nedir?</h2>
<p>Bu trend, klasik bir Instagram filtresinden çok daha fazlasını sunuyor. Basit bir renk veya sepya efekti eklemek yerine, yapay zekâ orijinal fotoğrafı referans alarak görseli baştan oluşturuyor. Sistem kişinin yüz hatlarını koruyor; ancak saç modelini, kıyafetleri, stüdyo ışıklarını ve arka planı dönemin estetiğine göre yeniden tasarlıyor.</p>
<p>Ortaya çıkan görsellerde öne çıkan unsurlar şunlar:</p>
<ul>
<li>Kabarık, jöleli saç modelleri</li>
<li>Vatkalı ceketler ve dönemin kıyafetleri</li>
<li>Retro stüdyo dekorları ve neon tabelalar</li>
<li>Analog fotoğraf dokusu ve film grain efekti</li>
<li>Dönemin arabaları ve aksesuarları</li>
</ul>
<p>Trend yalnızca bireysel portrelerle sınırlı kalmıyor; çiftler ve aileler de aynı yöntemle kendi nostaljik fotoğraflarını oluşturuyor.</p>
<h2>Nasıl yapılır? Adım adım rehber</h2>
<ol>
<li><strong>Net bir fotoğraf seçin.</strong> Yüzünüzün rahat görüldüğü, iyi ışıklı bir fotoğraf en iyi sonucu verir.</li>
<li><strong>Bir yapay zekâ görsel aracına yükleyin.</strong> ChatGPT, Gemini gibi araçlar veya EPİK gibi mobil uygulamalar bu iş için kullanılabiliyor.</li>
<li><strong>Dönemi ve detayları belirten bir prompt yazın.</strong> Örneğin: “Bu fotoğraftaki yüzü koruyarak beni 1985 yılında bir stüdyoda çekilmiş gibi yeniden oluştur. Döneme uygun saç modeli, kıyafet, stüdyo ışığı ve analog fotoğraf dokusu kullan.”</li>
<li><strong>Sonucu kontrol edin.</strong> İstediğiniz gibi çıkmadıysa promptu detaylandırıp (kıyafet rengi, saç şekli, arka plan) tekrar deneyin.</li>
<li><strong>Paylaşın.</strong> Oluşan görseli Instagram gönderisi, hikâye veya Reels olarak paylaşabilirsiniz.</li>
</ol>
<p>Çift ve aile fotoğrafları için de aynı mantık geçerli; promptta kişi sayısını ve yılı değiştirmeniz yeterli.</p>
<h2>Markalar bu trendi nasıl değerlendirebilir?</h2>
<p>Genua olarak bu tarz akımları yalnızca “eğlenceli bir içerik” olarak değil, etkileşim fırsatı olarak da değerlendiriyoruz:</p>
<ul>
<li><strong>Kullanıcı katılımlı kampanyalar:</strong> Takipçilerden kendi 80'ler/90'lar fotoğraflarını paylaşmalarını isteyip marka hesabında öne çıkarmak organik etkileşimi artırabilir.</li>
<li><strong>Ekip tanıtımı içerikleri:</strong> Şirket ekibinin retro versiyonlarını paylaşmak, markaya samimi ve eğlenceli bir yüz kazandırabilir.</li>
<li><strong>Sektöre özel uyarlama:</strong> Örneğin bir kuaför veya kıyafet markası, “biz de sizi 80'lere ışınlıyoruz” temalı bir kampanya kurgulayabilir.</li>
</ul>
<p>Trend akımlarını zamanında yakalamak, markaların sosyal medyada güncel ve yakın görünmesini sağlıyor. Doğru zamanda doğru formatla değerlendirmek, dijital pazarlama stratejisinin parçası.</p>
<p><em>Bu içerik Genua Digital Media tarafından hazırlanmıştır.</em></p>
<p><a href="sosyal-medya.html">Sosyal medya yönetimi</a> veya <a href="teklif-al.html">kampanya teklifi</a> için ekibimize yazabilirsiniz.</p>`,
    category: 'Sosyal Medya',
    cover_image_url: cover('sosyal-medya-raporu.jpg'),
    author_name: 'Genua Ekibi',
    read_time_minutes: 5,
    meta_title: "80'ler / 90'lar Instagram TikTok Akımı | Genua Blog",
    meta_description:
      "Instagram ve TikTok'ta viral olan 80'ler / 90'lar yapay zekâ akımı nedir, nasıl yapılır ve markalar nasıl kullanır?",
    tags: ['Instagram', 'TikTok', 'yapay zekâ', 'sosyal medya trendi', '80ler 90lar'],
    status: 'published',
    published_at: '2026-09-26T09:00:00+03:00',
    display_order: -10,
    is_featured: true,
  },
  {
    slug: 'instagram-carousel-formati-2026',
    title: 'Instagram carousel formatı 2026: 4:5 mi, yeni 3:4 mü?',
    excerpt:
      'Carousel artık 20 slayda kadar çıkıyor; 1080×1350 hâlâ güvenli varsayılan, 1080×1440 ise profil gridine oturuyor. Ajansların net ölçü rehberi.',
    content: `<p>2026'da Instagram gönderi ölçüleri tek bir “doğru boyuta” indirgenemez. Feed, profil grid'i ve carousel aynı kareyi farklı kırpıyor. Ajanslar için kritik karar şu: carousel'i <strong>4:5 (1080 × 1350)</strong> mü yoksa yeni <strong>3:4 (1080 × 1440)</strong> mü tasarlayacaksınız?</p>
<h2>2026'da geçerli ölçüler</h2>
<ul>
<li><strong>4:5 portre:</strong> 1080 × 1350 px — Instagram yükleyicisinin önerdiği varsayılan. Feed'de uzun geçmişi var; Meta reklam yerleşimleriyle de uyumlu.</li>
<li><strong>3:4 uzun portre:</strong> 1080 × 1440 px — 2026'da eklenen üçüncü dikey seçenek. Profil grid'i de 3:4 kırptığı için kapak slaytı grid'de kesilmez.</li>
<li><strong>1:1 kare:</strong> 1080 × 1080 px — Çoklu platformda yeniden kullanım için güvenli; feed'de dikeyden daha az yer kaplar.</li>
<li><strong>Yatay:</strong> 1080 × 566 px (1.91:1) — Mobilde küçük durur; yalnızca kaynak gerçekten yataysa kullanın.</li>
</ul>
<p>Carousel oranı <strong>ilk slayttan kilitlenir</strong>. 4:5 ile başlayıp kare slayt eklemek, sonraki kareleri kırpar. Tüm slaytları aynı oranda export edin.</p>
<h2>Kaç slayt olmalı?</h2>
<p>Üst sınır 20; pratikte eğitici carousel için 6–10 slayt hâlâ en temiz aralık. İlk slayt tek başına çalışmalı: çoğu izleyici yalnızca kapağı görür. Metin slaytlarını PNG, fotoğrafları sRGB JPG (kalite 85–95) kaydedin; 1080 px'den geniş yüklemek kaliteyi iki kez düşürür.</p>
<h2>Reels mi, carousel mi?</h2>
<p>İki format aynı işi yapmaz. Reels keşif ve yeni kitle; carousel kaydetme, kaydırma süresi ve “referans içerik” üretir. Haftalık dengede 1–2 carousel + 3–4 Reels, hem erişim hem derinlik verir.</p>
<h2>Ajans üretim kuralı</h2>
<p>Şablon kütüphanenizi 1080 × 1350'de tutun. Metin ağırlıklı eğitim veya grid estetiği kritikse o kampanyayı 3:4'e çıkarın. Logo, yüz ve başlığı her kenardan yüzde 10 güvenli alanda bırakın; alttaki kullanıcı adı ve noktalar kapağı yer.</p>
<p><em>Bu içerik Genua Digital tarafından, sosyal medya ve kreatif ekipler için hazırlanmıştır.</em></p>
<p><a href="sosyal-medya.html">Sosyal medya yönetimi</a> ve <a href="icerik-uretimi.html">içerik üretimi</a> için <a href="teklif-al.html">teklif alabilirsiniz</a>.</p>`,
    category: 'Sosyal Medya',
    cover_image_url: cover('sosyal-medya-takvimi.jpg'),
    author_name: 'Genua Ekibi',
    read_time_minutes: 6,
    meta_title: 'Instagram Carousel Formatı 2026: 4:5 ve 3:4 | Genua Blog',
    meta_description:
      '2026 Instagram carousel ölçüleri: 1080×1350 (4:5), yeni 1080×1440 (3:4), 20 slayt kuralı ve ajans üretim notları.',
    tags: ['Instagram', 'carousel', 'sosyal medya', 'içerik formatı', '2026'],
    status: 'published',
    published_at: '2026-09-18T09:00:00+03:00',
    display_order: -9,
    is_featured: false,
  },
  {
    slug: 'instagram-ai-generated-profile-etiketi',
    title: 'Instagram AI profil etiketi: etiketlenmeyen hesapların erişimi kısıtlanacak',
    excerpt:
      'Meta, yapay zekâ kişisi kullanan profillerde “AI-generated profile” etiketini zorunlu hale getiriyor. Etiket yoksa önerilerde görünürlük düşebilir.',
    content: `<p>Instagram, yapay zekâyla oluşturulan kişilerin yer aldığı profilleri daha görünür hale getiriyor. MediaCat'in aktardığı üzere Meta, 31 Ağustos 2026 duyurusuyla daha önce test ettiği “AI creator” etiketini <strong>AI-generated profile</strong> (yapay zekâ tarafından oluşturulmuş profil) olarak yeniden adlandırdı. Etiketi kullanmayan hesapların erişimi, özellikle öneriler sisteminde kısıtlanabilecek.</p>
<h2>Kimler etiketlemek zorunda?</h2>
<p>Profilinde yapay zekâ tarafından üretilmiş bir kişiyi (yüz, karakter, sanal influencer) kullanan hesaplar etiketi açmalı. Etiket eklendikten sonra profilde ve içeriklerde yapay zekâ bilgisi gösterilir. İçeriğin kendisinde ayrı bir yapay zekâ etiketi varsa profil etiketi her gönderinin yanında tekrarlanmayabilir.</p>
<p><strong>Kritik ayrım:</strong> Fotoğraf retüşü, arka plan temizliği veya üretim sürecinde yapay zekâ kullanmak tek başına bu etiketi gerektirmez. Instagram, gerçek insan hesabıyla çalışan ekiplerin her Reels'te “AI profil” damgası almak zorunda olmadığını açıkça belirtiyor.</p>
<h2>Etiket yoksa ne olur?</h2>
<p>Sistem, yapay zekâ kişisi taşıyan ama etiketlenmemiş bir profili tespit ederse hesabı bilgilendirir. Hesap Durumu (Account Status) üzerinden kısıtlama kontrol edilir. Önerilerde gösterilmeyen bir profil, yeni kitleye ulaşamaz; mevcut takipçilere yayın devam edebilir ama keşif motoru kapanır.</p>
<p>Etiketi önceden ve doğru ekleyen profillerin erişiminin bu değişiklikten etkilenmeyeceği belirtiliyor. Eski “AI creator” kullananlar yeni adı görecek; geçerli değilse etiketi kaldırabilecekler.</p>
<h2>Markalar ve ajanslar için not</h2>
<ul>
<li>Sanal influencer veya AI avatar ile yürüyen hesaplarda etiketi yayına almadan önce kontrol edin.</li>
<li>UGC ve ekip yüzü kullanan marka hesaplarına gereksiz etiket basmayın; keşif kaybı yaratmaz, ama kafa karıştırır.</li>
<li>80'ler/90'lar gibi tek seferlik AI portre kampanyaları içerik etiketiyle yönetilir; profil etiketi değildir.</li>
</ul>
<p>Şeffaflık, 2026'da yalnızca influencer #işbirliği satırı değil; profilin “kim” olduğu da algoritma sinyali haline geldi.</p>
<p><em>Bu içerik Genua Digital tarafından, MediaCat ve Meta duyurusu çerçevesinde hazırlanmıştır.</em></p>
<p><a href="sosyal-medya.html">Sosyal medya yönetimi</a> için <a href="teklif-al.html">teklif alabilirsiniz</a>.</p>`,
    category: 'Sosyal Medya',
    cover_image_url: cover('reklam-kreatif.jpg'),
    author_name: 'Genua Ekibi',
    read_time_minutes: 5,
    meta_title: 'Instagram AI-generated Profile Etiketi (2026) | Genua Blog',
    meta_description:
      'Instagram yapay zekâ profil etiketini “AI-generated profile” olarak değiştiriyor. Etiketlenmeyen hesapların önerilerde erişimi kısıtlanabilir.',
    tags: ['Instagram', 'yapay zekâ', 'Meta', 'sosyal medya', 'şeffaflık'],
    status: 'published',
    published_at: '2026-09-20T09:00:00+03:00',
    display_order: -8,
    is_featured: false,
  },
  {
    slug: 'google-pics-canva-rakip-ajanslar',
    title: "Google Pics açıldı: Workspace'te Canva'ya rakip görsel stüdyosu",
    excerpt:
      'Google, I/O 2026’da duyurduğu Pics’i 1 Eylül’de genel kullanıma aldı. Nesne bazlı düzenleme ve metin çevirisi ajans üretimini hızlandırıyor.',
    content: `<p>Google, Workspace kullanıcıları için geliştirdiği yapay zekâ görsel aracı <strong>Google Pics</strong>'i genel kullanıma açtı. MediaCat'in 3 Eylül 2026 haberine göre servis, Mayıs'taki Google I/O 2026'da duyurulmuştu; 1 Eylül itibarıyla belirli planlarda yayında. Hedef, Docs ve Slides içinde profesyonel görsel üretmek ve mevcut görselleri nesne bazında düzenlemek.</p>
<h2>Ajansları ilgilendiren özellikler</h2>
<p>Pics bağımsız uygulama olarak çalışıyor; Docs veya Slides'taki bir görsele tıklayınca düzenleyici açılıyor. Drive üzerindeki dosyaların doğrudan düzenlenmesi ise sonraki haftalarda bekleniyor.</p>
<p><strong>Nano Banana</strong> tabanlı nesne düzenleme, görseldeki tek bir ürünü, arka planı veya rengi geri kalan kompozisyona dokunmadan değiştirmeyi vaat ediyor. Görsel içindeki yazılar da ayrı seçilebiliyor: font, biçim ve dil çevirisi mümkün. Çok ülkeli kampanyada aynı kreatifin metnini yerelleştirmek için bu, Canva + çevirmen turunu kısaltabilir.</p>
<p>Birden fazla düzenleme aynı anda uygulanabiliyor; istenmeyen değişiklik geri alınabiliyor.</p>
<h2>Kimler kullanabiliyor?</h2>
<ul>
<li>Google AI Pro ve Ultra kişisel planlar</li>
<li>Workspace Business Standard ve Plus</li>
<li>Workspace Enterprise Standard ve Plus</li>
<li>Google AI Pro for Education</li>
</ul>
<h2>Ajans üretiminde nereye oturur?</h2>
<p>Pics, marka kılavuzu ve final renk düzeltmesinin yerini almaz. Hızlı varyasyon, sunum slaytı, sosyal taslak ve arka plan değişimi için uygundur. Kurumsal işlerde hâlâ onaylı şablon, font lisansı ve orijinal çekim gerekir. Google'ın kendi ekosistemine bağlanması (Docs, Slides, Drive) ise müşteri ekiplerinin “ajans beklemeden taslak üretmesini” kolaylaştırır; brief kalitesi ve marka denetimi daha kritik hale gelir.</p>
<p><em>Bu içerik Genua Digital tarafından, MediaCat haberi çerçevesinde ajans ekipleri için hazırlanmıştır.</em></p>
<p><a href="marka-tasarim.html">Marka tasarımı</a> ve <a href="icerik-uretimi.html">içerik üretimi</a> için <a href="teklif-al.html">teklif alabilirsiniz</a>.</p>`,
    category: 'Reklam Stratejisi',
    cover_image_url: cover('google-ads.jpg'),
    author_name: 'Genua Ekibi',
    read_time_minutes: 5,
    meta_title: 'Google Pics: Canva Rakibi Workspace Aracı | Genua Blog',
    meta_description:
      'Google Pics 1 Eylül 2026’da açıldı. Nesne bazlı AI düzenleme, metin çevirisi ve Workspace entegrasyonu ajans üretimini nasıl değiştirir?',
    tags: ['Google Pics', 'yapay zekâ', 'Canva', 'Workspace', 'kreatif üretim'],
    status: 'published',
    published_at: '2026-09-08T09:00:00+03:00',
    display_order: -7,
    is_featured: false,
  },
];

await supabase.from('blog_posts').update({ is_featured: false }).neq('slug', posts[0].slug);

for (const post of posts) {
  const { data: existing } = await supabase.from('blog_posts').select('id').eq('slug', post.slug).maybeSingle();

  if (existing?.id) {
    const { error } = await supabase.from('blog_posts').update(post).eq('id', existing.id);
    if (error) {
      console.error(`! Güncellenemedi ${post.slug}:`, error.message);
      continue;
    }
    console.log(`↻ ${post.title}`);
    continue;
  }

  const { error } = await supabase.from('blog_posts').insert(post);
  if (error) {
    console.error(`! Eklenemedi ${post.slug}:`, error.message);
    continue;
  }
  console.log(`✓ ${post.title}`);
}

console.log('Bitti.');

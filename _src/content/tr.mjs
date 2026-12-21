// Each entry contains a route, title, summary and pairs of headings and paragraphs.
export const tr = [
  ['web-uygulamalari', 'Web uygulamaları', 'Kurumsal web siteleri, müşteri portalları ve yönetim panelleri.',
    'Müşteriniz hangi işi kendi başına yapabilmeli?', 'Bir müşteri portalında en sık yapılan iş sipariş durumuna bakmaksa açılış ekranında son siparişi, bekleyen işlemi ve teslim tarihini gösteririz. Ekibiniz aynı siparişi yönetim panelinden günceller.',
    'Ekrandan veri akışına', 'Önce müşterinin ve çalışanların göreceği bilgileri ayırırız. Mevcut sipariş sistemini inceleyip hangi verinin anlık alınacağını, hangisinin panelden düzenleneceğini belirleriz.',
    'İlk sürümün kontrolü', 'Bir örnek siparişi telefondan açıp durumunu değiştirir, müşteri ekranına yansımasını kontrol ederiz. Henüz sipariş yoksa veya bağlantı kesilirse kullanıcıya bir sonraki adımı gösteririz.'],
  ['mobil-uygulamalar', 'Mobil uygulamalar', 'iOS ve Android için sipariş, rezervasyon ve saha takibi uygulamaları.',
    'Sahada bağlantı kesilirse', 'Bir teknisyen bodrum katında servis kaydı açarken interneti kaybedebilir. Bu durumda hangi alanların cihazda tutulacağını, hangi işlemlerin bağlantı bekleyeceğini işe başlamadan belirleriz.',
    'Günlük kullanım', 'Görev listesi, iş emri ve fotoğraf ekleme gibi sık kullanılan adımları gerçek bir telefon ekranında deneriz. Kamera izni verilmediğinde kullanıcının nasıl ilerleyeceğini de tasarlarız.',
    'Yayına hazırlık', 'Hedef cihazları, mağaza hesaplarını ve test kullanıcılarını birlikte belirleriz. İlk sürümü sınırlı bir grupla deneyip gelen geri bildirimlere göre yayını planlarız.'],
  ['ozel-yazilim', 'Özel yazılım', 'Teklif, stok ve onay süreçlerinizi tek ekrandan yöneteceğiniz yazılımlar.',
    'Bir tablodan iş akışına', 'Satış ekibi teklif hazırladığında stok bilgisini kim kontrol ediyor? Bir iskonto hangi koşulda onay bekliyor? Mevcut işleyişi örnek bir teklif üzerinden çıkarırız.',
    'Kurallar ve istisnalar', 'Teklifin taslak, onayda ve gönderildi durumları arasında nasıl ilerleyeceğini tanımlarız. İptal ve iade gibi istisnalarda stokların ve raporların ne şekilde değişeceğini de belirleriz.',
    'Geçiş planı', 'Eski kayıtların küçük bir bölümünü içeri aktarıp toplamları karşılaştırırız. Ekibiniz günlük işlemlerini denedikten sonra kalan verilerin geçişini planlarız.'],
  ['api-entegrasyonu', 'API ve entegrasyon', 'Ödeme, kargo ve muhasebe sistemleri arasında veri aktaran API bağlantıları.',
    'Bir siparişin yolculuğu', 'Mağazada ödeme onaylandığında muhasebe kaydı açılması ve kargo etiketinin hazırlanması gerekebilir. Her adım için hangi sistemin doğru bilgiyi tuttuğunu belirleriz.',
    'Aynı kayıt iki kez gelirse', 'Ödeme bildirimi tekrar geldiğinde ikinci bir fatura oluşmaması için işlem kimliğini izleriz. Geçici hatalar için tekrar deneme, eksik veriler için ekip kontrolü tasarlarız.',
    'İşletim ve takip', 'Örnek kayıtlar üzerinden iki sistemdeki toplamları karşılaştırırız. Bekleyen işlemlerin kim tarafından takip edileceğini ve başarısız kayıtların nasıl düzeltileceğini belgeleriz.'],
  ['arayuz-tasarimi', 'Arayüz tasarımı', 'Web ve mobil ürünler için kullanıcı akışları ve etkileşimli prototipler.',
    'Bir görevi seçerek başlarız', 'Örneğin randevu değiştiren bir kullanıcının mevcut saatini görmesi, uygun bir saat bulması ve değişikliği onaylaması gerekir. Bu sırayı ekranlara dökeriz.',
    'Prototiple deneme', 'Tıklanabilir taslağı telefonda ve bilgisayarda deneriz. Seçilen saat artık uygun değilse ekranda ne olacağını ve girilen bilgilerin nasıl korunacağını gösteririz.',
    'Geliştirmeye devir', 'Form alanlarını, düğmeleri ve hata durumlarını yeniden kullanılabilir parçalar halinde tarif ederiz. Klavye ile kullanım, renk kontrastı ve dar ekran davranışlarını kontrol ederiz.'],
  ['stok-takibi', 'Stok takip demosu', 'Örnek bir depoda ürün girişini, çıkışını ve düşük stok uyarısını deneyin.',
    'Demo nasıl çalışır?', 'Aşağıdaki miktarlar örnek veridir. Ürün sayısı alt sınıra geldiğinde uyarı görünür. İşlemler yalnızca bu sekmede gerçekleşir ve sayfa yenilenince sıfırlanır.'],
  ['web-mi-mobil-mi','Web mi, mobil uygulama mı?', 'Ürün fikriniz için doğru başlangıcı kullanım sıklığı, cihaz ihtiyacı ve bağlantı koşullarına bakarak seçin.',
    'Kullanıcı ürüne nereden geliyor?', 'Bir restoranda masadaki kodu okutan misafir hemen menüye ulaşmak ister. Aynı restoranda her gün sipariş toplayan çalışanın önceliği ise masalar arasında hızla geçmektir. Aynı işletme için iki farklı başlangıç mantıklı olabilir.',
    'En zor koşulu önce deneyin', 'Uygulama sahada kullanılacaksa bir telefonla gerçek ortamda deneme yapın. Ekran kilitliyken bildirim, barkod okuma veya bağlantısız kayıt gerekiyorsa bu özellikleri hedef cihazlarda küçük bir prototiple sınayın.',
    'Kararı bir haftalık gözlemle verin', 'Bir hafta boyunca en sık tekrarlanan görevi, kullanılan cihazları ve yarıda kalan işlemleri kaydedin. Kullanıcılar ürüne paylaşılan bir bağlantıdan geliyorsa web sürümüyle başlayın. Günlük iş cihaz özelliklerine dayanıyorsa mobil prototipi önce deneyin.'],
  ['api-entegrasyon-plani','API entegrasyonunu planlamak', 'İki sistemi bağlamadan önce sipariş verisi, tekrar eden kayıtlar ve hatalardan sorumlu ekip hakkında anlaşın.',
    'Örnek bir kayıt seçin', 'Bir mağaza siparişini muhasebeye aktaracağınızı düşünün. Gerçek kişi bilgisi içermeyen bir örnek hazırlayın. Sipariş numarası, para birimi, vergi ve indirim alanlarının iki sistemdeki karşılıklarını yan yana yazın.',
    'Yanıt gelmezse ne olacak?', 'Muhasebe sistemi faturayı oluşturmuş ancak yanıt yolda kaybolmuş olabilir. Aynı sipariş için tekrar işlem yapmadan önce mevcut kaydı nasıl bulacağınızı belirleyin. Test ortamında aynı bildirimi iki defa gönderip tek fatura oluştuğunu doğrulayın.',
    'Gün sonu kontrolünü tasarlayın', 'Gün sonunda sipariş sayısını, iptalleri ve para birimine göre toplamı karşılaştırın. Uyuşmazlık olduğunda ekibin hangi kayıtları göreceğini ve işlemi kimin yeniden başlatacağını yazın.'],
  ['gizlilik','Gizlilik ve veri kullanımı','İletişim formunda paylaştığınız bilgiler ve bu sitenin tarayıcınızda sakladığı tercihler.',
    'İletişim ve teklif talepleri','Adınızı, e-posta adresinizi ve mesajınızı talebinizi değerlendirmek ve yanıtlamak için kullanırız. Teklif aracındaki seçimler önce düzenleyebileceğiniz bir metne dönüşür. Gönder düğmesine bastığınızda form Web3Forms üzerinden fiveinio@gmail.com adresine iletilir. Lütfen parola veya hassas kişisel bilgi paylaşmayın.',
    'Doğrudan e-posta','Gmail veya e-posta uygulamanızı seçerseniz taslak, yazdığınız bilgilerle o uygulamada açılır. Gönderimi orada tamamlarsınız. Gmail seçeneği taslak metnini Google’a bir bağlantı içinde iletir ve bu bağlantı tarayıcı geçmişinde görünebilir.',
    'Saklama ve hizmet sağlayıcılar','Site GitHub Pages üzerinde barındırılır. Barındırma ve form sağlayıcıları istekleri işlerken teknik bağlantı verilerini alabilir. Yazışmalar Gmail hesabına ulaşır. Site, tema seçiminizi tarayıcınızın yerel depolamasına kaydeder. Bu tercihi site verilerini temizleyerek silebilirsiniz. Sitede ziyaretçi analizi veya reklam izleme kodu kullanmıyoruz.',
    'Bilgi ve talepler','Verilerinizle ilgili bilgi almak, düzeltme veya silme talebinde bulunmak için aşağıdaki adresten fiveinio ile iletişime geçebilirsiniz.'],
  ['hakkimizda','fiveinio hakkında','fiveinio, işletmeler için web ve mobil uygulamalar geliştiren, özel yazılım, API entegrasyonu ve arayüz tasarımı hizmetleri sunan bir yazılım ekibidir.',
    'Hangi işlerde birlikte çalışabiliriz?', 'Müşterileriniz için bir sipariş portalı, saha ekibiniz için bir mobil uygulama veya çalışanlarınız için bir onay sistemi geliştirebiliriz. Mevcut ürününüzü inceler, yeni bir ekranın veya sistemler arasında veri aktarımının sorunu çözüp çözemeyeceğini değerlendiririz.',
    'Bir projeye nasıl başlıyoruz?', 'Günlük işinizden bir örnek seçiyoruz. İşlemi kimin başlattığını, hangi bilginin nerede tutulduğunu ve hangi adımın zaman aldığını çıkarıyoruz. İlk sürümün kapsamını bu örneğe göre belirliyor, geliştirme boyunca çalışan sürümleri paylaşıyoruz.',
    'Nasıl teklif alabilirim?', 'İletişim bölümünde teklif talebi hazırlayabilir veya doğrudan fiveinio@gmail.com adresine yazabilirsiniz. Hedefinizi, mevcut araçlarınızı ve varsa teslim tarihinizi belirtin. Müşteri kaydı veya erişim bilgisi paylaşmanız gerekmez.']
];

export const answersTR = [
  ['Kurumsal site mi, müşteri portalı mı gerekli?', 'Ürünlerinizi tanıtmak ve talep toplamak için kurumsal site yeterli olabilir. Müşteriler yalnızca kendilerine ait fiyatları, siparişleri veya belgeleri görecekse oturum açma ve yetki kontrolü olan bir portal gerekir. fiveinio her iki yapıyı da geliştirir.'],
  ['Saha uygulaması internet olmadan çalışabilir mi?', 'Evet, bağlantısız kullanılacak görevler önceden belirlenirse. Örneğin teknisyen cihazına indirdiği iş emrine not ekleyebilir. Aynı kaydı ofisteki bir çalışan da değiştirdiyse, bağlantı geri geldiğinde çakışmayı kimin çözeceği tanımlanmalıdır.'],
  ['Hazır program yerine ne zaman özel yazılım gerekir?', 'Birden fazla ekip aynı bilgiyi ayrı tablolara giriyorsa önce mevcut programın ayarlarını ve bağlantı seçeneklerini inceleyin. Sorun şirkete özgü teklif, iskonto veya onay kurallarından kaynaklanıyorsa bu adım için özel bir modül geliştirmek yeterli olabilir.'],
  ['Mevcut iki program birbirine bağlanabilir mi?', 'Bağlantı için ilk sistemden gerekli verinin okunabilmesi ve ikinci sisteme yazılabilmesi gerekir. Örneğin siparişleri muhasebeye aktarmak için mağazanın sipariş okuma ve muhasebe programının belge oluşturma izinlerini birlikte kontrol ederiz.'],
  ['Kod yazılmadan önce hangi ekranlar denenebilir?', 'Tıklanabilir bir prototiple giriş, arama, seçim, onay ve hata adımları denenebilir. Örneğin randevu değişikliğinde kullanıcının doğru günü bulup bulamadığını ölçebilirsiniz. Gerçek takvimde yer ayırmak için ayrıca sistem bağlantısı gerekir.'],
  null,
  ['Hangi durumda hangi sürümle başlamalı?', 'Ara sıra kullanılan ve bağlantı üzerinden paylaşılan işlemler için önce web uygulamasını deneyin. İş gün içinde sürekli tekrarlanıyorsa ve cihaz özellikleri kritikse mobil prototiple başlayın. Telefonla erişim tek başına mağazadan indirilen bir uygulama gerektirmez.'],
  ['Bir entegrasyonu kabul etmek için neyi test etmeli?', 'En az üç senaryo deneyin. Normal siparişte tek fatura oluşmalı. Aynı bildirim tekrarlandığında sayı değişmemeli. İptal edilen siparişin durumu iki sistemde de izlenebilmeli. Her testi aynı örnek sipariş numarası üzerinden takip edin.']
];

export const faqTR = [
  ['Teklif almak için ne hazırlamalıyım?', 'Ürünü kimin kullanacağını, hangi işi kolaylaştırmak istediğinizi ve varsa hedef tarihinizi yazmanız yeterli. Proje formu bu bilgileri bir araya getirir.'],
  ['Bütçe ve süre nasıl belirleniyor?', 'Ekran sayısı, kullanıcı rolleri, bağlanacak sistemler ve veri aktarımı süreyi etkiler. İlk sürümde gerekli özellikleri birlikte seçerek kapsamı ve maliyeti netleştiririz.'],
  ['Mevcut yazılımımı geliştirebilir misiniz?', 'Önce mevcut sistemin yapısını ve değiştirmek istediğiniz akışı inceleriz. İlk mesajda kullandığınız araçları ve yaşadığınız sorunu anlatın. Şifre veya erişim anahtarı göndermeyin.'],
  ['Yayından sonra destek veriyor musunuz?', 'Evet. Güncelleme, bakım ve yeni özellik taleplerinin kapsamını proje planında birlikte belirleriz.']
];

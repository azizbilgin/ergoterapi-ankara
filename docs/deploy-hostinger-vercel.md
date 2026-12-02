# Vercel ve Hostinger DNS ile yayınlama

Bu rehber, Astro sitesini `ergoterapimerkeziankara.com.tr` alan adında Vercel üzerinden yayınlamak içindir. Astro yapılandırması statik çıktı üretir; ek bir Vercel adaptörü veya `vercel.json` gerekmez.

## 1. Vercel projesini oluşturma

1. [Vercel](https://vercel.com/) hesabına giriş yapın.
2. Tercih ettiğiniz yayınlama yöntemini seçin:
   - **Git ile (önerilen):** Projeyi GitHub'a gönderin, Vercel'de **Add New > Project** yoluyla depoyu içe aktarın. Ana dala yapılan sonraki gönderimler otomatik olarak yayınlanır.
   - **Yerel CLI ile:** Proje klasöründe `npx vercel` çalıştırıp hesabınızı ve proje ayarlarını seçin. Üretim yayını için doğrulamanın ardından `npx vercel --prod` çalıştırın.
3. Vercel'in proje ayarlarında **Framework Preset** değerinin **Astro** olduğunu doğrulayın.
4. Varsayılan ayarlar algılanmadıysa **Build Command** için `npm run build`, **Output Directory** için `dist` kullanın.
5. İlk deploy'un başarıyla tamamlanmasını ve Vercel'in verdiği geçici `*.vercel.app` adresinin açıldığını doğrulayın.

## 2. Alan adını Vercel'e ekleme

1. Vercel projesinde **Settings > Domains** bölümünü açın.
2. Önce `ergoterapimerkeziankara.com.tr`, ardından `www.ergoterapimerkeziankara.com.tr` alan adını ekleyin.
3. Tercih edilen ana adresi seçin ve diğer sürümü ona yönlendirin (örneğin `www` sürümünü kök domaine).
4. Vercel'in her alan adı için gösterdiği DNS kayıtlarını açık bırakın; Hostinger'da kullanılacak kesin hedefler bunlardır.

## 3. Hostinger DNS kayıtları

Hostinger hPanel'de **Alan Adları > DNS / Nameservers > DNS kayıtlarını yönet** bölümünü açın. Alan adının nameserver'ları başka bir sağlayıcıdaysa kayıtları Hostinger yerine o sağlayıcıda düzenleyin.

1. Kök domain için bir **A** kaydı oluşturun:
   - Tür: `A`
   - Ad/Host: `@`
   - Değer/Points to: Vercel **Domains** ekranında gösterilen IPv4 adresi
   - TTL: varsayılan değer
2. `www` için bir **CNAME** kaydı oluşturun:
   - Tür: `CNAME`
   - Ad/Host: `www`
   - Değer/Points to: Vercel **Domains** ekranında gösterilen CNAME hedefi
   - TTL: varsayılan değer
3. Aynı host için çakışan eski `A`, `AAAA` veya `CNAME` kayıtlarını, e-posta (`MX`, SPF, DKIM) kayıtlarına dokunmadan kaldırın.

Vercel zaman zaman önerilen IP veya CNAME hedefini değiştirebildiği için internetteki örnek değerleri kopyalamayın; Vercel proje ekranındaki değerleri esas alın. DNS yayılımı birkaç dakika sürebilir, ancak bazı sağlayıcılarda 24–48 saate uzayabilir.

## 4. Domain ve SSL doğrulaması

1. Vercel **Settings > Domains** ekranında iki kaydın da **Valid Configuration** durumuna gelmesini bekleyin.
2. Vercel, DNS doğrulandıktan sonra SSL sertifikasını otomatik oluşturur. Sertifika hazırlanırken kısa süreli SSL uyarısı görülebilir; bu aşamada DNS kayıtlarını tekrar tekrar değiştirmeyin.
3. Sertifika etkinleşince aşağıdaki adresleri gizli pencerede kontrol edin:
   - `https://ergoterapimerkeziankara.com.tr`
   - `https://www.ergoterapimerkeziankara.com.tr`
4. HTTP'nin HTTPS'ye ve ikincil domain sürümünün tercih edilen ana adrese yönlendiğini doğrulayın.

## 5. Google İşletme Profili web sitesi alanı (isteğe bağlı)

Site canlı, SSL geçerli ve içerik son kez kontrol edildikten sonra Google İşletme Profili'ndeki **Web sitesi** alanına `https://ergoterapimerkeziankara.com.tr` eklenebilir. Bu işlem müşterilerin gördüğü canlı işletme profilini değiştirir; **kullanıcıdan açık onay alınmadan yapılmamalıdır**. Değişiklik sonrası bağlantının doğru profile ve HTTPS adresine gittiğini kontrol edin.

## Yayın öncesi kısa kontrol

- Alan adının satın alındığı ve DNS yönetimine erişilebildiği doğrulandı.
- Git remote/GitHub akışı veya Vercel CLI yöntemi seçildi.
- `npm run build` yerelde başarıyla tamamlandı.
- Vercel geçici adresi, özel domain, yönlendirmeler ve SSL kontrol edildi.
- Google İşletme Profili değişikliği için ayrıca kullanıcı onayı alındı.

# TaskFlow API

TaskFlow, ekip içindeki görevleri ve sorumlu kişileri takip etmek için hazırlanmış bir Node.js REST API projesidir. Görevler `data/tasks.json` dosyasında saklanır; ayrı bir veritabanı kurulumu gerekmez.

## Kurulum ve çalıştırma

Node.js 18 veya üzerini kurun. Projeyi indirdikten veya GitHub'dan klonladıktan sonra terminalde proje klasörüne girin ve şu komutları çalıştırın:

```bash
npm install
npm start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde açılır. Windows PowerShell, npm betiğini çalıştırmayı engellerse aynı komutları `npm.cmd install` ve `npm.cmd start` olarak kullanabilirsiniz. Durdurmak için terminalde Ctrl+C tuşlarına basın.

Geliştirme sırasında `npm run dev` komutu dosya değişikliklerinde sunucuyu yeniden başlatır. Port, `PORT` ortam değişkeniyle değiştirilebilir.

## Görev uçları

| İşlem | Adres | Başarılı sonuç |
|---|---|---|
| Listeleme | `GET /tasks` | 200, görev dizisi |
| Detay | `GET /tasks/:id` | 200, görev nesnesi |
| Ekleme | `POST /tasks` | 201, oluşturulan görev |
| Güncelleme | `PUT /tasks/:id` | 200, güncellenen görev |
| Silme | `DELETE /tasks/:id` | 204, boş yanıt |

Ekleme için Postman'da Body > raw > JSON seçerek şu örneği gönderebilirsiniz:

```json
{
  "title": "Giriş ekranı API bağlantısı",
  "description": "Giriş formunun API ile haberleşmesi hazırlanacak.",
  "assignee": "Deniz",
  "priority": "high",
  "status": "pending"
}
```

`priority` değerleri `low`, `medium`, `high`; `status` değerleri `pending`, `in-progress`, `completed` olabilir. Eklemede bu iki alan gönderilmezse sırasıyla `medium` ve `pending` kullanılır. Güncelleme için beş alanın tamamı gönderilir. Kimlik ve oluşturulma tarihi sunucu tarafından belirlenir. Hatalı veride 400, bulunamayan görevde 404 döner.

## Postman ile test

`postman/TaskFlow.postman_collection.json` dosyasını Postman'a aktarın. Sunucuyu çalıştırıp koleksiyondaki istekleri sırayla gönderin. Ekleme isteği, dönen görev kimliğini koleksiyon değişkenine kaydeder; sonraki detay, güncelleme ve silme istekleri bu kimliği kullanır. Gerçekleştirilen beş işleme ait ekran görüntüleri `postman/ekran-goruntuleri/` klasöründedir. Silmeden sonra detay isteğini yeniden göndererek 404 yanıtını da kontrol edebilirsiniz.

Bu proje eğitim amaçlıdır. JSON dosyası basit ve yerel kullanım için seçilmiştir; eşzamanlı yoğun kullanım ve çok sunuculu dağıtım için veritabanı gerekir.


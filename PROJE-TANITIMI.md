# TaskFlow — Görev Yönetim Sistemi API Projesi

## Projenin amacı

TaskFlow, bir yazılım ekibinin görevlerini ve bu görevlerden sorumlu kişileri takip edebilmesi için geliştirilmiş bir REST API uygulamasıdır. Görevlerin oluşturulmasını, görüntülenmesini, güncellenmesini ve gerektiğinde silinmesini tek bir sistem üzerinden sağlar.

Proje, Node.js, Express.js, yönlendirme, middleware ve CRUD işlemleri gibi eğitimde öğrenilen konuları uygulamaya dönüştürmek için hazırlanmıştır. Bir kullanıcı arayüzü içermez; işlemler Postman gibi bir API istemcisi üzerinden gerçekleştirilir.

## Proje senaryosu

Bir yazılım şirketinde ekip üyeleri farklı işler üzerinde çalışmaktadır. Örneğin bir kişi giriş ekranının API bağlantısını hazırlarken başka bir kişi hata düzeltmeleriyle ilgilenebilir. Görevlerin yalnızca sözlü olarak paylaşılması, kimin hangi işten sorumlu olduğunu ve işlerin hangi aşamada bulunduğunu takip etmeyi zorlaştırabilir.

TaskFlow bu ihtiyaca basit bir çözüm sunar. Her görev için bir başlık, açıklama, sorumlu kişi, öncelik ve durum bilgisi tutulur. Ekip, görevleri listeleyerek mevcut işleri görebilir; bir görev üzerinde çalışılmaya başlandığında veya görev tamamlandığında durumunu güncelleyebilir.

## Sistemin temel özellikleri

- **Görev ekleme:** Başlık, açıklama ve sorumlu kişi bilgileriyle yeni bir görev oluşturulur. Öncelik ve durum belirtilmezse varsayılan değerler kullanılır.
- **Görev listeleme:** Sistemde kayıtlı bütün görevler görüntülenir.
- **Görev detayı:** Bir görevin kimliği kullanılarak yalnızca o göreve ait bilgiler getirilir.
- **Görev güncelleme:** Görevin başlığı, açıklaması, sorumlu kişisi, önceliği ve durumu değiştirilebilir.
- **Görev silme:** Artık ihtiyaç duyulmayan bir görev kimliğiyle silinir.
- **İstek kaydı:** Sunucuya gelen isteklerin zamanı, HTTP metodu ve adresi konsola yazılır.

## Kullanılan teknolojiler

| Teknoloji | Projedeki görevi |
|---|---|
| Node.js | JavaScript kodlarının sunucu tarafında çalıştırılması |
| Express.js | Sunucunun ve API yönlendirmelerinin oluşturulması |
| JSON | Görev verilerinin dosyada saklanması ve API üzerinden taşınması |
| Postman | API uçlarının istek gönderilerek denenmesi |

## Görev veri modeli

Her görev aşağıdaki alanlardan oluşur:

| Alan | Açıklama |
|---|---|
| `id` | Her görev için sunucu tarafından oluşturulan benzersiz kimlik |
| `title` | Görevin kısa başlığı |
| `description` | Yapılacak işle ilgili açıklama |
| `assignee` | Görevden sorumlu kişinin adı |
| `priority` | Öncelik: `low` (düşük), `medium` (orta) veya `high` (yüksek) |
| `status` | Durum: `pending` (bekliyor), `in-progress` (devam ediyor) veya `completed` (tamamlandı) |
| `createdAt` | Görevin oluşturulduğu tarih ve saat |

Başlık, açıklama ve sorumlu kişi alanları boş bırakılamaz. Yeni bir görev eklenirken öncelik belirtilmezse `medium`, durum belirtilmezse `pending` olarak kaydedilir. Kimlik ve oluşturulma zamanı sunucu tarafından belirlenir.

Örnek bir görev kaydı:

```json
{
  "id": "e3f1e42b-fb71-4c1f-8a51-4351244685e6",
  "title": "Giriş ekranı API bağlantısı",
  "description": "Giriş formunun API ile haberleşmesi hazırlanacak.",
  "assignee": "Deniz",
  "priority": "high",
  "status": "pending",
  "createdAt": "2026-01-15T10:30:00.000Z"
}
```

## API uç noktaları

| HTTP metodu | Adres | İşlem |
|---|---|---|
| `POST` | `/tasks` | Yeni görev oluşturur. |
| `GET` | `/tasks` | Kayıtlı görevleri listeler. |
| `GET` | `/tasks/:id` | Belirtilen kimliğe sahip görevi getirir. |
| `PUT` | `/tasks/:id` | Belirtilen görevin bilgilerini günceller. |
| `DELETE` | `/tasks/:id` | Belirtilen görevi siler. |

Güncelleme yapılırken görevin düzenlenebilir beş alanı birlikte gönderilir. Görev bulunamazsa API `404`, gönderilen bilgiler geçersizse `400` durum kodu döndürür. Başarılı ekleme işleminde `201`, başarılı silme işleminde ise `204` yanıtı alınır.

## Çalışma yapısı ve veri saklama

Uygulama başlatıldığında Express sunucusu gelen HTTP isteklerini karşılar. İstek önce logger middleware'inden geçer; ardından görev işlemleri ilgili yönlendirmeye iletilir. Görevler `data/tasks.json` dosyasından okunur ve yapılan değişiklikler aynı dosyaya yazılır. Böylece sunucu yeniden başlatıldığında daha önce kaydedilmiş görevler korunur.

JSON dosyası, projenin eğitim kapsamına uygun ve kurulumu kolay olması için tercih edilmiştir. Bu yapı yerel kullanım için yeterlidir; yoğun eşzamanlı kullanım veya birden fazla sunucu gerektiren bir uygulamada veritabanı tercih edilmesi gerekir.

## Test ve kullanım

Görev işlemlerini denemek için projeye bir Postman koleksiyonu eklenmiştir. Koleksiyonda sırasıyla görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme istekleri bulunur. Ekleme sırasında oluşturulan görev kimliği sonraki isteklerde kullanılabilir.

Projenin kurulumu, çalıştırılması, örnek istek gövdesi ve Postman koleksiyonunun kullanımı hakkında ayrıntılar `README.md` dosyasında yer alır.


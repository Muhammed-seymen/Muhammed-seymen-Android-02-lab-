# Otomat Makinesi Simülatörü

**Öğrenci Adı Soyadı:** Muhammed Seymen  
**Öğrenci Numarası:** 220404904  
**Proje:** JavaScript Lab 1 - Otomat Makinesi  
**Tarih:** 2025-10-06

## 📋 Proje Açıklaması

Bu proje, bir otomat makinesini simüle eden bir komut satırı uygulamasıdır. Kullanıcılar ürünleri görebilir, bir öğe seçebilir, para "yatırabilir" ve seçtikleri ürünü para üstüyle birlikte alabilirler. Bu proje, değişkenler (variables), veri yapıları (nesnelerden oluşan diziler / arrays of objects), fonksiyonlar, kontrol akışı ve mantıksal operatörleri pratik bir şekilde bütünleştirir.

## 🚀 Kurulum ve Çalıştırma

1. Projeyi klonlayın veya indirin
2. Terminalde proje dizinine gidin
3. Aşağıdaki komutu çalıştırın:

```bash
node vendingMachine.js
```

## 📦 Özellikler

### Kısım 1: Makinenin Envanterini Hazırlama
- ✅ Envanter dizisi (inventory) - 5 farklı ürün içerir
- ✅ Kullanıcı cüzdanı (userWallet) - Başlangıç bakiyesi $10.00
- ✅ Envanter görüntüleme fonksiyonu (displayInventory)

### Kısım 2: Satış Mantığı
- ✅ Ürün seçimi ve doğrulama
- ✅ Stok kontrolü
- ✅ Bakiye kontrolü
- ✅ Para üstü hesaplama
- ✅ Stok güncelleme
- ✅ Cüzdan güncelleme

### Kısım 3: Callback'lerle Asenkron İşlemler
- ✅ Asenkron satış işlemleri (setTimeout kullanarak)
- ✅ Callback fonksiyonları ile hata yönetimi
- ✅ Gerçekçi gecikme simülasyonu (1 saniye)

### Zorlayıcı Görevler (Ekstra Puan)
- ✅ **Stok Yenileme:** `restockItem(itemId, quantity, callback)` - Belirli bir ürünün stokunu artırır
- ✅ **Toplu Satın Alma:** `buyMultiple(itemsArray, totalMoney, callback)` - Birden fazla ürünü tek seferde satın alma
- ✅ **Dinamik Fiyatlandırma:** `applyDiscount(discountPercentage)` - Tüm ürünlere yüzdelik indirim uygulama (orijinal envanteri değiştirmeden)

## 📊 Ürün Envanteri

| ID | İsim | Fiyat | Başlangıç Stoku |
|----|------|-------|-----------------|
| 1  | Kola | $1.50 | 5 |
| 2  | Su | $1.00 | 10 |
| 3  | Çikolata | $2.50 | 8 |
| 4  | Cips | $3.00 | 6 |
| 5  | Kahve | $2.00 | 7 |

## 🔧 Kullanım Örnekleri

### Temel Kullanım

```javascript
// Envanteri görüntüleme
displayInventory();

// Satın alma işlemi (asenkron)
vend(2, 5.00, handleVendResult);

// Stok yenileme
restockItem(2, 5, handleRestockResult);

// Toplu satın alma
buyMultiple([1, 3, 5], 10.00, handleMultipleBuyResult);

// İndirim uygulama
const discountedInventory = applyDiscount(20); // %20 indirim
```

## 📝 Fonksiyon Açıklamaları

### `displayInventory()`
Envanterdeki tüm ürünlerin ID, isim, fiyat ve stok bilgilerini konsola yazdırır.

### `vend(itemId, moneyInserted, callback)`
Belirtilen ürünü satın alır. Asenkron olarak çalışır ve sonucu callback fonksiyonu ile döner.

**Parametreler:**
- `itemId`: Satın alınacak ürünün ID'si
- `moneyInserted`: Yatırılan para miktarı
- `callback`: İşlem sonucunu işleyen callback fonksiyonu

### `handleVendResult(error, result)`
Satış işleminin sonucunu işleyen callback fonksiyonu. Hata veya başarı mesajını konsola yazdırır.

### `restockItem(itemId, quantity, callback)`
Belirtilen ürünün stokunu artırır.

### `buyMultiple(itemsArray, totalMoney, callback)`
Birden fazla ürünü tek seferde satın alır. Toplam maliyeti `.reduce()` metoduyla hesaplar.

### `applyDiscount(discountPercentage)`
Tüm ürünlerin fiyatına belirtilen yüzde kadar indirim uygular. `.map()` metodu kullanılır ve orijinal envanter dizisi değiştirilmez.

## 🛠️ Teknolojiler

- **JavaScript (Node.js)**
- Callback fonksiyonları
- Asenkron programlama (setTimeout)
- Array metodları (.find(), .map(), .reduce(), .forEach())

## 📚 Öğrenilen Kavramlar

- Değişkenler (Variables)
- Veri yapıları (Arrays of Objects)
- Fonksiyonlar (Functions)
- Kontrol akışı (if/else if/else)
- Mantıksal operatörler
- Callback fonksiyonları
- Asenkron JavaScript
- Array metodları (.find(), .map(), .reduce(), .forEach())
- Hata yönetimi

## 📄 Lisans

Bu proje eğitim amaçlıdır.

---

**Not:** Bu proje Mobil Programlama Laboratuvarı dersi kapsamında geliştirilmiştir.


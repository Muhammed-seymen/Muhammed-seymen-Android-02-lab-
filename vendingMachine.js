// ============================================
// OTOMAT MAKİNESİ SİMÜLATÖRÜ
// ============================================

// Kısım 1: Makinenin Envanterini Hazırlama
const inventory = [
    { id: 1, name: "Kola", price: 1.50, stock: 5 },
    { id: 2, name: "Su", price: 1.00, stock: 10 },
    { id: 3, name: "Çikolata", price: 2.50, stock: 8 },
    { id: 4, name: "Cips", price: 3.00, stock: 6 },
    { id: 5, name: "Kahve", price: 2.00, stock: 7 }
];

// Kullanıcı cüzdanı
let userWallet = 10.00;

// Envanteri gösteren fonksiyon
function displayInventory() {
    console.log("\n=== OTOMAT MAKİNESİ ENVANTERİ ===");
    inventory.forEach(item => {
        console.log(`ID: ${item.id} | İsim: ${item.name} | Fiyat: $${item.price.toFixed(2)} | Stok: ${item.stock}`);
    });
    console.log("================================\n");
}

// Kısım 2 ve 3: Satış Mantığı (Callback'lerle Asenkron İşlemler)
// Kısım 3'te fonksiyon yeniden yazılarak callback eklendi
function vend(itemId, moneyInserted, callback) {
    setTimeout(() => {
        // Ürünü bul
        const selectedItem = inventory.find(item => item.id === itemId);
        
        // Kontroller
        if (!selectedItem) {
            callback(new Error("Geçersiz seçim. Lütfen geçerli bir ID girin."), null);
            return;
        }
        
        if (selectedItem.stock === 0) {
            callback(new Error("Üzgünüz, bu ürün stokta yok."), null);
            return;
        }
        
        if (moneyInserted < selectedItem.price) {
            callback(new Error(`Yetersiz bakiye. Yatırdığınız para: $${moneyInserted.toFixed(2)}, ürün fiyatı: $${selectedItem.price.toFixed(2)}.`), null);
            return;
        }
        
        // Başarılı satış
        const change = moneyInserted - selectedItem.price;
        selectedItem.stock -= 1;
        userWallet = userWallet - moneyInserted + change;
        
        callback(null, { item: selectedItem, change: change });
    }, 1000);
}

// Callback işleyici
function handleVendResult(error, result) {
    if (error) {
        console.error("SATIŞ HATASI: " + error.message);
    } else {
        console.log("Ürün veriliyor... " + result.item.name + " aldınız!");
        console.log("Para üstünüz: $" + result.change.toFixed(2));
    }
}

// ============================================
// ZORLAYICI GÖREVLER (Ekstra Puan)
// ============================================

// 1. Stok Yenileme Fonksiyonu
function restockItem(itemId, quantity, callback) {
    setTimeout(() => {
        const selectedItem = inventory.find(item => item.id === itemId);
        
        if (!selectedItem) {
            callback(new Error("Geçersiz ürün ID'si."), null);
            return;
        }
        
        selectedItem.stock += quantity;
        callback(null, { item: selectedItem, newStock: selectedItem.stock });
    }, 1000);
}

// Stok yenileme callback işleyici
function handleRestockResult(error, result) {
    if (error) {
        console.error("STOK YENİLEME HATASI: " + error.message);
    } else {
        console.log(`${result.item.name} ürününün stoku yenilendi. Yeni stok: ${result.newStock}`);
    }
}

// 2. Toplu Satın Alma
function buyMultiple(itemsArray, totalMoney, callback) {
    setTimeout(() => {
        // Toplam maliyeti hesapla
        let totalCost = itemsArray.reduce((sum, itemId) => {
            const item = inventory.find(i => i.id === itemId);
            if (!item) {
                return sum;
            }
            return sum + item.price;
        }, 0);
        
        // Kontroller
        if (totalMoney < totalCost) {
            callback(new Error(`Yetersiz bakiye. Toplam maliyet: $${totalCost.toFixed(2)}, yatırdığınız para: $${totalMoney.toFixed(2)}.`), null);
            return;
        }
        
        // Stok kontrolü
        for (let itemId of itemsArray) {
            const item = inventory.find(i => i.id === itemId);
            if (!item) {
                callback(new Error(`Geçersiz ürün ID'si: ${itemId}`), null);
                return;
            }
            if (item.stock === 0) {
                callback(new Error(`${item.name} ürünü stokta yok.`), null);
                return;
            }
        }
        
        // Başarılı - stokları güncelle
        const purchasedItems = [];
        itemsArray.forEach(itemId => {
            const item = inventory.find(i => i.id === itemId);
            item.stock -= 1;
            purchasedItems.push(item);
        });
        
        const change = totalMoney - totalCost;
        userWallet = userWallet - totalMoney + change;
        
        callback(null, { items: purchasedItems, totalCost: totalCost, change: change });
    }, 1500);
}

// Toplu satın alma callback işleyici
function handleMultipleBuyResult(error, result) {
    if (error) {
        console.error("TOPLU SATIN ALMA HATASI: " + error.message);
    } else {
        console.log("Toplu satın alma başarılı!");
        console.log("Satın alınan ürünler:");
        result.items.forEach(item => {
            console.log(`  - ${item.name} ($${item.price.toFixed(2)})`);
        });
        console.log(`Toplam maliyet: $${result.totalCost.toFixed(2)}`);
        console.log(`Para üstünüz: $${result.change.toFixed(2)}`);
    }
}

// 3. Dinamik Fiyatlandırma
function applyDiscount(discountPercentage) {
    return inventory.map(item => {
        const originalPrice = item.price;
        return {
            ...item,
            price: originalPrice * (1 - discountPercentage / 100),
            originalPrice: originalPrice
        };
    });
}

// ============================================
// TEST KODLARI
// ============================================

console.log("=== OTOMAT MAKİNESİ SİMÜLATÖRÜ ===\n");

// Kısım 1 Test
console.log("--- Kısım 1: Envanter Gösterimi ---");
displayInventory();

// Kısım 2 Test (Senkron - yorum satırında tutuldu çünkü Kısım 3'te asenkron versiyonu var)
/*
console.log("\n--- Kısım 2: Satış Mantığı Test ---");
console.log("Başlangıç cüzdan bakiyesi: $" + userWallet.toFixed(2));
vend(1, 2.00); // Başarılı satın alma
vend(1, 1.00); // Yetersiz bakiye
vend(99, 5.00); // Geçersiz ID
displayInventory();
console.log("Cüzdan bakiyesi: $" + userWallet.toFixed(2));
*/

// Kısım 3 Test
console.log("\n--- Kısım 3: Asenkron Satış İşlemleri ---");
console.log("Başlangıç cüzdan bakiyesi: $" + userWallet.toFixed(2));
console.log("--- Yeni bir işlem başlatılıyor ---");
vend(2, 5.00, handleVendResult);
console.log("...makineden cevap bekleniyor...");

// Asenkron test için bir süre bekleyip sonuçları göstermek için
setTimeout(() => {
    console.log("\n--- Başka bir işlem ---");
    vend(3, 3.00, handleVendResult);
    console.log("...makineden cevap bekleniyor...");
    
    setTimeout(() => {
        console.log("\n--- Hata durumu testi ---");
        vend(99, 5.00, handleVendResult);
        console.log("...makineden cevap bekleniyor...");
        
        setTimeout(() => {
            displayInventory();
            console.log("Cüzdan bakiyesi: $" + userWallet.toFixed(2));
            
            // Zorlayıcı Görevler Test
            console.log("\n=== ZORLAYICI GÖREVLER TEST ===\n");
            
            // 1. Stok Yenileme
            console.log("--- 1. Stok Yenileme ---");
            restockItem(2, 5, handleRestockResult);
            console.log("...stok yenileme bekleniyor...");
            
            setTimeout(() => {
                // 2. Toplu Satın Alma
                console.log("\n--- 2. Toplu Satın Alma ---");
                buyMultiple([1, 3, 5], 10.00, handleMultipleBuyResult);
                console.log("...toplu satın alma bekleniyor...");
                
                setTimeout(() => {
                    // 3. Dinamik Fiyatlandırma
                    console.log("\n--- 3. Dinamik Fiyatlandırma (%20 indirim) ---");
                    const discountedInventory = applyDiscount(20);
                    console.log("İndirimli Fiyatlar:");
                    discountedInventory.forEach(item => {
                        console.log(`${item.name}: $${item.originalPrice.toFixed(2)} -> $${item.price.toFixed(2)}`);
                    });
                    console.log("\nOrijinal envanter değişmedi:");
                    displayInventory();
                    
                    console.log("\n=== TEST TAMAMLANDI ===");
                }, 2000);
            }, 1500);
        }, 1500);
    }, 1500);
}, 1500);


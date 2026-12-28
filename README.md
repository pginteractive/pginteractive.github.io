# pginteractive.github.io

PG Interactive sitesi. `main` dalındaki dosyalar https://pginteractive.github.io adresinde yayımlanır.

## Drone Fishing ayarları

[dronefishing/ayarlar.txt](dronefishing/ayarlar.txt) oyunun ince ayarlarını tutar (sarma hızı, coin miktarları, balık sayısı...).
Oyun bu dosyayı açılışta indirir, güncelleme gerekmez.

1. [Dosyayı düzenle](https://github.com/pginteractive/pginteractive.github.io/edit/main/dronefishing/ayarlar.txt).
2. `=` işaretinden sonraki sayıyı değiştir, `ayar_no` sayısını 1 artır.
3. **Commit changes** düğmesine bas.

Yayına çıkması birkaç dakika sürer. Oyunu kapatıp aç, iskelede birkaç saniye bekle: Ayarlar penceresinin altındaki
sürüm yazısında `#` ile yeni `ayar_no` görünür. Hatalı satırda oyun kendi değerini kullanır.

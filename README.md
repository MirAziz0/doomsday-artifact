# Doomsday: The Last Exam

İstənilən fənn üzrə imtahana hazırlıq oyunu. Öz mənbələrini əlavə edirsən, Claude və ya Codex onlardan test, yazılı sual və dərs hazırlayır. Sonra suallara beş mərhələli macərada, 3D arenada və ya adi test rejimində cavab verirsən.

![Ana səhifə](docs/home.jpg)

| Dərslər | 3D arena | Kristaldakı sual |
| --- | --- | --- |
| ![Dərslər](docs/lessons.jpg) | ![3D arena](docs/arena.jpg) | ![Kristaldakı sual](docs/question.jpg) |

Fraqman: [chronos/dist/art/fraqman.mp4](chronos/dist/art/fraqman.mp4) (89 saniyə, səsli). Oyun ilk dəfə açılanda da göstərilir.

## Nə lazımdır

- [Node.js](https://nodejs.org) 20 və ya daha yeni
- [Python](https://www.python.org) 3.10 və ya daha yeni, PDF oxumaq üçün `pip install pypdf`
- Bunlardan biri, öz abunəliyinlə daxil olmuş halda (API açarı lazım deyil):
  - [Claude Code](https://claude.com/claude-code): terminalda `claude` yazıb hesabına daxil ol
  - Codex CLI: `codex login`

## Başlatmaq

Windows-da `Doomsday.cmd` faylını aç. Başqa sistemlərdə:

```
node chronos/study-server.cjs --open
```

Oyun `http://127.0.0.1:48561` ünvanında açılır. Terminal pəncərəsi açıq qalmalıdır.

## 3D modellər

Personaj və ərazi modellərinin 26-sı `modeller/` qovluğundadır, müəllifləri və lisenziyaları [CREDITS.md](CREDITS.md) faylındadır.

Altı modelin (Beast, Nightcrawler, Red Guardian, Gambit, Cyclops və dağılmış şəhər) lisenziyası faylı paylaşmağa icazə vermir. Onlarsız da oyun işləyir: bu personajlar siyahıda görünmür, şəhər ərazisi isə sadə variantda qurulur. Tam görünüş üçün onları CREDITS.md-dəki linklərdən GLB formatında endir, göstərilən adla `modeller/` qovluğuna qoy və serveri yenidən başlat.

Kompüter zəifdirsə, ana səhifədə **Qrafika** seçimini **Avtomatik** et.

## Öz fənnini əlavə etmək

1. **Fənlər** səhifəsini aç.
2. Fənnin adını yaz, PDF, Word, PowerPoint və ya mətn faylı seç, yaxud mətni yapışdır.
3. Sual sayını (10, 20 və ya 40) və sualları kimin hazırlayacağını seç: Claude və ya Codex.
4. **Sualları hazırla** düyməsini bas. Hazır olanda **Bu fənni seç**.

Skan edilmiş PDF-də mətn olmadığı üçün o oxunmur. Hazırlıq yarımçıq qalsa, **Davam et** hazır mövzuları saxlayıb qalanını tamamlayır. Süni intellektin yazdığı suallarda səhv ola bilər: vacib cavabları mənbə ilə tutuşdur.

Hazır nümunə kimi «Süni intellekt» fənni daxildir.

## Məlumatların

Fayllar, suallar və imtahan planı öz kompüterində saxlanır (Windows-da `%LOCALAPPDATA%\Doomsday`), nəticələr isə brauzerdə. Mənbənin mətni sual hazırlananda, yazdığın cavab isə yoxlananda seçdiyin xidmətə (Claude və ya Codex) göndərilir.

## Parametrlər

| Dəyişən | Nə edir |
| --- | --- |
| `DOOM_CLAUDE_MODEL` | Claude modelini dəyişir |
| `DOOM_CLAUDE`, `DOOM_CODEX`, `DOOM_PYTHON` | Proqramın tam yolu, avtomatik tapılmayanda |
| `DOOM_PORT` | Port (standart: 48561) |
| `DOOM_DATA` | Məlumat qovluğu |

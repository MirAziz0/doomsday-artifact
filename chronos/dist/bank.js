// [lecture, PDF page, control question number, question, published answer]
const readings=[
 [
  "1",
  "23",
  5,
  "Turinq testi dörd yanaşmadan hansına aiddir?",
  "«İnsani üsulla hərəkət» (acting humanly) xanasına."
 ],
 [
  "1",
  "23",
  6,
  "AI, ML və DL arasındakı münasibəti formal şəkildə göstərin.",
  "Dərin öyrənmə ⊂ Maşın öyrənməsi ⊂ Süni intellekt."
 ],
 [
  "1",
  "24",
  13,
  "Dartmut layihəsi ilə bağlı 1955 və 1956 tarixləri nəyi bildirir?",
  "1955 təklifin hazırlandığı, 1956 isə tədqiqat layihəsinin keçirildiyi ildir."
 ],
 [
  "1",
  "24",
  14,
  "Deep Blue-nun uğurunu dərin öyrənmə ilə izah etmək olarmı?",
  "Xeyr. Deep Blue əsasən yüksək hesablama gücü, mövqe axtarışı (search) və heuristik qiymətləndirmə funksiyasına əsaslanırdı; bu, fərqli metodoloji paradiqma idi."
 ],
 [
  "2",
  "43",
  1,
  "Agent funksiyası ilə agent proqramı arasındakı fərq nədir?",
  "Agent funksiyası hər müşahidə ardıcıllığına hansı hərəkətin uyğun gəldiyini göstərən abstrakt, riyazi təsvirdir. Agent proqramı həmin funksiyanı konkret qurğuda həyata keçirən koddur. Funksiyanı birbaşa cədvəl şəklində saxlamaq əksər hallarda mümkün deyil, çünki cədvəlin ölçüsü müşahidə ardıcıllığının uzunluğuna görə sürətlə artır; buna görə yığcam proqram tələb olunur."
 ],
 [
  "2",
  "43",
  5,
  "Rasional agent hər şeyi bilirmi və həmişə uğurlu nəticə əldə edirmi?",
  "Xeyr. Rasionallıq mövcud məlumat əsasında ən yaxşı gözlənilən qərarın verilməsidir; o, nə hər şeyi bilmək, nə mükəmməllik, nə də uğurla eyniləşdirilə bilməz. Küçəni keçən şəxs səmanı yoxlamır; onun qərarı rasionaldır, nəticə isə təsadüfdən asılıdır."
 ],
 [
  "2",
  "44",
  7,
  "Sadə refleks agent hansı mühitdə düzgün işləyir və nə üçün?",
  "Tam müşahidə olunan mühitdə, çünki o, yalnız cari müşahidəyə istinad edir və yaddaşı yoxdur. Qismən müşahidə olunan mühitdə düzgün qərar üçün zəruri məlumat cari müşahidədə olmaya bilər; nəticədə agent səhv edə və ya sonsuz dövrəyə düşə bilər."
 ],
 [
  "2",
  "44",
  9,
  "Agent yeni məlumat əsasında planını dəyişdirdi. Bu, öyrənmədirmi?",
  "Xeyr. Bu, daxili vəziyyətin yenilənməsi və yeni qərardır. Öyrənmə agentin özünün - qaydalarının, modelinin, məqsədlərinin və ya faydalılıq qiymətlərinin - dəyişməsidir; birinci halda eyni agent yeni məlumatla işləyir, ikinci halda isə agentin özü dəyişir."
 ],
 [
  "3",
  "43",
  2,
  "Öyrənmə alqoritmi modeldən hansı əlamətlərə görə fərqlənir?",
  "Öyrənmə alqoritmi öyrədici məlumat əsasında parametrləri seçən prosedurdur. Model isə həmin prosedurun nəticəsidir: proqnoz verən, parametrləri seçilmiş proqram. Eyni alqoritm müxtəlif verilənlər əsasında müxtəlif modellər formalaşdırır."
 ],
 [
  "3",
  "43",
  3,
  "Xüsusiyyət nəyi ifadə edir, etiket nəyi ifadə edir? Etiketlər hansı mənşəyə malik olur və müraciətlərin bölüşdürülməsi məsələsindəki etiket hansı tipə aiddir?",
  "Xüsusiyyət modelin girişinə verilən, ölçülə bilən xassədir: mətnin sözləri, müraciət kanalı, mətnin uzunluğu. Etiket modelin proqnozlaşdırmağı öyrəndiyi cavabdır. Etiketlər insanların mühakiməsi, təşkilati qərarlar, qeydə alınmış nəticələr və birbaşa ölçülmüş kəmiyyətlər ola bilər. Baxılan məsələdə etiket təşkilati qərardır: müraciətə baxan və onu bağlayan şöbə."
 ],
 [
  "3",
  "44",
  7,
  "Maşın öyrənməsinin üç istiqaməti hansı əlamətə görə fərqləndirilir?",
  "Əks əlaqənin növünə görə. Nəzarətli öyrənmə: hər nümunə üçün düzgün cavab verilir. Nəzarətsiz öyrənmə: əks əlaqə mövcud deyil, struktur axtarılır. Möhkəmləndirici öyrənmə: hərəkətlərə görə ədədi mükafat verilir, əksər hallarda gecikdirilmiş formada."
 ],
 [
  "3",
  "44",
  8,
  "«Nəzarətsiz öyrənmə» termini insanın iştirakının olmaması anlamına gəlirmi?",
  "Xeyr. İnsan verilənləri və xüsusiyyətləri seçir, qrupların sayını müəyyən edir, nəticəni şərh edir. «Nəzarətsiz» termini yalnız etiketlərin olmamasını bildirir."
 ],
 [
  "4",
  "41",
  2,
  "Logistik reqressiya xətti reqressiyadan nə ilə fərqlənir?",
  "xətti reqressiya ədəd proqnozlaşdırır. Logistik reqressiya xüsusiyyətlərin çəkili cəmini S- şəkilli funksiyadan keçirir, 0 ilə 1 arasında qiymətləndirmə alır və hədd vasitəsilə obyekti sinfə aid edir, yəni klassifikasiya tapşırığını həll edir."
 ],
 [
  "4",
  "41",
  3,
  "Test verilənləri varsa, validasiya verilənləri nəyə lazımdır?",
  "model və hiperparametrlərin seçilməsi üçün. Seçim test verilənlərinə əsasən aparılsa, yekun qiymətləndirmə şişirdilmiş olacaq, çünki seçim artıq bu verilənlərə uyğunlaşdırılıb."
 ],
 [
  "4",
  "41",
  6,
  "1000 müraciətdən 50-si təcilidir. Model həmişə «təcili deyil» cavabı verir. Onun düzgünlük payı və əhatəliliyi nəyə bərabərdir?",
  "düzgünlük payı – 95 %, əhatəlilik – 0. Bu, balanssız verilənlərdə düzgünlük payının niyə yanıltdığını göstərir."
 ],
 [
  "4",
  "41",
  8,
  "Model təlim verilənləri üzərində 2 %, validasiya verilənləri üzərində isə 25 % xəta göstərir. Bu nədir və nə etmək olar?",
  "həddən artıq uyğunlaşma əlamətləri. Modeli sadələşdirmək və ya mürəkkəbliyini məhdudlaşdırmaq, requlyarlaşdırma tətbiq etmək, daha çox verilən toplamaq, mürəkkəbliyi çarpaz validasiya ilə seçmək və verilənləri sızmaya görə yoxlamaq olar."
 ],
 [
  "5",
  "20",
  3,
  "Çəki nədir və onun qiyməti haradan yaranır?",
  "çəki girişin neyronun nəticəsinə hansı istiqamətdə və nə dərəcədə təsir etdiyini göstərən parametrdir. Çəkilərin qiymətini insan seçmir. Onlar kiçik təsadüfi qiymətlərlə başlayır və öyrənmə zamanı səhvlərin tədricən azaldılması yolu ilə tapılır."
 ],
 [
  "5",
  "20",
  5,
  "Bias parametri nədir və niyə lazımdır?",
  "bias parametri çəkili cəmə əlavə olunan və girişlərdən asılı olmayan parametrdir. O, ayrıca giriş deyil. Yalnız çəkili cəmdən istifadə olunsaydı, neyronun qərarının başlanğıc nöqtəsi həmişə eyni yerdə qalardı. Bias parametri bu başlanğıc nöqtəsini dəyişməyə imkan verir və çəkilər kimi öyrənmə zamanı tapılır."
 ],
 [
  "5",
  "20",
  9,
  "Xətanın geriyə yayılması ilə qradiyent enməsi arasında fərq nədir?",
  "xətanın geriyə yayılması hər çəkinin və bias parametrinin itkiyə necə təsir etdiyini, yəni qradiyenti hesablayır. Hesablama çıxış layından giriş layına doğru aparılır. Qradiyent enməsi isə bu məlumatdan istifadə edərək parametrləri itkini azaldan istiqamətdə yeniləyir."
 ],
 [
  "5",
  "20–21",
  11,
  "Epoxa və paket nədir? Təlim verilənləri 10 000 nümunədən, paket isə 100 nümunədən ibarətdirsə, bir epoxada parametrlər neçə dəfə yenilənir?",
  "paket parametrlərin bir dəfə yenilənməsi üçün birlikdə istifadə olunan nümunələr qrupudur. Epoxa bütün təlim verilənlərinin şəbəkədən bir dəfə tam keçməsidir. Verilmiş halda bir epoxa 100 paketdən ibarətdir və parametrlər 100 dəfə yenilənir."
 ],
 [
  "6",
  "15",
  2,
  "Mətn klassifikasiyası ilə məlumatın çıxarılması arasında hansı fərq var?",
  "mətn klassifikasiyası bütöv mətnə bir kateqoriya verir, məsələn müraciəti «kommunal xidmətlər» kateqoriyasına aid edir. Məlumatın çıxarılması isə mətnin içindən konkret faktları - ad, tarix, ünvan - seçib çıxarır."
 ],
 [
  "6",
  "15",
  6,
  "Təsvirin klassifikasiyası ilə obyektlərin aşkarlanması arasında hansı fərq var?",
  "təsvirin klassifikasiyası «Təsvirdə nə var?» sualına cavab verir və bütöv təsvirə bir etiket verir. Obyektlərin aşkarlanması «Hansı obyektlər var və onlar haradadır?» sualına cavab verir: hər obyekt üçün kateqoriyanı və təsvirdəki yerini göstərir."
 ],
 [
  "6",
  "15",
  8,
  "OCR nədir və NLP-dən nə ilə fərqlənir?",
  "optik simvol tanıma (OCR) təsvirdəki çap olunmuş və ya əlyazma mətni maşın tərəfindən oxuna bilən mətnə çevirir. OCR təsvirdə görünən simvolları çıxarır, NLP isə alınmış mətnin mənasını emal edir, məsələn sənəddən ad və tarix çıxarır."
 ],
 [
  "6",
  "16",
  10,
  "Sistemi multimodal edən nədir? Multimodal sistem bütün modalıqlardan eyni vaxtda istifadə etməlidirmi?",
  "sistemi multimodal edən onun birdən çox modalıqdan gələn məlumatı emal etmək və ya birləşdirmək imkanıdır. Sistemin bütün modalıqlardan eyni vaxtda istifadə etməsi vacib deyil: bəzi sorğularda yalnız mətnlə, digərlərində mətn və təsvirlə işləyə bilər. Multimodallıq girişə, çıxışa və ya hər ikisinə aid ola bilər."
 ],
 [
  "7",
  "17",
  1,
  "Generativ tapşırıq klassifikasiya tapşırığından nə ilə fərqlənir?",
  "nəticənin formasına görə. Klassifikasiyada sistem əvvəlcədən müəyyən edilmiş siyahıdan kateqoriya seçir, məsələn müraciəti «yol təsərrüfatı» şöbəsinə aid edir. Generativ tapşırıqda yeni məzmun yaradır, məsələn cavab məktubunun layihəsini hazırlayır."
 ],
 [
  "7",
  "17",
  4,
  "Avtoreqressiv model ilə diffuziya modeli arasında əsas fərq nədir?",
  "avtoreqressiv model nəticəni hissə-hissə qurur və hər yeni hissəni əvvəl yaratdığı hissələrə əsaslanaraq əlavə edir; bu, mətn, kod və nitq üçün xarakterikdir. Diffuziya modeli təsadüfi küydən başlayır və onu addım-addım təmizləyərək quruluşlu məzmuna çevirir; bu, təsvir və video generasiyasında geniş yayılıb."
 ],
 [
  "7",
  "17",
  5,
  "Təməl model nədir və niyə «təməl» adlanır?",
  "geniş və müxtəlif verilənlər üzərində böyük miqyasda öyrədilmiş və çoxlu tətbiqi tapşırığa adaptasiya oluna bilən modeldir. Ad onun mərkəzi, lakin natamam rolunu bildirir: o, hazır tətbiq deyil, çoxlu tətbiqin üzərində qurulduğu bazadır."
 ],
 [
  "7",
  "18",
  12,
  "Hallusinasiya nədir və yaradılmış məzmun niyə insan tərəfindən yoxlanılmalıdır?",
  "hallusinasiya inandırıcı görünən, lakin faktlara uyğun olmayan yaradılmış məzmundur. Generativ modelin əsas məqsədi faktların doğruluğunu ayrıca yoxlamaq olmadığı üçün əlavə yoxlama mexanizmləri olmadan belə səhvlər yarana bilər və onlar düzgün məlumatdan görünüşcə fərqlənmir. Məzmun həmçinin qərəzli ola, hüquqi problemlər yarada və ya sui-istifadə oluna bilər. Buna görə o, məsul şəxsin faktlara, qaydalara və ədalətə görə yoxlamalı olduğu layihədir."
 ],
 [
  "8",
  "16",
  2,
  "Token ilə embedding arasında fərq nədir?",
  "token mətnin vahididir və lüğətdə nömrə (token ID) ilə təmsil olunur. Embedding isə həmin tokenin modeldəki öyrənilmiş ədədi təqdimatıdır: çox sayda ədəddən ibarətdir və təlim zamanı dəyişir."
 ],
 [
  "8",
  "17",
  5,
  "Self-attention nə edir?",
  "self-attention tokenlər arasındakı əlaqələrə müxtəlif çəkilər verən riyazi mexanizmdir və hər tokenin təqdimatına eyni mətndəki əlaqəli tokenlərdən məlumat daxil edir. Bu, insan diqqəti deyil: model heç nəyə «baxmır», yalnız öyrənilmiş parametrlər əsasında çəkilər hesablayır."
 ],
 [
  "8",
  "17",
  7,
  "Kontekst pəncərəsi modelin yaddaşıdırmı?",
  "xeyr. Kontekst pəncərəsi cari inference zamanı birbaşa emal oluna bilən tokenlərin həddidir. Məlumat pəncərədən çıxdıqda, sistem onu yenidən əlavə etmədikcə model ona birbaşa çıxış edə bilmir. Modelin ümumi bilikləri isə kontekstdə deyil, təlim zamanı formalaşmış çəkilərdədir."
 ],
 [
  "9",
  "21",
  6,
  "Ssenari. Əməkdaş prompta «Uydurma və uzun yazma» məhdudiyyətini əlavə edib. Bu məhdudiyyəti necə yaxşılaşdırmaq olar və o, nəyə zəmanət vermir?",
  "məhdudiyyəti konkret və pozitiv yazmaq lazımdır: «Yalnız müraciətin mətnindəki faktlardan istifadə et; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Cavab 120-150 söz olsun.» Bu məhdudiyyət uydurma riskini azaldır, lakin faktiki düzgünlüyə zəmanət vermir; nəticə yenə yoxlanılmalıdır."
 ],
 [
  "9",
  "21",
  7,
  "Nümunəsiz, bir nümunəli və bir neçə nümunəli prompt arasında fərq nədir? Nümunə nə vaxt əlavə olunur?",
  "nümunəsiz promptda yalnız təlimat verilir, bir nümunəli promptda bir nümunə, bir neçə nümunəli promptda isə bir neçə nümunə əlavə olunur. Kurs qaydasına görə əvvəl aydın nümunəsiz promptla sınamaq olar; format, üslub və ya kateqoriya davranışı qeyri-müəyyəndirsə, nümunə əlavə edilir."
 ],
 [
  "9",
  "21",
  8,
  "Bir neçə nümunəli prompt ilə əlavə təlim (fine-tuning) arasında fərq nədir?",
  "bir neçə nümunəli promptda nümunələr yalnız cari promptun içindədir; modelin çəkiləri dəyişmir və nümunələrin təsiri yalnız həmin tapşırıqda qalır. Əlavə təlim isə modelin çəkilərini dəyişən ayrıca təlim prosesidir."
 ],
 [
  "10",
  "20",
  2,
  "Ekspert sisteminin əsas komponentləri hansılardır? Bilik ilə mexanizmin ayrılması nə üçün faydalıdır?",
  "bilik bazası, faktlar (iş yaddaşı), nəticəçıxarma mexanizmi, izah modulu və istifadəçi interfeysi; sistemdən kənarda ekspert və bilik mühəndisi iştirak edir. Ayrılma sayəsində qayda dəyişdikdə yalnız bilik bazası yenilənir, mexanizm isə dəyişmir."
 ],
 [
  "10",
  "20",
  8,
  "RAG nədir? Retrieve, Augment, Generate nəyi bildirir?",
  "RAG sorğuya uyğun məlumatı xarici mənbədən sorğu zamanı tapıb modelin kontekstinə əlavə edən və bu kontekst əsasında cavab yaradan yanaşmadır. Retrieve fraqmentlərin tapılması, Augment onların kontekstə əlavə edilməsi, Generate cavabın yaradılmasıdır. Modelin çəkiləri dəyişmir."
 ],
 [
  "10",
  "21",
  10,
  "Vektor bazası nə edir? Semantik axtarış açar söz axtarışından nə ilə fərqlənir?",
  "vektor bazası embedding-ləri fraqmentlər və metaverilənlərlə saxlayır və sorğu vektoruna yaxın vektorları tapır; mənanı başa düşmür. Açar söz axtarışı eyni sözləri, semantik axtarış oxşar mənanı axtarır. Dəqiq kod və maddə nömrələri də vacibdirsə, hibrid axtarış faydalıdır."
 ],
 [
  "11",
  "21",
  2,
  "Alətdən istifadə edən çatbot nə vaxt agent sayılmır?",
  "fərq çat pəncərəsində deyil, idarəetmə axınındadır. Çatbot bir aləti bir dəfə çağırıb cavab verirsə və sonrakı addımı insan seçirsə, o, köməkçidir. Agentdə isə sistem verilmiş sərhədlər daxilində növbəti addımı özü seçir, əməliyyat icra edir, nəticəni yoxlayır və dövrəni davam etdirir."
 ],
 [
  "11",
  "21",
  7,
  "Model «Saat 10:00-a görüş yaradıldı» yazıb. Görüşün həqiqətən yaradıldığını demək üçün nə lazımdır?",
  "modelin mətni əməliyyatın icrası deyil. Təqvim aləti düzgün parametrlərlə və icazə daxilində çağırılmalı, sistem uğurlu cavab qaytarmalı və yoxlama aparılmalıdır: görüş təqvimdə həqiqətən varmı. Cavab uğursuzluq və ya qismən icra da ola bilər."
 ],
 [
  "11",
  "22",
  11,
  "Ssenari. Qurum hər gün eyni formatlı Excel cədvəlini başqa sistemə köçürür; sahələr və addımlar dəyişmir. Rəhbər bunun üçün süni intellekt agenti tətbiq etmək istəyir. Bu qərarı qiymətləndirin.",
  "proses sabitdir, giriş strukturlaşdırılıb, ardıcıllıq dəyişmir və təbii dilin şərhi tələb olunmur. Belə proses üçün deterministik iş axını və ya RPA daha uyğundur: o, daha ucuz, proqnozlaşdırıla bilən, sınaqdan keçirmək və audit etmək üçün daha asandır. Agent əlavə xərc, mürəkkəblik və nəticələrdə qeyri-sabitlik gətirər, lakin əlavə dəyər yaratmaz. Bu halda «agent lazım deyil» düzgün cavabdır."
 ],
 [
  "1",
  "23",
  1,
  "«Süni intellekt» ifadəsinin iki denotatını göstərin.",
  "(a) Elmi-tədqiqat sahəsi (field of study); (b) həmin sahənin metodları əsasında yaradılmış sistemlər (AI systems)."
 ]
]
// Choices use phrases and numbers checked against the eleven PDFs.
const optionsPDF=[
 [
  "«İnsani üsulla hərəkət» (acting humanly)",
  "İnsani üsulla fikirləşmə (thinking humanly)",
  "Rasional üsulla hərəkət (acting rationally)",
  "Rasional üsulla fikirləşmə (thinking rationally)"
 ],
 [
  "Maşın öyrənməsi",
  "Dərin öyrənmə",
  "Süni intellekt",
  "Generativ süni intellekt"
 ],
 [
  "1955",
  "1950",
  "1956",
  "1997"
 ],
 [
  "mövqe axtarışı (search)",
  "dərin öyrənmə",
  "nitqin tanınması",
  "maşın tərcüməsi"
 ],
 [
  "Agent funksiyası",
  "Agent proqramı",
  "Mühit",
  "Sensor"
 ],
 [
  "Rasionallıq",
  "Öyrənmə",
  "Mükəmməllik",
  "Qavrama"
 ],
 [
  "Tam müşahidə olunan",
  "Qismən müşahidə olunan",
  "Stoxastik",
  "Dinamik"
 ],
 [
  "daxili vəziyyətin",
  "məqsədlərinin",
  "qaydalarının",
  "modelinin"
 ],
 [
  "Öyrənmə alqoritmi",
  "Model",
  "Etiket",
  "Xüsusiyyət"
 ],
 [
  "təşkilati qərar",
  "birbaşa ölçülmüş kəmiyyət",
  "insanların mühakiməsi",
  "qeydə alınmış nəticə"
 ],
 [
  "Əks əlaqənin",
  "Modelin",
  "Etiketin",
  "Məlumatın"
 ],
 [
  "etiketlərin",
  "verilənlərin",
  "xüsusiyyətlərin",
  "insanın"
 ],
 [
  "xətti reqressiya",
  "Logistik reqressiya",
  "Klassifikasiya",
  "Klasterləşdirmə"
 ],
 [
  "hiperparametrlərin",
  "etiketlərin",
  "nümunələrin",
  "xüsusiyyətlərin"
 ],
 [
  "95",
  "50",
  "100",
  "0"
 ],
 [
  "həddən artıq uyğunlaşma",
  "yetərsiz uyğunlaşma",
  "verilənlərin sızması",
  "klassifikasiya"
 ],
 [
  "çəki",
  "bias",
  "itki funksiyası",
  "aktivləşdirmə funksiyası"
 ],
 [
  "bias parametri",
  "çəki",
  "qradiyent",
  "epoxa"
 ],
 [
  "qradiyenti",
  "çəkini",
  "xətanı",
  "itkini"
 ],
 [
  "100",
  "10",
  "1000",
  "10 000"
 ],
 [
  "kateqoriya",
  "ünvan",
  "tarix",
  "ad"
 ],
 [
  "yerini",
  "adını",
  "sayını",
  "ölçüsünü"
 ],
 [
  "optik simvol tanıma",
  "təbii dilin emalı",
  "nitqin tanınması",
  "maşın tərcüməsi"
 ],
 [
  "multimodal",
  "generativ",
  "simvolik",
  "rasional"
 ],
 [
  "kateqoriya",
  "mətn",
  "məktub",
  "təsvir"
 ],
 [
  "təsadüfi küydən",
  "mətndən",
  "nümunədən",
  "verilənlərdən"
 ],
 [
  "adaptasiya",
  "klassifikasiya",
  "generasiya",
  "təlim"
 ],
 [
  "hallusinasiya",
  "klassifikasiya",
  "təlim",
  "generasiya"
 ],
 [
  "token",
  "embedding",
  "Transformer",
  "model"
 ],
 [
  "self-attention",
  "inference",
  "fine-tuning",
  "embedding"
 ],
 [
  "tokenlərin",
  "parametrlərin",
  "çəkilərin",
  "modellərin"
 ],
 [
  "konkret",
  "ümumi",
  "qeyri-müəyyən",
  "uzun"
 ],
 [
  "nümunəsiz",
  "bir nümunəli",
  "bir neçə nümunəli",
  "əlavə"
 ],
 [
  "Əlavə təlim",
  "Prompt",
  "Nümunə",
  "Kontekst"
 ],
 [
  "bilik bazası",
  "izah modulu",
  "istifadəçi interfeysi",
  "nəticəçıxarma mexanizmi"
 ],
 [
  "Augment",
  "Generate",
  "Retrieve",
  "RAG"
 ],
 [
  "semantik axtarış",
  "Açar söz axtarışı",
  "hibrid axtarış",
  "vektor bazası"
 ],
 [
  "insan",
  "agent",
  "sistem",
  "model"
 ],
 [
  "yoxlama",
  "planlaşdırma",
  "təlim",
  "axtarış"
 ],
 [
  "deterministik iş axını",
  "agent",
  "multi-agent sistem",
  "çatbot"
 ]
]
const bank=readings.map(([m,p,k,q,a],id)=>[m,p,q,a,...(optionsPDF[id]?.slice(1)||[null,null,null]),a,k,q])
function completion(id){
 if(id===0||subject)return ''
 const word=optionsPDF[id][0]
 const fragments=readings[id][4].split(/(?<=\.) (?=[A-ZŞƏÖÜÇİĞ«])/).filter(s=>s.includes(word))
 const sentence=(id===9||id===34?fragments.at(-1):fragments[0]).split(';')[0]
 return '<div class="excerpt"><small>PDF-dəki cavabı tamamla</small>'+sentence.replaceAll(word,'<b>_____</b>')+'</div>'
}

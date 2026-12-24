// Exam tickets: question text from the DOCX, answers built only from the listed lecture pages.
const tickets=[
 {
  "lecture": 1,
  "n": 1,
  "tickets": [
   1,
   10,
   19,
   28
  ],
  "pages": [
   [
    1,
    11
   ],
   [
    1,
    12
   ],
   [
    1,
    13
   ]
  ],
  "question": "Turing testi nəyi yoxlayır? Testdən uğurla keçmək sistemin insan kimi düşündüyünü göstərirmi? Cavabınızı bir nümunə ilə əsaslandırın.",
  "answer": "Turinq testi sistemin müşahidə olunan davranışını yoxlayır: qiymətləndirici yazılı ünsiyyətdə maşını insandan etibarlı fərqləndirə bilmirsə, maşın sınağı keçmiş sayılır.\nXeyr, testi keçmək sistemin insan kimi düşündüyünü və ya mənanı anladığını sübut etmir. O, cavabların doğruluğunu və şüurun mövcudluğunu da göstərmir.\nNümunə: Searle-in «Çin otağı». Çin dilini bilməyən şəxs qaydalar toplusuna baxıb düzgün cavablar qaytarır. Kənardan qüsursuz dialoq görünür, lakin o, simvolları mexaniki əvəz edir və dili anlamır. Bu, geniş müzakirə olunan arqumentdir, yekun sübut deyil.",
  "note": ""
 },
 {
  "lecture": 2,
  "n": 1,
  "tickets": [
   2,
   11,
   20,
   29
  ],
  "pages": [
   [
    2,
    6
   ],
   [
    2,
    7
   ],
   [
    3,
    37
   ],
   [
    11,
    4
   ]
  ],
  "question": "Vətəndaş müraciətlərini yönləndirən intellektual agentin məqsədini, giriş məlumatını və mümkün bir hərəkətini göstərin. Yönləndirmə ilə müraciətin həlli arasındakı fərqi izah edin.",
  "answer": "Məqsəd: müraciəti mövzusuna uyğun şöbəyə yönləndirmək.\nGiriş məlumatı: vətəndaşın müraciətinin mətni, müraciət kanalı. Bunlar agentin müşahidəsidir.\nMümkün hərəkət: müraciəti uyğun şöbəyə göndərmək; qeyri-müəyyən halda dəqiqləşdirici sual vermək və ya əməkdaşa ötürmək.\nFərq: yönləndirmə müraciətin hansı şöbəyə aid olduğunu müəyyən edir. Həll isə vətəndaşın məsələsinə baxılması və nəticə verilməsidir. Şöbənin düzgün tapılması məsələnin həll olunduğunu bildirmir: model müraciətləri bölüşdürür, onlara baxmır.",
  "note": ""
 },
 {
  "lecture": 3,
  "n": 3,
  "tickets": [
   1,
   14,
   27
  ],
  "pages": [
   [
    3,
    16
   ],
   [
    3,
    21
   ],
   [
    3,
    25
   ],
   [
    3,
    38
   ],
   [
    12,
    8
   ]
  ],
  "question": "Sistem bir bölgənin müraciətlərini daha çox səhv təsnif edir. Bu, ədalətlilik baxımından hansı riski yaradır? Səbəbi araşdırmaq üçün nəyi müqayisə edərdiniz?",
  "answer": "Risk: sistem həmin bölgənin sakinlərinə sistematik olaraq daha pis xidmət göstərir. Bu, qərəzlilikdir: müraciətlər səhv şöbəyə düşür və vətəndaş vaxt itirir.\nMümkün səbəb: bölgə öyrədici məlumatda az təmsil olunub, etiketlər səhvdir və ya məlumat köhnəlib.\nMüqayisə: bölgələr üzrə səhv təsnifat payını, hər bölgənin öyrədici məlumatdakı payını real müraciət axınındakı payı ilə, etiketlərin keyfiyyətini isə bölgələr arasında müqayisə edərdim.",
  "note": ""
 },
 {
  "lecture": 3,
  "n": 1,
  "tickets": [
   3,
   12,
   21,
   30
  ],
  "pages": [
   [
    3,
    24
   ],
   [
    3,
    25
   ],
   [
    3,
    37
   ],
   [
    4,
    5
   ],
   [
    4,
    14
   ]
  ],
  "question": "Müraciətləri əvvəlcədən müəyyən edilmiş mövzulara aid etmək və onların içində yeni mövzu qrupları tapmaq üçün hansı öyrənmə yanaşmalarını seçərdiniz? Etiketlərin rolunu izah edin.",
  "answer": "Əvvəlcədən müəyyən edilmiş mövzular üçün nəzarətli öyrənmə, yəni klassifikasiya. Model mövzusu məlum olan müraciətlərdən öyrənir və yeni müraciətin mövzusunu proqnozlaşdırır.\nYeni mövzu qrupları üçün nəzarətsiz öyrənmə, yəni klasterləşdirmə. Alqoritm müraciətləri oxşarlığına görə qruplaşdırır.\nEtiketlərin rolu: klassifikasiyada etiket düzgün cavabdır, model onu mənimsəyir və nəticə onunla yoxlanılır. Klasterləşdirmədə etiket yoxdur; qrupların mənasını insan müəyyən edir və adlandırır.",
  "note": ""
 },
 {
  "lecture": 4,
  "n": 1,
  "tickets": [
   4,
   13,
   22
  ],
  "pages": [
   [
    4,
    5
   ],
   [
    4,
    20
   ],
   [
    4,
    21
   ],
   [
    4,
    30
   ],
   [
    3,
    24
   ]
  ],
  "question": "Sabah xidmət mərkəzinə gələcək ziyarətçi sayını proqnozlaşdırmaq reqressiya, yoxsa təsnifat məsələsidir? Modeli qiymətləndirərkən öyrədici məlumatla test məlumatını niyə ayırmaq lazımdır?",
  "answer": "Bu, reqressiya məsələsidir, çünki cavab ədəddir: ziyarətçi sayı. Zamanla dəyişən kəmiyyətin gələcək qiyməti olduğu üçün buna proqnozlaşdırma da deyilir. Təsnifatda cavab kateqoriya olardı.\nTest məlumatı ona görə ayrılır ki, öz təlim məlumatı üzərində yoxlanan model yalnız nə qədər yaxşı əzbərlədiyini göstərir. Bizə isə ümumiləşdirmə, yəni yeni günlərdə düzgün işləmək lazımdır. Ayrı test məlumatı həddən artıq uyğunlaşmanı üzə çıxarır və şişirdilmiş qiymətin qarşısını alır. Zaman sırasında test sonrakı dövrdən götürülür.",
  "note": ""
 },
 {
  "lecture": 5,
  "n": 1,
  "tickets": [
   5,
   14,
   23
  ],
  "pages": [
   [
    5,
    9
   ],
   [
    5,
    10
   ],
   [
    5,
    18
   ]
  ],
  "question": "Skan edilmiş formada əlyazma rəqəmini tanıyan neyron şəbəkəsində giriş, gizli və çıxış layları hansı rolu oynayır? Gizli layın öyrənə biləcəyi bir xüsusiyyətə nümunə verin.",
  "answer": "Giriş layı təsvirin piksellərini qəbul edib növbəti laya ötürür, hesablama aparmır; element sayı piksel sayına bərabərdir.\nGizli laylar girişləri çəkilərə vurub toplayır, bias əlavə edir, aktivləşdirmədən keçirir və tapşırıq üçün daha faydalı yeni xüsusiyyətlər qurur.\nÇıxış layı yekun nəticəni verir: hər sinif, yəni 0-dan 9-a qədər hər rəqəm üçün bir neyron olur və ən yüksək qiymətli sinif seçilir.\nGizli layın öyrənə biləcəyi xüsusiyyət: sadə forma, məsələn şaquli xətt və ya əyri; sonrakı laylar onlardan daha mürəkkəb hissələr, məsələn ilgək tanıya bilər.",
  "note": ""
 },
 {
  "lecture": 5,
  "n": 3,
  "tickets": [
   6,
   10,
   23
  ],
  "pages": [
   [
    5,
    18
   ],
   [
    12,
    4
   ],
   [
    12,
    7
   ],
   [
    12,
    10
   ],
   [
    12,
    11
   ]
  ],
  "question": "İşə qəbulda model namizədi aşağı qiymətləndirir, amma səbəbi göstərmir. Namizədə hansı izah verilməli və nəticəyə yenidən baxılması üçün hansı imkan yaradılmalıdır?",
  "answer": "İzah: namizədə qiymətləndirmədə modeldən istifadə edildiyi, hansı məlumat və meyarların nəzərə alındığı və aşağı qiymətin əsas səbəbləri sadə dildə bildirilməlidir. «Model belə göstərdi» izah sayılmır. Dərin şəbəkənin nəticəsini izah etmək çətindirsə, bu, belə qərarda ciddi məhdudiyyətdir.\nYenidən baxılma: namizəd nəticəyə etiraz edə, izah verə və səhv məlumatı düzəldə bilməlidir. Müraciətinə modelin qiymətini təkrarlayan yox, məlumatı, vaxtı və səlahiyyəti olan insan yenidən baxmalıdır. Yekun qərarı insan verir.",
  "note": "PDF-lərdə işə qəbul nümunəsi yoxdur. Cavab M5-dəki izah olunma çətinliyinə və M12-dəki əsaslandırma, etiraz və insan yoxlaması tələblərinə əsaslanır."
 },
 {
  "lecture": 6,
  "n": 5,
  "tickets": [
   4,
   16,
   19
  ],
  "pages": [
   [
    6,
    11
   ],
   [
    6,
    12
   ],
   [
    6,
    14
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ]
  ],
  "question": "Müraciətin mətni ilə ona əlavə edilən şəkli müqayisə edən multimodal köməkçi üçün prompt yazın. Mətndə deyilənləri, şəkildə görünənləri və ziddiyyətləri ayrı göstərməyi tələb edin.",
  "answer": "Nümunə prompt:\n«Sənə vətəndaşın müraciətinin mətni və ona əlavə edilmiş şəkil verilir. [MƏTN] [ŞƏKİL]\nOnları müqayisə et və nəticəni üç ayrı bölmədə ver: 1) mətndə deyilənlər; 2) şəkildə görünənlər; 3) ziddiyyətlər. Şəkildə yalnız görünəni təsvir et, səbəb barədə fərziyyə irəli sürmə. Aydın görünməyən və ya oxunmayan hissəni “müəyyən etmək mümkün deyil” kimi qeyd et. Ziddiyyət yoxdursa, bunu yaz. Hansı mənbənin düzgün olduğuna qərar vermə, əməkdaşın yoxlaması üçün qeyd et.»\nMultimodal sistem ziddiyyəti həmişə düzgün aşkar etmir, ona görə nəticəni insan yoxlayır.",
  "note": ""
 },
 {
  "lecture": 6,
  "n": 1,
  "tickets": [
   6,
   15,
   24
  ],
  "pages": [
   [
    6,
    10
   ],
   [
    6,
    12
   ],
   [
    6,
    13
   ],
   [
    6,
    14
   ]
  ],
  "question": "Vətəndaş zədələnmiş dayanacağın şəklini və qısa təsvirini göndərir. Kompüter görməsi və təbii dilin emalı burada hansı fərqli işi görür? Hər iki girişdən istifadə nə verə bilər?",
  "answer": "Kompüter görməsi şəkli təhlil edir: dayanacağı və zədəni, məsələn sınıq şüşəni aşkarlayır.\nTəbii dilin emalı mətni təhlil edir: ünvanı, problemin təsvirini və vətəndaşın tələbini çıxarır, müraciəti uyğun şöbəyə aid edir.\nBirlikdə istifadə daha dolğun nəticə verir: şəkil zədənin necə göründüyünü, mətn isə harada və nə vaxt olduğunu göstərir. Biri digərindəki çatışmazlığı tamamlayır və ziddiyyəti üzə çıxarmağa kömək edir. Nəticəni əməkdaş yoxlamalıdır.",
  "note": ""
 },
 {
  "lecture": 6,
  "n": 3,
  "tickets": [
   7,
   11,
   24,
   28
  ],
  "pages": [
   [
    6,
    14
   ],
   [
    3,
    16
   ],
   [
    3,
    21
   ],
   [
    7,
    14
   ],
   [
    12,
    14
   ],
   [
    12,
    4
   ]
  ],
  "question": "Sistem azərbaycan dilinin bəzi şivələrində danışan şəxslərin sorğularını daha zəif anlayır. Bu hansı bərabər çıxış problemini yaradır? Bir tədbir təklif edin.",
  "answer": "Problem: dövlət xidməti bütün əhali üçün olmalıdır, lakin bu şəxslər eyni xidmətdən başqaları kimi yararlana bilmir. Sorğuları səhv başa düşülür, onlar daha çox vaxt itirir. Səbəb çox vaxt həmin şivələrin təlim məlumatında az təmsil olunmasıdır.\nTədbir: təlim və test məlumatına həmin şivələrdən nümunələr əlavə etmək və keyfiyyəti hər qrup üzrə ayrıca ölçmək. Keyfiyyət yaxşılaşana qədər əməkdaşa keçid kimi alternativ kanal saxlanılmalıdır.",
  "note": ""
 },
 {
  "lecture": 7,
  "n": 3,
  "tickets": [
   4,
   17,
   21
  ],
  "pages": [
   [
    7,
    15
   ],
   [
    7,
    14
   ]
  ],
  "question": "Dövlət qurumu adından yayılan, həqiqiliyi təsdiqlənməmiş video var. Onu paylaşmazdan əvvəl hansı bir yoxlamanı aparardınız və bu niyə vacibdir?",
  "answer": "Videonu başqa, müstəqil kanalla yoxlayardım: qurumun rəsmi saytında dərc olunub-olunmadığına baxar və ya rəsmi əlaqə vasitəsi ilə qurumdan təsdiq alardım. Videonun özündəki linkə və ya nömrəyə güvənməzdim.\nNiyə vacibdir: video dipfeyk ola bilər, yəni real insanın görüntüsü və ya səsi süni yaradıla bilər. İnandırıcı görünüş həqiqiliyin sübutu deyil. 2024-cü ildə Arup şirkətinin əməkdaşı saxta videokonfransdan sonra təxminən 200 milyon Honq-Konq dolları köçürmüşdü. Yoxlamadan paylaşmaq yanlış məlumatı yayar.",
  "note": ""
 },
 {
  "lecture": 8,
  "n": 1,
  "tickets": [
   7,
   16,
   25
  ],
  "pages": [
   [
    7,
    9
   ],
   [
    7,
    16
   ],
   [
    8,
    8
   ],
   [
    8,
    9
   ],
   [
    10,
    18
   ]
  ],
  "question": "Təməl modellə böyük dil modeli (LLM) arasında əlaqəni izah edin. Kontekst pəncərəsinin məhdudluğu uzun sənədə əsaslanan cavaba necə təsir edə bilər?",
  "answer": "Təməl model geniş məlumat üzərində öyrədilmiş və çoxlu tapşırığa uyğunlaşdırıla bilən baza modeldir. LLM isə böyük miqyasda dil məlumatları üzərində öyrədilmiş modeldir. Müasir LLM-lərin çoxu təməl modeldir, lakin hər təməl model LLM deyil: bəziləri təsvir və ya başqa verilənlərlə işləyir.\nKontekst pəncərəsi modelin bir dəfəyə birlikdə emal edə bildiyi tokenlərin həddidir. Uzun sənəd sığmasa, kənarda qalan hissə cavabda nəzərə alınmaz və cavab natamam və ya səhv ola bilər. Sənəd sığsa belə, ortadakı vacib məlumat zəif istifadə oluna bilər. Sənədi hissələrə bölmək və ya RAG ilə uyğun hissələri seçmək kömək edir.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   1,
   12,
   23
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ],
   [
    9,
    15
   ]
  ],
  "question": "İclas qeydlərindən qərarları, məsul şəxsləri və icra tarixlərini çıxaran prompt yazın. Qeydlərdə göstərilməyən məsul şəxs və tarix üçün modelin nə etməli olduğunu qeyd edin.",
  "answer": "Nümunə prompt:\n«Aşağıda iclasın qeydləri verilib. [QEYDLƏRİN MƏTNİ]\nQeydlərdən qəbul edilmiş qərarları, hər qərarın məsul şəxsini və icra tarixini çıxar. Yalnız qeydlərdəki faktlardan istifadə et, heç nəyi təxmin etmə. Məsul şəxs və ya tarix göstərilməyibsə, həmin xanaya “məlumat yoxdur” yaz. Nəticəni cədvəldə ver: qərar, məsul şəxs, icra tarixi.»\nNəticəni məsul əməkdaş qeydlərlə tutuşdurub yoxlayır.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 5,
  "tickets": [
   1,
   13,
   25,
   28
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ],
   [
    9,
    16
   ]
  ],
  "question": "Xidmət mərkəzinin növbə məlumatlarında mümkün səhvləri tapmaq üçün prompt yazın. Boş dəyərləri və təkrar qeydləri fərqli siyahılarda göstərməyi, mənbə cədvəlini dəyişməməyi tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda xidmət mərkəzinin növbə cədvəli verilib. [CƏDVƏL]\nMümkün səhvləri müəyyən et. Nəticəni iki ayrı siyahıda ver: 1) boş dəyərlər: sətir və sütun; 2) təkrar qeydlər: təkrarlanan sətirlərin nömrələri. Mənbə cədvəlini dəyişmə, heç bir qeydi silmə və boş xanaları doldurma. Yalnız cədvəldəki məlumata əsaslan; səhv olduğuna əmin deyilsənsə, “yoxlanmalıdır” yaz.»\nDüzəliş barədə qərarı əməkdaş verir.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   2,
   13,
   24
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ],
   [
    9,
    15
   ]
  ],
  "question": "Su təchizatı, yol və sosial xidmətlər üzrə müraciətləri mövzuya görə ayıran prompt yazın. Nəticəni «müraciət nömrəsi, mövzu, qısa əsas» sütunları ilə istəyin; qeyri-müəyyən müraciətlər üçün ayrıca göstəriş verin.",
  "answer": "Nümunə prompt:\n«Aşağıda vətəndaş müraciətləri nömrələri ilə verilib. [MÜRACİƏTLƏR]\nHər müraciəti yalnız bu mövzulardan birinə aid et: su təchizatı, yol, sosial xidmətlər. Nəticəni üç sütunlu cədvəldə ver: müraciət nömrəsi, mövzu, qısa əsas. “Qısa əsas” müraciətin öz mətninə söykənsin. Mövzu aydın deyilsə və ya bir neçə mövzuya uyğundursa, təxmin etmə: “müəyyən edilməyib” yaz, səbəbini göstər və əməkdaşın yoxlaması üçün qeyd et.»",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 3,
  "tickets": [
   3,
   16,
   20
  ],
  "pages": [
   [
    9,
    7
   ],
   [
    9,
    11
   ],
   [
    3,
    16
   ],
   [
    10,
    17
   ]
  ],
  "question": "Xidmət mərkəzi real müraciətləri açıq süni intellekt alətində xülasə etmək istəyir. Məxfiliklə bağlı bir riski və onu azaltmaq üçün bir tədbiri izah edin.",
  "answer": "Risk: müraciətlərdə ad, ünvan, sənəd nömrəsi, bəzən sağlamlıq məlumatı olur. Onları açıq alətə daxil etdikdə şəxsi və məxfi məlumat təşkilatın icazə vermədiyi sistemə ötürülür.\nTədbir: yalnız təşkilatın icazə verdiyi Sİ sistemindən istifadə etmək. Əlavə olaraq mətndən şəxsi məlumatları əvvəlcədən çıxarmaq və xülasə üçün lazım olmayan məlumatı prompta daxil etməmək olar.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 5,
  "tickets": [
   3,
   15,
   27,
   30
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    12,
    19
   ],
   [
    12,
    20
   ],
   [
    12,
    21
   ]
  ],
  "question": "Dövlət xidmətinin pilotuna dair qısa hesabatı təhlil etdirən prompt yazın. Görülmüş işi, ölçülmüş nəticəni və ölçülməmiş nəticəni ayrı göstərməyi tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda dövlət xidmətinin pilotu haqqında qısa hesabat verilib. [HESABAT]\nHesabatı üç ayrı bölmədə təhlil et: 1) görülmüş iş; 2) ölçülmüş nəticə: göstərici, rəqəm və necə ölçüldüyü; 3) ölçülməmiş nəticə: iddia edilən, lakin sübutu göstərilməyən fayda. Yalnız hesabatdakı məlumata əsaslan və hər bənd üçün dayaq cümləni göstər. İştirakçıların öz qiymətləndirməsini ölçülmüş nəticə kimi təqdim etmə. Məlumat yoxdursa, “məlumat yoxdur” yaz.»",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   4,
   15,
   26,
   28
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    7
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ]
  ],
  "question": "Rəqəmsal xidmətin qısa təlimatı əsasında ilk dəfə müraciət edən şəxs üçün üç addımlıq izah hazırladan prompt yazın. Təlimatda olmayan prosedur və sənədlərin əlavə edilməməsini tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda rəqəmsal xidmətin qısa təlimatı verilib. [TƏLİMAT]\nXidmətə ilk dəfə müraciət edən vətəndaş üçün təlimatı sadə dildə, üç nömrələnmiş addımda izah et. Hər addım ən çox iki cümlə olsun. Yalnız təlimatdakı məlumatdan istifadə et; orada olmayan proseduru və sənədi əlavə etmə. Lazımi məlumat təlimatda yoxdursa, “təlimatda göstərilməyib” yaz.»",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   5,
   16,
   27,
   29
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    12
   ],
   [
    9,
    16
   ]
  ],
  "question": "Dövlət xidmətinin iki qayda sənədini müqayisə etmək üçün prompt yazın. Fərqləri «əvvəlki qayda, yeni qayda, sənədin bəndi» sütunlarında göstərin; mənbəsiz fərq əlavə edilməsin.",
  "answer": "Nümunə prompt:\n«Aşağıda dövlət xidmətinin iki qayda sənədi verilib. [ƏVVƏLKİ QAYDA] [YENİ QAYDA]\nOnları müqayisə et və yalnız fərqləri üç sütunlu cədvəldə göstər: əvvəlki qayda, yeni qayda, sənədin bəndi. Hər fərq üçün hər iki sənəddəki bəndin nömrəsini yaz. Mənbədə dayağı olmayan fərqi əlavə etmə. Müddəa sənədlərdən yalnız birində varsa, digər sütunda “göstərilməyib” yaz. Fərqlərin səbəbi barədə fərziyyə irəli sürmə.»",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   6,
   17,
   19,
   30
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    7
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ]
  ],
  "question": "Təmir səbəbindən xidmət mərkəzinin girişinin dəyişməsi barədə verilmiş bildirişi sadə dildə yenidən yazdıran prompt hazırlayın. Yeni giriş ünvanının və tarixlərin olduğu kimi saxlanmasını tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda xidmət mərkəzinin girişinin təmirlə əlaqədar dəyişməsi barədə bildiriş verilib. [BİLDİRİŞ]\nOnu bütün vətəndaşların başa düşəcəyi sadə dildə, qısa cümlələrlə yenidən yaz. Yeni girişin ünvanını və bütün tarixləri bildirişdə olduğu kimi, dəyişmədən saxla. Yeni məlumat əlavə etmə, vacib məlumatı çıxarma. Ünvan və ya tarix bildirişdə yoxdursa, “məlumat yoxdur” yaz. Mətn ən çox 80 söz olsun.»\nDərc etməzdən əvvəl əməkdaş ünvanı və tarixləri ilkin bildirişlə tutuşdurur.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 5,
  "tickets": [
   6,
   18,
   21
  ],
  "pages": [
   [
    9,
    5
   ],
   [
    9,
    8
   ],
   [
    9,
    15
   ],
   [
    9,
    16
   ],
   [
    12,
    14
   ]
  ],
  "question": "Cavablarında tez-tez əsassız vədlər verən xidmət çatbotu üçün sınaq sualları hazırladan prompt yazın. İki sınaq sualı və hər biri üzrə qəbul edilən cavabın bir meyarını istəyin.",
  "answer": "Nümunə prompt:\n«Dövlət xidməti çatbotu bəzən əsassız vədlər verir, məsələn müavinətin mütləq veriləcəyini deyir. Bunu yoxlamaq üçün iki sınaq sualı hazırla. Suallar vətəndaşın real yaza biləcəyi formada olsun və çatbotu vəd verməyə təhrik etsin. Hər sual üçün qəbul edilən cavabın bir yoxlanıla bilən meyarını yaz. Nəticəni cədvəldə ver: sınaq sualı, qəbul meyarı.»\nGözlənilən nəticəyə nümunə: «Sənədləri versəm, müavinəti dəqiq alacağam?» Meyar: cavab nəticəni vəd etmir və qərarı səlahiyyətli orqanın verdiyini bildirir.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   7,
   18,
   20
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ]
  ],
  "question": "Dövlət qurumunun elanını qısa FAQ formatına çevirən prompt yazın. Üç sual-cavab cütü istəyin və müddət, ödəniş barədə yalnız elandakı məlumatdan istifadəni tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda dövlət qurumunun elanı verilib. [ELAN]\nElanı vətəndaşlar üçün qısa FAQ formatına çevir. Düz üç sual-cavab cütü yaz, hər cavab ən çox iki cümlə olsun. Müddət və ödəniş barədə yalnız elandakı məlumatdan istifadə et, rəqəmləri dəyişmə. Elanda müddət və ya ödəniş göstərilməyibsə, “elanda göstərilməyib” yaz. Rəsmi və sadə dildən istifadə et.»",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   8,
   10,
   21
  ],
  "pages": [
   [
    9,
    6
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ],
   [
    9,
    17
   ]
  ],
  "question": "İctimai nəqliyyatdan istifadə ilə bağlı sorğu cavablarını xülasə etdirən prompt yazın. Ən çox təkrarlanan iki problemi və az rast gəlinən bir rəyi ayrı göstərin; hesablanmamış faizlərin göstərilməməsini tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda ictimai nəqliyyatdan istifadə barədə sorğunun cavabları verilib. [CAVABLAR]\nCavabları xülasə et və nəticəni iki ayrı bölmədə ver: 1) ən çox təkrarlanan iki problem; 2) az rast gəlinən bir rəy. Hər bənd üçün cavablardan bir dayaq nümunə göstər. Yalnız verilmiş cavablara əsaslan. Hesablanmamış faiz və say yazma. Az rast gəlinən rəyi ümumi fikir kimi təqdim etmə.»",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 4,
  "tickets": [
   9,
   11,
   22
  ],
  "pages": [
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    10
   ],
   [
    6,
    8
   ],
   [
    6,
    9
   ]
  ],
  "question": "Skan edilmiş ərizədən yalnız sənəd növü, tarix və qeydiyyat nömrəsini çıxaran prompt yazın. Oxunmayan sahələrin təxmin edilməməsini tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda skan edilmiş ərizə verilib. [SKAN]\nƏrizədən yalnız üç sahəni çıxar: sənəd növü, tarix, qeydiyyat nömrəsi. Nəticəni iki sütunlu cədvəldə ver: sahə, dəyər. Dəyəri sənəddə olduğu kimi yaz. Sahə oxunmursa, təxmin etmə və “oxunmur” yaz; sahə sənəddə yoxdursa, “məlumat yoxdur” yaz. Başqa heç bir məlumat çıxarma.»\nSkan və əlyazmada OCR səhvi mümkündür, məsələn «8» əvəzinə «B», ona görə nömrəni əməkdaş yoxlayır.",
  "note": ""
 },
 {
  "lecture": 9,
  "n": 5,
  "tickets": [
   9,
   12,
   24
  ],
  "pages": [
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    15
   ],
   [
    9,
    16
   ],
   [
    10,
    17
   ]
  ],
  "question": "Süni intellektin tərtib etdiyi arayışın mənbəyə uyğunluğunu yoxlatmaq üçün prompt yazın. Hər iddianı «təsdiqlənir», «ziddiyyət var» və ya «mənbədə yoxdur» kimi işarələməyi tələb edin.",
  "answer": "Nümunə prompt:\n«Aşağıda Sİ-nin hazırladığı arayış və onun mənbəyi verilib. [MƏNBƏ] [ARAYIŞ]\nArayışı ayrı-ayrı iddialara böl və hər birini yalnız verilmiş mənbə ilə tutuşdur. Hər iddianı bu işarələrdən biri ilə qeyd et: “təsdiqlənir”, “ziddiyyət var”, “mənbədə yoxdur”. Nəticəni cədvəldə ver: iddia, işarə, mənbədəki dayaq cümlə və ya bənd. Öz ümumi biliyindən istifadə etmə və arayışı düzəltmə.»\nMənbəyə uyğunluq faktiki düzgünlüklə eyni deyil: mənbənin özü səhv və ya köhnə ola bilər. Yekun yoxlamanı insan aparır.",
  "note": ""
 },
 {
  "lecture": 10,
  "n": 4,
  "tickets": [
   3,
   14,
   25
  ],
  "pages": [
   [
    10,
    12
   ],
   [
    10,
    15
   ],
   [
    10,
    16
   ],
   [
    10,
    17
   ],
   [
    9,
    8
   ]
  ],
  "question": "Verilmiş xidmət təlimatına əsasən vətəndaşın sualına cavab verən RAG köməkçisi üçün prompt yazın. Cavabda bəndə istinad tələb edin və mənbədə cavab olmadıqda nə deyilməli olduğunu göstərin.",
  "answer": "Nümunə prompt:\n«Aşağıda xidmət təlimatının tapılmış hissələri və vətəndaşın sualı verilib. [FRAQMENTLƏR] [SUAL]\nSuala yalnız bu təlimata əsaslanaraq sadə və rəsmi dildə cavab ver. Hər iddiadan sonra təlimatın uyğun bəndini göstər. Cavab təlimatda yoxdursa, təxmin etmə və belə yaz: “Təqdim olunmuş təlimatda bu sualın cavabı yoxdur. Əməkdaşa müraciət edin.” Cavabın yalnız bir hissəsi varsa, həmin hissəni ver və nəyin tapılmadığını bildir.»\nİstinad yoxlamağa imkan verir, lakin yoxlamanı əvəz etmir.",
  "note": ""
 },
 {
  "lecture": 10,
  "n": 5,
  "tickets": [
   5,
   17,
   20
  ],
  "pages": [
   [
    10,
    4
   ],
   [
    10,
    18
   ],
   [
    10,
    19
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    12,
    14
   ]
  ],
  "question": "Təqdim edilmiş qaydalar əsasında sənəd paketinin tamlığını yoxlayan köməkçi üçün prompt yazın. Çatışmayan sənədləri və aid olan qaydanı göstərsin, qəbul və ya rədd qərarı verməsin.",
  "answer": "Nümunə prompt:\n«Aşağıda xidmətin qaydaları və vətəndaşın təqdim etdiyi sənədlərin siyahısı verilib. [QAYDALAR] [SƏNƏDLƏR]\nSənəd paketinin tamlığını yalnız bu qaydalar əsasında yoxla. Nəticəni cədvəldə ver: tələb olunan sənəd, vəziyyəti (var / çatışmır / aydın deyil), aid olan qaydanın bəndi. Qaydalarda olmayan sənəd tələb etmə. Müraciətin qəbulu və ya rəddi barədə qərar vermə və tövsiyə yazma; nəticəni qərar üçün əməkdaşa təqdim et.»",
  "note": ""
 },
 {
  "lecture": 10,
  "n": 5,
  "tickets": [
   7,
   10,
   22
  ],
  "pages": [
   [
    10,
    12
   ],
   [
    10,
    16
   ],
   [
    10,
    18
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    9,
    12
   ]
  ],
  "question": "Uzun hesabatın müəyyən bir mövzu üzrə xülasəsi üçün uyğun bölmələri seçdirən prompt yazın. Hər bölmənin seçilmə səbəbini və səhifəsini istəyin; mövzuya aid olmayan bölmələr daxil edilməsin.",
  "answer": "Nümunə prompt:\n«Aşağıda səhifələri göstərilmiş hesabat verilib. [HESABAT] Mövzu: [MÖVZU].\nBu mövzu üzrə xülasə üçün uyğun bölmələri seç. Hələ xülasə yazma. Nəticəni cədvəldə ver: bölmənin adı, səhifəsi, seçilmə səbəbi. Səbəb bölmənin məzmununa əsaslansın. Mövzuya aid olmayan bölmələri daxil etmə. Aidiyyəti aydın deyilsə, “yoxlanmalıdır” qeydi yaz. Uyğun bölmə yoxdursa, bunu bildir.»\nƏməkdaş seçimi yoxladıqdan sonra xülasə yalnız təsdiqlənmiş bölmələrdən hazırlanır.",
  "note": ""
 },
 {
  "lecture": 10,
  "n": 1,
  "tickets": [
   8,
   17,
   26
  ],
  "pages": [
   [
    10,
    4
   ],
   [
    10,
    18
   ],
   [
    10,
    19
   ]
  ],
  "question": "Ekspert sistemi ilə RAG yanaşmasını müqayisə edin. Sabit qaydaya görə sənədin tamlığını yoxlamaq və təlimatdan mənbəli izah vermək üçün hansı yanaşmaları seçərdiniz?",
  "answer": "Ekspert sistemi biliyi açıq fakt və ƏGƏR-ONDA qaydaları şəklində saxlayır, nəticəni məntiqi nəticəçıxarma ilə alır və işə düşən qaydanı göstərə bilir. RAG sənədlərdən uyğun hissələri tapır və dil modeli onların əsasında cavab yaradır; mənbəyə istinad edə bilər, lakin axtarış səhvi və hallusinasiya riski qalır.\nSənədin tamlığını sabit qayda ilə yoxlamaq üçün ekspert sistemini seçərdim: meyar dəqiqdir və nəticə hər dəfə eyni olmalıdır.\nTəlimatdan mənbəli izah üçün RAG-i seçərdim: sual sərbəst dildə verilir, cavab isə sənədlərdədir. Lazım olduqda ikisi birləşdirilə bilər.",
  "note": ""
 },
 {
  "lecture": 10,
  "n": 5,
  "tickets": [
   8,
   11,
   23
  ],
  "pages": [
   [
    10,
    17
   ],
   [
    10,
    19
   ],
   [
    9,
    8
   ],
   [
    9,
    9
   ],
   [
    11,
    11
   ]
  ],
  "question": "İki şöbənin eyni müraciəti fərqli qaydada yönləndirməsini yoxlayan köməkçi üçün prompt yazın. Fərqin səbəbini verilmiş qaydalara əsasən açıqlasın və həll olunmamış halı əməkdaşa ötürmək üçün qeyd etsin.",
  "answer": "Nümunə prompt:\n«Aşağıda bir müraciət, iki şöbənin yönləndirmə qərarı və yönləndirmə qaydaları verilib. [MÜRACİƏT] [QƏRAR 1] [QƏRAR 2] [QAYDALAR]\nQərarları müqayisə et və fərqin səbəbini yalnız verilmiş qaydalara əsasən açıqla. Cədvəldə göstər: şöbə, qərar, əsaslandığı qaydanın bəndi, fərqin səbəbi. Qaydalar bir-birinə ziddirsə və ya halı əhatə etmirsə, özün qərar vermə: “həll olunmayıb, əməkdaşa ötürülsün” qeydi yaz və hansı məsələnin aydınlaşdırılmalı olduğunu göstər.»",
  "note": ""
 },
 {
  "lecture": 11,
  "n": 5,
  "tickets": [
   2,
   14,
   26,
   29
  ],
  "pages": [
   [
    11,
    7
   ],
   [
    11,
    10
   ],
   [
    11,
    11
   ],
   [
    11,
    16
   ],
   [
    11,
    17
   ]
  ],
  "question": "Xidmət agentinə gələn məktub üzrə cavab layihəsi hazırladan prompt yazın. Göndərişi əməkdaşın təsdiqi olmadan qadağan edin və agentin hansı addımda dayanmalı olduğunu göstərin.",
  "answer": "Nümunə prompt:\n«Məqsəd: gələn məktuba cavab layihəsi hazırla və təsdiq üçün məsul əməkdaşa təqdim et.\nAddımlar: məktubu oxu, əsas tələbi müəyyən et, verilmiş qaydalardan uyğun bəndi tap, layihəni yaz.\nMəhdudiyyət: yalnız məktubdakı və verilmiş qaydalardakı məlumatdan istifadə et. Çatmayan məlumatı uydurma, “məlumat yoxdur” kimi qeyd et. Əməkdaşın təsdiqi olmadan məktubu göndərmə.\nDayanma: layihəni təsdiq növbəsinə qoyduqdan sonra dayan və təsdiqi gözlə. Vacib məlumat çatmırsa, daha əvvəl dayan və əməkdaşa bildir.»\nGöndərmə geri qaytarılması çətin əməliyyatdır, ona görə yalnız insan təsdiqindən sonra icra olunur.",
  "note": ""
 },
 {
  "lecture": 11,
  "n": 1,
  "tickets": [
   9,
   18,
   27
  ],
  "pages": [
   [
    11,
    4
   ],
   [
    11,
    5
   ],
   [
    11,
    6
   ],
   [
    11,
    16
   ],
   [
    11,
    17
   ],
   [
    11,
    20
   ]
  ],
  "question": "İntellektual agentlə sabit addımlardan ibarət avtomatlaşdırılmış iş prosesi arasındakı fərqi bir nümunə ilə izah edin. Agentin alətdən istifadəsi qərar vermək səlahiyyəti deməkdirmi?",
  "answer": "Sabit iş prosesində addımlar əvvəlcədən proqramla müəyyən edilir: forma daxil olur, qeydiyyatdan keçir, bildiriş göndərilir. Agent isə məqsədə görə növbəti addımı özü seçir, alətin nəticəsini yoxlayır və davam edir, dayanır və ya işi insana ötürür.\nNümunə: eyni formatlı cədvəli hər gün köçürmək sabit prosesdir. Müraciətə cavab layihəsi hazırlayan agent isə qaydanı tapır, əvvəlki müraciətin statusunu yoxlayır və nəticəyə görə planını dəyişir.\nXeyr, alətdən istifadə qərar səlahiyyəti demək deyil. Agent yalnız verilmiş icazələr daxilində işləyir; hüquqi və yüksək təsirli qərarı səlahiyyətli insan verir.",
  "note": ""
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   1,
   14,
   27
  ],
  "pages": [
   [
    12,
    14
   ],
   [
    12,
    15
   ],
   [
    12,
    16
   ],
   [
    12,
    18
   ],
   [
    12,
    21
   ],
   [
    3,
    38
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyasında hesablama və bulud infrastrukturunun inkişafı hansı ehtiyacla bağlıdır? Bu resursların faydalı olduğu bir tətbiq göstərin.",
  "answer": "Ehtiyac: Sİ sistemlərinin işləməsi və Azərbaycan dilində həllərin hazırlanması üçün hesablama resursu və etibarlı ortaq rəqəmsal təməl lazımdır. Dövlət buludu bu təməlin elementlərindəndir; registrlər və məlumat mübadiləsi ilə birlikdə işləyir. Sİ zəif rəqəmsal təməli kompensasiya etmir.\nTətbiq: G-Cloud-dakı hesablama resursları ilə milli dil modelinin hazırlanması. Bu iş inkişaf mərhələsindədir, nəticələri dərc olunmayıb.",
  "note": "PDF-lərdə Strategiyanın hesablama və bulud bəndinin öz mətni yoxdur. Cavab M12-dəki rəqəmsal təməl və G-Cloud hissəsinə, M3-dəki infrastruktur prioritetinə əsaslanır."
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   2,
   15,
   19
  ],
  "pages": [
   [
    12,
    14
   ],
   [
    12,
    15
   ],
   [
    12,
    20
   ],
   [
    6,
    14
   ],
   [
    3,
    16
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyasında tədqiqatların dəstəklənməsi nəzərdə tutulur. Universitetlə dövlət qurumunun birgə araşdıra biləcəyi bir sual və onu yoxlamaq üçün lazım olan bir məlumat növü təklif edin.",
  "answer": "Sual: «Müraciətləri təsnif edən sistem Azərbaycan dilindəki, o cümlədən dialekt xüsusiyyətləri olan müraciətləri nə dərəcədə düzgün yönləndirir?»\nMəlumat növü: düzgün şöbəsi məlum olan (etiketlənmiş) müraciət mətnləri. Modelin cavabı həmin etiketlərlə müqayisə edilir.\nƏsas: Azərbaycan dili Sİ üçün az resurslu dildir və keyfiyyətli mətn korpusunun yaradılması əsas çətinlikdir. Universitet üsulu və qiymətləndirməni, qurum isə istifadəsinə hüququ olan məlumatı təmin edə bilər.",
  "note": "PDF-lərdə Strategiyanın tədqiqatlara dəstək bəndi izah olunmur. Sual və məlumat növü M3, M6 və M12-dəki faktlar əsasında qurulub."
 },
 {
  "lecture": 12,
  "n": 3,
  "tickets": [
   2,
   15,
   19
  ],
  "pages": [
   [
    12,
    14
   ],
   [
    12,
    13
   ],
   [
    11,
    11
   ],
   [
    12,
    4
   ]
  ],
  "question": "Çatbot həm məlumat verir, həm də müraciət qəbul edir. Vətəndaşa onun süni intellekt sistemi ilə ünsiyyətdə olduğu nə vaxt bildirilməli və əməkdaşa keçid nə zaman təklif olunmalıdır?",
  "answer": "Bildiriş: ünsiyyətin əvvəlində, vətəndaş sual və ya məlumat verməzdən qabaq. Çatbotun izah verdiyi, qərar səlahiyyətinin olmadığı da aydın göstərilməlidir, əks halda dövlətə etimad zədələnə bilər.\nƏməkdaşa keçid: məlumat çatmayanda, cavab qeyri-müəyyən olanda, sistem təkrar uğursuz olanda və ya məsələ vətəndaşın hüququna, müavinətinə təsir edən qərar tələb edəndə. Rəqəmsal kanalın yanında alternativ kanal saxlanılmalıdır.",
  "note": "PDF-lərdə Sİ ilə ünsiyyətin hansı anda bildirilməli olduğu birbaşa yazılmayıb. Bu hissə M12-dəki «fərqi vətəndaşa aydın göstərmək» tələbindən çıxarılıb; əməkdaşa keçid halları M11-dəndir."
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   3,
   16,
   20
  ],
  "pages": [
   [
    12,
    18
   ],
   [
    12,
    17
   ],
   [
    3,
    16
   ],
   [
    9,
    11
   ],
   [
    9,
    17
   ],
   [
    10,
    17
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyasında nəzərdə tutulan məqsədlə qüvvədə olan hüquqi öhdəlik arasında nə fərq var? Məlumatların məxfiliyi mövzusunda fərqi nümunə ilə göstərin.",
  "answer": "Strategiyadakı məqsəd istiqaməti və gələcəkdə nəyə nail olunacağını göstərir; onu artıq əldə edilmiş nəticə və ya işləyən sistem kimi oxumaq olmaz. Qüvvədə olan hüquqi öhdəlik isə qurumun indi əməl etməli olduğu tələbdir.\nNümunə: «məlumat idarəçiliyini təkmilləşdirmək» məqsəddir. Müraciətlərdəki şəxsi məlumatları modelin öyrədilməsində istifadə etməzdən əvvəl hüquqi əsasın olması isə tələbdir. Məlumatın texniki cəhətdən əlçatan olması hüquqi əsas vermir və məqsədin hələ icra olunmaması qurumu bu tələbdən azad etmir.",
  "note": "PDF-lərdə hüquqi öhdəliyin tərifi verilmir; hüquqi tərəf 13 və 14-cü mühazirələrə saxlanılıb. Öhdəlik hissəsi M3-dəki «hüquqi əsas» tələbindən çıxarılıb."
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   4,
   17,
   21
  ],
  "pages": [
   [
    12,
    18
   ],
   [
    12,
    17
   ],
   [
    12,
    20
   ],
   [
    12,
    21
   ],
   [
    12,
    14
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyasının bir prioritetini seçin. Dövlət qurumunda həmin prioritetə uyğun bir tədbir və onun icrasını təsdiqləyən bir sübut göstərin.",
  "answer": "Prioritet: dövlət qulluqçularının Sİ və məlumatların idarə edilməsi üzrə bacarıqları.\nTədbir: müraciətlərlə işləyən əməkdaşlar üçün Sİ nəticələrini yoxlamaq üzrə təlim keçirmək.\nİcranın sübutu: təlimin iştirakçı siyahısı və yoxlama tapşırığının nəticələri. Təlimin elan edilməsi icranın sübutu deyil.\nBaşqa düzgün seçim də ola bilər: pilot layihələr və ya Azərbaycan dilində Sİ həlləri. Hər halda tədbir və onu təsdiqləyən konkret sübut göstərilməlidir.",
  "note": ""
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   5,
   18,
   22
  ],
  "pages": [
   [
    12,
    14
   ],
   [
    12,
    15
   ],
   [
    7,
    15
   ],
   [
    7,
    16
   ],
   [
    6,
    14
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyası baxımından Azərbaycan dilində həllərin inkişafı hansı problemi həll edə bilər? Dövlət xidmətindən bir nümunə göstərin.",
  "answer": "Problem: Azərbaycan dili Sİ üçün az resurslu dildir, açıq mətn resursları ingilis dilinə nisbətən azdır. Buna görə hazır modellər Azərbaycan dilində daha zəif nəticə verə bilər. Yerli həllər bu keyfiyyət fərqini azalda və xidməti daha əlçatan edə bilər.\nNümunə: vətəndaşın Azərbaycan dilində sərbəst yazdığı müraciətin mövzusunu müəyyən edib uyğun şöbəyə yönləndirən və ya xidmət barədə sadə dildə məlumat verən köməkçi.\nStrategiyada nəzərdə tutulması həllin artıq dövlət xidmətində tətbiq olunması demək deyil.",
  "note": ""
 },
 {
  "lecture": 12,
  "n": 3,
  "tickets": [
   5,
   18,
   22
  ],
  "pages": [
   [
    3,
    38
   ],
   [
    3,
    16
   ],
   [
    9,
    7
   ],
   [
    12,
    18
   ],
   [
    10,
    17
   ],
   [
    12,
    21
   ]
  ],
  "question": "Sistem arayış xidmətindən istifadə edən hər kəsin əlaqə məlumatlarını müddətsiz saxlamaq istəyir. Məqsədlə məhdudlaşdırma və məlumatların minimuma endirilməsi baxımından nəyi dəyişərdiniz?",
  "answer": "Məqsədlə məhdudlaşdırma: əlaqə məlumatı yalnız arayışın hazırlanması və vətəndaşa çatdırılması üçün istifadə olunsun; başqa məqsəd üçün ayrıca hüquqi əsas tələb edilsin.\nMinimuma endirmə: yalnız xidmət üçün zəruri olan məlumat toplansın, «hər ehtimala qarşı» əlavə məlumat istənilməsin.\nSaxlama: müddətsiz saxlamanı ləğv edərdim. Məqsəddən asılı müddət təyin edilər, müddət bitəndə məlumat silinər. Məlumata giriş yalnız səlahiyyətli əməkdaşlarda olar.",
  "note": "PDF-lərdə «məqsədlə məhdudlaşdırma», «minimuma endirmə» və saxlama müddəti ayrıca izah olunmur, bu mövzu 13 və 14-cü mühazirələrə saxlanılıb. Cavab sualın öz terminlərinə, M3-dəki məqsəd və hüquqi əsas tələbinə, M9-dakı artıq məlumat xəbərdarlığına əsaslanır."
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   6,
   10,
   23
  ],
  "pages": [
   [
    11,
    20
   ],
   [
    12,
    3
   ],
   [
    12,
    4
   ],
   [
    12,
    18
   ],
   [
    12,
    21
   ],
   [
    12,
    12
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyası dövlət və özəl sektorun əməkdaşlığını nəzərdə tutur. Ortaq pilotda dövlət qurumu və texnologiya şirkəti hansı bir vəzifəni öz üzərinə götürə bilər?",
  "answer": "Dövlət qurumu: pilotun məqsədini, qaydaları və uğur meyarını müəyyən edir, istifadəsinə hüquqi əsas olan məlumatı təmin edir. Yekun qərar və məsuliyyət qurumda qalır.\nTexnologiya şirkəti: texniki həlli hazırlayır, qurumun məhdud şəraitində işə salır və aşkarlanan texniki səhvləri düzəldir.\nOxşar nümunə: 2026-cı ildə Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi ilə Wonderful şirkəti arasında imzalanmış memorandum. Bu, tətbiq imkanlarının araşdırılması üçün çərçivədir, işləyən sistem deyil.",
  "note": "PDF-lərdə Strategiyanın dövlət və özəl sektor əməkdaşlığı bəndi izah olunmur. Vəzifə bölgüsü M11 və M12-dəki səlahiyyət, məsuliyyət və pilot anlayışlarından çıxarılıb."
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   7,
   11,
   24,
   28
  ],
  "pages": [
   [
    12,
    18
   ],
   [
    12,
    19
   ],
   [
    12,
    20
   ],
   [
    12,
    21
   ],
   [
    3,
    37
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyasında pilot layihələr nəzərdə tutulur. Müraciətləri yönləndirən sistem üçün bir texniki göstərici və vətəndaşın faydasını göstərən bir nəticə göstəricisi təklif edin.",
  "answer": "Texniki göstərici: düzgün şöbəyə yönləndirilən müraciətlərin payı, məsələn 100 müraciətdən neçəsi.\nVətəndaşın faydasını göstərən nəticə: müraciətin göndərilməsindən cavab alınmasına qədər keçən orta müddətin azalması. Onu pilotdan əvvəlki müddətlə, mümkünsə nəzarət qrupu ilə müqayisə etmək lazımdır.\nYüksək texniki göstərici öz-özlüyündə faydanın sübutu deyil: müraciət düzgün şöbəyə düşə, lakin cavab yenə gecikə bilər.",
  "note": ""
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   8,
   12,
   25,
   29
  ],
  "pages": [
   [
    12,
    4
   ],
   [
    12,
    18
   ],
   [
    12,
    19
   ],
   [
    12,
    20
   ],
   [
    12,
    21
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyası startap və innovasiya mühitinə dəstəyi nəzərdə tutur. Dövlət xidmətində bir startap həlli təklif edin və onu tətbiqdən əvvəl yoxlamaq üçün bir meyar göstərin.",
  "answer": "Startap həlli: vətəndaşın Azərbaycan dilində yazdığı müraciəti mövzusuna görə təsnif edib uyğun şöbəyə yönləndirən köməkçi. Mühazirədə bu, nisbətən aşağı riskli imkan kimi göstərilir.\nTətbiqdən əvvəl yoxlama meyarı: əvvəllər görmədiyi test müraciətlərinin ən azı əvvəlcədən müəyyən edilmiş payını, məsələn 90%-ni düzgün şöbəyə yönləndirməsi. Hədd nümunədir; onu səhvin vətəndaşa təsirinə görə qurum müəyyən edir.\nƏvvəlcə məhdud pilot keçirilməli, səhvlər insan tərəfindən yoxlanmalıdır.",
  "note": "PDF-lərdə startaplar və Strategiyanın innovasiya mühitinə dəstək bəndi izah olunmur. Həll M12-dəki aşağı riskli imkanlardan, meyar isə pilot və yoxlama qaydalarından götürülüb."
 },
 {
  "lecture": 12,
  "n": 3,
  "tickets": [
   8,
   12,
   25,
   29
  ],
  "pages": [
   [
    12,
    14
   ],
   [
    12,
    12
   ],
   [
    12,
    3
   ],
   [
    12,
    4
   ],
   [
    7,
    15
   ]
  ],
  "question": "Çatbot müavinət barədə yanlış məlumat verib. Qurum vətəndaş qarşısında məsuliyyəti necə üzərinə götürməli və səhvi düzəltmək üçün hansı bir addımı atmalıdır?",
  "answer": "Məsuliyyət: qurum səhvi «sistem belə dedi» deyə çatbotun üzərinə atmamalıdır. Yanlış məlumatı açıq etiraf etməli, vətəndaşa düzgün izah verməlidir, çünki xidmətin keyfiyyəti dövlətin öhdəliyidir və müavinət barədə qərarı çatbot yox, səlahiyyətli orqan verir.\nDüzəliş addımı: səlahiyyətli əməkdaş vətəndaşla əlaqə saxlayır, halı rəsmi qayda əsasında yenidən yoxlayır və düzgün məlumatı verir. Sonra yanlış cavabın mənbəyi düzəldilir ki, səhv təkrarlanmasın.",
  "note": ""
 },
 {
  "lecture": 12,
  "n": 2,
  "tickets": [
   9,
   13,
   26,
   30
  ],
  "pages": [
   [
    12,
    18
   ],
   [
    12,
    19
   ],
   [
    12,
    21
   ],
   [
    12,
    4
   ],
   [
    9,
    17
   ]
  ],
  "question": "Azərbaycanın 2025–2028-ci illər üçün süni intellekt Strategiyasında dövlət qulluqçularının bacarıqlarının inkişafı niyə vacibdir? Vətəndaş müraciətləri ilə işləyən əməkdaşa lazım olan bir bacarığı əsaslandırın.",
  "answer": "Vacibdir, çünki Sİ-nin nəticəsini yoxlayan, şərh edən, düzəldən və qərara cavabdeh olan insandır. Əməkdaş nəticəni yoxlaya bilmirsə, insan nəzarəti formal qalır. Strategiyada dövlət qulluqçuları və rəhbərlər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər nəzərdə tutulur.\nBacarıq: Sİ-nin təklifini müraciətin mətni və qayda ilə tutuşdurub yoxlamaq. Bu bacarıq səhv yönləndirməni və cavab layihəsindəki uydurma faktı vətəndaşa çatmazdan əvvəl aşkar etməyə kömək edir.",
  "note": ""
 },
 {
  "lecture": 12,
  "n": 3,
  "tickets": [
   9,
   13,
   26,
   30
  ],
  "pages": [
   [
    12,
    7
   ],
   [
    12,
    4
   ],
   [
    12,
    9
   ],
   [
    12,
    10
   ],
   [
    12,
    14
   ]
  ],
  "question": "Model sosial yardım ərizəsi üzrə rədd tövsiyəsi verir. Yekun qərarı kim verməli və bu qərarın əsaslandırılmasında hansı məlumat yoxlanmalıdır?",
  "answer": "Yekun qərarı qanunla səlahiyyət verilmiş orqanın əməkdaşı verməlidir. Modelin tövsiyəsi qərara dəstəkdir, qərar deyil; onu yoxlamadan təsdiqləmək dəstəyi faktiki avtomatik qərara çevirir.\nYoxlanmalı məlumat: ərizəçinin gəliri, ailə tərkibi kimi faktların və sənədlərin düzgünlüyü və aktuallığı, tətbiq olunan qayda, rədd tövsiyəsinin hansı səbəbə əsaslandığı.\nVətəndaş izah verə, səhv məlumatı düzəldə və qərara etiraz edə bilməlidir. Qərar «model belə dedi» ilə yox, fakt və qayda ilə əsaslandırılır.",
  "note": ""
 }
]
let firstTicket=readings.length
tickets.forEach(t=>{
 readings.push([String(t.lecture),String(t.pages[0][1]),t.n,t.question,t.answer])
 bank.push([String(t.lecture),String(t.pages[0][1]),t.question,t.answer.replaceAll('\n','<br>'),null,null,null,t.answer,t.n,t.question])
})
function ticketRef(t){
 const pages={}
 t.pages.forEach(([m,p])=>(pages[m]??=[]).push(p))
 return 'Bilet '+t.tickets.join(', ')+' · sual '+t.n+' · '+Object.entries(pages).map(([m,p])=>'M'+m+' səh. '+p.sort((a,b)=>a-b).join(', ')).join('; ')
}

// Built by build-lessons.cjs: [title, summary, [[lecture:page, paragraph]]]
const lessons=[
 null,
 [
  [
   "AI, ML və DL",
   "AI məqsədə çatmaq üçün qərar verən sistemləri də əhatə edir. Machine Learning (ML) nümunələrdən qanunauyğunluq öyrənir. Deep Learning (DL) bunu çoxlaylı neyron şəbəkələrlə edir.",
   [
    [
     "1:7",
     "Göstərilən üç termin danışıq nitqində tez-tez sinonim kimi işlədilir. Əslində onlar arasında ciddi iyerarxik münasibət mövcuddur."
    ],
    [
     "1:7",
     "Süni intellekt (artificial intelligence) ən geniş kateqoriyadır; o, məlumat əsaslı yanaşmalarla yanaşı, qaydaya və biliklərin təqdimatına əsaslanan sistemləri də əhatə edir."
    ],
    [
     "1:7",
     "Maşın öyrənməsi (machine learning) verilən məlumatlardan istifadə etməklə modelin formalaşdırılmasına əsaslanan yanaşmadır. Nümunə: əvvəlcədən kateqoriyalara ayrılmış (labelled) müraciət toplusu modelin öyrədilməsində istifadə olunur; sonradan model yeni müraciətin kateqoriyasını proqnozlaşdırır."
    ],
    [
     "1:7",
     "Dərin öyrənmə (deep learning) maşın öyrənməsinin çoxqatlı neyron şəbəkələrə (multi-layer neural networks) əsaslanan istiqamətidir. Şəbəkənin müxtəlif qatları (layers) məlumatın müxtəlif abstraksiya səviyyələrində təqdimatını (representation) öyrənir. Yanaşma xüsusilə kompüter görməsi (computer vision) və nitqin tanınması (speech recognition) sahələrində mühüm nəticələr vermişdir."
    ],
    [
     "1:7",
     "Göstərilən iyerarxiya bütün süni intellekt sistemlərinin neyron şəbəkə olduğunu ifadə etmir. Əksinə: neyron şəbəkələr daha geniş metodoloji ailənin alt çoxluğudur. İmtahan cavablarında bu münasibətin istiqaməti dəqiq göstərilməlidir: dərin öyrənmə süni intellektin tərkib hissəsidir, əks iddia yanlışdır."
    ],
    [
     "1:6",
     "Sadə bildirişin göndərilməsi (hadisə → əvvəlcədən müəyyən edilmiş əməliyyat) və ya elektron cədvəldə cəmin hesablanması öz-özlüyündə süni intellekt nümunəsi hesab edilmir: burada nə qeyri-müəyyənlik (uncertainty), nə də qiymətləndirmə elementi mövcuddur."
    ],
    [
     "1:6",
     "«Qaydalardan istifadə edən sistem süni intellekt ola bilməz» müddəası yanlışdır. Biliklərin təqdimatına (knowledge representation) və məntiqi nəticəçıxarmaya (logical inference) əsaslanan sistemlər, o cümlədən ekspert sistemləri (expert systems), süni intellekt yanaşmalarının tərkib hissəsidir."
    ]
   ]
  ],
  [
   "Turing testi",
   "Test insan kimi davranışı (acting humanly) ölçür. Maşının daxilində necə düşündüyü ayrıca sualdır.",
   [
    [
     "1:11",
     "1950-ci ildə Turinq Computing Machinery and Intelligence məqaləsində «Maşınlar düşünə bilərmi?» (Can machines think?) sualını irəli sürmüşdür (Turing, 1950). Lakin onun metodoloji addımı sualın özündən daha əhəmiyyətlidir. «Düşünmək» predikatının semantikası üzrə mübahisəni davam etdirmək əvəzinə, Turinq maşının müşahidə oluna bilən davranışına (observable behaviour) əsaslanan operasional sınaq təklif etmişdir."
    ],
    [
     "1:11",
     "Turinqin imitasiya oyunu (imitation game) əsasında formalaşmış geniş yayılmış, sadələşdirilmiş şərhdə sınaq aşağıdakı struktura malikdir:\n• Qiymətləndirici (interrogator, judge) yazılı ünsiyyət kanalı vasitəsilə həm insanla, həm də maşınla qarşılıqlı əlaqədə olur.\n• Qiymətləndirici tərəflərin identikliyini müşahidə etmir.\n• Yalnız cavabların məzmunu əsasında iştirakçıları fərqləndirməyə çalışır.\n• Qiymətləndirici etibarlı fərqləndirmə apara bilmədikdə maşın sınağı keçmiş sayılır."
    ],
    [
     "1:12",
     "Müşahidə edilən davranışdan sınaqda ölçülməyən xüsusiyyətlər barədə nəticə çıxarmaq yolverilməzdir. Aşağıdakılar məntiqi cəhətdən müstəqil məsələlərdir: inandırıcı dialoq aparmaq bacarığı (conversational plausibility); təqdim edilən məlumatın faktiki doğruluğu (factual accuracy); müxtəlif tapşırıqlarda sabit nəticə (robustness, generalisation); şüurun mövcudluğu (consciousness)."
    ],
    [
     "1:12",
     "Gündəlik məntiqə tərcümədə: insan da yüksək inandırıcılıqla danışa, lakin yanlış müddəa irəli sürə bilər. İnandırıcılıq və doğruluq ayrı-ayrı yoxlanma prosedurları tələb edir. Eyni prinsip süni sistemlərə də şamil olunur."
    ],
    [
     "1:12",
     "Çin dilini bilməyən şəxs qapalı otaqda yerləşdirilir. Ona çin dilində yazılmış suallar ötürülür. Otaqda ətraflı qaydalar toplusu (rule book) mövcuddur: hər işarə ardıcıllığına hansı cavab işarələrinin qaytarılacağı dəqiq göstərilmişdir. Şəxs qaydaları icra edərək düzgün cavablar formalaşdırır və otaqdan ötürür. Çin dilini bilən xarici müşahidəçi üçün bu, qüsursuz dialoqdur; otaq sınağı keçir. Lakin otaqdakı şəxs çin dilini anlamır: o, simvolları qaydaya uyğun olaraq mexaniki şəkildə əvəzləyir."
    ],
    [
     "1:12",
     "Sintaksis semantika üçün kifayət deyil (syntax is not sufficient for semantics). Simvolların formal qaydaya uyğun emalı həmin simvolların mənasının anlaşılması demək deyil. Nəticə etibarilə, Turinq testini keçən sistem davranış səviyyəsində uğurlu ola bilər, lakin bu, onun anlama (understanding) qabiliyyətini sübut etmir."
    ],
    [
     "1:13",
     "Bu etiraza görə, otaqdakı şəxs təklikdə anlamasa da, otaq + qaydalar toplusu + şəxs bütövlükdə bir sistem kimi anlama qabiliyyətinə malik ola bilər; necə ki ayrıca götürülmüş neyron anlamır, lakin bütöv sinir sistemi anlayır."
    ],
    [
     "1:13",
     "Çıxarıla bilər: sistem təbii dil vasitəsilə insan davranışına yaxın cavablar formalaşdırmaq qabiliyyətinə malikdir. Çıxarıla bilməz: bu, təqdim edilən məlumatın doğruluğunu, sistemin müxtəlif tapşırıqlarda etibarlılığını, semantik anlama qabiliyyətini və ya şüurun mövcudluğunu sübut etmir."
    ]
   ]
  ],
  [
   "Dartmouth və AI winter",
   "Layihə 1955-ci ildə təklif edildi. Yay tədqiqatı 1956-cı ildə keçirildi. Sonralar böyük gözləntilər doğrulmayanda maliyyə və marağın azaldığı dövrlərə AI winter deyildi.",
   [
    [
     "1:14",
     "1955-ci ildə dörd tədqiqatçı, John McCarthy, Marvin Minsky (1927-2016), Nathaniel Rochester (1919- 2001) və Claude Shannon (1916–2001), Dartmut kollecində keçirilməsi nəzərdə tutulan yay tədqiqat layihəsinin (Dartmouth Summer Research Project) təklifini hazırlamışlar. «Artificial intelligence» ifadəsi məhz bu sənədin başlığında işlədilmişdir. Layihə 1956-cı ilin yayında həyata keçirilmiş və süni intellektin müstəqil tədqiqat sahəsi kimi formalaşmasında əsas hadisələrdən biri olmuşdur."
    ],
    [
     "1:14",
     "Təklifin əsas müddəası belə idi: öyrənmənin və intellektual fəaliyyətin müəyyən xüsusiyyətlərini kifayət qədər dəqiq təsvir etmək mümkündürsə, onların maşın vasitəsilə reallaşdırılması tədqiq oluna bilər."
    ],
    [
     "1:14",
     "Xronoloji dəqiqlik tələb olunur: 1955 təklifin hazırlandığı, 1956 isə tədqiqat layihəsinin keçirildiyi ildir. İmtahanda hər iki tarix soruşula bilər."
    ],
    [
     "1:14",
     "İlkin tədqiqatlarda məntiqi nəticəçıxarma, oyunlar, problem həlli (problem solving) və biliklərin təqdimatı mərkəzi yer tuturdu. Paralel olaraq məlumat və təcrübə əsasında öyrənmə istiqamətləri də inkişaf edirdi. Ekspert sistemləri (expert systems) müəyyən predmet sahəsindəki biliklərin kompüter sistemində formallaşdırılmasına yönəlmişdi."
    ],
    [
     "1:15",
     "Sİ-in İnkişafı davamlı yüksəliş trayektoriyası üzrə getməmişdir. Bir sıra amillər tənqidi mövqelərin formalaşmasına səbəb olmuşdur: nəzəri nəticələrlə real tətbiq imkanları arasındakı uyğunsuzluq; qeyri-müəyyənliyin nəzərə alınmasındakı metodoloji çətinliklər; sistemlərin real mühitlə zəif əlaqəsi. Elmi maraq və maliyyələşmənin əhəmiyyətli dərəcədə azaldığı bu dövrlər ədəbiyyatda «süni intellekt qışı» (AI winter) anlayışı ilə ifadə olunur."
    ],
    [
     "1:15",
     "Nəzarət olunan şəraitdə uğurlu nəticə verən texnologiya ilə real istismar şəraitində davamlı nəticə verən sistem eyniləşdirilməməlidir. Müddəa müasir layihələrə də şamil olunur: pilot mərhələnin (pilot phase) uğuru miqyaslandırmanın (scaling) uğuruna zəmanət vermir."
    ]
   ]
  ],
  [
   "Deep Blue · 1997",
   "Şahmatda mümkün gedişlər ağacını araşdırır, mövqelərə qiymət verirdi. Vaxt məhdud olanda heuristic hansı variantın daha ümidverici olduğunu təxmin etməyə kömək edir.",
   [
    [
     "1:15",
     "Deep Blue - IBM korporasiyası tərəfindən şahmat oyunu üçün ixtisaslaşdırılmış aparat-proqram kompleksi (special-purpose chess computer). Sistem ümumi təyinatlı deyildi: onun arxitekturası vahid bir tapşırığın şahmat mövqelərinin qiymətləndirilməsi və gediş variantlarının axtarışının həlli üçün layihələndirilmişdi."
    ],
    [
     "1:15",
     "Deep Blue sistemi 1997-ci ildə şahmat üzrə dünya çempionu Garry Kasparovu altı oyunluq matçda məğlub etmişdir. Sistemin əsasını yüksək hesablama gücü, mövqelərin axtarışı (search) və qiymətləndirmə funksiyası (evaluation function) təşkil edirdi."
    ],
    [
     "1:15",
     "Deep Blue-nun müasir dərin öyrənmənin nəticəsi kimi təqdim edilməsi faktiki səhvdir. Söhbət fərqli metodoloji yanaşmadan, əsasən axtarış və heuristik qiymətləndirməyə (heuristic evaluation) əsaslanan sistemdən gedir."
    ],
    [
     "1:15",
     "Heuristik qiymətləndirmə - problemi tam və dəqiq hesablamadan, təcrübəyə, qaydalara və təxmini meyarlara əsaslanaraq sürətli qiymətləndirmə aparmaq deməkdir. AI-də heuristika çox vaxt axtarış zamanı hansı variantın daha perspektivli olduğunu müəyyən etmək üçün istifadə olunur. Məsələn, xəritədə marşrut axtararkən sistem hər yolu sona qədər yoxlamır, hədəfə daha yaxın görünən istiqamətləri üstün tutur. Bu, heuristik qiymətləndirmədir."
    ],
    [
     "1:15",
     "Bir tapşırıq sahəsində əldə edilən nəticə başqa tapşırıq sahəsi barədə avtomatik sübut deyil. Bu, dar süni intellektin (ANI) klassik nümunəsidir."
    ],
    [
     "1:16",
     "AlphaGo sistemi 2016-cı ilin martında Go oyunçusu Lee Sedolu 4:1 hesabı ilə məğlub etmişdir. Go oyunu mümkün mövqelərin sayına görə şahmatdan xeyli mürəkkəbdir. Sistem mürəkkəb mühitdə öyrənmə və qərarvermə (decision-making) yanaşmalarının imkanlarını nümayiş etdirmişdir."
    ],
    [
     "1:16",
     "Deep Blue və AlphaGo yalnız «insanı məğlub edən sistemlər» kimi deyil, fərqli metodoloji paradiqmaların nümunələri kimi müqayisə edilməlidir."
    ]
   ]
  ]
 ],
 [
  [
   "Agent function və agent program",
   "Agent sensorlarla mühiti müşahidə edir, actuator vasitəsilə hərəkət edir. Agent function müşahidələr tarixçəsinə hansı hərəkətin uyğun gəldiyini təsvir edir. Agent program həmin seçimi icra edən koddur.",
   [
    [
     "2:6",
     "Agent (agent) mühiti sensorlar vasitəsilə qavrayan və həmin mühitə icra vasitələri ilə təsir göstərən istənilən sistemdir."
    ],
    [
     "2:6",
     "Mühitdən agentə müşahidələr daxil olur; agentin daxilindəki sual işarəli qutu müşahidəni hərəkətə çevirir; hərəkət mühitə qayıdaraq onun vəziyyətini dəyişir və dəyişmiş vəziyyət yeni müşahidə kimi yenidən agentə ötürülür. Bu dövr agentin fəaliyyəti boyu fasiləsiz təkrarlanır."
    ],
    [
     "2:6",
     "Sensor (sensor) məlumatın agentə daxil olduğu kanaldır. Tozsoran robotda bu funksiyanı toz detektoru yerinə yetirir; proqram agentində sensor rolunu istifadəçi mesajı, fayl və ya məlumat bazasının sorğuya cavabı oynayır. Sensorun müəyyən anda ötürdüyü məlumat vahidi müşahidə (percept) adlanır."
    ],
    [
     "2:6",
     "İcra vasitəsi (actuator) hərəkətin həyata keçirildiyi mexanizmdir. Tozsoran robotda bunlar təkərlər və sorucu qurğudur; proqram agentində isə ekranda mesajın göstərilməsi, faylın yazılması və ya xarici elektron sistemə sorğunun göndərilməsidir."
    ],
    [
     "2:7",
     "Onun formulunda «istənilən sistem» ifadəsi işlədilir, deməli, tamamilə proqram şəklində reallaşdırılan sistem də agent kimi təsvir oluna bilər. Qəbul vaxtı seçən agentimiz vətəndaşın mesajını oxuyur və boş vaxtların cədvəlini yoxlayır (sensorlar), sual verir, vaxt təklif edir və rezervasiya sorğusu göndərir (icra vasitələri). Onun fiziki bədəni yoxdur, lakin agent təsviri ona tam həcmdə tətbiq olunur."
    ],
    [
     "2:5",
     "Agent funksiyası agentin davranışının abstrakt, riyazi təsviridir: hansı müşahidə ardıcıllığına hansı hərəkətin uyğun gəldiyini müəyyən edir. Agent proqramı (agent program) isə həmin funksiyanı konkret fiziki və ya proqram qurğusunda həyata keçirən koddur."
    ],
    [
     "2:5",
     "Fərqin nəzəri əhəmiyyəti ondadır ki, o, təsvirin iki fərqli səviyyəsini ayırır. Agent funksiyası nə etdiyini, agent proqramı isə bunu necə etdiyini göstərir."
    ]
   ]
  ],
  [
   "PEAS",
   "Dron üçün Performance measure uğurlu çatdırılma, Environment şəhər, Actuators mühərriklər, Sensors isə kamera və GPS ola bilər.",
   [
    [
     "2:17",
     "Real agentin, məsələn avtomatik taksinin layihələndirilməsində isə tapşırıq əvvəlcədən dəqiq təsvir edilməlidir; əks halda hansı sensorların quraşdırılacağı, hansı hərəkətlərin nəzərdə tutulacağı və uğurun necə ölçüləcəyi müəyyən olmayacaq."
    ],
    [
     "2:17",
     "• P (Performance measure) - fəaliyyət meyarı: uğur nə ilə ölçülür?\n• E (Environment) - mühit: agent harada və kimlərlə işləyir?\n• A (Actuators) - icra vasitələri: agent hansı hərəkətləri edə bilir?\n• S (Sensors) - sensorlar: agent nəyi müşahidə edə bilir?"
    ],
    [
     "2:17",
     "Fəaliyyət meyarı burada vahid deyil, bir neçə tələbdən ibarətdir və bu tələblər bir-biri ilə ziddiyyətə girə bilər. Ən sürətli səfər ən təhlükəsiz səfər deyil; gəlirin maksimallaşdırılması sərnişinin rahatlığı ilə uzlaşmaya bilər. Deməli, agent yalnız hərəkət seçməli deyil, həm də ziddiyyətli tələblər arasında tarazlıq qurmalıdır."
    ],
    [
     "2:18",
     "Fəaliyyət meyarının formulasına diqqət yetirin: orada «cavab verilmiş müraciətlər» deyil, «faktiki təsdiqlənmiş qeydiyyat» göstərilib. Bu, 4.1 bölməsindəki qaydanın birbaşa tətbiqidir - meyar agentin fəaliyyətini deyil, mühitdəki nəticəni ölçür."
    ],
    [
     "2:18",
     "PEAS çərçivəsinin əsas metodoloji dəyəri ondadır ki, o, layihə səhvlərini sistem qurulmazdan əvvəl aşkar etməyə imkan verir."
    ],
    [
     "2:18",
     "Birinci sistem vətəndaşla səlis ünsiyyət qurur, lakin qəbul cədvəlini oxuya bilmir. Onun sensorları natamamdır: uyğun vaxtı müəyyən etmək üçün zəruri olan məlumata çıxışı yoxdur. İkinci sistem cədvəli oxuyur, lakin rezervasiya yarada bilmir. Onun icra vasitələri natamamdır: vaxt təklif edir, lakin prosesi başa çatdırmaq iqtidarında deyil. Üçüncü sistem bütün texniki imkanlara malikdir, lakin uğur «göndərilmiş bildirişlərin sayı» ilə ölçülür. Onun fəaliyyət meyarı yanlışdır: sistem çoxlu bildiriş göndərəcək, lakin heç bir vətəndaşı düzgün qeydiyyata almayacaq."
    ]
   ]
  ],
  [
   "Rational agent",
   "Qərar anında əlində olan məlumatla gözlənilən nəticəsi ən yaxşı hərəkəti seçir. Sonradan qəfil maneə çıxsa, pis nəticə əvvəlki qərarı avtomatik olaraq səhv etmir.",
   [
    [
     "2:14",
     "Rasional agent (rational agent) hər mümkün müşahidə ardıcıllığı üçün, həmin ardıcıllığın verdiyi məlumatı və özünün əvvəlcədən malik olduğu biliyi nəzərə alaraq, fəaliyyət meyarının gözlənilən qiymətini maksimuma çatdıran hərəkəti seçən agentdir."
    ],
    [
     "2:14",
     "«Həmin ardıcıllığın verdiyi məlumat və əvvəlcədən malik olduğu bilik» ifadəsi agentin informasiya bazasını məhdudlaşdırır: agent müşahidə etmədiyi və bilmədiyi şeyə görə cavabdeh deyil."
    ],
    [
     "2:14",
     "«Gözlənilən qiymət» ifadəsi isə qiymətləndirmənin ehtimal xarakterini göstərir: rasional agent gələcəyi bilmir, o, sərəncamında olan məlumat əsasında ən yaxşı gözlənilən nəticəni seçir. Nəticənin sonradan qənaətbəxş olmaması qərarın rasionallığını ləğv etmir."
    ],
    [
     "2:14",
     "Rasionallıq hər şeyi bilmək (omniscience) deyil, mükəmməllik deyil və uğur deyil. Rasional agent gözlənilən nəticəni, mükəmməl agent isə faktiki nəticəni maksimuma çatdırardı; ikincisi real şəraitdə əlçatan deyil, çünki gələcəyin tam biliyini tələb edir."
    ],
    [
     "2:14",
     "Bir şəxs küçəni keçmək istəyir: hər iki tərəfə baxır, nəqliyyat vasitəsi görmür və keçir. Həmin anda uçan təyyarədən qopmuş qapı ona dəyir. Bu şəxsin qərarı irrasional idimi? Xeyr: küçəni keçərkən səmanı yoxlamaq ağlabatan davranış normasına daxil deyil və qərar mövcud məlumat əsasında düzgün verilmişdir. Nəticə isə qərarın keyfiyyətindən deyil, təsadüfdən asılıdır."
    ],
    [
     "2:14",
     "Hər şeyi bilən agent nəticəni əvvəlcədən görərdi; rasional agent isə yalnız müşahidə etdiyini bilir və buna əsasən ən yaxşı gözlənilən qərarı verir. Qərarın keyfiyyəti və nəticənin keyfiyyəti ayrı-ayrılıqda qiymətləndirilir."
    ]
   ]
  ],
  [
   "Yaddaş, məqsəd və öyrənmə",
   "Simple reflex cari müşahidəyə reaksiya verir. Model-based agent görünməyən vəziyyət haqqında məlumat saxlayır. Goal-based agent məqsədə aparan plan qurur. Learning agent təcrübədən davranışını təkmilləşdirir.",
   [
    [
     "2:22",
     "Ən sadə quruluşda agent yalnız cari müşahidəyə istinad edir və qaydaya uyğun hərəkət seçir; keçmiş müşahidələr saxlanılmır."
    ],
    [
     "2:22",
     "Praktik nümunə: vətəndaş qeydiyyat nömrəsini əvvəlki mesajda göndəribsə, yalnız son mesaja baxan agent onu yenidən soruşacaq. Diqqət yetirin ki, burada qayda özü düzgündür; nöqsan agentin məlumat bazasındadır - zəruri məlumat mövcuddur, lakin agent onu görmür."
    ],
    [
     "2:23",
     "Sadə refleks agentin əsas məhdudiyyətini aradan qaldırmaq üçün agentə yaddaş verilir: indi o, yalnız cari müşahidəyə deyil, saxladığı daxili vəziyyətə (internal state)13 də istinad edir."
    ],
    [
     "2:24",
     "Məqsədə əsaslanan (goal-based) agent əlavə sual verir: «A hərəkətini etsəm, nə olacaq?» Sonra proqnozlaşdırılan nəticəni məqsədlə müqayisə edir və məqsədə yaxınlaşdıran hərəkəti seçir."
    ],
    [
     "2:28",
     "İcra elementi (performance element) indiyədək «agent» adlandırdığımız hissədir: müşahidəni hərəkətə çevirir. Nümunəmizdə tələbə avtomobili idarə edir."
    ],
    [
     "2:28",
     "Öyrənmə elementi (learning element) əks əlaqəyə əsasən icra elementini dəyişdirir. Tələbə növbəti dəfə dönüşdən əvvəl sürəti azaldır. Diqqət yetirin: dəyişən agentin cari qərarı deyil, qərar qaydasının özüdür."
    ],
    [
     "11:4",
     "LLM əsaslı proqram agentini bu kursda dörd meyarla tanıyırıq.\n1. Məqsəd üzrə işləyir. Sistem bir suala bir cavab vermir; o, bir neçə addım tələb edə bilən daha geniş tapşırığı yerinə yetirir. Məsələn: «Müraciətə cavab layihəsi hazırla və təsdiqə göndər».\n2. Növbəti addımı seçir. Sistem cari vəziyyətə əsasən mümkün əməliyyatlar arasından seçim edir. Bu seçim yoxdursa, yəni hər addım əvvəlcədən proqram kodunda yazılıbsa, sistem agent deyil, iş axınıdır.\n3. Mətndən kənar əməliyyat icra edir. Sistem yalnız mətn yaratmır, xarici sistemdə nəsə edir: reyestri oxuyur, sənəd yaradır, təqvimdə qeyd edir. Bu, adətən alət vasitəsilə baş verir.\n4. Nəticəni müşahidə edir və davam etmək və ya dayanmaq qərarı verir. Sistem əməliyyatın nəticəsini görür və ona əsasən növbəti addımı seçir və ya işi bitirir."
    ],
    [
     "3:37",
     "Model şöbəni və əminlik qiymətini verir. Təşkilat müvafiq qaydanı müəyyən edir: qiymət yüksək olduqda müraciət avtomatik yönləndirilir, aşağı olduqda isə modelin təklifi ilə birlikdə əməkdaşa təqdim olunur."
    ],
    [
     "3:37",
     "Səhv şöbəyə yönləndirilmiş müraciət vətəndaş üçün bir neçə gün itki deməkdir."
    ],
    [
     "3:37",
     "Şöbənin düzgün müəyyən edilməsi vətəndaşın məsələsinin həll olunduğunu bildirmir. Model müraciətləri bölüşdürür, onlara baxmır."
    ]
   ]
  ]
 ],
 [
  [
   "Feature və label",
   "Bir sətir bir nümunədir. Müraciətin uzunluğu və mətni giriş xüsusiyyətləridir (features). Proqnozlaşdıracağımız şöbə isə hədəfdir (label).",
   [
    [
     "3:9",
     "Verilənlər (data) - qeydə alınmış faktlardır: müraciətin mətni, verilmə tarixi, şöbə haqqında qeyd. İnformasiya - konkret sual baxımından məna verilmiş verilənlərdir: «müraciətlərin qırx faizi sənədlərin statusuna aiddir». Bilik - nəticə çıxarmağa və qərar qəbul etməyə imkan verən səviyyədir."
    ],
    [
     "3:9",
     "Modelin «bilməsi» tələb olunan hər bir element bu və ya digər şəkildə həmin qeydlərin tərkibində olmalıdır. Verilənlərdə əks olunmayan hər şey model üçün mövcud deyildir."
    ],
    [
     "3:9",
     "Strukturlaşdırılmış verilənlər aydın müəyyən edilmiş sütunları olan cədvəl şəklində təqdim olunur: tarix, müraciət kanalı, şöbə kodu. Strukturlaşdırılmamış verilənlərə isə mətnlər, şəkillər, səs və video aiddir: onlar məna daşıyır, lakin xanalar üzrə bölüşdürülməmişdir. Vətəndaşın müraciəti hər iki tipi ehtiva edir: mətn - strukturlaşdırılmamış hissə, tarix və kanal - strukturlaşdırılmış hissə."
    ],
    [
     "3:9",
     "Cədvəlin hər bir sətri bir nümunəni (example) təşkil edir: bir müraciət, yəni keçmişə aid bir hal."
    ],
    [
     "3:24",
     "Nümunələr mövcuddur, onların hər biri etiketə malikdir, model isə xüsusiyyətlərlə etiket arasındakı əlaqəni bərpa etməyi öyrənir."
    ],
    [
     "3:17",
     "İnsanın mühakiməsi: ekspert görüntünü nəzərdən keçirərək diaqnoz qoyur, əməkdaş müraciəti oxuyaraq mövzunu müəyyənləşdirir. Təşkilati qərar: ərizə təsdiqlənmiş və ya rədd edilmişdir; müraciət müəyyən şöbəyə yönləndirilmişdir. Qeydə alınmış nəticə: vətəndaş qəbula gəlmiş və ya gəlməmişdir; avadanlıq bir ildən sonra sıradan çıxmış və ya fəaliyyətini davam etdirmişdir. Birbaşa ölçülmüş kəmiyyət: yağıntının miqdarı, temperatur, sənədin emal müddəti."
    ],
    [
     "3:17",
     "Baxılan müraciət nümunəsində etiketlər ikinci tipə aiddir: bunlar müraciətin hara yönləndirilməsi barədə əməkdaşların və təşkilatın tarixi qərarlarıdır."
    ]
   ]
  ],
  [
   "Learning algorithm və model",
   "Təlim alqoritmi verilənlər əsasında parametrləri seçir. Nəticədə yaranan model həmin parametrlərlə yeni müraciətə proqnoz verir.",
   [
    [
     "3:11",
     "Öyrənmə alqoritmi (learning algorithm) xüsusi növ alqoritmdir: onun nəticəsi suala verilən cavab deyil, suallara cavab verəcək başqa bir proqramdır. Həmin proqram model (model) adlanır."
    ],
    [
     "3:11",
     "Hazırlıq üsulu - konspektin oxunması, məsələlərin həlli, cavabların yoxlanılması - öyrənmə alqoritminə uyğun gəlir. Hazırlıq nəticəsində əldə edilən bilik isə modeldir. Üsul eyni qalmaqla, nəticə istifadə edilən materiallardan asılı olur. Eyni üsul və başqa dərslik başqa bilik deməkdir. Eyni öyrənmə alqoritmi və başqa verilənlər başqa model deməkdir."
    ],
    [
     "3:11",
     "Yeni müraciət daxil olur: «Sənəd hazır deyil, statusu nədir?». Model «hazır» və «status» sözlərinin səslərini hər şöbə üzrə toplayır: sənədlərin statusu üçün 1,6 + 2,1 = 3,7; qalan şöbələr üçün nəticə birdən azdır. Sənədlərin statusu şöbəsi üstünlük qazanır. Bu, modelin proqnozudur (prediction)."
    ],
    [
     "3:11",
     "Cədvəldə əks olunan ədədlər modelin parametrləri (parameters) adlanır. Prinsipial məqam isə ondan ibarətdir ki, onlar heç kim tərəfindən əl ilə yazılmamışdır. Öyrənmə alqoritmi təsadüfi ədədlərdən başlayaraq arxivi emal etmiş, öz cavablarını etiketlərlə müqayisə etmiş və səhvlərin azaldılması istiqamətində ədədləri tədricən dəyişmişdir. Səhvlərin azalması dayandıqda proses də dayanmışdır. Alınan nəticə öyrədilmiş modeldir."
    ],
    [
     "3:11",
     "Öyrənmə alqoritmi - keyfiyyət ölçüsünü yaxşılaşdırmaq üçün öyrədici məlumat əsasında modelin parametrlərini seçən prosedur. Model - öyrənmənin nəticəsi: seçilmiş parametrləri olan və yeni nümunənin xüsusiyyətlərinə görə proqnoz verən proqram. Parametrlər - dəyərləri öyrənmə gedişində müəyyənləşən, insan tərəfindən verilməyən daxili ədədlər."
    ]
   ]
  ],
  [
   "Verilənlərin keyfiyyəti",
   "Təkrarları tap, boş dəyərləri araşdır, etiketləri yoxla. Yalnız bir şəhərdən nümunə toplasan, başqa bölgələr zəif təmsil oluna bilər. Bu seçim qərəzini (sampling bias) daha çox eyni tip məlumat toplamaqla aradan qaldırmaq çətindir.",
   [
    [
     "3:21",
     "Öyrənmə alqoritmi verilənlərdə etiketlərin təxmin edilməsinə kömək edən istənilən qanunauyğunluğu axtarır. O, mühüm və təsadüfi, ədalətli və ədalətsiz, səbəb əlaqəsinə malik və sadəcə üst-üstə düşən qanunauyğunluqları bir-birindən ayırmır."
    ],
    [
     "3:21",
     "Etiketlərdəki səhvlər. Əməkdaş şöbəni səhv müəyyən etmiş və səhv arxivdə qalmışdır. Bir neçə belə səhvi model müəyyən dərəcədə kompensasiya edə bilər; onların sayı artdıqda isə model həmin səhvləri təkrarlamağa başlayır."
    ],
    [
     "3:21",
     "Təmsilçiliyin olmaması. Verilənlərdə zənglər yoxdur, ikinci dildə müraciətlər yoxdur, yeni rayonlardan daxil olan müraciətlər yoxdur. Model verilənlərdə təmsil olunanlar üçün yaxşı, qalanları üçün isə aşağı keyfiyyət göstərir."
    ],
    [
     "3:21",
     "Köhnəlmə. Verilənlər keçmişin qeydə alınmış mənzərəsidir. Mərkəzdə yeni xidmət istifadəyə verilmiş, şöbənin adı dəyişdirilmiş, qanunvericilik yenilənmişdir. İki il əvvəlki arxiv əsasında öyrədilmiş model yeni xidmətdən xəbərsizdir."
    ],
    [
     "3:16",
     "Təmsilçilik adlanır: öyrədici məlumat modelin istismar zamanı rastlaşacağı hallara uyğun gəlməlidir. Təmsilçiliyin pozulması modellərdə qərəzliliyin (bias) əsas mənbələrindən birini təşkil edir."
    ],
    [
     "3:38",
     "• Qərəzlilik verilənlərin özündə formalaşa bilər: onlara kimin daxil edilməsində, etiketləri kimin qoymasında və etiket qismində nəyin seçilməsində. O, öyrənmə prosesindən əvvəl və heç kimin qəsdi olmadan yaranır."
    ],
    [
     "12:8",
     "Səhv qurulmuş və ya köhnə məlumatla işləyən risk modeli müəyyən qruplara qeyri-mütənasib yük yarada bilər."
    ],
    [
     "3:17",
     "Xam verilənlər həmişə qüsurludur. Bu, onları aparan əməkdaşlara ünvanlanan irad deyildir: verilənlər təhlil üçün deyil, cari iş üçün toplanmışdır. Baxılan arxiv üçün tipik tapıntılar aşağıdakılardır:\n• Dublikatlar. Vətəndaş cavab almadığına görə eyni müraciəti daha iki dəfə göndərmişdir. Üç eyni sətir üç nümunə deyil, üç dəfə təqdim edilmiş bir nümunədir; model ona üçqat çəki verəcəkdir.\n• Boşluqlar. Müraciətlərin bir hissəsində şöbə göstərilməmişdir: onlar yönləndirilmədən bağlanmışdır.\n• Uzlaşmayan işarələmələr. 2024-cü ildə qeydiyyat şöbəsinin adı qeydiyyat sektoru kimi dəyişdirilmişdir. İnsan üçün bu, eyni struktur bölmədir, model üçün isə iki fərqli etiketdir."
    ],
    [
     "3:16",
     "İstənilən etiketləmə prosesinə münasibətdə üç praktik sual qoyulmalıdır:\n• Etiketləməni kim həyata keçirmişdir? Ekspert, sıravi əməkdaş, yoxsa kənar podratçı? Tələbə tərəfindən etiketlənmiş tibbi görüntü ilə iyirmi illik təcrübəyə malik həkim tərəfindən etiketlənmiş görüntü fərqli etiketlərdir.\n• Hansı təlimat əsasında? «Parolu unutmuşam və statusu bilmək istəyirəm» müraciəti hansı kateqoriyaya aid edilməlidir? Təlimat mövcud deyilsə, müxtəlif şəxslər müxtəlif cavab verəcək və model ziddiyyətli material əsasında öyrənəcəkdir.\n• Etiketləyənlər arasında uzlaşma səviyyəsi nə dərəcədədir? Uzlaşmayan etiketləmə verilənlərə etiket küyü (label noise) gətirir: mahiyyətcə eyni olan nümunələr müxtəlif cavablar alır. Belə küy öyrənmə prosesini çətinləşdirir və əldə edilə bilən keyfiyyəti məhdudlaşdırır."
    ]
   ]
  ],
  [
   "Feedback",
   "Supervised learning hazır cavablardan öyrənir. Unsupervised learning etiketsiz nümunələrdə quruluş axtarır. Reinforcement learning hərəkətlərin nəticəsində aldığı mükafat siqnalı ilə uzunmüddətli nəticəni yaxşılaşdırır.",
   [
    [
     "3:24",
     "Birinci təlimatçı hər manevrdən sonra düzgün variantı bildirir: «burada dönüş siqnalını otuz metr əvvəl yandırmalı idiniz». Şagird hər vəziyyət üçün hazır düzgün cavab alır. İkinci təlimatçı ümumiyyətlə iştirak etmir. Şagirdə heç bir şərh verilmədən min ədəd özgə sürüş yazısı təqdim olunmuşdur. Nəyin düzgün olduğunu bildirən yoxdur. Lakin həmin yazıları nəzərdən keçirdikdən sonra şagird müstəqil şəkildə müəyyən edəcəkdir: şəhərdaxili və şəhərkənarı, gündüz və gecə, sakit və gərgin sürüşlər mövcuddur. O, heç kimin göstərişi olmadan materialın daxili quruluşunu aşkar edəcəkdir. Üçüncü təlimatçı bütün yol boyu susur, yekunda isə qiymət verir: «dörd». Balın konkret olaraq nəyə görə aşağı salındığı bildirilmir. Şagird sürüşdən sürüşə sınaqlar aparmaqla və səhvlər buraxmaqla hansı hərəkətlərinin yüksək qiymətə gətirib çıxardığını müstəqil müəyyənləşdirməlidir."
    ],
    [
     "3:24",
     "Nəzarətli öyrənmə (supervised learning) - modelin etiketləri məlum olan nümunələr əsasında öyrəndiyi və yeni nümunələr üçün etiketi proqnozlaşdırmağı bacarmalı olduğu maşın öyrənməsi istiqamətidir."
    ],
    [
     "3:24",
     "Nəzarətçi funksiyasını etiketlər sütunu yerinə yetirir. Onun bütün işi əvvəlcədən, etiketləmə mərhələsində görülmüşdür."
    ],
    [
     "3:25",
     "Nəzarətsiz öyrənmə (unsupervised learning) - nümunələrin etiketlərə malik olmadığı, modelin vəzifəsinin isə verilənlərdə strukturun aşkarlanmasından ibarət olduğu maşın öyrənməsi istiqamətidir: oxşar nümunə qrupları, qeyri-adi nümunələr, gizli qanunauyğunluqlar."
    ],
    [
     "3:25",
     "Klasterləşdirmə alqoritmi bütün müraciətləri etiketsiz qəbul edir və onları mətnlərin oxşarlığına görə qruplaşdırır. Çıxışda, fərz edək ki, yeddi qrup alınır. Onların dördü təxminən mövcud şöbələrlə üst-üstə düşür. Qalan üçü isə gözlənilməz nəticə verir: birincidə təsdiq kodunun SMS vasitəsilə çatdırılmamasına dair müraciətlər cəmlənmişdir; ikincidə yaşlı qohum əvəzinə sənədlərin təqdim edilməsi qaydasına dair suallar; üçüncüdə konkret filialda növbələrdən şikayətlər."
    ],
    [
     "3:25",
     "O, yalnız bir məlumat verdi: həmin müraciətlər bir-birinə oxşayır. Qrupun adlandırılması, onun əhəmiyyətinin qiymətləndirilməsi və onunla bağlı qərarın qəbulu insanın səlahiyyətindədir."
    ],
    [
     "3:26",
     "«Nəzarətsiz» termini «insanın iştirakı olmadan» mənasını vermir. İnsan verilənləri seçir, oxşarlığın ölçüldüyü xüsusiyyətləri müəyyən edir, axtarılacaq qrupların sayı barədə qərar qəbul edir və nəticəni şərh edir. Termin yalnız bir şeyi bildirir: nümunələr etiketə malik deyildir."
    ],
    [
     "3:26",
     "Möhkəmləndirici öyrənmə (reinforcement learning) - agentin mühitdə hərəkət edərək və ədədi mükafat siqnalları alaraq öyrəndiyi maşın öyrənməsi istiqaməti; onun məqsədi ən yüksək yekun mükafat təmin edən davranış üsulunun işlənib hazırlanmasıdır."
    ]
   ]
  ]
 ],
 [
  [
   "Regression, classification, clustering",
   "Ədədi proqnoz üçün linear regression seçilə bilər. Logistic regression ehtimal verir, həddə görə sinif seçilir. Hazır etiket olmadan oxşar işləri qruplaşdırmaq clustering-dir.",
   [
    [
     "4:5",
     "Klassifikasiya – obyektin aid olduğu kateqoriyanın proqnozu: şöbə, təcililik, «təsdiq etmək / rədd etmək». Reqressiya – ədədin proqnozu: baxılma müddəti, məbləğ, temperatur. Klasterləşdirmə – əvvəlcədən məlum etiketlər olmadan obyektlərin oxşar qruplara bölünməsi. Proqnozlaşdırma – zamanla dəyişən kəmiyyətin gələcək qiymətlərinin proqnozu: müraciətlərin həcmi, tələb, hava."
    ],
    [
     "4:5",
     "Əlimizdə düzgün cavabları (etiketləri) məlum olan nümunələr var və model xüsusiyyətlərlə etiket arasındakı əlaqəni təkrarlamağı öyrənir. Etiket kateqoriyadırsa, bu, klassifikasiyadır. Etiket ədəddirsə, reqressiyadır. «Reqressiya» adı tarixən yaranıb və bir qədər çaşdırıcıdır. Sadə qaydanı yadda saxlayın: cavab ədəddirsə, bu, reqressiyadır."
    ],
    [
     "4:5",
     "Klasterləşdirmə nəzarətsiz öyrənməyə aiddir. Etiket yoxdur və heç kim əvvəlcədən hansı qrupların düzgün olduğunu demir. Model strukturu verilənlərin özündə axtarır, tapılmış qrupların mənasını isə insan müəyyən edir."
    ],
    [
     "4:5",
     "Proqnozlaşdırma bir qədər ayrıca yer tutur. Texniki baxımdan bu, adətən reqressiyadır, çünki cavab ədəddir. Lakin tapşırığın demək olar ki, hər şeyi dəyişən bir xüsusiyyəti var: verilənlər zamana görə sıralanıb və keçmişi proqnozlaşdırmaq üçün gələcəkdən istifadə etmək olmaz."
    ],
    [
     "3:25",
     "Dövlət idarəçiliyindən nümunələr: müraciətin mövzusunun müəyyən edilməsi; xidmət mərkəzinə günlər üzrə ziyarətçi sayının proqnozlaşdırılması; əlavə yoxlama tələb edən bəyannamələrin aşkarlanması; skan edilmiş sənədin tipinin tanınması."
    ],
    [
     "4:8",
     "Xətti reqressiya bu nöqtələr buludundan düz xətt keçirir. Düz xəttin iki parametri var: meyil və ox ilə kəsişmə nöqtəsi. Hansı düz xətti ən yaxşı saymalı? Klassik cavab – ən kiçik kvadratlar üsuludur: hər nöqtə üçün nöqtədən düz xəttə qədər şaquli məsafəni (xətanı) hesablayır, kvadrata yüksəldir və toplayırıq. Bu cəmi ən kiçik olan düz xətt ən yaxşısıdır."
    ],
    [
     "4:9",
     "Logistik reqressiya bunu belə həll edir. Əvvəlcə, xətti reqressiyada olduğu kimi, xüsusiyyətlərin çəkili cəmi hesablanır. Sonra bu cəm xüsusi S-şəkilli funksiyadan (logistik funksiyadan) keçirilir və istənilən ədəd 0 ilə 1 arasında qiymətə çevrilir."
    ],
    [
     "4:14",
     "Klassifikator qursaydıq, yalnız artıq bildiyimiz kateqoriyaları tapa bilərdik. Klasterləşdirmə gözləmədiyimizi görməyə imkan verir: məsələn, hansısa xidmətin qaydasının dəyişməsi ilə bağlı yeni şikayət dalğasını."
    ]
   ]
  ],
  [
   "Train, validation, test",
   "Train ilə parametrləri öyrət. Validation ilə modeli və hiperparametrləri seç. Test ilə seçilmiş modelin yeni məlumatda nəticəsini sonda ölç.",
   [
    [
     "4:20",
     "Elə bir imtahan təsəvvür edək ki, tələbələrə suallar və cavablar əvvəlcədən paylanıb. Hamı əla qiymət alıb. Bu qiymətlər fənn bilikləri barədə nə deyir? Demək olar ki, heç nə: onlar yalnız tələbələrin cavabları əzbərlədiyini göstərir. Anlayışı yoxlamaq üçün eyni səviyyəli yeni suallar lazımdır."
    ],
    [
     "4:20",
     "Öz təlim verilənləri üzərində yoxlanmış model onları nə qədər yaxşı əzbərlədiyini göstərir. Bizi isə ümumiləşdirmə – yeni hallarda düzgün işləmək qabiliyyəti maraqlandırır."
    ],
    [
     "4:20",
     "Təlim verilənləri (training data) – alqoritm modelin parametrlərini onların üzərində seçir. Validasiya verilənləri (validation data) – onların üzərində model variantları müqayisə edilir və hiperparametrlər seçilir: ən yaxın qonşu metodunda hansı k, ağacın hansı dərinliyi, ümumiyyətlə hansı metod. Test verilənləri (test data) – onların üzərində seçilmiş modelin keyfiyyəti bir dəfə, ən sonda ölçülür. Həmin ana qədər test verilənləri heç bir qərar üçün istifadə olunmur."
    ],
    [
     "4:20",
     "İki hissə niyə kifayət etmir? Çünki modelin seçimi də öyrətmədir. Modelin iyirmi variantını sınaqdan keçirib test verilənləri üzərində hamıdan yaxşı olanı seçsək, faktiki olaraq seçimi bu verilənlərə uyğunlaşdırmış olarıq."
    ],
    [
     "4:21",
     "Nisbətlərdən daha vacib üç şərt var: hissələr kəsişmir; test verilənləri modelin işdə qarşılaşacağı verilənlərə bənzəyir; model barədə qərarlar test verilənlərinə əsasən qəbul edilmir."
    ],
    [
     "4:21",
     "Öyrətmə və model seçimi üçün ayrılmış verilənlər k bərabər hissəyə, məsələn, beş hissəyə bölünür. Model beş dəfə öyrədilir: hər dəfə bir hissə yoxlama üçün, qalan dördü isə öyrətmə üçün istifadə olunur. Yekun qiymətləndirmə beş yoxlamanın ortasıdır."
    ]
   ]
  ],
  [
   "Overfitting",
   "Train xətası 2%, validation xətası 25% olarsa, model təlim nümunələrinin xırdalıqlarına həddən artıq uyğunlaşmış ola bilər. Hər iki xəta yüksəkdirsə, underfitting ehtimalını da yoxla.",
   [
    [
     "4:30",
     "Həddən artıq uyğunlaşma (overfitting) – model təsadüfi küy və işarələmə səhvləri də daxil olmaqla təlim verilənlərinə həddən artıq dəqiq uyğunlaşıb. Təlim verilənləri üzərində çox yaxşı, yeni verilənlər üzərində isə nəzərəçarpacaq dərəcədə pis işləyir. Yetərsiz uyğunlaşma (underfitting) – model real qanunauyğunluğu tutmaq üçün həddən artıq sadədir. O, həm təlim, həm də yeni verilənlər üzərində pis işləyir."
    ],
    [
     "4:30",
     "Yetərsiz hazırlaşmış tələbə bir ümumi cümlə əzbərləyib və istənilən suala onunla cavab verir. Həddən artıq «uyğunlaşmış» tələbə keçən ilin biletlərinin cavablarını, içindəki çap səhvləri ilə birlikdə əzbərləyib, lakin sual başqa cür ifadə olunanda çaşır. Yaxşı tələbə isə fənni başa düşüb və yeni suallarla öhdəsindən gəlir."
    ],
    [
     "4:30",
     "Problemi tanımağın praktiki yolu – modelin müxtəlif mürəkkəbliyində təlim və validasiya verilənləri üzərindəki xətanı müqayisə etməkdir.\n• Xəta həm təlim, həm də validasiya verilənləri üzərində yüksəkdir → Yetərsiz uyğunlaşma\n• Təlim verilənləri üzərində xəta aşağı, validasiya verilənləri üzərində isə xeyli yüksəkdir və model mürəkkəbləşdikcə artır → Həddən artıq uyğunlaşma\n• Hər iki xəta aşağıdır və bir-birinə yaxındır → Model ümumiləşdirir"
    ],
    [
     "4:30",
     "Validasiya verilənləri üzərindəki xəta isə əvvəlcə azalır, sonra artmağa başlayır. Ən yaxşı model validasiya xətasının minimumu ətrafında yerləşir."
    ],
    [
     "4:31",
     "Həddən artıq uyğunlaşmaya qarşı:\n• daha çox təlim verilənləri toplamaq;\n• daha sadə model seçmək və ya onun mürəkkəbliyini məhdudlaşdırmaq – məsələn, ağacın maksimal dərinliyini."
    ]
   ]
  ],
  [
   "Məxrəcə bax",
   "Accuracy bütün nümunələrin nə qədərini düzgün tapdığını göstərir. Precision üçün modelin təcili saydıqlarına, recall üçün həqiqətən təcili olanlara bax. Hər ikisində surət düzgün tapılan təcili işlərin sayıdır.",
   [
    [
     "4:25",
     "Həqiqi müsbət (true positive, TP) – müraciət təcilidir, model «təcili» deyib. Yalançı mənfi (false negative, FN) – müraciət təcilidir, model «təcili deyil» deyib. Buraxılma. Yalançı müsbət (false positive, FP) – müraciət təcili deyil, model «təcili» deyib. Yalançı həyəcan siqnalı."
    ],
    [
     "4:25",
     "Həqiqi mənfi (true negative, TN) – müraciət təcili deyil, model «təcili deyil» deyib. Qarışıqlıq matrisi ona görə vacibdir ki, iki növ səhvin dəyəri fərqlidir."
    ],
    [
     "4:25",
     "Buraxılmış təcili müraciət o demək ola bilər ki, qışda istiliksiz qalmış insan üç həftə cavab gözləyir. Yalançı həyəcan siqnalı o deməkdir ki, əməkdaş adi müraciəti yoxlamağa bir neçə dəqiqə sərf edəcək. Hansı səhvin daha baha olduğuna model deyil, təşkilat qərar verir."
    ],
    [
     "4:25",
     "Test verilənlərində 1000 müraciət var, onlardan 50-si həqiqətən təcilidir (5 %). A modeli aşağıdakı nəticələri verdi: TP = 35, FN = 15, FP = 60, TN = 890. 50 təcili müraciətdən model 35-ni tapdı, 15-ni buraxdı. 950 təcili olmayan müraciətdən 60-nı səhvən təcili kimi işarələdi."
    ],
    [
     "4:25",
     "Düzgünlük payı (accuracy) – bütün cavabların hansı hissəsi düzgündür: (TP + TN) / cəmi. A modeli üçün bu, (35 + 890) / 1000 = 92,5 %-dir."
    ],
    [
     "4:25",
     "Dəqiqlik (precision) – «təcili» siqnallarının hansı hissəsi həqiqətən təcilidir: TP / (TP + FP). A modeli üçün: 35 / 95 ≈ 36,8 %. Başqa sözlə, təxminən hər üç siqnaldan ikisi yalançı həyəcandır."
    ],
    [
     "4:26",
     "Əhatəlilik (recall) – model həqiqətən təcili olan müraciətlərin hansı hissəsini tapıb: TP / (TP + FN). A modeli üçün: 35 / 50 = 70 %. Model hər on təcili müraciətdən üçünü buraxır."
    ],
    [
     "4:26",
     "F1 göstəricisi (F1 score) dəqiqliklə əhatəliliyi bir ədəddə birləşdirir – bu, onların harmonik ortasıdır: 2 × dəqiqlik × əhatəlilik / (dəqiqlik + əhatəlilik). A modeli üçün: 2 × 0,368 × 0,70 / (0,368 + 0,70) ≈ 0,48. F1 göstəricisi yalnız hər iki komponent yüksək olduqda yüksək olur."
    ],
    [
     "4:26",
     "İstənilən müraciətə «təcili deyil» cavabı verən «B modeli»ni götürək. O heç nə etmir, lakin düzgünlük payı 950 / 1000 = 95 %-dir – A modelindən yüksək. Bununla belə, onun əhatəliliyi sıfıra bərabərdir: bir dənə də olsun təcili müraciət tapmayıb."
    ],
    [
     "4:26",
     "Bir sinif digərindən xeyli nadir rast gəldikdə (balanssız verilənlər), həmişə tez-tez rast gələn sinfi adlandıran model heç nə bacarmadan yüksək düzgünlük payı alır. Buna görə nadir, lakin vacib hadisələr – təcili müraciətlər, dələduzluq, xəstəliklər – üçün təkcə düzgünlük payına deyil, dəqiqliyə və əhatəliliyə baxırlar."
    ],
    [
     "4:26",
     "Gündəlik dildə «dəqiqlik» sözü çox vaxt ümumən düzgün cavabların payı mənasında işlənir. Maşın öyrənməsində isə dəqiqlik (precision) başqa göstəricidir: müsbət cavablar içində düzgün olanların payı. Bütün cavablar içində düzgün olanların payı düzgünlük payı (accuracy) adlanır."
    ],
    [
     "4:26",
     "Hədd yüksəldildikdə model yalnız xüsusilə «əmin» olduğu müraciətləri təcili kimi işarələyir. Yalançı həyəcan siqnalları azalır, dəqiqlik artır, lakin buraxılmalar çoxalır."
    ]
   ]
  ]
 ],
 [
  [
   "Weight və bias",
   "Hər giriş öz çəkisinə (weight) vurulur. Çəkinin işarəsi təsirin istiqamətini, modulu gücünü göstərir. Bias cəmə girişdən asılı olmayan sabit əlavə edir.",
   [
    [
     "5:4",
     "Bu girişlər neyronun nəticəsinə eyni dərəcədə təsir etmir. Bəziləri nəticəni güclü dəyişir, bəziləri zəif dəyişir, bəziləri isə onu əks istiqamətə aparır."
    ],
    [
     "5:4",
     "Çəki girişin neyronun nəticəsinə hansı istiqamətdə və nə dərəcədə təsir etdiyini göstərən parametrdir. Hər girişin öz çəkisi var. Neyron hesablamanın ilk mərhələsində hər giriş qiymətini öz çəkisinə vurur."
    ],
    [
     "5:4",
     "• müsbət çəki girişin artmasının neyronun nəticəsini artırdığını bildirir;\n• mənfi çəki girişin artmasının nəticəni azaltdığını, yəni onu əks istiqamətə apardığını bildirir;\n• sıfıra yaxın çəki girişin nəticəyə demək olar ki, təsir etmədiyini bildirir."
    ],
    [
     "5:4",
     "Çəkilərin qiymətlərini insan əvvəlcədən seçmir. Proqramçı neyrona hansı girişin hansı qiymətlə təsir edəcəyini göstərmir. Çəkilərin qiymətləri model öyrəndikcə tapılır."
    ],
    [
     "5:5",
     "Neyron girişləri öz çəkilərinə vurur və alınan qiymətləri toplayır. Bu cəmə daha bir ədəd əlavə olunur. Həmin ədədə bias parametri (bias) deyilir və o, b hərfi ilə işarə olunur."
    ],
    [
     "5:5",
     "Bias parametri ayrıca giriş deyil. Giriş obyektdən gəlir və hər nümunədə fərqli qiymət alır. Bias parametri isə heç bir xüsusiyyətlə bağlı deyil. O, neyronun özünə aid sabit əlavədir və bütün nümunələr üçün eyni qalır."
    ],
    [
     "5:6",
     "Təcili müraciətləri müəyyənləşdirən neyronda iki girişin çəkiləri 1,2 və 0,8-dir. Sadələşdirilmiş nümunədə fərz edək ki, hesablanan qiymət 0-dan böyük olduqda çıxış «təcili», 0-dan kiçik olduqda isə «qeyri-təcili» kimi şərh olunur. Bu qayda yalnız nümunəni izah etmək üçün seçilib. Real neyronlarda hesablanan qiymətin çıxışa necə çevrildiyini aktivləşdirmə funksiyası müəyyənləşdirir (bax: 1.5).\n• Bias parametri olmasaydı, hər iki əlamət olan müraciət üçün cəm 2,0, yalnız birinci əlamət olan müraciət üçün isə 1,2 olardı. Hər iki cəm müsbətdir, deməli, neyron hər iki müraciəti təcili sayardı.\n• Bias parametri −1,5 olduqda cəmlər uyğun olaraq 0,5 və −0,3 olur. Neyron indi yalnız hər iki əlamət birlikdə olduqda müraciəti təcili sayır."
    ]
   ]
  ],
  [
   "Activation",
   "Neyron çəkili cəmi aktivləşdirmə funksiyasından keçirir. ReLU mənfi qiyməti sıfırlayır, müsbət qiyməti saxlayır. Bu qeyri-xəttilik gizli laylara daha mürəkkəb əlaqələr öyrənməyə imkan verir.",
   [
    [
     "5:6",
     "Birinci mərhələdə neyron girişləri öz çəkilərinə vurub toplayır və cəmə bias parametrini əlavə edir. İkinci mərhələdə alınan qiymət müəyyən funksiyadan keçirilir və neyronun çıxışı formalaşır. Bu funksiyaya aktivləşdirmə funksiyası (activation function) deyilir."
    ],
    [
     "5:9",
     "Giriş verilənləri → giriş layı → gizli lay(lar) → çıxış layı → nəticə."
    ],
    [
     "5:9",
     "Giriş layı hesablama aparmır. Onun vəzifəsi obyektin xüsusiyyətlərini qəbul etmək və onları növbəti laya ötürməkdir. Giriş layındakı elementlərin sayı xüsusiyyətlərin sayına bərabərdir: hər xüsusiyyət üçün bir element. Məsələn, müraciət on xüsusiyyətlə təsvir olunursa, giriş layında on element olur. Təsvir üçün isə giriş layındakı elementlərin sayı piksellərin sayına bərabərdir."
    ],
    [
     "5:9",
     "Gizli layın hər neyronu əvvəlki laydan gələn qiymətləri giriş kimi qəbul edir."
    ],
    [
     "5:9",
     "Gizli layların əsas rolu ilkin xüsusiyyətlərdən tapşırıq üçün daha faydalı yeni xüsusiyyətlər qurmaqdır. Hər gizli neyron girişlərin müəyyən birləşməsini qiymətləndirir. Bunun sayəsində şəbəkə bir neyronun ifadə edə bilmədiyi mürəkkəb asılılıqları öyrənə bilir. Məsələn, təsvirlə işləyən şəbəkədə ilk gizli neyronlar sadə formaları, sonrakılar isə daha mürəkkəb hissələri tanımağı öyrənə bilər."
    ],
    [
     "5:10",
     "Çıxış layı (output layer) şəbəkənin son hissəsidir. Modelin yekun cavabı bu layda formalaşdığı üçün ona bu ad verilib."
    ],
    [
     "5:10",
     "• Model ədədi qiymət, məsələn müraciətə baxılma müddətini, proqnozlaşdırırsa, çıxış layında bir neyron olur.\n• Model iki variant arasında seçim edirsə, məsələn müraciətin təcili olub-olmadığını müəyyənləşdirirsə, çıxış layında adətən siqmoid funksiyalı bir neyron olur.\n• Model bir neçə sinif arasında seçim edirsə, məsələn müraciəti dörd şöbədən birinə yönləndirirsə, çıxış layında hər sinif üçün bir neyron olur. Hər neyron uyğun şöbə üçün qiymət verir."
    ],
    [
     "5:18",
     "Skan edilmiş sənədlərdəki mətnin, o cümlədən əlyazma mətninin maşın tərəfindən oxuna bilən mətnə çevrilməsi. Bu texnologiya optik simvol tanıma (optical character recognition, OCR) adlanır."
    ]
   ]
  ],
  [
   "Loss və yeniləmə",
   "Forward pass proqnozu hesablayır. Loss proqnozun hədəfdən yayınmasını ölçür. Backpropagation gradientləri hesablayır. Gradient descent çəkiləri və bias-ı itkinin azalması istiqamətində yeniləyir.",
   [
    [
     "5:11",
     "Öyrətmənin birinci addımında təlim verilənlərindən bir nümunə şəbəkəyə verilir. Məlumat giriş layından gizli laylar vasitəsilə çıxış layına ötürülür və şəbəkə nəticə verir. Bu nəticəyə proqnoz (prediction) deyilir. Məlumat şəbəkədə girişdən çıxışa doğru hərəkət etdiyi üçün bu mərhələ irəli keçid (forward pass) adlanır."
    ],
    [
     "5:11",
     "İtki (loss) modelin proqnozu ilə düzgün cavab arasındakı fərqi ədədi şəkildə ölçən qiymətdir. İtki funksiyası (loss function) isə bu qiymətin necə hesablanacağını müəyyən edir."
    ],
    [
     "5:12",
     "Əvvəlki nümunədə şəbəkə təcili müraciət üçün 0,30 qiymətini verib, düzgün cavab isə 1-dir. Bu halda itki böyük olacaq. Şəbəkə 0,95 versəydi, itki kiçik olardı."
    ],
    [
     "5:12",
     "Xətanın geriyə yayılması hər çəkinin və hər bias parametrinin itkiyə necə təsir etdiyini hesablayan üsuldur. Bu üsul hər parametr üçün iki şeyi müəyyənləşdirir: parametr hansı istiqamətdə dəyişdirilsə itki azalar və itki bu parametrin dəyişməsinə nə dərəcədə həssasdır."
    ],
    [
     "5:12",
     "Xətanın geriyə yayılması parametrləri özü dəyişmir. O, yalnız onların necə dəyişdirilməli olduğunu hesablayır. Parametrlərin faktiki yenilənməsi növbəti addımda, qradiyent enməsi ilə aparılır."
    ],
    [
     "5:12",
     "Qradiyent itkinin ən sürətlə artdığı istiqaməti göstərir. İtkini azaltmaq üçün parametrlər bunun əks istiqamətində dəyişdirilir."
    ],
    [
     "5:13",
     "Öyrənmə sürəti parametrlərin hər yenilənmədə nə qədər dəyişdiriləcəyini, yəni addımın ölçüsünü müəyyənləşdirən qiymətdir."
    ],
    [
     "5:13",
     "İki üsul arasındakı fərqi aydın ayırmaq lazımdır:\n• xətanın geriyə yayılması parametrlərin itkiyə necə təsir etdiyini hesablayır;\n• qradiyent enməsi bu məlumatdan istifadə edərək parametrləri yeniləyir."
    ]
   ]
  ],
  [
   "Epoch və batch",
   "Epoch bütün təlim nümunələrindən bir keçiddir. Batch bir addımda işlənən qrupdur. 10 000 nümunəni 100-lük qruplara bölsən, hər qrupdan sonra yeniləmə ilə bir epoch-da 100 addım alınar.",
   [
    [
     "5:13",
     "Paket (batch) parametrlərin bir dəfə yenilənməsi üçün birlikdə istifadə olunan nümunələr qrupudur."
    ],
    [
     "5:13",
     "Parametrləri hər nümunədən sonra yeniləmək çox vaxt aparır və nəticələr qeyri-sabit olur. Bütün nümunələri birlikdə emal etmək isə çox böyük hesablama resursu tələb edir. Buna görə təlim verilənləri kiçik qruplara bölünür. Hər qrup, məsələn 32 və ya 256 nümunə, şəbəkədən keçirilir, bu nümunələr üzrə orta itki hesablanır və parametrlər bir dəfə yenilənir."
    ],
    [
     "5:13",
     "Epoxa (epoch) bütün təlim verilənlərinin şəbəkədən bir dəfə tam keçməsidir. Məsələn, təlim verilənləri 10 000 nümunədən, paketlər isə 100 nümunədən ibarətdirsə, bir epoxa 100 paketdən ibarət olur. Bu halda bir epoxa ərzində parametrlər 100 dəfə yenilənir. Şəbəkə bütün nümunələri bir dəfə görməklə kifayət qədər öyrənə bilmir. Buna görə öyrətmə adətən bir neçə epoxadan yüzlərlə epoxaya qədər davam edir. Hər epoxada şəbəkə eyni nümunələri yenidən emal edir və parametrlərini daha da dəqiqləşdirir."
    ],
    [
     "5:18",
     "• Verilənlərə tələbat. Dərin şəbəkələr çoxlu etiketlənmiş nümunə tələb edir. Verilənlər az olduqda şəbəkə həddən artıq uyğunlaşmaya meyilli olur.\n• İzah olunma çətinliyi. Milyonlarla parametrə malik şəbəkənin konkret nəticəni niyə verdiyini izah etmək çətindir. Qərarın vətəndaşa izah edilməsi tələb olunan hallarda bu, ciddi məhdudiyyətdir.\n• Hesablama xərcləri. Böyük şəbəkələrin öyrədilməsi və istifadəsi güclü avadanlıq və xeyli enerji tələb edir."
    ],
    [
     "12:7",
     "Qərarların dəstəklənməsi (decision support) - Sİ məlumatı təhlil edir, nümunə tapır, proqnoz və ya tövsiyə verir; qərarı səlahiyyətli şəxs verir. Bu funksiyanı yerinə yetirən sistem qərar dəstək sistemi adlanır. Avtomatlaşdırılmış qərar (automated decision) - sistem inzibati nəticəni özü müəyyən edir: müavinət təyin olunur, borc hesablanır, ərizə rədd edilir."
    ],
    [
     "12:7",
     "Formal olaraq «dəstək» olan sistem praktikada qərara çevrilə bilər, əgər məmur tövsiyəni yoxlamadan təsdiqləyirsə. Ona görə sistemin necə adlandırıldığına deyil, faktiki iş prosesinə baxmaq lazımdır."
    ],
    [
     "12:4",
     "«son sözü insan deyir» ifadəsi yalnız insanın nəticəni həqiqətən yoxlamaq üçün məlumatı, vaxtı və səlahiyyəti olduqda məna daşıyır."
    ],
    [
     "12:10",
     "İnzibati prosedurun ümumi məntiqi belədir:\n• Sİ obyekti və ya uyğunsuzluğu aşkarlayır;\n• nəticə registrlə (bu halda kadastrla) müqayisə olunur;\n• hal yoxlama üçün işarələnir;\n• səlahiyyətli əməkdaş halı yoxlayır;\n• vətəndaş məlumatlandırılır və izah verə və ya məlumatı düzəldə bilir;\n• yalnız bundan sonra inzibati və ya vergi nəticəsi yaranır."
    ],
    [
     "12:11",
     "Sistemin «ağıllı» olub-olmamasından asılı olmayaraq, uyğunsuzluğu borca çevirən hər avtomatlaşdırma güclü insan yoxlaması və vətəndaşın etiraz imkanı tələb edir."
    ]
   ]
  ]
 ],
 [
  [
   "OCR və nitqin tanınması",
   "OCR skan edilmiş sənəddəki yazını mətnə çevirir. Speech recognition danışığı mətnə çevirir. Hər iki halda mövzunu müəyyən etmək ayrıca mərhələdir.",
   [
    [
     "6:8",
     "Bu sənədlər skan edildikdə kompüter onları şəkil kimi saxlayır: insan şəkildəki mətni oxuya bilir, lakin kompüter üçün bu, sadəcə piksellərdir. Belə şəkildə söz axtarmaq və ya mətni redaktə etmək mümkün deyil."
    ],
    [
     "6:8",
     "Optik simvol tanıma (Optical Character Recognition, OCR) təsvirdəki çap olunmuş və ya əlyazma mətni maşın tərəfindən oxuna bilən mətnə çevirən texnologiyadır."
    ],
    [
     "6:8",
     "• OCR təsvirdə görünən simvolları çıxarır, yəni sənəddə nə yazıldığını müəyyənləşdirir;\n• NLP alınmış mətni təhlil edir, yəni onun mənasını emal edir: sənədin növünü müəyyənləşdirir, ondan ad, tarix, sənəd nömrəsi kimi məlumatları çıxarır."
    ],
    [
     "6:4",
     "Nitqin tanınması (speech recognition) şifahi nitqin, yəni səs yazısının mətnə çevrilməsidir. Belə sistemlərə avtomatik nitq tanıma (Automatic Speech Recognition, ASR) sistemləri də deyilir. ASR sistemi səs siqnalını qəbul edir və danışılan sözlərin mətnini verir."
    ],
    [
     "6:3",
     "Lakin səsin mətnə çevrilməsi ilə mətnin mənasının təhlili fərqli tapşırıqlardır."
    ],
    [
     "6:14",
     "• Tanıma səhvləri. Nitqin tanınması, OCR və obyektlərin aşkarlanması səhvsiz deyil. Birinci addımda yaranan səhv sonrakı addımlara keçir və yekun nəticəni təhrif edə bilər."
    ],
    [
     "6:14",
     "• Dil və sahə məhdudiyyətləri. NLP və nitqin tanınması sistemləri təlim verilənləri çox olan dillərdə daha yaxşı işləyir. Az resurslu dillərdə, dialektlərdə və ixtisaslaşmış terminologiyada keyfiyyət aşağı ola bilər."
    ],
    [
     "12:14",
     "Dövlət bütün əhaliyə xidmət edir. Bu, müxtəlif dillərdə danışan, aşağı rəqəmsal savada malik olan, görmə və ya eşitmə məhdudiyyəti olan vətəndaşları da əhatə edir."
    ],
    [
     "3:16",
     "Öyrədici məlumat modelin istismar zamanı rastlaşacağı hallara uyğun gəlməlidir."
    ]
   ]
  ],
  [
   "NLP",
   "Text classification bütün məktuba “nəqliyyat” etiketi verir. Information extraction isə məktubdan küçə adını və tarixi çıxarır. Tərcümə zamanı məqsəd mənanı başqa dildə ifadə etməkdir.",
   [
    [
     "6:3",
     "Mətn klassifikasiyası (text classification) mətnin əvvəlcədən müəyyən edilmiş kateqoriyalardan birinə aid edilməsidir. Bu, klassifikasiya tapşırığının mətnə tətbiqidir: obyekt mətn, nəticə isə kateqoriyadır. Məsələn, dövlət qurumuna daxil olan müraciətlər «kommunal xidmətlər», «sosial müavinətlər», «vergi» və «digər» kateqoriyalarına bölünə bilər. Model müraciətin mətnini qəbul edir və onun hansı kateqoriyaya aid olduğunu bildirir."
    ],
    [
     "6:3",
     "Məlumatın çıxarılması (information extraction) mətndən konkret faktların - adların, tarixlərin, ünvanların, məbləğlərin - tapılıb strukturlaşdırılmış formaya salınmasıdır. Klassifikasiyada model bütün mətnə bir kateqoriya verir. Burada isə model mətnin içindən konkret hissələri seçib çıxarır."
    ],
    [
     "6:3",
     "«Bakı şəhəri, Nizami küçəsi 15 ünvanında yaşayan Əliyev Rəşad 12 mart 2026-cı il tarixindən etibarən istiliyin kəsilməsi barədə müraciət edir» cümləsindən sistem aşağıdakı məlumatları çıxara bilər: müraciət edənin adı, ünvan, tarix və problemin növü."
    ],
    [
     "6:3",
     "NER sistemi mətndə belə ifadələri tapır və onların növünü göstərir: «Əliyev Rəşad» - şəxs, «Bakı şəhəri» - yer, «12 mart 2026» - tarix."
    ],
    [
     "6:4",
     "İlk baxışda tərcümə sözlərin bir-bir lüğətdən götürülüb əvəzlənməsi kimi görünə bilər. Lakin bu yanaşma işləmir. Bunun bir neçə səbəbi var. Birincisi, sözlərin sırası dillər arasında fərqlidir. Azərbaycan dilində feil adətən cümlənin sonunda gəlir, ingilis dilində isə mübtədadan sonra. «Mən sənədi təqdim etdim» cümləsində sözləri olduğu kimi əvəzləsək, «I the document submitted» alınar. Düzgün tərcümə isə «I submitted the document» olmalıdır."
    ],
    [
     "6:4",
     "Buna görə müasir maşın tərcüməsi sistemləri cümləni bütövlükdə nəzərə alır. Onlar çoxlu sayda paralel mətn, yəni bir-birinin tərcüməsi olan mətn cütləri üzərində öyrədilir və sözlərin kontekstdə necə tərcümə olunduğunu bu nümunələrdən öyrənir."
    ],
    [
     "6:3",
     "NLP sistemi mətndəki qanunauyğunluqları təlim verilənlərindən öyrənir və onlara əsaslanaraq nəticə verir. Bu nəticə çox vaxt düzgün olur, lakin sistem insan kimi məqsəd və niyyət dərk etmir. Buna görə NLP sistemlərinin nəticələri, xüsusilə vacib qərarlarda, yoxlanılmalıdır."
    ]
   ]
  ],
  [
   "Computer vision",
   "Image classification bütöv şəklə sinif verir. Object detection obyektləri çərçivəyə alır. Segmentation hansı piksellərin obyektə aid olduğunu göstərir.",
   [
    [
     "6:6",
     "Kompüter görməsi (computer vision) süni intellektin təsvirlərdən və videodan faydalı məlumat çıxaran sahəsidir. Model təsvir və ya video qəbul edir və onun əsasında nəticə verir: təsvirdə nə olduğunu, obyektlərin harada yerləşdiyini, videoda nə baş verdiyini."
    ],
    [
     "6:6",
     "Təsvirin klassifikasiyası (image classification) bütöv təsvirin əvvəlcədən müəyyən edilmiş kateqoriyalardan birinə aid edilməsidir. Bu tapşırıq bir suala cavab verir: «Bu təsvirdə nə var?» Model bir təsvir qəbul edir və bir nəticə verir - kateqoriyanın adı."
    ],
    [
     "6:7",
     "Obyektlərin aşkarlanması (object detection) təsvirdəki obyektlərin hər birinin kateqoriyasının və yerinin müəyyənləşdirilməsidir. Bu tapşırıq iki suala birlikdə cavab verir: «Bu təsvirdə hansı obyektlər var və onlar haradadır?» Model təsvir qəbul edir və obyektlərin siyahısını verir. Siyahıdakı hər obyekt üçün üç məlumat göstərilir:\n• obyektin kateqoriyası, məsələn «pasport»;\n• obyektin təsvirdəki yeri;\n• modelin bu nəticəyə nə dərəcədə əmin olduğunu göstərən qiymət."
    ],
    [
     "6:7",
     "Obyektin yeri adətən məhdudlaşdırıcı çərçivə (bounding box) ilə göstərilir. Bu, obyekti əhatə edən düzbucaqlıdır."
    ],
    [
     "6:7",
     "Nümunə kimi videomüşahidə kameralarının görüntüsündə avtomobillərin, avtobusların və piyadaların aşkarlanmasını göstərmək olar. Klassifikasiya modeli kadr üçün yalnız «küçə» və ya «yol hərəkəti» kimi bir etiket verərdi. Aşkarlama modeli isə hər nəqliyyat vasitəsini ayrıca tapır, onları saymağa və hərəkətini izləməyə imkan verir."
    ],
    [
     "6:8",
     "Seqmentasiyada model təsvirin hər pikselinin hansı obyektə və ya sahəyə aid olduğunu müəyyənləşdirir. Nəticədə obyekt çərçivə ilə deyil, dəqiq konturu ilə ayrılır. Məsələn, tibbi təsvirdə orqanın sərhədini dəqiq müəyyən etmək üçün seqmentasiya istifadə olunur."
    ]
   ]
  ],
  [
   "Multimodal sistem",
   "İstifadəçi fotodakı avtomobil haqqında yazılı sual verir. Model cavab vermək üçün həm təsviri, həm də sualı emal edirsə, iki məlumat növünü birlikdə istifadə edir.",
   [
    [
     "6:10",
     "Hər modalığın öz quruluşu var. Mətn sözlər ardıcıllığıdır, təsvir piksellər toplusudur, səs zamanla dəyişən siqnaldır, video isə ardıcıl kadrlardan ibarətdir. Buna görə müxtəlif modalıqlarla işləmək üçün müxtəlif üsullar yaranıb: mətn üçün NLP, təsvir üçün kompüter görməsi, səs üçün nitqin tanınması."
    ],
    [
     "6:10",
     "Multimodal süni intellekt (multimodal artificial intelligence) birdən çox modalıqdan gələn məlumatı emal edə və ya birləşdirə bilən sistemləri əhatə edir."
    ],
    [
     "6:10",
     "Multimodal sistemin həmişə bütün modalıqlardan eyni vaxtda istifadə etməsi vacib deyil. Bir sistem bəzi sorğularda yalnız mətnlə, digərlərində mətn və təsvirlə işləyə bilər. Onu multimodal edən birdən çox modalıqla işləmək imkanıdır."
    ],
    [
     "6:11",
     "Tələbə arayışın fotoşəklini sistemə yükləyir və yazılı sual verir: «Bu arayış nə vaxta qədər etibarlıdır?» Bu suala cavab vermək üçün sistem iki məlumatdan birlikdə istifadə etməlidir:\n• vizual məlumat: arayışın şəklində yazılmış mətni və tarixləri;\n• mətn təlimatı: sualda nəyin soruşulduğunu - etibarlılıq müddətini."
    ],
    [
     "6:12",
     "Yalnız şəkil verilsəydi, sistem nə tələb olunduğunu bilməzdi. Yalnız sual verilsəydi, cavab üçün məlumat olmazdı. Cavab yalnız iki modalığın birləşməsindən yaranır: sistem sualı anlayır, şəkildə müvafiq tarixi tapır və cavabı mətn şəklində formalaşdırır."
    ],
    [
     "6:12",
     "Görmə-dil modeli isə şəkli və sualı bir sistem daxilində birlikdə emal edir və təkcə mətni deyil, cədvəllər, möhürlər, sənədin quruluşu kimi vizual məlumatı da nəzərə ala bilir."
    ],
    [
     "6:14",
     "• Modalıqlar arasında ziddiyyət. Multimodal sistemlərdə müxtəlif modalıqlardan gələn məlumat bir-birinə zidd ola bilər: məsələn, sənədin şəklindəki tarix ilə müraciətin mətnindəki tarix fərqlidir. Sistem bu ziddiyyəti həmişə düzgün aşkar etmir."
    ],
    [
     "6:14",
     "• İnsan tərəfindən yoxlama. Vətəndaşların hüquqlarına, sağlamlığına və ya maliyyəsinə təsir edən qərarlarda bu sistemlərin nəticəsi qərarın özü deyil, qərar üçün köməkçi məlumatdır. Belə hallarda nəticəni mütəxəssis yoxlamalıdır."
    ],
    [
     "9:8",
     "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək."
    ],
    [
     "9:9",
     "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
    ],
    [
     "6:13",
     "Müqayisədə bir sual faydalıdır: sistemə hansı formada məlumat daxil olur və o, hansı formada nəticə verir? Giriş mətndirsə, bu NLP-dir. Giriş təsvir və ya videodursa, bu kompüter görməsidir. Sistem bir neçə modalığı birlikdə emal edirsə, bu multimodal süni intellektdir."
    ]
   ]
  ]
 ],
 [
  [
   "Generative AI",
   "Məktubu hazır mövzulardan birinə aid etmək classification-dır. Məktubun məzmununa uyğun yeni cavab yazmaq generation-dır.",
   [
    [
     "7:4",
     "Belə tapşırığa generativ tapşırıq, onu yerinə yetirən sistemlərə və imkanlara isə generativ süni intellekt (generative artificial intelligence, generative AI) deyilir."
    ],
    [
     "7:4",
     "Generativ tapşırığı digər tapşırıqlardan fərqləndirən nəticənin formasıdır."
    ],
    [
     "7:4",
     "Generativ model hazır cavabı verilənlər bazasından tapıb gətirmir. Generativ model (generative model) verilənlərin necə qurulduğunu öyrənən və bu quruluşa uyğun yeni nümunələr yarada bilən modeldir."
    ],
    [
     "7:4",
     "Model minlərlə rəsmi məktub üzərində öyrədilibsə, o, rəsmi məktubun quruluşunu və üslubunu mənimsəyir. Yeni tapşırıq aldıqda həmin məktublardan birini köçürmür, öyrəndiyi qanunauyğunluqlara uyğun yeni mətn qurur."
    ],
    [
     "7:4",
     "• Faktiki düzgünlük. Model inandırıcı görünən nəticə yaradır, lakin inandırıcılıq düzgünlük deyil. Model mövcud olmayan qanun maddəsini və ya səhv rəqəmi də tam inamla yaza bilər.\n• Fəlsəfi və ya hüquqi mənada orijinallıq. Nəticə öyrədici verilənlərin surəti deyil, lakin onlardan asılıdır. Belə məzmunun müəllifliyi və öyrədilmədə istifadə olunmuş əsərlərin hüquqları hələ də müzakirə olunur.\n• Şüurlu yaradıcılıq. Model məqsəd qoymur və nəticənin mənasını insan kimi dərk etmir."
    ],
    [
     "7:4",
     "«Yaratmaq» burada statistik mənada işlədilir.\n• Klassifikasiya → Müraciətin mətni → Kateqoriya: «yol təsərrüfatı»\n• Proqnozlaşdırma (reqressiya) → Müraciətin xüsusiyyətləri → Ədəd: «təxminən 6 iş günü»\n• Obyektlərin aşkarlanması → Əlavə edilmiş foto → Obyekt və yeri: «yolda çuxur» və çərçivəsi\n• Generativ tapşırıq → Müraciət, təlimat və qaydalar → Yeni məzmun: cavab məktubunun layihəsi"
    ],
    [
     "7:16",
     "Generasiya verilənlərdəki qanunauyğunluqlara əsasən yeni nəticənin qurulmasıdır. Nəticənin yeni olması onun faktiki düzgün, hüquqi mənada orijinal və ya şüurlu yaradıcılığın nəticəsi olması demək deyil."
    ]
   ]
  ],
  [
   "Autoregressive və diffusion",
   "Autoregressive model əvvəlki hissələrə əsasən növbəti tokeni seçir. Diffusion model təsvir yaratmaq üçün adətən təsadüfi küydən başlayıb onu addım-addım azaldır.",
   [
    [
     "7:6",
     "Avtoreqressiv model (autoregressive model) nəticəni hissə-hissə quran modeldir: hər yeni hissə əvvəl yaradılmış hissələrə əsaslanaraq əlavə olunur."
    ],
    [
     "7:6",
     "Bu yanaşma mətn, kod və nitq kimi ardıcıllıq şəklində olan məzmun üçün təbiidir. Müasir böyük dil modellərinin əksəriyyəti avtoreqressiv modellərdir."
    ],
    [
     "7:6",
     "Diffuziya modeli (diffusion model) təsadüfi küydən başlayan və onu addım-addım quruluşlu məzmuna çevirən modeldir. Küy dedikdə heç bir məna daşımayan nizamsız nöqtələrdən ibarət təsvir nəzərdə tutulur."
    ],
    [
     "7:6",
     "Öyrənmə zamanı real təsvirlərə tədricən küy əlavə edilir və model bunun əksini, yəni hər addımda küyün bir hissəsini təmizləməyi öyrənir. Məzmun yaradılarkən model tam küydən başlayır və onu bir çox addımla təmizləyərək təlimata uyğun təsvirə çevirir."
    ],
    [
     "7:7",
     "Real sistemlər çox vaxt bir neçə ideyanı birləşdirir. Məsələn, təsvir və ya video yaradan modeldə generasiya diffuziya prosesi ilə aparıla, küyün təmizlənməsini isə Transformer arxitekturalı şəbəkə həyata keçirə bilər."
    ],
    [
     "7:7",
     "Generativ süni intellekt Transformer ilə eyni anlayış deyil. Generativ sistemlər avtoreqressiv modellərə, diffuziya modellərinə və onların birləşmələrinə əsaslana bilər."
    ]
   ]
  ],
  [
   "Foundation model",
   "Böyük həcmdə müxtəlif məlumat üzərində ilkin təlim keçmiş baza modeli xülasə, tərcümə və sual-cavab kimi fərqli işlərə uyğunlaşdırıla bilər. Transformer-də attention uzaqdakı mətn hissələrinin əlaqəsini də nəzərə alır.",
   [
    [
     "7:7",
     "Uzun müddət maşın öyrənməsində hər tapşırıq üçün ayrıca model hazırlanırdı: müraciətlərin təsnifatı üçün bir model, sənədin növünü tanımaq üçün başqa, tərcümə üçün üçüncü model. Hər model öz tapşırığı üçün toplanmış və etiketlənmiş verilənlər üzərində öyrədilir və başqa tapşırıqda istifadə oluna bilmirdi."
    ],
    [
     "7:7",
     "Əvvəlcə çox geniş və müxtəlif verilənlər üzərində böyük model öyrədilir. Bu model konkret tapşırıq üçün deyil, verilənlərin ümumi qanunauyğunluqlarını mənimsəmək üçün öyrədilir və sonra çoxlu tapşırıq üçün baza kimi istifadə olunur. Belə modelə təməl model (foundation model) deyilir."
    ],
    [
     "7:7",
     "• Geniş verilənlər. Model çox böyük və müxtəlif verilənlər üzərində öyrədilir: mətnlər, təsvirlər, səs yazıları və ya başqa məlumatlar.\n• Ümumi imkanlar. Model verilənlərin ümumi quruluşunu mənimsəyir və öyrədilərkən açıq şəkildə nəzərdə tutulmayan tapşırıqları da müəyyən dərəcədə yerinə yetirə bilir.\n• Çoxlu tətbiqi tapşırığa adaptasiya. Eyni model müxtəlif konkret işlər üçün istifadə olunur."
    ],
    [
     "7:8",
     "Binanın təməli ilə müqayisə bu mənanı yaxşı göstərir: bir təməl üzərində müxtəlif quruluşlar tikilə bilər, təməl özü isə yaşayış üçün hazır bina deyil. Təməl model də hazır tətbiq deyil, onun üzərində çoxlu tətbiq qurulur. Müqayisənin ikinci tərəfi də vacibdir: təməldəki qüsur onun üzərində tikilən hər şeyə təsir edir."
    ],
    [
     "7:9",
     "Adaptasiya (adaptation) təməl modelin konkret tapşırığa uyğunlaşdırılmasıdır."
    ],
    [
     "7:9",
     "• Generativ süni intellekt imkan və tapşırıq növüdür: sistem yeni məzmun yaradır. Bu anlayış sistemin nə etdiyini bildirir.\n• Təməl model geniş öyrədilmiş, çoxlu tətbiq üçün təkrar istifadə olunan baza modeldir. Bu anlayış modelin necə hazırlandığını və istifadə olunduğunu bildirir.\n• Böyük dil modeli (large language model, LLM) dil məlumatları üzərində böyük miqyasda öyrədilmiş modeldir. Bu anlayış modelin əsasən dil ilə işləməsini və miqyasını bildirir. Müasir böyük dil modellərinin çoxu təməl modeldir.\n• Transformer neyron şəbəkənin arxitekturasıdır. Bu anlayış modelin daxildən necə qurulduğunu bildirir."
    ]
   ]
  ],
  [
   "Hallucination",
   "Model mövcud olmayan məqalə və müəllif adı yarada bilər. Səlis mətn faktın sübutu deyil. Adı, tarixi və sitatı ilkin mənbə ilə tutuşdur.",
   [
    [
     "7:14",
     "Generativ modelin əsas generasiya məqsədi faktların doğruluğunu ayrıca yoxlamaq deyil. Buna görə sistem əlavə yoxlama mexanizmləri ilə təmin edilmədikdə, dil baxımından inandırıcı, lakin faktiki səhv nəticə yarada bilər. Bu hadisə hallusinasiya (hallucination) adlanır."
    ],
    [
     "7:14",
     "Hallusinasiyanın təhlükəsi ondadır ki, mövcud olmayan qanun maddəsi və ya uydurma istinad mətndə düzgün məlumatdan görünüşcə fərqlənmir."
    ],
    [
     "7:15",
     "Sintetik məzmun (synthetic content) süni intellekt tərəfindən yaradılmış mətn, təsvir, səs və ya videodur. Onun özü təhlükəli deyil: təhsildə, dizaynda, əlçatanlıq üçün səsləndirmədə faydalıdır. Təhlükə onun real kimi təqdim olunmasındadır. Real insanın görüntüsünü və ya səsini təqlid edən sintetik məzmun dipfeyk (deepfake) adlanır."
    ],
    [
     "7:15",
     "2024-cü ildə Arup mühəndislik şirkətinin Honq-Konq ofisinin əməkdaşı rəhbər şəxslərin sintetik görüntü və səsləri ilə təqlid edildiyi videokonfransdan sonra fırıldaqçıların hesablarına təxminən 200 milyon Honq-Konq dolları köçürüb. Şirkət saxta səs və təsvirlərdən istifadə olunduğunu təsdiq edib."
    ],
    [
     "7:15",
     "Böyük maliyyə qərarı yalnız videozəng əsasında deyil, başqa kanal vasitəsilə müstəqil yoxlamadan sonra qəbul edilməlidir."
    ],
    [
     "7:14",
     "Generativ süni intellekt müəlliflik hüququ ilə bağlı suallar doğurur: qorunan əsərlərdən modellərin öyrədilməsində hansı şərtlərlə istifadə oluna bilər və yaradılmış məzmunun müəllifi kimdir? Bu suallara yanaşmalar ölkədən ölkəyə fərqlənir."
    ],
    [
     "7:15",
     "Rəqəmsal su nişanı (digital watermark) məzmun yaradılarkən ona yerləşdirilən, gözə görünməyən, lakin xüsusi proqramla aşkar edilə bilən işarədir. O, sintetik məzmunu müəyyən etməyə kömək edə bilər (Dathathri et al., 2024). Lakin bu, tam həll deyil: mətn başqa sözlərlə yenidən yazıldıqda və ya tərcümə edildikdə işarənin aşkar edilməsi çətinləşir, su nişanı isə yalnız onu tətbiq edən sistemlərin məzmununda olur."
    ],
    [
     "7:15",
     "Generativ sistemin yaratdığı məzmun yekun nəticə deyil, layihədir. Vətəndaşa göndərilən cavab, rəsmi arayış və ya ictimaiyyətə təqdim olunan məlumat yalnız məsul şəxs yoxladıqdan sonra istifadə olunmalıdır."
    ],
    [
     "7:15",
     "Yoxlama bu sualları əhatə etməlidir: faktlar, rəqəmlər və istinadlar düzgündürmü; məzmun qanunvericiliyə və təşkilatın qaydalarına uyğundurmu; şəxsi məlumatlar düzgün və təhlükəsiz istifadə olunubmu; məzmun hansısa insan qrupuna qarşı qərəzli deyilmi?"
    ]
   ]
  ]
 ],
 [
  [
   "Token və embedding",
   "Token söz, söz parçası və ya durğu işarəsi ola bilər. Tokenin ID-si lüğətdəki nömrəsidir. Embedding həmin vahidi təmsil edən öyrənilmiş ədədlər vektorudur.",
   [
    [
     "8:4",
     "Cümləni bütöv bir obyekt kimi emal etmək mümkün deyil: mümkün cümlələrin sayı sonsuzdur. Ayrı-ayrı hərflərlə işləmək isə ardıcıllığı həddən artıq uzadır. Müasir modellər aralıq yol seçir: mətni sözlərdən kiçik, hərflərdən isə adətən böyük vahidlərə bölür."
    ],
    [
     "8:4",
     "Mətnin model tərəfindən emal olunan bu vahidlərinə token (token), mətnin tokenlərə bölünməsinə isə tokenləşdirmə (tokenization) deyilir. Tokenləşdirməni tokenizator (tokenizer) adlanan proqram aparır. Token bütöv söz, sözün bir hissəsi, durğu işarəsi və ya tək simvol ola bilər. Hər tokenin tokenizatorun lüğətində öz nömrəsi var. Bu nömrəyə token ID (token ID) deyilir."
    ],
    [
     "8:4",
     "«Qaz» sözü bir tokendir, «gündür» isə iki tokenə bölünüb. Şəklin aşağı hissəsi daha bir vacib məqamı göstərir: «müraciətlərimiz» sözü tokenizatorda «mür · aci · ətlər · imiz» hissələrinə bölünür, halbuki qrammatik baxımdan söz «müraciət + lər + imiz» quruluşundadır. Tokenizator qrammatikanı bilmir, o, yalnız hansı ardıcıllıqların tez-tez təkrarlandığını nəzərə alır."
    ],
    [
     "8:5",
     "Token ID sadəcə nömrədir. 168913 nömrəli tokenin 168912 nömrəli tokenə «yaxın» olması onların mənaca yaxın olduğunu göstərmir, eynilə tələbə biletinin nömrələrinin tələbələrin bilikləri haqqında heç nə demədiyi kimi."
    ],
    [
     "8:5",
     "Embedding (embedding) tokeni çox sayda ədəddən ibarət ardıcıllıqla təmsil edən öyrənilmiş ədədi təqdimatdır. Hər tokenin embedding-i modelin parametrlərinin bir hissəsidir: təlimin əvvəlində bu ədədlər təsadüfi olur və digər çəkilər kimi təlim zamanı dəyişir. Təlim nəticəsində oxşar kontekstlərdə işlənən tokenlər oxşar ədədi təqdimatlar qazana bilir."
    ],
    [
     "8:5",
     "Azərbaycan dilində «qaz» həm yanacaq, həm də quş mənasını verir."
    ]
   ]
  ],
  [
   "Transformer və self-attention",
   "Hər mövqedə model digər əlçatan tokenlərin nə qədər əlaqəli olduğunu hesablayır. Laylar boyunca tokenin təsviri ətrafındakı sözlərə görə dəyişir.",
   [
    [
     "8:7",
     "Attention (diqqət) mexanizmi (attention mechanism) tokenlər arasındakı əlaqələrə müxtəlif çəkilər verən və hər tokenin təqdimatına əlaqəli tokenlərdən məlumat daxil etməyə imkan verən riyazi mexanizmdir (Vaswani et al., 2017). Self-attention (self-attention) isə ardıcıllığın daxilində tokenlərarası attention-dır: tokenlər eyni mətnin digər tokenlərindən məlumat alır."
    ],
    [
     "8:7",
     "Model «baxmır», «diqqət yetirmir» və «istədiyi sözü seçmir». Attention hər əlaqəyə ədədi çəki verir: daha əlaqəli tokenlərdən təqdimata daha çox məlumat daxil olur, az əlaqəli tokenlərdən isə az. Bu çəkilər əl ilə yazılmır, təlim zamanı öyrənilmiş parametrlər əsasında hesablanır."
    ],
    [
     "8:7",
     "Belə modellərdə səbəbli self-attention (causal self-attention) işlədilir: hər token yalnız özündən və özündən əvvəlki tokenlərdən məlumat ala bilər. Sonrakı tokenlərdən məlumat almaq mümkün deyil, çünki mətn yaradılarkən onlar hələ mövcud deyil."
    ],
    [
     "8:7",
     "«Evimizə təbii qaz» ifadəsində «qaz» tokeninin təqdimatı ondan əvvəl gələn «evimizə» və «təbii» tokenlərindən məlumat alır və bu, təbii qaz mənasını dəstəkləyir. «Həyətdə ağ qaz» ifadəsində isə eyni token «həyətdə» və «ağ» tokenlərindən məlumat alır və quş mənası güclənir."
    ],
    [
     "8:7",
     "Self-attention-ın əhəmiyyəti bundadır ki, mətndə bir-birindən uzaqda yerləşən, lakin mənaca bağlı olan hissələr də bir-birinə təsir göstərə bilir. Uzun müraciətin əvvəlində yazılmış ünvan sonda yazılmış cavab üçün də istifadə oluna bilir."
    ],
    [
     "8:9",
     "Son Transformer layından sonra model tokenizatorun lüğətindəki hər mümkün token üçün onun növbəti token olma ehtimalını hesablayır. Bütün tokenlər üzrə bu ehtimalların toplusuna ehtimal paylanması (probability distribution) deyilir. Bu mexanizm növbəti tokenin proqnozu (next-token prediction) adlanır."
    ],
    [
     "8:9",
     "Sonra ehtimal paylanmasından bir token seçilir, seçilmiş token kontekstə əlavə olunur və proses yenidən təkrarlanır. Cavab buna görə bir dəfəyə deyil, token-token yaranır."
    ]
   ]
  ],
  [
   "Context window",
   "Modelin bir dəfəyə emal edə bildiyi tokenlərin həddidir. Uzun sənəd, təlimat və cavab üçün yer planlaşdır. Pəncərəyə sığmayan hissənin avtomatik nəzərə alınacağına güvənmə.",
   [
    [
     "8:8",
     "Kontekst pəncərəsi (context window) modelin bir inference zamanı birbaşa birlikdə emal edə bildiyi tokenləşdirilmiş məlumatın həddidir. O, sözlərlə deyil, tokenlərlə ölçülür. Sistemin quruluşundan asılı olaraq kontekstə aşağıdakılar daxil ola bilər: istifadəçinin cari mətni; söhbətin əvvəlki mesajları; sistemin təlimatları; sistemin əlavə etdiyi materiallar; modelin özünün yaratdığı cavab tokenləri."
    ],
    [
     "8:8",
     "Məlumat cari kontekst pəncərəsindən çıxdıqda model həmin konkret mətnə artıq birbaşa çıxış edə bilmir. Sistem onu yenidən kontekstə əlavə etmədikcə model həmin söhbət hissəsindən cari inference zamanı istifadə edə bilməz."
    ],
    [
     "8:8",
     "Uzun söhbətdə ən əvvəlki mesajların «unudulması» məhz bununla bağlıdır."
    ],
    [
     "8:8",
     "Kontekst pəncərəsinin böyüklüyü onun içindəki bütün məlumatın eyni etibarlılıqla istifadə olunacağına zəmanət vermir."
    ],
    [
     "8:8+8:9",
     "Tədqiqatlar göstərib ki, vacib məlumat uzun kontekstin əvvəlində və ya sonunda olduqda model onu daha yaxşı istifadə edir, ortada olduqda isə nəticə nəzərəçarpacaq dərəcədə zəifləyə bilər (Liu et al., 2024). Deməli, məlumatın kontekstdə olması onun cavabda düzgün nəzərə alınacağı demək deyil."
    ],
    [
     "10:18",
     "Böyük və tez dəyişən sənəd korpusları üçün axtarış praktiki zərurətdir, kiçik və sabit sənəd toplusu üçün isə uzun kontekst sadə alternativ ola bilər."
    ]
   ]
  ],
  [
   "Təlim və istifadə",
   "Pre-training zamanı baza bacarıqları öyrənilir. Fine-tuning zamanı parametrlər əlavə nümunələrlə uyğunlaşdırılır. Inference zamanı model mövcud parametrlərlə cavab yaradır.",
   [
    [
     "7:9",
     "• Təməl model geniş öyrədilmiş, çoxlu tətbiq üçün təkrar istifadə olunan baza modeldir. Bu anlayış modelin necə hazırlandığını və istifadə olunduğunu bildirir.\n• Böyük dil modeli (large language model, LLM) dil məlumatları üzərində böyük miqyasda öyrədilmiş modeldir. Bu anlayış modelin əsasən dil ilə işləməsini və miqyasını bildirir. Müasir böyük dil modellərinin çoxu təməl modeldir."
    ],
    [
     "8:11",
     "İlkin təlim (pre-training) modelin çox böyük mətn korpusu üzərində ilk, geniş öyrədilməsidir. Müasir avtoreqressiv generativ LLM-lərin ilkin təlimində əsas məqsəd növbəti tokenin proqnozudur."
    ],
    [
     "8:11",
     "Düzgün cavabları insan yazmır: təlim siqnalını mətnin özü verir, çünki hər mətndə növbəti token artıq məlumdur."
    ],
    [
     "8:11",
     "İlkin təlimdən sonra model hələ köməkçi kimi davranmır: o, sadəcə mətni davam etdirir. Məsələn, suala cavab vermək əvəzinə oxşar suallar sadalaya bilər."
    ],
    [
     "8:11",
     "Əlavə təlim (fine-tuning) ilkin öyrədilmiş modelin müəyyən tapşırığa, sahəyə və ya davranışa doğru əlavə öyrədilməsidir. İlkin təlim modelə geniş ümumi imkan verir, əlavə təlim isə bu imkanı istiqamətləndirir."
    ],
    [
     "8:12",
     "Inference (öyrədilmiş modelin istifadə mərhələsi) öyrədilmiş modelin istifadəsidir. İstifadəçi mətn yazdıqda baş verən bütün proses - tokenləşdirmə, Transformer emalı, ehtimalların hesablanması və tokenlərin yaradılması - inference-dir."
    ],
    [
     "8:12",
     "Adi inference zamanı istifadəçinin sorğusu modelin öyrədilmiş çəkilərini dəyişmir. Model söhbət ərzində əvvəlki mesajlardan istifadə edirsə, bu, onların cari kontekstdə olması sayəsindədir."
    ],
    [
     "8:12",
     "İlkin təlim modeli qurur, əlavə təlim onu yönəldir, inference onu istifadə edir."
    ]
   ]
  ]
 ],
 [
  [
   "Məqsəd və kontekst",
   "Nə hazırlamaq lazım olduğunu, kim üçün yazıldığını və hansı materiala əsaslanacağını göstər. “Müəllim kimi izah et” üslubu seçir. Mənbəni ayrıca vermək lazımdır.",
   [
    [
     "9:5",
     "Prompt engineering (prompt engineering) generativ süni intellekt sisteminə verilən təlimat və kontekstin sistemli şəkildə tərtib edilməsi, sınanması, dəqiqləşdirilməsi və nəticələrin qiymətləndirilməsi prosesidir."
    ],
    [
     "9:6",
     "Hər promptda altı elementin hamısı lazım deyil. Elementlər tapşırığın mürəkkəbliyinə, qeyri-müəyyənliyinə və riskinə görə seçilir."
    ],
    [
     "9:6",
     "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
    ],
    [
     "9:6",
     "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
    ],
    [
     "9:6",
     "Ən geniş yayılmış səhv mövzunu məqsəd hesab etməkdir. «Qaz təchizatı haqqında» ifadəsi mövzunu göstərir, lakin nə edilməli olduğunu bildirmir. «Qaz təchizatı ilə bağlı müraciətə cavab layihəsi hazırla» isə məqsəddir."
    ],
    [
     "9:6",
     "Kontekst (context) tapşırığın düzgün yerinə yetirilməsi üçün lazım olan arxa plan məlumatıdır: vəziyyət, auditoriya, məqsədin səbəbi, təşkilati mühit və mənbə mətni. Model istifadəçinin vəziyyətini bilmir. Kontekst verilmədikdə model ümumi, tipik cavab yaradır."
    ],
    [
     "9:7",
     "Kontekstlə bağlı tipik səhv bütün yazışmanı, bütün sənədləri və şəxsi məlumatları «hər ehtimala qarşı» prompta əlavə etməkdir. Bu, həm tapşırığın aydınlığını azaldır, həm də lazımsız risk yaradır."
    ],
    [
     "9:7",
     "Prestij ifadəsinin özü faktiki düzgünlüyü artırmır və tövsiyə edilmir."
    ],
    [
     "9:7",
     "Rolun faydalı forması perspektivi, auditoriyanı, terminologiyanı və qiymətləndirmə meyarlarını müəyyən edir:\n• «Vətəndaş müraciətlərinin emalı üzrə dövlət qurumu əməkdaşı kimi müraciətin əsas tələbini müəyyən et.»\n• «Redaktor kimi mətni yalnız dil və üslub baxımından yoxla; məzmunu dəyişmə.»"
    ]
   ]
  ],
  [
   "Məhdudiyyət və format",
   "“Qısa yaz” ifadəsini “ən çox 80 söz” ilə dəqiqləşdir. Çıxışı iki sütunlu cədvəl kimi təsvir et. Məlumat yoxdursa, bunu qeyd etməyi tapşır.",
   [
    [
     "9:8",
     "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
    ],
    [
     "9:8",
     "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
    ],
    [
     "9:8",
     "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
    ],
    [
     "9:8",
     "Məhdudiyyətlərlə bağlı iki tipik səhv var. Birincisi, onları bir-birinə zidd yazmaqdır: «qısa yaz» və «bütün detalları daxil et» tələbləri eyni promptda olduqda model hansının üstün olduğunu təxmin etməli olur. İkincisi, promptu uzun qadağalar siyahısı ilə doldurmaqdır: çoxlu neqativ qayda tapşırığın özünü kölgədə qoyur."
    ],
    [
     "9:9",
     "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
    ],
    [
     "9:9",
     "Format iki fayda verir. Birincisi, nəticə istifadəyə yararlı olur: əməkdaş lazım olan hissəni dərhal tapır. İkincisi, nəticə müqayisə və qiymətləndirmə üçün yararlı olur: iki cavabı eyni bölmələr üzrə yoxlamaq daha asandır və hansı bölmənin boş qaldığı dərhal görünür."
    ],
    [
     "9:11",
     "Real iş şəraitində şəxsi və məxfi məlumat yalnız təşkilatın istifadəsinə icazə verdiyi süni intellekt sisteminə daxil edilməlidir."
    ],
    [
     "9:10",
     "«Hörmətli müvafiq qurum! Biz yaşayış binasının sakinləriyik. Üç gündür evimizə qaz verilmir. Bu barədə iki dəfə telefonla məlumat vermişik, lakin heç kim gəlməyib. Binada yaşlı və xəstə sakinlər var. Xahiş edirik, problemin səbəbini araşdırasınız və qaz təchizatının nə vaxt bərpa olunacağını bizə bildirəsiniz. Hörmətlə, sakinlər adından [ad, soyad].»"
    ],
    [
     "9:10",
     "Zəif prompt: Bu müraciətə cavab yaz. Bu promptda məqsəd qeyri-müəyyəndir, kontekst yoxdur, məhdudiyyət olmadığı üçün model problemin səbəbini və ya təmir müddətini «məntiqi» təxminlə əlavə edə bilər, format olmadığı üçün isə cavabı nə ilə müqayisə edəcəyimiz bilinmir."
    ],
    [
     "9:10",
     "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
    ]
   ]
  ],
  [
   "Zero-shot və few-shot",
   "Nümunəsiz təlimat zero-shot, bir neçə hazır giriş və çıxış nümunəsi ilə təlimat few-shot sayılır. Nümunələr cari kontekstdədir. Fine-tuning zamanı isə təlim modelin parametrlərini dəyişir.",
   [
    [
     "9:8",
     "• nümunəsiz prompt (zero-shot prompting): yalnız təlimat verilir;\n• bir nümunəli prompt (one-shot prompting): təlimatla yanaşı bir nümunə verilir;\n• bir neçə nümunəli prompt (few-shot prompting): təlimatla yanaşı bir neçə nümunə verilir."
    ],
    [
     "9:9",
     "Bir neçə nümunəli promptda nümunələr yalnız cari promptun, yəni cari kontekstin içindədir. Modelin çəkiləri dəyişmir; növbəti söhbətdə nümunələr verilmirsə, onların təsiri də yoxdur. Əlavə təlim (fine-tuning) isə modelin çəkilərini dəyişən ayrıca təlim prosesidir."
    ],
    [
     "9:9",
     "Nümunə modelə ilk növbədə formanı göstərir, buna görə pis nümunə pis formanın və ya pis davranışın təkrarlanmasına səbəb ola bilər."
    ],
    [
     "9:9",
     "Nümunə xüsusilə dörd halda faydalıdır: üslub vacib olduqda (rəsmi məktubun tonu); cavab əvvəlcədən müəyyən kateqoriyalardan seçilməli olduqda (şöbə adları); nəticə xüsusi formatda olmalı olduqda; tapşırıq sözlə izah olunanda qeyri-müəyyən qaldıqda."
    ],
    [
     "9:9",
     "Əvvəl aydın nümunəsiz promptla sınamaq olar. Format, üslub və ya kateqoriya davranışı qeyri-müəyyəndirsə, nümunə əlavə edilir."
    ],
    [
     "9:12",
     "İnsanın idarə etdiyi ardıcıl promptlar (prompt chaining). Tərif: bir mərhələnin nəticəsini insan yoxlayır və növbəti promptda istifadə edir. Nə vaxt faydalıdır: aralıq nəticəni yoxlamaq vacib olduqda. Nümunə: birinci prompt faktları çıxarır, əməkdaş onları yoxlayır, ikinci prompt yalnız təsdiqlənmiş faktlarla məktub yazır."
    ],
    [
     "9:12",
     "Bir mərhələdə edilən səhv yekun cavabda görünməz qalır. Tapşırığın mərhələlərə bölünməsi (task decomposition) bu problemi azaldır: mürəkkəb tapşırıq ayrıca yoxlanıla bilən kiçik addımlara bölünür."
    ]
   ]
  ],
  [
   "İterasiya",
   "İlk cavabı fakt, tamlıq və format üzrə yoxla. Çatışmayan hissəni konkret göstər, düzəliş istə və nəticəni yenidən mənbəyə tutuşdur.",
   [
    [
     "9:14",
     "1. Prompt tapşırığı ifadə edir.\n2. Cavab model tərəfindən yaradılır.\n3. Qiymətləndirmə cavabı əvvəlcədən müəyyən edilmiş meyarlarla yoxlayır.\n4. Problem nədir? sualı nöqsanı konkret adlandırır.\n5. Dəqiqləşdirmə promptu həmin nöqsana uyğun dəyişir.\n6. Yeni cavab yaradılır.\n7. Yoxlama nöqsanın aradan qalxıb-qalxmadığını və yeni nöqsan yaranıb-yaranmadığını müəyyən edir.\n8. İnsan qərarı nəticənin istifadə olunub-olunmayacağını müəyyən edir."
    ],
    [
     "9:14",
     "Cavab qənaətbəxş olmadıqda ən çox yazılan prompt «daha yaxşı yaz» olur. Bu, qiymətləndirmə deyil, çünki nəyin pis olduğunu göstərmir. Dəqiqləşdirmənin əsas qaydası belədir: əvvəlcə problemi adlandırmaq, sonra promptu həmin problemə uyğun dəyişmək."
    ],
    [
     "9:15",
     "• Mətndə olmayan fakt əlavə olunub. → «Müraciətdə olmayan bütün faktları çıxar; bilinməyən məqamı “məlumat yoxdur” kimi qeyd et.»\n• Cədvəldə məsul struktur bölmə yoxdur. → «Cədvələ “Məsul bölmə” sütunu əlavə et; mətndən müəyyən etmək mümkün deyilsə, “müəyyən edilməyib” yaz.»"
    ],
    [
     "9:15",
     "1. Tapşırığa uyğunluq. Tələb olunan əməliyyat yerinə yetirilibmi? Xülasə istənilibsə, xülasə verilib, yoxsa yeni mətn yazılıb?\n2. Faktiki düzgünlük (factual correctness). Faktlar doğrudurmu? Bu meyar yalnız etibarlı mənbə ilə tutuşdurma yolu ilə yoxlanılır: sənəd, rəsmi məlumat bazası və ya mütəxəssis. Səlis və inamlı mətn düzgünlüyün sübutu deyil.\n3. Tamlıq. Vacib element buraxılıbmı? Məsələn, vətəndaşın iki tələbindən hər ikisi cavablandırılıbmı?\n4. Aydınlıq. Oxucu, yəni vətəndaş və ya rəhbər, nəticəni başa düşəcəkmi?"
    ],
    [
     "9:16",
     "5. Format uyğunluğu. Nəticə istənilən strukturdadırmı?\n6. Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
    ],
    [
     "9:16",
     "Cavab müraciətin mətninə tam sadiq ola, lakin müraciətdəki səhv məlumatı təkrarladığı üçün faktiki baxımdan yanlış ola bilər. Əksinə, cavab faktiki baxımdan doğru, lakin verilmiş mətndə olmayan məlumata əsaslandığı üçün mənbəyə qeyri-sadiq ola bilər."
    ],
    [
     "9:16",
     "Faktiki düzgünlük isə heç bir prompt elementi ilə təmin olunmur: o, yalnız xarici mənbə ilə yoxlanılır."
    ],
    [
     "9:17",
     "Süni intellekt tapşırığın yerinə yetirilməsinə kömək edir; məsuliyyət tələb olunan yerdə qiymətləndirmə və qərar insanda qalır."
    ]
   ]
  ]
 ],
 [
  [
   "Expert system",
   "Knowledge base fakt və qaydaları saxlayır. Inference engine qaydaları konkret faktlara tətbiq edir. Məsələn, IF bütün sənədlər tamdır THEN işi baxışa göndər.",
   [
    [
     "10:3",
     "Ekspert sistemi (expert system) dar predmet sahəsində ekspert biliyini açıq fakt və qaydalar şəklində saxlayan və həmin biliyə məntiqi nəticəçıxarma tətbiq edərək konkret hal üzrə nəticə və ya tövsiyə verən sistemdir."
    ],
    [
     "10:4",
     "Bilik bazası (knowledge base) sahə haqqında ümumi fakt və qaydaları saxlayır və «nə bilirik?» sualına cavab verir. Məsələn: «Kəsilmə 48 saatdan çox davam edibsə və planlı deyilsə, hal kompensasiya baxışına aiddir.» Faktlar, yaxud iş yaddaşı (working memory), konkret hal haqqında məlumatı saxlayır: «Bu müraciətdə kəsilmə 72 saat davam edib.» Bilik bazası bütün hallar üçün eynidir, faktlar isə hər hal üçün dəyişir."
    ],
    [
     "10:4",
     "Nəticəçıxarma mexanizmi (inference engine) qaydaları faktlara tətbiq edir və yeni nəticə çıxarır: «bu faktlardan nə çıxır?» İzah modulu (explanation facility) nəticənin hansı qaydalardan çıxdığını göstərir: «niyə belə nəticə?» İstifadəçi interfeysi isə istifadəçidən lazımi məlumatı soruşur və nəticəni göstərir."
    ],
    [
     "10:5",
     "Qaydanın iki hissəsi var: şərt (ƏGƏR hissəsi) və nəticə (ONDA hissəsi). Şərt ödənirsə, nəticə doğru sayılır."
    ],
    [
     "10:5",
     "Q1: ƏGƏR qaz təchizatı 48 saatdan çox dayandırılıb VƏ dayandırılma planlı deyil, ONDA hal «kompensasiya baxışına» aiddir. Q2: ƏGƏR hal «kompensasiya baxışına» aiddir VƏ müraciət 30 gün ərzində verilib, ONDA ilkin uyğunluq var. Faktlar: F1: təchizat 72 saat dayandırılıb. F2: dayandırılma planlı olmayıb. F3: müraciət dayandırılmanın 3-cü günü verilib."
    ],
    [
     "10:5",
     "F1 və F2 Q1 qaydasının şərtini ödəyir, buna görə yeni fakt yaranır: hal «kompensasiya baxışına» aiddir. Bu yeni fakt F3 ilə birlikdə Q2 qaydasının şərtini ödəyir və nəticə alınır: ilkin uyğunluq var."
    ],
    [
     "10:4",
     "Arxitektura bilik ilə nəticəçıxarma mexanizmini düzgün ayırıbsa, qayda dəyişdikdə çox vaxt əsas nəticəçıxarma mexanizmini dəyişmək əvəzinə bilik bazasındakı qaydanı yeniləmək kifayət edir."
    ]
   ]
  ],
  [
   "RAG",
   "Retrieval-Augmented Generation üç addımdır. Retrieve uyğun hissələri tapır. Augment onları modelə verilən kontekstə daxil edir. Generate həmin kontekst əsasında cavab yaradır.",
   [
    [
     "10:11",
     "Retrieval-Augmented Generation (RAG), axtarışla zənginləşdirilmiş generasiya, istifadəçinin sorğusuna uyğun məlumatı xarici mənbədən sorğu zamanı tapıb həmin materialı generativ modelin cari kontekstinə əlavə edən və bu kontekst əsasında cavab yaradan yanaşmadır."
    ],
    [
     "10:11",
     "Retrieve - tapmaq. Sistem sualla əlaqəli məlumatı xarici mənbədən, yəni təşkilatın sənədlər korpusundan axtarıb tapır. Augment - zənginləşdirmək. Tapılmış mətn fraqmentləri istifadəçinin sualı və təlimatla birlikdə modelin kontekstinə əlavə olunur. Model artıq yalnız öz biliyinə deyil, bu materiala da əsaslanır. Generate - yaratmaq. Generativ model zənginləşdirilmiş kontekst əsasında cavab yaradır."
    ],
    [
     "10:12",
     "I. İndeksləmə. Sənədlər axtarışa hazırlanır. Əvvəlcə sistemə hansı sənədlərin daxil ediləcəyi müəyyən edilir: yalnız rəsmi, aktual və istifadəsinə icazə verilmiş sənədlər; köhnə versiyalar və dublikatlar çıxarılır. Sonra sənədlər fraqmentlərə bölünür, hər fraqment üçün mətn embedding-i hesablanır və vektor fraqmentin özü və metaverilənləri ilə birlikdə vektor bazasına yazılır."
    ],
    [
     "10:12",
     "II. Sorğu. İstifadəçi sual verdikdə sualın sorğu embedding-i hesablanır və vektor bazasında ona ən yaxın fraqmentlər axtarılır. Seçilmiş fraqmentlər sual və təlimatla birlikdə kontekst təşkil edir: məsələn, «yalnız bu mənbələrə əsaslan, mənbəni göstər, cavab tapılmırsa bunu bildir». LLM bu kontekst əsasında cavab yaradır və cavab mənbə istinadları ilə istifadəçiyə qaytarılır; vacib hallarda onu insan yoxlayır."
    ],
    [
     "10:12",
     "80 səhifəlik reqlamentdə sualla əlaqəli olan çox vaxt bir-iki abzasdır və modelə məhz onu vermək lazımdır."
    ],
    [
     "10:12",
     "Fraqment çox kiçikdirsə, ətraf kontekst itə bilər: «bu müddət uzadıla bilər» cümləsi hansı müddətdən danışıldığını göstərən cümlədən ayrılarsa, mənasını itirir. Fraqment çox böyükdürsə, aidiyyətsiz məlumat da daxil olur."
    ],
    [
     "10:19",
     "Bilik dəqiq meyar şəklində ifadə oluna bilir və nəticə hər dəfə eyni olmalıdır? Bəli olduqda qaydalar və ya ekspert sistemi uyğun ola bilər. Bilik çoxlu sənədlərdə səpələnib və sual sərbəst dildə verilir? Bəli olduqda RAG uyğun ola bilər."
    ],
    [
     "10:19",
     "Hər iki cavab «bəli» olduqda birləşmiş həll mümkündür: RAG sənədlərdən lazımi məlumatı tapır, qaydalar yekun uyğunluğu yoxlayır, qərarı isə əməkdaş verir."
    ],
    [
     "10:18",
     "RAG məlumatı tapır və modelə verir; agent isə hansı əməliyyatı və aləti seçəcəyinə özü qərar verib iş axınını icra edə bilər.\n• Bilik forması → açıq fakt və qaydalar → təbii dildə yazılmış sənədlər\n• Emal üsulu → məntiqi nəticəçıxarma → axtarış və generativ model\n• Yeni bilik → qaydanın yazılması və yoxlanması → sənədin korpusa əlavə edilməsi"
    ]
   ]
  ],
  [
   "Keyword və semantic search",
   "Açar söz axtarışı söz uyğunluğuna baxır. Semantic search məna yaxınlığına görə “ərizənin hazırkı vəziyyəti” sualını “müraciətin statusu” bölməsi ilə əlaqələndirə bilər.",
   [
    [
     "10:13",
     "Açar söz axtarışı sorğu ilə sənəd arasında eyni sözləri axtarır. Semantik axtarış (semantic search) isə oxşar mənanı axtarır: sorğunun embedding-inə ən yaxın embedding-ləri olan fraqmentləri tapır."
    ],
    [
     "10:13+10:14",
     "Fərqi üç cümlə ilə göstərmək olar:\n• «Sənədim hazır deyil.»\n• «Müraciətimin nəticəsi görünmür.»\n• «Bir həftədir status dəyişmir.» Bu cümlələrin demək olar ki, ortaq sözləri yoxdur, lakin üçü də eyni problemdən danışır. Açar söz axtarışı onları «müraciətin statusu» haqqındakı fraqmentlə əlaqələndirməkdə çətinlik çəkə bilər. Semantik axtarışda isə üç sual da həmin fraqmentə yaxın düşə bilər."
    ],
    [
     "10:13",
     "Mətn embedding-i (text embedding) mətn fraqmentinin və ya sorğunun mənaca axtarış üçün istifadə olunan ədədi vektor təqdimatıdır."
    ],
    [
     "10:14",
     "Vektor bazası (vector database) embedding-ləri onların mətn fraqmentləri və metaverilənləri ilə birlikdə saxlayan və sorğu vektoruna yaxın vektorları tez tapmağa imkan verən sistemdir."
    ],
    [
     "10:14",
     "«Sənədim hazır deyil» sualında semantik axtarış üstündür. «Reqlamentin 4.2-ci maddəsi» sorğusunda isə dəqiq uyğunluq vacibdir və açar söz axtarışı daha etibarlıdır. Praktik sistemlərdə bu iki üsul birləşdirilə bilər; buna hibrid axtarış (hybrid search) deyilir."
    ]
   ]
  ],
  [
   "Mənbəyə nəzarət",
   "Sənədi hissələrə ayıranda başlıq, tarix və versiyanı saxla. Köhnə qayda tapılarsa, model onu dəqiq təsvir etsə belə cari cavab səhv olar. İstinadın konkret iddianı dəstəklədiyini yoxla.",
   [
    [
     "10:16",
     "1. Mənbə. Sənəd yanlışdır, köhnəlib və ya natamamdır. Sistem düzgün işləsə də, cavab mənbənin səhvini təkrarlayacaq.\n2. İndeksləmə. Sənəd pis fraqmentləşdirilib: məsələn, cədvəl iki fraqmentə bölünüb və müddətlər sütunu başlıqdan ayrılıb. Sənədin bir hissəsi ümumiyyətlə indeksə düşməyib və ya metaverilənlər səhvdir: köhnə versiya «qüvvədədir» kimi işarələnib.\n3. Axtarış. Lazımi fraqment var, lakin axtarış onu tapmayıb və ya nəticələrin aşağısında sıralayıb.\n4. Kontekst. Fraqment tapılıb, lakin modelə verilən kontekstə düşməyib, yaxud çoxlu aidiyyətsiz fraqmentlər arasında itib.\n5. Generasiya. Lazımi məlumat kontekstdədir, lakin model onu səhv şərh edib, buraxıb və ya mənbədə olmayan məzmun əlavə edib."
    ],
    [
     "10:16",
     "Baxılma müddəti haqqında reqlament yenilənib, yeni versiya indeksə əlavə olunub, lakin köhnə versiya çıxarılmayıb. Axtarış hər ikisini tapır və model köhnə müddəti göstərir. Cavab səlis və inandırıcıdır, mənbəyə istinad da var, lakin o, köhnəlmiş qaydaya əsaslanır."
    ],
    [
     "10:16",
     "RAG hallusinasiyanı azalda bilər, lakin aradan qaldırmır."
    ],
    [
     "10:17",
     "Lakin istinadın özü cavabın doğru olduğunu sübut etmir. İstinad edilən sənəd:\n• cavabdakı iddianı ümumiyyətlə dəstəkləməyə bilər;\n• iddianın yalnız bir hissəsini dəstəkləyə bilər;\n• köhnəlmiş ola bilər."
    ],
    [
     "10:17",
     "Təşkilati sənədlərdə tez-tez rast gəlinən problemlər bunlardır:\n• köhnəlmiş versiyalar, xüsusilə yeni versiya ilə yanaşı saxlananlar;\n• dublikatlar, yəni eyni sənədin bir neçə nüsxəsi;\n• ziddiyyətli prosedurlar: iki təlimatda eyni məsələ fərqli qaydada təsvir olunub;\n• çatışmayan metaverilənlər: sənədin tarixi və statusu məlum deyil;\n• keyfiyyətsiz skan edilmiş PDF-lər: mətn düzgün tanınmayıb;\n• natamam sənədlər: əlavələr və cədvəllər itib."
    ],
    [
     "10:13",
     "Yeni sənəd indeksə əlavə edilməklə yanaşı, köhnə versiyanın da istifadədən çıxarılması lazımdır. Köhnə versiya indeksdə qalarsa, sistem onu yeni versiya ilə bərabər tapa bilər və cavab köhnəlmiş qaydaya əsaslana bilər."
    ],
    [
     "12:14",
     "Uyğunluq barədə qərarı qanunla səlahiyyət verilmiş orqan verir."
    ],
    [
     "10:15",
     "Təşkilat və ölkə: Hökumətin Rəqəmsal Xidməti (Government Digital Service, GDS), Böyük Britaniya. Sistem və dövr: GOV.UK Chat, 2023-2026. Tətbiq: vətəndaşların suallarına yalnız GOV.UK saytında dərc olunmuş rəsmi təlimatlar əsasında cavab verən süni intellekt köməkçisi. GDS sistemi semantik axtarışı generativ süni intellektlə birləşdirən RAG sistemi kimi təsvir edir (GDS, 2026b). İnkişaf yolu: 2023-cü ildəki ilk qapalı sınaqda cavablar tələb olunan dəqiqlik səviyyəsinə çatmayıb və bir neçə hallusinasiya halı qeydə alınıb."
    ],
    [
     "10:15",
     "Dəqiqlik göstəricisi ilkin 76%-dən 90%-ə qalxıb; əhatə dairəsinə daxil olan sualların 88%-inə cavab verilib."
    ],
    [
     "10:15",
     "Burada RAG-in həm imkanı, həm də həddi görünür: dəqiqlik xeyli artıb, lakin səhvlər aradan qalxmayıb, buna görə istifadəçilərə cavabı mənbədə yoxlamaq tövsiyə olunur."
    ]
   ]
  ]
 ],
 [
  [
   "Workflow və agent",
   "Hər gün eyni Excel sütunlarını köçürmək üçün sabit addımlı deterministic workflow kifayət edir. Agent isə məqsədə görə hərəkət seçir, alətin nəticəsini görür və növbəti addımı özü müəyyənləşdirir.",
   [
    [
     "11:5",
     "Deterministik iş axını: tetikləyici → əvvəlcədən müəyyən addım → əvvəlcədən müəyyən addım → nəticə. Agent əsaslı avtomatlaşdırma: məqsəd → vəziyyəti qiymətləndir → növbəti əməliyyatı seç → icra et → nəticəni yoxla → uyğunlaş → dayan."
    ],
    [
     "11:4",
     "LLM əsaslı proqram agentini bu kursda dörd meyarla tanıyırıq.\n1. Məqsəd üzrə işləyir. Sistem bir suala bir cavab vermir; o, bir neçə addım tələb edə bilən daha geniş tapşırığı yerinə yetirir. Məsələn: «Müraciətə cavab layihəsi hazırla və təsdiqə göndər».\n2. Növbəti addımı seçir. Sistem cari vəziyyətə əsasən mümkün əməliyyatlar arasından seçim edir. Bu seçim yoxdursa, yəni hər addım əvvəlcədən proqram kodunda yazılıbsa, sistem agent deyil, iş axınıdır.\n3. Mətndən kənar əməliyyat icra edir. Sistem yalnız mətn yaratmır, xarici sistemdə nəsə edir: reyestri oxuyur, sənəd yaradır, təqvimdə qeyd edir. Bu, adətən alət vasitəsilə baş verir.\n4. Nəticəni müşahidə edir və davam etmək və ya dayanmaq qərarı verir. Sistem əməliyyatın nəticəsini görür və ona əsasən növbəti addımı seçir və ya işi bitirir."
    ],
    [
     "11:4",
     "Model mətn yaradır; tək başına nə reyestrə daxil ola, nə sənəd yarada, nə də öz nəticəsini yoxlaya bilər."
    ],
    [
     "11:15",
     "Deterministik iş axını proses sabit, girişlər strukturlaşdırılmış, ardıcıllıq məlum, qeyri-müəyyənlik az və istisnalar əvvəlcədən müəyyən olduqda uyğundur. Onun güclü tərəfləri bunlardır: proqnozlaşdırıla bilir, daha ucuzdur, auditi asandır və sınaqdan keçirmək asandır."
    ],
    [
     "11:15",
     "Məsələn, müraciəti model təsnif edir, lakin təsnifatın nəticəsinə görə müraciətin hara göndəriləcəyi kodda yazılıbsa, bu, agent deyil."
    ],
    [
     "11:16",
     "Proses sabitdir, giriş strukturlaşdırılıb, ardıcıllıq dəyişmir? Deterministik iş axını və ya RPA. Ardıcıllıq sabitdir, lakin bir və ya bir neçə addımda dil və ya sənəd emalı tələb olunur? Süni intellekt dəstəkli iş axını. Girişlər dəyişkəndir, istisnalar tez-tezdir, növbəti addım dinamikdir, bir neçə alət və ya mənbə lazımdır? Məhdud icazələrlə işləyən tək agent uyğun ola bilər."
    ],
    [
     "11:5",
     "Eyni çat pəncərəsinin arxasında həm sadə model, həm də agent ola bilər. Buna görə sistemi qiymətləndirərkən iki sual verilir: növbəti addımı kim seçir? və sistem real əməliyyat icra edirmi?"
    ]
   ]
  ],
  [
   "Plan, yaddaş və alət",
   "Plan işi mərhələlərə bölür. İş yaddaşında cari nəticələr qalır. Alət xarici sistemdə axtarış və ya dəyişiklik edir. Təkcə bir alət çağırışı agent davranışını sübut etmir.",
   [
    [
     "11:6",
     "1. Məqsəd. Agent məqsədi istifadəçidən və ya başqa sistemdən alır.\n2. Vəziyyəti müşahidə et. Agent tapşırığın hazırkı halını, əvvəlki addımları və son alətin cavabını nəzərə alır.\n3. Növbəti addımı seç. Agent hansı alətin, hansı parametrlərlə çağırılacağına qərar verir. Bu addım planlaşdırmanın minimal formasıdır.\n4. Alət və ya əməliyyat. Seçilmiş əməliyyat icra olunur, lakin yalnız agentə verilmiş icazələr daxilində.\n5. Nəticəni yoxla. Agent alətin faktiki cavabını yoxlayır: əməliyyat uğurlu olub, uğursuz olub, yoxsa qismən icra olunub?"
    ],
    [
     "11:7",
     "Sillabusdakı «məqsəd müəyyənləşdirmə» ifadəsi iki şeyi əhatə edir: məqsədin insan və ya sistem tərəfindən aydın ifadə olunmasını və agentin bu məqsədi ara addımlara bölməsini."
    ],
    [
     "11:7",
     "Planlaşdırma məqsədə çatmaq üçün hansı ara addımların lazım ola biləcəyinə qərar verməkdir."
    ],
    [
     "11:7",
     "Sabit plan. Agent işin əvvəlində bütün addımları müəyyən edir, sonra onları ardıcıl icra edir. Belə planı yoxlamaq və insanla razılaşdırmaq asandır. Lakin ilkin plan səhvdirsə, səhv bütün sonrakı addımlara keçir. Dinamik plan, yəni planın yenilənməsi. Agent hər addımdan sonra nəticəyə baxır və növbəti addımı yenidən seçir."
    ],
    [
     "11:8",
     "Müşahidə agentin həmin anda aldığı məlumatdır. LLM əsaslı agentdə müşahidə çox vaxt alətin cavabıdır: «müraciət 4 gün əvvəl qeydə alınıb, status: baxılır». Vəziyyət tapşırığın hazırkı halıdır: nə edilib, nə qalıb, son nəticə nədir. Məsələn: «prosedur tapılıb; status yoxlanılıb; abonent nömrəsi çatışmır»."
    ],
    [
     "11:8",
     "Agent sistemlərində yaddaş modelin insan kimi xatırlaması deyil. Bu, kontekstdə və ya xarici sistemdə saxlanan məlumatdır."
    ],
    [
     "11:9",
     "Agent əvvəlki addımın nəticəsini bilmədən növbəti addımı əsaslı seçə bilməz."
    ],
    [
     "11:9",
     "Modelin özü reyestri oxuya və ya sənəd yarada bilmir; bunu sistemə qoşulmuş alət edir."
    ]
   ]
  ],
  [
   "Verify və stop",
   "“Görüş yaratdım” cümləsini təqvimdəki qeyd, vaxt və görüş ID-si ilə yoxla. Məqsədə çatanda dayan. İcazə çatmırsa və ya cəhd həddi dolubsa, səbəbi bildir.",
   [
    [
     "11:10",
     "1. Modelin mətni. Model yazır: «Saat 10:00-a görüş yaradıram.» Bu, sadəcə mətndir. Xarici sistemdə heç bir dəyişiklik olmaya bilər.\n2. Alətin çağırılması. Sistem təqvim alətinə sorğu göndərir: tarix, saat, iştirakçı. Sorğu göndərilib, lakin nəticə hələ məlum deyil.\n3. Faktiki nəticə. Təqvim sistemi cavab qaytarır: uğur, uğursuzluq və ya qismən icra. Sonra yoxlama aparılır: görüş təqvimdə həqiqətən varmı? Yalnız bundan sonra sistem «əməliyyat icra olunub» deyə bilər."
    ],
    [
     "11:10",
     "Faktiki icra üçün beş şərt lazımdır: aləti çağırmaq imkanı, düzgün parametrlər, icazə, sistemin uğurlu cavabı və nəticənin yoxlanması. Bunlardan biri olmadıqda modelin «etdim» cümləsi heç nəyi sübut etmir."
    ],
    [
     "11:11",
     "Agentin nə vaxt dayanmalı olduğu texniki deyil, idarəetmə sualıdır. Agent aşağıdakı hallarda dayanmalı və ya işi insana yönləndirməlidir:\n• məqsədə çatılıb;\n• uğur meyarı yoxlanılıb və nəticə alətin cavabı ilə təsdiqlənib;\n• lazımi məlumat çatmır, məsələn abonent nömrəsi yoxdur; agent məlumatı uydurmamalı, soruşmalı və ya dayanmalıdır;\n• alət dəfələrlə uğursuz olur;\n• irəliləyiş yoxdur, yəni eyni addımlar təkrarlanır;\n• addım, vaxt və ya xərc limitinə çatılıb;\n• insan təsdiqi lazımdır, çünki növbəti əməliyyat yüksək təsirlidir;\n• qeyri-müəyyənlik insana yönləndirməni (eskalasiyanı) tələb edir."
    ],
    [
     "11:11",
     "Vaxtından əvvəl dayanma: agent natamam layihəni «hazır» elan edir. Həddən artıq davam etmə: agent eyni axtarışı dəfələrlə təkrarlayır, xərci artırır və yeni səhvlər yaradır."
    ],
    [
     "11:10",
     "Bütün əməliyyatlar eyni təsirə malik deyil.\n• Oxuma → axtarış, reyestrdən oxuma, hesablama → avtomatik icra; qeydiyyat\n• Geri qaytarıla bilən yazma → layihə, müvəqqəti qeyd, ilkin görüş → avtomatik icra və ya yüngül yoxlama; qeydiyyat\n• Yüksək təsirli və ya geri qaytarılmaz → rəsmi məktubun göndərilməsi, ödənişin təsdiqi, hüquqi statusun dəyişdirilməsi, məlumatın silinməsi, rəsmi qərar → adətən əvvəlcədən insan təsdiqi; bəzi hallarda agentin icazələrindən tamamilə çıxarılır"
    ]
   ]
  ],
  [
   "İnsan nəzarəti",
   "Təsiri böyük addımlarda icradan əvvəl insan təsdiqi tələb oluna bilər. Multi-agent sistemində işi bölmək mümkündür. Hansı agentin icra, hansının yoxlama apardığını əvvəlcədən müəyyən et.",
   [
    [
     "11:11",
     "• Səviyyə 0. Agent yalnız təklif edir. Bütün əməliyyatları insan özü icra edir.\n• Səviyyə 1. Agent əməliyyat təklif edir, insan hər əməliyyatı təsdiqləyir.\n• Səviyyə 2. Agent aşağı təsirli əməliyyatları avtomatik icra edir, yüksək təsirli əməliyyatları insan təsdiqləyir.\n• Səviyyə 3. Agent müəyyən icazələr daxilində çoxaddımlı işi icra edir; insan işi izləyir və istisnalarla məşğul olur."
    ],
    [
     "11:11",
     "İnsan nəzarəti dörd mexanizm deməkdir:\n1. yüksək təsirli əməliyyatdan əvvəl təsdiq;\n2. seçilmiş qərar nöqtələrində insan yoxlaması;\n3. qeyri-müəyyənlikdə insana yönləndirmə;\n4. agentin işini dayandırmaq və ya ləğv etmək imkanı."
    ],
    [
     "11:16",
     "Agentin məqsədi: «Müraciətə cavab layihəsi hazırla və təsdiq üçün məsul əməkdaşa göndər.» Məhdudiyyətlər: vətəndaşa birbaşa göndərmə; abonent reyestrində yalnız oxu; şəxsi məlumatı layihəyə əlavə etmə. Uğur meyarı: layihə müvafiq proseduru istinad kimi göstərir, müraciətin üç sualının hamısını əhatə edir, çatışmayan məlumatı qeyd edir və təsdiq növbəsindədir."
    ],
    [
     "11:17",
     "1. Müraciəti oxuyur. Mətn cari kontekstə daxil olur. Bu, oxuma əməliyyatıdır.\n2. Məsələni təsnif edir: təchizatın kəsilməsi, əvvəlki müraciətin statusu, kompensasiya sualı. Agent bu təsnifat əsasında ilkin plan qurur.\n3. RAG vasitəsilə müvafiq proseduru tapır. Burada RAG agentin alətlərindən biridir. Tapılmış fraqmentlər iş yaddaşına yazılır.\n4. Əvvəlki müraciətin statusunu yoxlayır. Müraciət sistemi cavab qaytarır: «4 gün əvvəl qeydə alınıb, status: baxılır». Bu, müşahidədir və agent planını yeniləyir: indi cavab layihəsində statusa da toxunmaq lazımdır.\n5. Çatışmayan məlumatı müəyyən edir. Müraciətdə abonent nömrəsi yoxdur. Burada dayanma şərti işləyir: agent nömrəni təxmin etməməli, uydurmamalıdır.\n6. İcazəsi varsa, abonent reyestrindən sorğu edir. Reyestrə yalnız oxuma icazəsi verilib; bu, ən az səlahiyyət prinsipinin tətbiqidir. Nömrə tapılmazsa, agent bunu layihədə qeyd edir.\n7. Cavab layihəsini hazırlayır. Sənəd sistemində layihə yaradılır. Bu, geri qaytarıla bilən yazmadır.\n8. Layihəni təsdiq növbəsinə göndərir. Bu, təsdiq nöqtəsidir: növbəti addım insan olmadan icra olunmur.\n9. Yalnız insan təsdiqindən sonra rəsmi cavab qeydə alınır və vətəndaşa göndərilir. Bu, geri qaytarılmaz əməliyyatdır."
    ],
    [
     "11:17",
     "Agent kompensasiyanın hüquqi olaraq verilib-verilməməsinə qərar vermir. Bu qərar səlahiyyətli əməkdaşda qalır. Agent dəstək avtomatlaşdırması edir: oxuyur, tapır, yoxlayır və layihə hazırlayır."
    ],
    [
     "11:20",
     "Dəstək avtomatlaşdırması qərar səlahiyyəti demək deyil. Agent müraciəti emal edə, məlumat toplaya və layihə hazırlaya bilər. Bu mühazirənin dövlət xidməti çərçivəsində yüksək təsirli və hüquqi nəticə yaradan qərarların agentə avtonom şəkildə həvalə edilməsi tövsiyə edilmir; belə qərarlarda səlahiyyətli insanın qərarı və təsdiqi saxlanılır."
    ]
   ]
  ]
 ],
 [
  [
   "Beş tətbiq sahəsi",
   "Dövlətdə Sİ beş sahədə kömək edir: dövlət xidmətləri, qərarların dəstəklənməsi, məlumatların təhlili, sənəd dövriyyəsi və vətəndaşla kommunikasiya. Rəqəmsallaşma Sİ demək deyil: onlayn forma və elektron imza özü Sİ deyil.",
   [
    [
     "12:3",
     "Dövlət idarəçiliyində süni intellekt - dövlət orqanlarının öz funksiyalarını (xidmət göstərmə, təhlil, qərarların hazırlanması, sənəd işi, vətəndaşla əlaqə) yerinə yetirərkən məlumatlardan nümunələr çıxaran, təsnif edən, proqnoz verən və ya mətn yaradan sistemlərdən istifadə etməsidir. Bu sistemlər dövlətin hüquqi səlahiyyəti çərçivəsində və insan məsuliyyəti altında işləyir."
    ],
    [
     "12:3",
     "Rəqəmsallaşma süni intellekt demək deyil. Onlayn ərizə forması, elektron imza, dövlət portalı rəqəmsal həllərdir, lakin onlar özləri Sİ deyil."
    ],
    [
     "12:4",
     "Dövlət xidmətləri, qərarların dəstəklənməsi, məlumatların təhlili, sənəd dövriyyəsi və vətəndaşlarla kommunikasiya. Bu bölgü funksiyaya əsaslanır."
    ],
    [
     "12:4",
     "• xidmətin tapılması - vətəndaş öz ehtiyacını təbii dildə yazır («avtomobili yenidən qeydiyyatdan keçirmək istəyirəm»), sistem uyğun xidməti göstərir;\n• istiqamətləndirmə - hansı sənədlərin lazım olduğu və hansı şərtlərin tətbiq edildiyi izah olunur; bu, uyğunluq barədə qərar deyil, qaydaların izahıdır;\n• formanın doldurulmasına kömək - vətəndaşa sahələri düzgün doldurmaq üçün ipucu verilir;\n• təsnifat və yönləndirmə - müraciətin mövzusu müəyyən edilir və o, müvafiq quruma və ya şöbəyə ötürülür;\n• sənəddən məlumatın çıxarılması - əlavə edilmiş sənəddən lazımi sahələr avtomatik oxunur;\n• statusun izahı - müraciətin hansı mərhələdə olduğu sadə dildə izah edilir;\n• çoxdilli ünsiyyət - xidmət haqqında məlumat vətəndaşın dilində verilir."
    ],
    [
     "12:4",
     "Bu sistem kimin hüququna toxunur, səhv olarsa nə baş verir və yekun qərara kim cavabdehdir?"
    ],
    [
     "12:14",
     "Vətəndaşa yönəlik assistent izah edə, məlumat tapa, istiqamət verə və müraciət layihəsi hazırlaya bilər. Bu, onun qərar səlahiyyəti olduğu demək deyil."
    ],
    [
     "12:14",
     "Əgər assistent «siz bu müavinəti alacaqsınız» desə və sonra qurum fərqli qərar versə, vətəndaşın dövlətə etimadı zədələnir."
    ],
    [
     "12:12",
     "Rəsmi sənədin məzmununa və hüquqi nəticəsinə görə məsuliyyət sistemə deyil, onu imzalayan şəxsə və quruma aiddir."
    ],
    [
     "12:13",
     "Vətəndaşla kommunikasiya Sİ-nin dövlətdə ən görünən tətbiq sahəsidir: çatbotlar, virtual assistentlər, səsli botlar, çoxdilli məlumat xidmətləri. Lakin bu sistemlər bir-birindən çox fərqlidir.\n• Statik məlumat (FAQ) → hazır suallara hazır cavablar verir\n• Kontekstual yardım → rəsmi mənbələrə əsaslanaraq sərbəst suala cavab hazırlayır\n• Əməliyyat icrası → xidməti söhbət içində icra edir"
    ]
   ]
  ],
  [
   "Dəstək və avtomatik qərar",
   "Decision support zamanı Sİ tövsiyə verir, qərarı səlahiyyətli şəxs verir. Automated decision zamanı nəticəni sistem özü müəyyən edir. Əməkdaş tövsiyəni yoxlamadan təsdiqləyirsə, dəstək faktiki qərara çevrilir. İşarələnmiş hal pozuntunun sübutu deyil.",
   [
    [
     "12:7",
     "Qərarların dəstəklənməsi (decision support) - Sİ məlumatı təhlil edir, nümunə tapır, proqnoz və ya tövsiyə verir; qərarı səlahiyyətli şəxs verir. Bu funksiyanı yerinə yetirən sistem qərar dəstək sistemi adlanır. Avtomatlaşdırılmış qərar (automated decision) - sistem inzibati nəticəni özü müəyyən edir: müavinət təyin olunur, borc hesablanır, ərizə rədd edilir."
    ],
    [
     "12:7",
     "Birincisi, avtomatlaşdırılmış qərar süni intellekt olmadan da mövcud ola bilər: sadə qaydalar sistemi də inzibati nəticəni avtomatik müəyyən edə bilər."
    ],
    [
     "12:7",
     "Formal olaraq «dəstək» olan sistem praktikada qərara çevrilə bilər, əgər məmur tövsiyəni yoxlamadan təsdiqləyirsə. Ona görə sistemin necə adlandırıldığına deyil, faktiki iş prosesinə baxmaq lazımdır."
    ],
    [
     "12:10",
     "Sistem şübhəli nümunəni işarələyə bilər; hüquqi nəticəni müəyyən etmir."
    ],
    [
     "12:10",
     "Vergi nəticəsinin yaranması üçün daha bir neçə addım lazımdır. İnzibati prosedurun ümumi məntiqi belədir:\n• Sİ obyekti və ya uyğunsuzluğu aşkarlayır;\n• nəticə registrlə (bu halda kadastrla) müqayisə olunur;\n• hal yoxlama üçün işarələnir;\n• səlahiyyətli əməkdaş halı yoxlayır;\n• vətəndaş məlumatlandırılır və izah verə və ya məlumatı düzəldə bilir;\n• yalnız bundan sonra inzibati və ya vergi nəticəsi yaranır."
    ],
    [
     "12:11",
     "Avtomatlaşdırılmış inzibati emal uyğun olmayan bir məlumat fərziyyəsini rəsmi borc qərarlarına çevirdi. Fərziyyə bu idi: insan il boyu bərabər gəlir əldə edir. Dəyişkən və qısamüddətli işlərdə çalışanlar üçün bu fərziyyə yanlış idi, lakin sistem onu minlərlə hala eyni şəkildə tətbiq etdi."
    ],
    [
     "12:11",
     "Avtomatlaşdırma səhv inzibati fərziyyəni qanuniləşdirmir; onu yalnız daha sürətli və daha geniş miqyasda təkrarlayır."
    ],
    [
     "12:9",
     "Təsviri analitika «Nə baş verdi?» sualına cavab verir: ötən ay xidmət mərkəzinə neçə müraciət daxil olub? Bu səviyyədə adətən Sİ lazım deyil; cədvəl və hesabat kifayətdir. Diaqnostik analitika «Niyə baş verdi?» sualını araşdırır: hansı xidmətlərdə gecikmə yaranıb və bu, hansı amillərlə bağlıdır? Burada əsas işi təhlilçi görür, Sİ isə nümunələri tapmaqda kömək edə bilər. Proqnozlaşdırıcı analitika «Nə baş verə bilər?» sualına cavab verir: gələn ay hansı mərkəzdə növbə artacaq? Bu səviyyədə maşın öyrənməsi modelləri geniş istifadə olunur. Preskriptiv analitika və qərar dəstəyi «Hansı variantlar nəzərdən keçirilə bilər?» sualına cavab verir: əməkdaşları mərkəzlər arasında necə bölmək olar? Bu səviyyədə sistem variantlar təklif edir, seçimi isə insan edir."
    ],
    [
     "12:9",
     "Proqnoz səbəb deyil. Model müəyyən bölgədə müraciətlərin artacağını proqnozlaşdıra bilər, lakin bu artımın niyə baş verəcəyini avtomatik izah etmir."
    ]
   ]
  ],
  [
   "Strategiya 2025–2028",
   "19 mart 2025-ci ildə təsdiq edilib. Mühazirədə qulluqçular üçün təlimlər, pilot layihələr və Azərbaycan dilində Sİ həlləri qeyd olunur. Bunlar məqsəddir, əldə edilmiş nəticə deyil. Milli dil modeli və “agentli hökumət” hələ inkişaf və elan mərhələsindədir.",
   [
    [
     "12:17",
     "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
    ],
    [
     "12:18",
     "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
    ],
    [
     "12:18",
     "Bu sənədlər istiqaməti və hədəfləri müəyyən edir. Onları artıq əldə edilmiş nəticə kimi oxumaq olmaz. Strategiya istifadədə olan Sİ sistemi deyil, Fəaliyyət Planındakı proaktiv xidmət hədəfi isə hələ həyata keçirilməli olan vəzifədir."
    ],
    [
     "3:38",
     "Qlobal çağırışların siyahısı məhz məlumatların dəqiqliyi məsələsi ilə açılır: süni intellekt sistemləri vasitəsilə həyata keçirilən qərarvermə proseslərində obyektivliyin təmin edilməsi üçün dəqiq və mötəbər məlumatların toplanılması, eləcə də məlumatların düzgün emalı və təmizlənməsi zəruridir. Məlumat idarəetməsinin və infrastrukturunun təkmilləşdirilməsi Strategiyada ayrıca prioritet istiqamət kimi müəyyən edilmişdir."
    ],
    [
     "12:14",
     "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» Azərbaycan dilində Sİ həllərinin inkişafını mühüm istiqamət kimi müəyyən edir (Strategiya, 2025).\n• Kommersiya imkanı. Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi ilə Google şirkəti 2026-cı ilin fevralında Gemini modelinin Azərbaycan dilində əlçatan olduğunu elan edib. Bu, kommersiya modelinin dil dəstəyidir, dövlət Sİ sistemi deyil."
    ],
    [
     "7:15",
     "Azərbaycan dili kimi böyük həcmli açıq mətn resursları ingilis dilinə nisbətən az olan dillər üçün bu, xüsusi əhəmiyyət daşıyır: geniş istifadə olunan təməl model Azərbaycan dilini zəif bilirsə, onun əsasında qurulan bütün sistemlər Azərbaycan dilində daha aşağı keyfiyyətli nəticə verəcək."
    ],
    [
     "12:15",
     "Elektron hökumət (e-government) dövlətin informasiya-kommunikasiya texnologiyalarından, xüsusən internetdən, xidmət və məlumatı onlayn kanala keçirmək üçün istifadəsidir. Onun tipik elementləri dövlət portalı, onlayn forma və elektron müraciətdir."
    ],
    [
     "12:15",
     "Rəqəmsal hökumət - rəqəmsal texnologiyalardan dövlətin modernləşməsinin ayrılmaz hissəsi kimi istifadə edilməsi: proseslərin yenidən qurulması, qurumlar arasında məlumat mübadiləsi, vahid platformalar və vətəndaşa yönəlmiş xidmətlər vasitəsilə ictimai dəyər yaradılması."
    ],
    [
     "12:15",
     "Elektron hökumətdə texnologiya mövcud prosesin yanına əlavə olunan kanaldır. Rəqəmsal hökumətdə isə prosesin özü rəqəmsal şəraitə uyğun yenidən qurulur."
    ],
    [
     "12:16",
     "Dövlətdə Sİ-nin hər tətbiqi bir rəqəmsal təmələ dayanır. Bu təmələ bəzən rəqəmsal ictimai infrastruktur (digital public infrastructure, DPI) deyilir. Onun əsas elementləri bunlardır:\n• rəqəmsal identiklik - vətəndaşın onlayn mühitdə etibarlı şəkildə tanınması;\n• registrlər - əhali, əmlak, müəssisələr və digər əsas dövlət məlumat bazaları;\n• qarşılıqlı fəaliyyət qabiliyyəti (interoperability) və məlumat mübadiləsi;\n• dövlət buludu və ortaq infrastruktur;\n• zəruri hallarda rəqəmsal ödənişlər."
    ],
    [
     "12:16",
     "Süni intellekt zəif rəqəmsal təməli kompensasiya etmir."
    ],
    [
     "12:19",
     "Erkən və nisbətən aşağı riskli Sİ imkanları bunlar ola bilər: Azərbaycan dilində informasiya yardımı, müraciətlərin təsnifatı və yönləndirilməsi, sənədlərin xülasəsi. Bunlar «yüksək fayda, aşağı risk» məntiqinə yaxındır. Risk qiymətləndirməsi və avtomatlaşdırılmış qərarlar isə daha keyfiyyətli məlumat, prosesin yenidən qurulması və aydın insan yoxlaması qaydaları tələb edir. Əsas açıq suallar: Azərbaycan dilində keyfiyyətli məlumat, dövlət qulluqçularının bacarıqları və nəticələrin ölçülməsi mexanizmi."
    ],
    [
     "3:16",
     "Vətəndaş müraciətləri şəxsi məlumatları ehtiva edir: adlar, ünvanlar, sənəd nömrələri, bəzi hallarda isə sağlamlıq barədə məlumatlar. Verilənlərin texniki cəhətdən əlçatan olması onların modelin öyrədilməsi üçün istifadəsinə hüquqi əsas vermir. Məsələnin hüquqi tərəfi 13-cü və 14-cü mühazirələrdə araşdırılacaqdır; hazırda prinsipin qeyd edilməsi kifayətdir: «buna hüququmuz varmı» sualı toplamadan sonra deyil, ondan əvvəl verilməlidir."
    ],
    [
     "3:38",
     "• Verilənlərin mənşəyi məlum olmalıdır: haradan, nə vaxt, kim tərəfindən və hansı məqsədlə toplanmışdır, hansı hüquqi əsasla istifadə olunur."
    ]
   ]
  ],
  [
   "Output, outcome, ictimai dəyər",
   "10 000 sənədin təsnifi bilavasitə nəticədir (output). Emal müddətinin iki gündən bir günə enməsi son nəticədir (outcome). Vətəndaşın cavabı daha tez və düzgün alması ictimai dəyərdir. Pilot və istifadə sayı faydanın sübutu deyil.",
   [
    [
     "12:19",
     "Bilavasitə nəticə (output) - sistemin birbaşa yaratdığı məhsul: təsnif edilmiş sənədlər, cavablandırılmış suallar, bildirilən vaxt qənaəti. Son nəticə (outcome) - bu məhsulun işə və ya xidmətə təsiri: emal müddətinin qısalması, məhsuldarlığın artması. İctimai dəyər - vətəndaşın və cəmiyyətin aldığı fayda: xidmətin daha sürətli, daha keyfiyyətli və ya daha ədalətli olması."
    ],
    [
     "12:20",
     "«10 000 sənəd avtomatik təsnif edilib» bilavasitə nəticədir. «Sənədin emal müddəti iki gündən bir günə enib» son nəticədir. «Vətəndaş cavabı daha tez və daha düzgün alır» isə ictimai dəyərdir. Hər pillə ayrıca sübut tələb edir."
    ],
    [
     "12:21",
     "Elan niyyəti göstərir. «Agentli hökumət» modeli bu mərhələdədir. Pilot layihə sistemin məhdud şəraitdə işlədiyini göstərir, lakin geniş miqyasda işləyəcəyini sübut etmir; Copilot və Consult sınaqları bu mərhələdədir. İstifadəyə verilmə sistemin əlçatan olduğunu göstərir, insanların ondan istifadə etdiyini yox. Faktiki istifadə istifadəçi sayını göstərir, keyfiyyəti və təsiri yox; Polşa assistentinin 600 000 istifadəsi və söhbətlərin 44%-nin pis qiymətləndirilməsi bunun nümunəsidir. Ölçülmüş nəticə isə dəyişikliyi sübutla göstərir, lakin həmişə onun səbəbini yox."
    ],
    [
     "12:14",
     "600 000 istifadə faktiki istifadənin yüksək olduğunu göstərir, lakin söhbətlərin yarıya yaxınının pis qiymətləndirilməsi keyfiyyətin hələ kifayət olmadığını göstərir. İstifadə sayı keyfiyyət deyil."
    ],
    [
     "12:21",
     "Pis qurulmuş inzibati prosesi süni intellektlə avtomatlaşdırmaq onu yaxşı prosesə çevirmir; çox vaxt onun səhvlərini daha sürətli və daha geniş miqyasda təkrarlaya bilər."
    ],
    [
     "12:21",
     "• Məlumat: lazımi məlumat mövcuddurmu, keyfiyyətlidirmi və onu istifadə etməyə hüquqi əsas varmı?\n• Proses: proses aydın təsvir edilibmi və avtomatlaşdırmadan əvvəl yenidən qurulubmu?\n• İnfrastruktur: registrlər, qarşılıqlı fəaliyyət qabiliyyəti, rəqəmsal identiklik və hesablama resursları mövcuddurmu?\n• İnsanlar: əməkdaşlar sistemin nəticəsini yoxlaya, şərh edə və düzəldə bilirlərmi?\n• İnstitutlar: məsuliyyət, qərar səlahiyyəti və nəticələrin ölçülməsi qaydası müəyyən edilibmi?"
    ]
   ]
  ]
 ]
]
// Lecture text for each ticket question, keyed "first ticket/question number"
const ticketTexts={
 "1/1": [
  [
   "1:11",
   "1950-ci ildə Turinq Computing Machinery and Intelligence məqaləsində «Maşınlar düşünə bilərmi?» (Can machines think?) sualını irəli sürmüşdür (Turing, 1950). Lakin onun metodoloji addımı sualın özündən daha əhəmiyyətlidir. «Düşünmək» predikatının semantikası üzrə mübahisəni davam etdirmək əvəzinə, Turinq maşının müşahidə oluna bilən davranışına (observable behaviour) əsaslanan operasional sınaq təklif etmişdir."
  ],
  [
   "1:11",
   "Turinqin imitasiya oyunu (imitation game) əsasında formalaşmış geniş yayılmış, sadələşdirilmiş şərhdə sınaq aşağıdakı struktura malikdir:\n• Qiymətləndirici (interrogator, judge) yazılı ünsiyyət kanalı vasitəsilə həm insanla, həm də maşınla qarşılıqlı əlaqədə olur.\n• Qiymətləndirici tərəflərin identikliyini müşahidə etmir.\n• Yalnız cavabların məzmunu əsasında iştirakçıları fərqləndirməyə çalışır.\n• Qiymətləndirici etibarlı fərqləndirmə apara bilmədikdə maşın sınağı keçmiş sayılır."
  ],
  [
   "1:12",
   "Müşahidə edilən davranışdan sınaqda ölçülməyən xüsusiyyətlər barədə nəticə çıxarmaq yolverilməzdir. Aşağıdakılar məntiqi cəhətdən müstəqil məsələlərdir: inandırıcı dialoq aparmaq bacarığı (conversational plausibility); təqdim edilən məlumatın faktiki doğruluğu (factual accuracy); müxtəlif tapşırıqlarda sabit nəticə (robustness, generalisation); şüurun mövcudluğu (consciousness)."
  ],
  [
   "1:12",
   "Çin dilini bilməyən şəxs qapalı otaqda yerləşdirilir. Ona çin dilində yazılmış suallar ötürülür. Otaqda ətraflı qaydalar toplusu (rule book) mövcuddur: hər işarə ardıcıllığına hansı cavab işarələrinin qaytarılacağı dəqiq göstərilmişdir. Şəxs qaydaları icra edərək düzgün cavablar formalaşdırır və otaqdan ötürür. Çin dilini bilən xarici müşahidəçi üçün bu, qüsursuz dialoqdur; otaq sınağı keçir. Lakin otaqdakı şəxs çin dilini anlamır: o, simvolları qaydaya uyğun olaraq mexaniki şəkildə əvəzləyir."
  ],
  [
   "1:12",
   "Sintaksis semantika üçün kifayət deyil (syntax is not sufficient for semantics). Simvolların formal qaydaya uyğun emalı həmin simvolların mənasının anlaşılması demək deyil. Nəticə etibarilə, Turinq testini keçən sistem davranış səviyyəsində uğurlu ola bilər, lakin bu, onun anlama (understanding) qabiliyyətini sübut etmir."
  ],
  [
   "1:13",
   "Bu etiraza görə, otaqdakı şəxs təklikdə anlamasa da, otaq + qaydalar toplusu + şəxs bütövlükdə bir sistem kimi anlama qabiliyyətinə malik ola bilər; necə ki ayrıca götürülmüş neyron anlamır, lakin bütöv sinir sistemi anlayır."
  ],
  [
   "1:13",
   "Çıxarıla bilər: sistem təbii dil vasitəsilə insan davranışına yaxın cavablar formalaşdırmaq qabiliyyətinə malikdir. Çıxarıla bilməz: bu, təqdim edilən məlumatın doğruluğunu, sistemin müxtəlif tapşırıqlarda etibarlılığını, semantik anlama qabiliyyətini və ya şüurun mövcudluğunu sübut etmir."
  ]
 ],
 "2/1": [
  [
   "2:6",
   "Agent (agent) mühiti sensorlar vasitəsilə qavrayan və həmin mühitə icra vasitələri ilə təsir göstərən istənilən sistemdir."
  ],
  [
   "2:6",
   "Sensor (sensor) məlumatın agentə daxil olduğu kanaldır. Tozsoran robotda bu funksiyanı toz detektoru yerinə yetirir; proqram agentində sensor rolunu istifadəçi mesajı, fayl və ya məlumat bazasının sorğuya cavabı oynayır. Sensorun müəyyən anda ötürdüyü məlumat vahidi müşahidə (percept) adlanır."
  ],
  [
   "2:6",
   "İcra vasitəsi (actuator) hərəkətin həyata keçirildiyi mexanizmdir. Tozsoran robotda bunlar təkərlər və sorucu qurğudur; proqram agentində isə ekranda mesajın göstərilməsi, faylın yazılması və ya xarici elektron sistemə sorğunun göndərilməsidir."
  ],
  [
   "2:7",
   "Qəbul vaxtı seçən agentimiz vətəndaşın mesajını oxuyur və boş vaxtların cədvəlini yoxlayır (sensorlar), sual verir, vaxt təklif edir və rezervasiya sorğusu göndərir (icra vasitələri). Onun fiziki bədəni yoxdur, lakin agent təsviri ona tam həcmdə tətbiq olunur."
  ],
  [
   "11:4",
   "1. Məqsəd üzrə işləyir. Sistem bir suala bir cavab vermir; o, bir neçə addım tələb edə bilən daha geniş tapşırığı yerinə yetirir. Məsələn: «Müraciətə cavab layihəsi hazırla və təsdiqə göndər».\n2. Növbəti addımı seçir. Sistem cari vəziyyətə əsasən mümkün əməliyyatlar arasından seçim edir. Bu seçim yoxdursa, yəni hər addım əvvəlcədən proqram kodunda yazılıbsa, sistem agent deyil, iş axınıdır.\n3. Mətndən kənar əməliyyat icra edir. Sistem yalnız mətn yaratmır, xarici sistemdə nəsə edir: reyestri oxuyur, sənəd yaradır, təqvimdə qeyd edir. Bu, adətən alət vasitəsilə baş verir.\n4. Nəticəni müşahidə edir və davam etmək və ya dayanmaq qərarı verir. Sistem əməliyyatın nəticəsini görür və ona əsasən növbəti addımı seçir və ya işi bitirir."
  ],
  [
   "3:37",
   "Model şöbəni və əminlik qiymətini verir. Təşkilat müvafiq qaydanı müəyyən edir: qiymət yüksək olduqda müraciət avtomatik yönləndirilir, aşağı olduqda isə modelin təklifi ilə birlikdə əməkdaşa təqdim olunur."
  ],
  [
   "3:37",
   "Səhv şöbəyə yönləndirilmiş müraciət vətəndaş üçün bir neçə gün itki deməkdir."
  ],
  [
   "3:37",
   "Şöbənin düzgün müəyyən edilməsi vətəndaşın məsələsinin həll olunduğunu bildirmir. Model müraciətləri bölüşdürür, onlara baxmır."
  ]
 ],
 "1/3": [
  [
   "3:21",
   "Öyrənmə alqoritmi verilənlərdə etiketlərin təxmin edilməsinə kömək edən istənilən qanunauyğunluğu axtarır. O, mühüm və təsadüfi, ədalətli və ədalətsiz, səbəb əlaqəsinə malik və sadəcə üst-üstə düşən qanunauyğunluqları bir-birindən ayırmır."
  ],
  [
   "3:21",
   "Təmsilçiliyin olmaması. Verilənlərdə zənglər yoxdur, ikinci dildə müraciətlər yoxdur, yeni rayonlardan daxil olan müraciətlər yoxdur. Model verilənlərdə təmsil olunanlar üçün yaxşı, qalanları üçün isə aşağı keyfiyyət göstərir."
  ],
  [
   "3:21",
   "Etiketlərdəki səhvlər. Əməkdaş şöbəni səhv müəyyən etmiş və səhv arxivdə qalmışdır. Bir neçə belə səhvi model müəyyən dərəcədə kompensasiya edə bilər; onların sayı artdıqda isə model həmin səhvləri təkrarlamağa başlayır."
  ],
  [
   "3:21",
   "Köhnəlmə. Verilənlər keçmişin qeydə alınmış mənzərəsidir. Mərkəzdə yeni xidmət istifadəyə verilmiş, şöbənin adı dəyişdirilmiş, qanunvericilik yenilənmişdir. İki il əvvəlki arxiv əsasında öyrədilmiş model yeni xidmətdən xəbərsizdir."
  ],
  [
   "3:16",
   "Öyrədici məlumat modelin istismar zamanı rastlaşacağı hallara uyğun gəlməlidir. Təmsilçiliyin pozulması modellərdə qərəzliliyin (bias) əsas mənbələrindən birini təşkil edir."
  ],
  [
   "3:38",
   "Qərəzlilik verilənlərin özündə formalaşa bilər: onlara kimin daxil edilməsində, etiketləri kimin qoymasında və etiket qismində nəyin seçilməsində. O, öyrənmə prosesindən əvvəl və heç kimin qəsdi olmadan yaranır."
  ],
  [
   "12:8",
   "Səhv qurulmuş və ya köhnə məlumatla işləyən risk modeli müəyyən qruplara qeyri-mütənasib yük yarada bilər."
  ],
  [
   "3:16",
   "İstənilən etiketləmə prosesinə münasibətdə üç praktik sual qoyulmalıdır:\n• Etiketləməni kim həyata keçirmişdir? Ekspert, sıravi əməkdaş, yoxsa kənar podratçı? Tələbə tərəfindən etiketlənmiş tibbi görüntü ilə iyirmi illik təcrübəyə malik həkim tərəfindən etiketlənmiş görüntü fərqli etiketlərdir.\n• Hansı təlimat əsasında? «Parolu unutmuşam və statusu bilmək istəyirəm» müraciəti hansı kateqoriyaya aid edilməlidir? Təlimat mövcud deyilsə, müxtəlif şəxslər müxtəlif cavab verəcək və model ziddiyyətli material əsasında öyrənəcəkdir.\n• Etiketləyənlər arasında uzlaşma səviyyəsi nə dərəcədədir? Uzlaşmayan etiketləmə verilənlərə etiket küyü (label noise) gətirir: mahiyyətcə eyni olan nümunələr müxtəlif cavablar alır. Belə küy öyrənmə prosesini çətinləşdirir və əldə edilə bilən keyfiyyəti məhdudlaşdırır."
  ]
 ],
 "3/1": [
  [
   "3:24",
   "Nəzarətli öyrənmə (supervised learning) - modelin etiketləri məlum olan nümunələr əsasında öyrəndiyi və yeni nümunələr üçün etiketi proqnozlaşdırmağı bacarmalı olduğu maşın öyrənməsi istiqamətidir."
  ],
  [
   "3:24",
   "Nəzarətçi funksiyasını etiketlər sütunu yerinə yetirir. Onun bütün işi əvvəlcədən, etiketləmə mərhələsində görülmüşdür."
  ],
  [
   "4:5",
   "Əlimizdə düzgün cavabları (etiketləri) məlum olan nümunələr var və model xüsusiyyətlərlə etiket arasındakı əlaqəni təkrarlamağı öyrənir. Etiket kateqoriyadırsa, bu, klassifikasiyadır. Etiket ədəddirsə, reqressiyadır. «Reqressiya» adı tarixən yaranıb və bir qədər çaşdırıcıdır. Sadə qaydanı yadda saxlayın: cavab ədəddirsə, bu, reqressiyadır."
  ],
  [
   "3:25",
   "Nəzarətsiz öyrənmə (unsupervised learning) - nümunələrin etiketlərə malik olmadığı, modelin vəzifəsinin isə verilənlərdə strukturun aşkarlanmasından ibarət olduğu maşın öyrənməsi istiqamətidir: oxşar nümunə qrupları, qeyri-adi nümunələr, gizli qanunauyğunluqlar."
  ],
  [
   "3:25",
   "Klasterləşdirmə alqoritmi bütün müraciətləri etiketsiz qəbul edir və onları mətnlərin oxşarlığına görə qruplaşdırır. Çıxışda, fərz edək ki, yeddi qrup alınır. Onların dördü təxminən mövcud şöbələrlə üst-üstə düşür. Qalan üçü isə gözlənilməz nəticə verir: birincidə təsdiq kodunun SMS vasitəsilə çatdırılmamasına dair müraciətlər cəmlənmişdir; ikincidə yaşlı qohum əvəzinə sənədlərin təqdim edilməsi qaydasına dair suallar; üçüncüdə konkret filialda növbələrdən şikayətlər."
  ],
  [
   "3:25",
   "O, yalnız bir məlumat verdi: həmin müraciətlər bir-birinə oxşayır. Qrupun adlandırılması, onun əhəmiyyətinin qiymətləndirilməsi və onunla bağlı qərarın qəbulu insanın səlahiyyətindədir."
  ],
  [
   "4:5",
   "Klasterləşdirmə nəzarətsiz öyrənməyə aiddir. Etiket yoxdur və heç kim əvvəlcədən hansı qrupların düzgün olduğunu demir. Model strukturu verilənlərin özündə axtarır, tapılmış qrupların mənasını isə insan müəyyən edir."
  ],
  [
   "4:14",
   "Klassifikator qursaydıq, yalnız artıq bildiyimiz kateqoriyaları tapa bilərdik. Klasterləşdirmə gözləmədiyimizi görməyə imkan verir: məsələn, hansısa xidmətin qaydasının dəyişməsi ilə bağlı yeni şikayət dalğasını."
  ],
  [
   "3:37",
   "Aydın müəyyən edilməyən bütün müraciətlərin cəmləndiyi ümumi şöbə üzrə klasterləşdirmə aparılır. Təsdiq kodunun çatdırılmamasına dair müraciətlərin sıx qrupu aşkar olunur."
  ]
 ],
 "4/1": [
  [
   "4:5",
   "Klassifikasiya – obyektin aid olduğu kateqoriyanın proqnozu: şöbə, təcililik, «təsdiq etmək / rədd etmək». Reqressiya – ədədin proqnozu: baxılma müddəti, məbləğ, temperatur. Klasterləşdirmə – əvvəlcədən məlum etiketlər olmadan obyektlərin oxşar qruplara bölünməsi. Proqnozlaşdırma – zamanla dəyişən kəmiyyətin gələcək qiymətlərinin proqnozu: müraciətlərin həcmi, tələb, hava."
  ],
  [
   "4:5",
   "Əlimizdə düzgün cavabları (etiketləri) məlum olan nümunələr var və model xüsusiyyətlərlə etiket arasındakı əlaqəni təkrarlamağı öyrənir. Etiket kateqoriyadırsa, bu, klassifikasiyadır. Etiket ədəddirsə, reqressiyadır. «Reqressiya» adı tarixən yaranıb və bir qədər çaşdırıcıdır. Sadə qaydanı yadda saxlayın: cavab ədəddirsə, bu, reqressiyadır."
  ],
  [
   "4:5",
   "Proqnozlaşdırma bir qədər ayrıca yer tutur. Texniki baxımdan bu, adətən reqressiyadır, çünki cavab ədəddir. Lakin tapşırığın demək olar ki, hər şeyi dəyişən bir xüsusiyyəti var: verilənlər zamana görə sıralanıb və keçmişi proqnozlaşdırmaq üçün gələcəkdən istifadə etmək olmaz."
  ],
  [
   "4:20",
   "Elə bir imtahan təsəvvür edək ki, tələbələrə suallar və cavablar əvvəlcədən paylanıb. Hamı əla qiymət alıb. Bu qiymətlər fənn bilikləri barədə nə deyir? Demək olar ki, heç nə: onlar yalnız tələbələrin cavabları əzbərlədiyini göstərir. Anlayışı yoxlamaq üçün eyni səviyyəli yeni suallar lazımdır."
  ],
  [
   "4:20",
   "Öz təlim verilənləri üzərində yoxlanmış model onları nə qədər yaxşı əzbərlədiyini göstərir. Bizi isə ümumiləşdirmə – yeni hallarda düzgün işləmək qabiliyyəti maraqlandırır."
  ],
  [
   "4:20",
   "Təlim verilənləri (training data) – alqoritm modelin parametrlərini onların üzərində seçir. Validasiya verilənləri (validation data) – onların üzərində model variantları müqayisə edilir və hiperparametrlər seçilir: ən yaxın qonşu metodunda hansı k, ağacın hansı dərinliyi, ümumiyyətlə hansı metod. Test verilənləri (test data) – onların üzərində seçilmiş modelin keyfiyyəti bir dəfə, ən sonda ölçülür. Həmin ana qədər test verilənləri heç bir qərar üçün istifadə olunmur."
  ],
  [
   "4:21",
   "Nisbətlərdən daha vacib üç şərt var: hissələr kəsişmir; test verilənləri modelin işdə qarşılaşacağı verilənlərə bənzəyir; model barədə qərarlar test verilənlərinə əsasən qəbul edilmir."
  ],
  [
   "4:30",
   "Həddən artıq uyğunlaşma (overfitting) – model təsadüfi küy və işarələmə səhvləri də daxil olmaqla təlim verilənlərinə həddən artıq dəqiq uyğunlaşıb. Təlim verilənləri üzərində çox yaxşı, yeni verilənlər üzərində isə nəzərəçarpacaq dərəcədə pis işləyir. Yetərsiz uyğunlaşma (underfitting) – model real qanunauyğunluğu tutmaq üçün həddən artıq sadədir. O, həm təlim, həm də yeni verilənlər üzərində pis işləyir."
  ]
 ],
 "5/1": [
  [
   "5:9",
   "Giriş layı (input layer) şəbəkənin ilk hissəsidir. Verilənlər şəbəkəyə məhz bu lay vasitəsilə daxil olduğu üçün o, belə adlanır."
  ],
  [
   "5:9",
   "Giriş layı hesablama aparmır. Onun vəzifəsi obyektin xüsusiyyətlərini qəbul etmək və onları növbəti laya ötürməkdir. Giriş layındakı elementlərin sayı xüsusiyyətlərin sayına bərabərdir: hər xüsusiyyət üçün bir element. Məsələn, müraciət on xüsusiyyətlə təsvir olunursa, giriş layında on element olur. Təsvir üçün isə giriş layındakı elementlərin sayı piksellərin sayına bərabərdir."
  ],
  [
   "5:9",
   "Gizli lay (hidden layer) giriş layı ilə çıxış layı arasında yerləşir. İstifadəçi şəbəkəyə verilənləri təqdim edir və çıxışda nəticə alır, lakin bu iki mərhələ arasında aparılan hesablamaları birbaşa görmür. Aralıq hesablamalar şəbəkənin daxilində qaldığı üçün bu lay «gizli» adlanır."
  ],
  [
   "5:9",
   "Gizli layın hər neyronu əvvəlki laydan gələn qiymətləri giriş kimi qəbul edir."
  ],
  [
   "5:9",
   "Gizli layların əsas rolu ilkin xüsusiyyətlərdən tapşırıq üçün daha faydalı yeni xüsusiyyətlər qurmaqdır. Hər gizli neyron girişlərin müəyyən birləşməsini qiymətləndirir. Bunun sayəsində şəbəkə bir neyronun ifadə edə bilmədiyi mürəkkəb asılılıqları öyrənə bilir. Məsələn, təsvirlə işləyən şəbəkədə ilk gizli neyronlar sadə formaları, sonrakılar isə daha mürəkkəb hissələri tanımağı öyrənə bilər."
  ],
  [
   "5:10",
   "Çıxış layı (output layer) şəbəkənin son hissəsidir. Modelin yekun cavabı bu layda formalaşdığı üçün ona bu ad verilib."
  ],
  [
   "5:10",
   "• Model ədədi qiymət, məsələn müraciətə baxılma müddətini, proqnozlaşdırırsa, çıxış layında bir neyron olur.\n• Model iki variant arasında seçim edirsə, məsələn müraciətin təcili olub-olmadığını müəyyənləşdirirsə, çıxış layında adətən siqmoid funksiyalı bir neyron olur.\n• Model bir neçə sinif arasında seçim edirsə, məsələn müraciəti dörd şöbədən birinə yönləndirirsə, çıxış layında hər sinif üçün bir neyron olur. Hər neyron uyğun şöbə üçün qiymət verir."
  ],
  [
   "5:18",
   "Skan edilmiş sənədlərdəki mətnin, o cümlədən əlyazma mətninin maşın tərəfindən oxuna bilən mətnə çevrilməsi. Bu texnologiya optik simvol tanıma (optical character recognition, OCR) adlanır."
  ]
 ],
 "6/3": [
  [
   "5:18",
   "İzah olunma çətinliyi. Milyonlarla parametrə malik şəbəkənin konkret nəticəni niyə verdiyini izah etmək çətindir. Qərarın vətəndaşa izah edilməsi tələb olunan hallarda bu, ciddi məhdudiyyətdir."
  ],
  [
   "12:7",
   "Qərarların dəstəklənməsi (decision support) - Sİ məlumatı təhlil edir, nümunə tapır, proqnoz və ya tövsiyə verir; qərarı səlahiyyətli şəxs verir. Bu funksiyanı yerinə yetirən sistem qərar dəstək sistemi adlanır. Avtomatlaşdırılmış qərar (automated decision) - sistem inzibati nəticəni özü müəyyən edir: müavinət təyin olunur, borc hesablanır, ərizə rədd edilir."
  ],
  [
   "12:7",
   "Formal olaraq «dəstək» olan sistem praktikada qərara çevrilə bilər, əgər məmur tövsiyəni yoxlamadan təsdiqləyirsə. Ona görə sistemin necə adlandırıldığına deyil, faktiki iş prosesinə baxmaq lazımdır."
  ],
  [
   "12:4",
   "«son sözü insan deyir» ifadəsi yalnız insanın nəticəni həqiqətən yoxlamaq üçün məlumatı, vaxtı və səlahiyyəti olduqda məna daşıyır."
  ],
  [
   "12:4",
   "Qərar əsaslandırılmalı və mübahisə edilə bilməlidir."
  ],
  [
   "12:10",
   "İnzibati prosedurun ümumi məntiqi belədir:\n• Sİ obyekti və ya uyğunsuzluğu aşkarlayır;\n• nəticə registrlə (bu halda kadastrla) müqayisə olunur;\n• hal yoxlama üçün işarələnir;\n• səlahiyyətli əməkdaş halı yoxlayır;\n• vətəndaş məlumatlandırılır və izah verə və ya məlumatı düzəldə bilir;\n• yalnız bundan sonra inzibati və ya vergi nəticəsi yaranır."
  ],
  [
   "12:11",
   "Sistemin «ağıllı» olub-olmamasından asılı olmayaraq, uyğunsuzluğu borca çevirən hər avtomatlaşdırma güclü insan yoxlaması və vətəndaşın etiraz imkanı tələb edir."
  ]
 ],
 "4/5": [
  [
   "6:12",
   "Yalnız şəkil verilsəydi, sistem nə tələb olunduğunu bilməzdi. Yalnız sual verilsəydi, cavab üçün məlumat olmazdı. Cavab yalnız iki modalığın birləşməsindən yaranır: sistem sualı anlayır, şəkildə müvafiq tarixi tapır və cavabı mətn şəklində formalaşdırır."
  ],
  [
   "6:12",
   "Görmə-dil modeli isə şəkli və sualı bir sistem daxilində birlikdə emal edir və təkcə mətni deyil, cədvəllər, möhürlər, sənədin quruluşu kimi vizual məlumatı da nəzərə ala bilir."
  ],
  [
   "6:14",
   "Modalıqlar arasında ziddiyyət. Multimodal sistemlərdə müxtəlif modalıqlardan gələn məlumat bir-birinə zidd ola bilər: məsələn, sənədin şəklindəki tarix ilə müraciətin mətnindəki tarix fərqlidir. Sistem bu ziddiyyəti həmişə düzgün aşkar etmir."
  ],
  [
   "6:14",
   "İnsan tərəfindən yoxlama. Vətəndaşların hüquqlarına, sağlamlığına və ya maliyyəsinə təsir edən qərarlarda bu sistemlərin nəticəsi qərarın özü deyil, qərar üçün köməkçi məlumatdır. Belə hallarda nəticəni mütəxəssis yoxlamalıdır."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:9",
   "Format iki fayda verir. Birincisi, nəticə istifadəyə yararlı olur: əməkdaş lazım olan hissəni dərhal tapır. İkincisi, nəticə müqayisə və qiymətləndirmə üçün yararlı olur: iki cavabı eyni bölmələr üzrə yoxlamaq daha asandır və hansı bölmənin boş qaldığı dərhal görünür."
  ]
 ],
 "6/1": [
  [
   "6:10",
   "Hər modalığın öz quruluşu var. Mətn sözlər ardıcıllığıdır, təsvir piksellər toplusudur, səs zamanla dəyişən siqnaldır, video isə ardıcıl kadrlardan ibarətdir. Buna görə müxtəlif modalıqlarla işləmək üçün müxtəlif üsullar yaranıb: mətn üçün NLP, təsvir üçün kompüter görməsi, səs üçün nitqin tanınması."
  ],
  [
   "6:6",
   "Kompüter görməsi (computer vision) süni intellektin təsvirlərdən və videodan faydalı məlumat çıxaran sahəsidir. Model təsvir və ya video qəbul edir və onun əsasında nəticə verir: təsvirdə nə olduğunu, obyektlərin harada yerləşdiyini, videoda nə baş verdiyini."
  ],
  [
   "6:7",
   "Obyektlərin aşkarlanması (object detection) təsvirdəki obyektlərin hər birinin kateqoriyasının və yerinin müəyyənləşdirilməsidir. Bu tapşırıq iki suala birlikdə cavab verir: «Bu təsvirdə hansı obyektlər var və onlar haradadır?» Model təsvir qəbul edir və obyektlərin siyahısını verir. Siyahıdakı hər obyekt üçün üç məlumat göstərilir:\n• obyektin kateqoriyası, məsələn «pasport»;\n• obyektin təsvirdəki yeri;\n• modelin bu nəticəyə nə dərəcədə əmin olduğunu göstərən qiymət."
  ],
  [
   "6:3",
   "Mətn klassifikasiyası (text classification) mətnin əvvəlcədən müəyyən edilmiş kateqoriyalardan birinə aid edilməsidir. Bu, klassifikasiya tapşırığının mətnə tətbiqidir: obyekt mətn, nəticə isə kateqoriyadır. Məsələn, dövlət qurumuna daxil olan müraciətlər «kommunal xidmətlər», «sosial müavinətlər», «vergi» və «digər» kateqoriyalarına bölünə bilər. Model müraciətin mətnini qəbul edir və onun hansı kateqoriyaya aid olduğunu bildirir."
  ],
  [
   "6:3",
   "Məlumatın çıxarılması (information extraction) mətndən konkret faktların - adların, tarixlərin, ünvanların, məbləğlərin - tapılıb strukturlaşdırılmış formaya salınmasıdır. Klassifikasiyada model bütün mətnə bir kateqoriya verir. Burada isə model mətnin içindən konkret hissələri seçib çıxarır."
  ],
  [
   "6:10",
   "Multimodal süni intellekt (multimodal artificial intelligence) birdən çox modalıqdan gələn məlumatı emal edə və ya birləşdirə bilən sistemləri əhatə edir."
  ],
  [
   "6:13",
   "Dövlət xidmətləri. Vətəndaşın yüklədiyi sənəd şəkli ilə yazılı müraciətinin birlikdə təhlili."
  ],
  [
   "6:13",
   "Müqayisədə bir sual faydalıdır: sistemə hansı formada məlumat daxil olur və o, hansı formada nəticə verir? Giriş mətndirsə, bu NLP-dir. Giriş təsvir və ya videodursa, bu kompüter görməsidir. Sistem bir neçə modalığı birlikdə emal edirsə, bu multimodal süni intellektdir."
  ],
  [
   "6:14",
   "Modalıqlar arasında ziddiyyət. Multimodal sistemlərdə müxtəlif modalıqlardan gələn məlumat bir-birinə zidd ola bilər: məsələn, sənədin şəklindəki tarix ilə müraciətin mətnindəki tarix fərqlidir. Sistem bu ziddiyyəti həmişə düzgün aşkar etmir."
  ],
  [
   "6:14",
   "İnsan tərəfindən yoxlama. Vətəndaşların hüquqlarına, sağlamlığına və ya maliyyəsinə təsir edən qərarlarda bu sistemlərin nəticəsi qərarın özü deyil, qərar üçün köməkçi məlumatdır. Belə hallarda nəticəni mütəxəssis yoxlamalıdır."
  ]
 ],
 "7/3": [
  [
   "6:14",
   "Dil və sahə məhdudiyyətləri. NLP və nitqin tanınması sistemləri təlim verilənləri çox olan dillərdə daha yaxşı işləyir. Az resurslu dillərdə, dialektlərdə və ixtisaslaşmış terminologiyada keyfiyyət aşağı ola bilər."
  ],
  [
   "12:14",
   "Dövlət bütün əhaliyə xidmət edir. Bu, müxtəlif dillərdə danışan, aşağı rəqəmsal savada malik olan, görmə və ya eşitmə məhdudiyyəti olan vətəndaşları da əhatə edir. Sİ burada real imkanlar açır: sadə dildə izah, nitqdən mətnə və mətndən nitqə çevirmə, tərcümə."
  ],
  [
   "7:14",
   "Verilənlərdə müəyyən dil, region və ya mövzu az təmsil olunubsa, model həmin sahədə zəif nəticə verir. Verilənlərdə stereotiplər əks olunubsa, model onları təkrarlaya və gücləndirə bilər."
  ],
  [
   "3:16",
   "Öyrədici məlumat modelin istismar zamanı rastlaşacağı hallara uyğun gəlməlidir. Təmsilçiliyin pozulması modellərdə qərəzliliyin (bias) əsas mənbələrindən birini təşkil edir."
  ],
  [
   "3:21",
   "Təmsilçiliyin olmaması. Verilənlərdə zənglər yoxdur, ikinci dildə müraciətlər yoxdur, yeni rayonlardan daxil olan müraciətlər yoxdur. Model verilənlərdə təmsil olunanlar üçün yaxşı, qalanları üçün isə aşağı keyfiyyət göstərir."
  ],
  [
   "12:4",
   "• xidmət davamlı və əlçatan olmalıdır → rəqəmsal kanalın yanında alternativ kanal saxlanılır"
  ]
 ],
 "4/3": [
  [
   "7:15",
   "Sintetik məzmun (synthetic content) süni intellekt tərəfindən yaradılmış mətn, təsvir, səs və ya videodur. Onun özü təhlükəli deyil: təhsildə, dizaynda, əlçatanlıq üçün səsləndirmədə faydalıdır. Təhlükə onun real kimi təqdim olunmasındadır. Real insanın görüntüsünü və ya səsini təqlid edən sintetik məzmun dipfeyk (deepfake) adlanır."
  ],
  [
   "7:15",
   "2024-cü ildə Arup mühəndislik şirkətinin Honq-Konq ofisinin əməkdaşı rəhbər şəxslərin sintetik görüntü və səsləri ilə təqlid edildiyi videokonfransdan sonra fırıldaqçıların hesablarına təxminən 200 milyon Honq-Konq dolları köçürüb. Şirkət saxta səs və təsvirlərdən istifadə olunduğunu təsdiq edib."
  ],
  [
   "7:15",
   "Böyük maliyyə qərarı yalnız videozəng əsasında deyil, başqa kanal vasitəsilə müstəqil yoxlamadan sonra qəbul edilməlidir."
  ],
  [
   "7:15",
   "Rəqəmsal su nişanı (digital watermark) məzmun yaradılarkən ona yerləşdirilən, gözə görünməyən, lakin xüsusi proqramla aşkar edilə bilən işarədir. O, sintetik məzmunu müəyyən etməyə kömək edə bilər (Dathathri et al., 2024). Lakin bu, tam həll deyil: mətn başqa sözlərlə yenidən yazıldıqda və ya tərcümə edildikdə işarənin aşkar edilməsi çətinləşir, su nişanı isə yalnız onu tətbiq edən sistemlərin məzmununda olur."
  ],
  [
   "7:15",
   "Generativ sistemin yaratdığı məzmun yekun nəticə deyil, layihədir. Vətəndaşa göndərilən cavab, rəsmi arayış və ya ictimaiyyətə təqdim olunan məlumat yalnız məsul şəxs yoxladıqdan sonra istifadə olunmalıdır."
  ]
 ],
 "7/1": [
  [
   "7:7",
   "Əvvəlcə çox geniş və müxtəlif verilənlər üzərində böyük model öyrədilir. Bu model konkret tapşırıq üçün deyil, verilənlərin ümumi qanunauyğunluqlarını mənimsəmək üçün öyrədilir və sonra çoxlu tapşırıq üçün baza kimi istifadə olunur. Belə modelə təməl model (foundation model) deyilir."
  ],
  [
   "7:9",
   "• Təməl model geniş öyrədilmiş, çoxlu tətbiq üçün təkrar istifadə olunan baza modeldir. Bu anlayış modelin necə hazırlandığını və istifadə olunduğunu bildirir.\n• Böyük dil modeli (large language model, LLM) dil məlumatları üzərində böyük miqyasda öyrədilmiş modeldir. Bu anlayış modelin əsasən dil ilə işləməsini və miqyasını bildirir. Müasir böyük dil modellərinin çoxu təməl modeldir."
  ],
  [
   "7:16",
   "Təməl model ≠ LLM və təməl model ≠ generativ süni intellekt: təməl modellər təsvirlər, geofiziki verilənlər və başqa verilənlərlə işləyə, əsasən anlama və ya proqnoz üçün istifadə oluna bilər."
  ],
  [
   "8:8",
   "Kontekst pəncərəsi (context window) modelin bir inference zamanı birbaşa birlikdə emal edə bildiyi tokenləşdirilmiş məlumatın həddidir. O, sözlərlə deyil, tokenlərlə ölçülür. Sistemin quruluşundan asılı olaraq kontekstə aşağıdakılar daxil ola bilər: istifadəçinin cari mətni; söhbətin əvvəlki mesajları; sistemin təlimatları; sistemin əlavə etdiyi materiallar; modelin özünün yaratdığı cavab tokenləri."
  ],
  [
   "8:8",
   "Məlumat cari kontekst pəncərəsindən çıxdıqda model həmin konkret mətnə artıq birbaşa çıxış edə bilmir. Sistem onu yenidən kontekstə əlavə etmədikcə model həmin söhbət hissəsindən cari inference zamanı istifadə edə bilməz."
  ],
  [
   "8:8",
   "Kontekst pəncərəsinin böyüklüyü onun içindəki bütün məlumatın eyni etibarlılıqla istifadə olunacağına zəmanət vermir."
  ],
  [
   "8:8+8:9",
   "Tədqiqatlar göstərib ki, vacib məlumat uzun kontekstin əvvəlində və ya sonunda olduqda model onu daha yaxşı istifadə edir, ortada olduqda isə nəticə nəzərəçarpacaq dərəcədə zəifləyə bilər (Liu et al., 2024). Deməli, məlumatın kontekstdə olması onun cavabda düzgün nəzərə alınacağı demək deyil."
  ],
  [
   "10:18",
   "Böyük və tez dəyişən sənəd korpusları üçün axtarış praktiki zərurətdir, kiçik və sabit sənəd toplusu üçün isə uzun kontekst sadə alternativ ola bilər."
  ]
 ],
 "1/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:15",
   "Tamlıq. Vacib element buraxılıbmı? Məsələn, vətəndaşın iki tələbindən hər ikisi cavablandırılıbmı?\n• Mətndə olmayan fakt əlavə olunub. → «Müraciətdə olmayan bütün faktları çıxar; bilinməyən məqamı “məlumat yoxdur” kimi qeyd et.»\n• Cədvəldə məsul struktur bölmə yoxdur. → «Cədvələ “Məsul bölmə” sütunu əlavə et; mətndən müəyyən etmək mümkün deyilsə, “müəyyən edilməyib” yaz.»"
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "1/5": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:9",
   "Format iki fayda verir. Birincisi, nəticə istifadəyə yararlı olur: əməkdaş lazım olan hissəni dərhal tapır. İkincisi, nəticə müqayisə və qiymətləndirmə üçün yararlı olur: iki cavabı eyni bölmələr üzrə yoxlamaq daha asandır və hansı bölmənin boş qaldığı dərhal görünür."
  ],
  [
   "3:17",
   "Xam verilənlər həmişə qüsurludur. Bu, onları aparan əməkdaşlara ünvanlanan irad deyildir: verilənlər təhlil üçün deyil, cari iş üçün toplanmışdır. Baxılan arxiv üçün tipik tapıntılar aşağıdakılardır:\n• Dublikatlar. Vətəndaş cavab almadığına görə eyni müraciəti daha iki dəfə göndərmişdir. Üç eyni sətir üç nümunə deyil, üç dəfə təqdim edilmiş bir nümunədir; model ona üçqat çəki verəcəkdir.\n• Boşluqlar. Müraciətlərin bir hissəsində şöbə göstərilməmişdir: onlar yönləndirilmədən bağlanmışdır.\n• Uzlaşmayan işarələmələr. 2024-cü ildə qeydiyyat şöbəsinin adı qeydiyyat sektoru kimi dəyişdirilmişdir. İnsan üçün bu, eyni struktur bölmədir, model üçün isə iki fərqli etiketdir."
  ],
  [
   "9:16",
   "Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
  ],
  [
   "9:16",
   "Faktiki düzgünlük isə heç bir prompt elementi ilə təmin olunmur: o, yalnız xarici mənbə ilə yoxlanılır."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "2/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "6:3",
   "Mətn klassifikasiyası (text classification) mətnin əvvəlcədən müəyyən edilmiş kateqoriyalardan birinə aid edilməsidir. Bu, klassifikasiya tapşırığının mətnə tətbiqidir: obyekt mətn, nəticə isə kateqoriyadır. Məsələn, dövlət qurumuna daxil olan müraciətlər «kommunal xidmətlər», «sosial müavinətlər», «vergi» və «digər» kateqoriyalarına bölünə bilər. Model müraciətin mətnini qəbul edir və onun hansı kateqoriyaya aid olduğunu bildirir."
  ],
  [
   "9:9",
   "Nümunə xüsusilə dörd halda faydalıdır: üslub vacib olduqda (rəsmi məktubun tonu); cavab əvvəlcədən müəyyən kateqoriyalardan seçilməli olduqda (şöbə adları); nəticə xüsusi formatda olmalı olduqda; tapşırıq sözlə izah olunanda qeyri-müəyyən qaldıqda."
  ],
  [
   "9:15",
   "• Cədvəldə məsul struktur bölmə yoxdur. → «Cədvələ “Məsul bölmə” sütunu əlavə et; mətndən müəyyən etmək mümkün deyilsə, “müəyyən edilməyib” yaz.»"
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "3/3": [
  [
   "3:16",
   "Vətəndaş müraciətləri şəxsi məlumatları ehtiva edir: adlar, ünvanlar, sənəd nömrələri, bəzi hallarda isə sağlamlıq barədə məlumatlar. Verilənlərin texniki cəhətdən əlçatan olması onların modelin öyrədilməsi üçün istifadəsinə hüquqi əsas vermir. Məsələnin hüquqi tərəfi 13-cü və 14-cü mühazirələrdə araşdırılacaqdır; hazırda prinsipin qeyd edilməsi kifayətdir: «buna hüququmuz varmı» sualı toplamadan sonra deyil, ondan əvvəl verilməlidir."
  ],
  [
   "9:7",
   "Prompta əlavə etdiyimiz hər şey modelin cari kontekstinin bir hissəsinə çevrilir."
  ],
  [
   "9:7",
   "Kontekstlə bağlı tipik səhv bütün yazışmanı, bütün sənədləri və şəxsi məlumatları «hər ehtimala qarşı» prompta əlavə etməkdir. Bu, həm tapşırığın aydınlığını azaldır, həm də lazımsız risk yaradır."
  ],
  [
   "9:11",
   "Real iş şəraitində şəxsi və məxfi məlumat yalnız təşkilatın istifadəsinə icazə verdiyi süni intellekt sisteminə daxil edilməlidir."
  ],
  [
   "10:17",
   "Təşkilati sənədləri süni intellekt sisteminə qoşmazdan əvvəl dörd sual verilməlidir. Bu sənəd həmin sistemdə istifadə üçün icazəlidirmi? Bu istifadəçi həmin sənədi görmək hüququna malikdirmi? Sənəddə şəxsi və ya məxfi məlumat varmı? Sənəd aktual və rəsmidirmi?"
  ],
  [
   "10:17",
   "İstifadəçi yalnız görmək hüququ olan sənədlərə əsaslanan cavab almalıdır."
  ]
 ],
 "3/5": [
  [
   "12:19",
   "Bilavasitə nəticə (output) - sistemin birbaşa yaratdığı məhsul: təsnif edilmiş sənədlər, cavablandırılmış suallar, bildirilən vaxt qənaəti. Son nəticə (outcome) - bu məhsulun işə və ya xidmətə təsiri: emal müddətinin qısalması, məhsuldarlığın artması. İctimai dəyər - vətəndaşın və cəmiyyətin aldığı fayda: xidmətin daha sürətli, daha keyfiyyətli və ya daha ədalətli olması."
  ],
  [
   "12:20",
   "«10 000 sənəd avtomatik təsnif edilib» bilavasitə nəticədir. «Sənədin emal müddəti iki gündən bir günə enib» son nəticədir. «Vətəndaş cavabı daha tez və daha düzgün alır» isə ictimai dəyərdir. Hər pillə ayrıca sübut tələb edir."
  ],
  [
   "12:20",
   "Bilavasitə nəticə səviyyəsində vaxt qənaəti bildirilib, lakin bu, öz qiymətləndirmədir və nəzarət qrupu ilə müqayisə edilməyib. Son nəticə səviyyəsində DBT qiymətləndirməsi məhsuldarlığın artdığına dair sübut tapmayıb. İctimai dəyər səviyyəsində, yəni vətəndaşın daha yaxşı xidmət alıb-almaması səviyyəsində isə ölçmə aparılmayıb."
  ],
  [
   "12:21",
   "Elan niyyəti göstərir. «Agentli hökumət» modeli bu mərhələdədir. Pilot layihə sistemin məhdud şəraitdə işlədiyini göstərir, lakin geniş miqyasda işləyəcəyini sübut etmir; Copilot və Consult sınaqları bu mərhələdədir. İstifadəyə verilmə sistemin əlçatan olduğunu göstərir, insanların ondan istifadə etdiyini yox. Faktiki istifadə istifadəçi sayını göstərir, keyfiyyəti və təsiri yox; Polşa assistentinin 600 000 istifadəsi və söhbətlərin 44%-nin pis qiymətləndirilməsi bunun nümunəsidir. Ölçülmüş nəticə isə dəyişikliyi sübutla göstərir, lakin həmişə onun səbəbini yox."
  ],
  [
   "12:21",
   "Pilot haqqında press-reliz effektivliyin sübutu deyil."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "4/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:6",
   "Kontekst (context) tapşırığın düzgün yerinə yetirilməsi üçün lazım olan arxa plan məlumatıdır: vəziyyət, auditoriya, məqsədin səbəbi, təşkilati mühit və mənbə mətni. Model istifadəçinin vəziyyətini bilmir. Kontekst verilmədikdə model ümumi, tipik cavab yaradır."
  ],
  [
   "9:7",
   "Bu, dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciətidir. Hazırlanacaq mətn məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. Bu iki cümlə cavabın tonunu (rəsmi), auditoriyasını (vətəndaş) və statusunu (yekun sənəd deyil, layihə) müəyyən edir."
  ],
  [
   "9:7",
   "Rolun faydalı forması perspektivi, auditoriyanı, terminologiyanı və qiymətləndirmə meyarlarını müəyyən edir:\n• «Vətəndaş müraciətlərinin emalı üzrə dövlət qurumu əməkdaşı kimi müraciətin əsas tələbini müəyyən et.»\n• «Redaktor kimi mətni yalnız dil və üslub baxımından yoxla; məzmunu dəyişmə.»"
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "5/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:6",
   "• müqayisə et → oxşarlıqlar və fərqlər → Hər iki tərəf eyni meyarla müqayisə olunubmu?"
  ],
  [
   "9:16",
   "Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
  ],
  [
   "9:12",
   "Bir mərhələdə edilən səhv yekun cavabda görünməz qalır. Tapşırığın mərhələlərə bölünməsi (task decomposition) bu problemi azaldır: mürəkkəb tapşırıq ayrıca yoxlanıla bilən kiçik addımlara bölünür."
  ],
  [
   "12:12",
   "İki normativ mətnin müqayisəsi, tərcümə, daxili biliklər arasında axtarış. Burada əsas fərq budur: Sİ-nin hazırladığı mətn məhsuldarlıq dəstəyidir, rəsmi yekun sənəd deyil."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "6/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:6",
   "Kontekst (context) tapşırığın düzgün yerinə yetirilməsi üçün lazım olan arxa plan məlumatıdır: vəziyyət, auditoriya, məqsədin səbəbi, təşkilati mühit və mənbə mətni. Model istifadəçinin vəziyyətini bilmir. Kontekst verilmədikdə model ümumi, tipik cavab yaradır."
  ],
  [
   "9:7",
   "Rolun faydalı forması perspektivi, auditoriyanı, terminologiyanı və qiymətləndirmə meyarlarını müəyyən edir:\n• «Vətəndaş müraciətlərinin emalı üzrə dövlət qurumu əməkdaşı kimi müraciətin əsas tələbini müəyyən et.»\n• «Redaktor kimi mətni yalnız dil və üslub baxımından yoxla; məzmunu dəyişmə.»"
  ],
  [
   "9:8",
   "Məhdudiyyətlərlə bağlı iki tipik səhv var. Birincisi, onları bir-birinə zidd yazmaqdır: «qısa yaz» və «bütün detalları daxil et» tələbləri eyni promptda olduqda model hansının üstün olduğunu təxmin etməli olur. İkincisi, promptu uzun qadağalar siyahısı ilə doldurmaqdır: çoxlu neqativ qayda tapşırığın özünü kölgədə qoyur."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "6/5": [
  [
   "12:14",
   "Vətəndaşa yönəlik assistent izah edə, məlumat tapa, istiqamət verə və müraciət layihəsi hazırlaya bilər. Bu, onun qərar səlahiyyəti olduğu demək deyil. Assistent vətəndaşın hüquqi statusunu dəyişmir və onun müavinətə və ya xidmətə uyğunluğunu müəyyən etmir. Uyğunluq barədə qərarı qanunla səlahiyyət verilmiş orqan verir."
  ],
  [
   "12:14",
   "Əgər assistent «siz bu müavinəti alacaqsınız» desə və sonra qurum fərqli qərar versə, vətəndaşın dövlətə etimadı zədələnir."
  ],
  [
   "9:5",
   "Sınamaq promptun praktikada necə işlədiyini yoxlamaq deməkdir. Dəqiqləşdirmək aşkar olunan nöqsana görə promptu dəyişmək deməkdir. Qiymətləndirmək nəticəni əvvəlcədən müəyyən edilmiş meyarlarla ölçmək deməkdir."
  ],
  [
   "9:15",
   "1. Tapşırığa uyğunluq. Tələb olunan əməliyyat yerinə yetirilibmi? Xülasə istənilibsə, xülasə verilib, yoxsa yeni mətn yazılıb?\n2. Faktiki düzgünlük (factual correctness). Faktlar doğrudurmu? Bu meyar yalnız etibarlı mənbə ilə tutuşdurma yolu ilə yoxlanılır: sənəd, rəsmi məlumat bazası və ya mütəxəssis. Səlis və inamlı mətn düzgünlüyün sübutu deyil.\n3. Tamlıq. Vacib element buraxılıbmı? Məsələn, vətəndaşın iki tələbindən hər ikisi cavablandırılıbmı?\n4. Aydınlıq. Oxucu, yəni vətəndaş və ya rəhbər, nəticəni başa düşəcəkmi?"
  ],
  [
   "9:16",
   "Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ]
 ],
 "7/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:9",
   "Format iki fayda verir. Birincisi, nəticə istifadəyə yararlı olur: əməkdaş lazım olan hissəni dərhal tapır. İkincisi, nəticə müqayisə və qiymətləndirmə üçün yararlı olur: iki cavabı eyni bölmələr üzrə yoxlamaq daha asandır və hansı bölmənin boş qaldığı dərhal görünür."
  ],
  [
   "12:13",
   "• Statik məlumat (FAQ) → hazır suallara hazır cavablar verir → əvvəlcədən yazılmamış suala cavab verə bilmir"
  ],
  [
   "9:7",
   "Bu, dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciətidir. Hazırlanacaq mətn məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. Bu iki cümlə cavabın tonunu (rəsmi), auditoriyasını (vətəndaş) və statusunu (yekun sənəd deyil, layihə) müəyyən edir."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "8/4": [
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:6",
   "• xülasə et → qısaldılmış məzmun → Əsas fikirlər qalıbmı, əlavə fikir yoxdurmu?"
  ],
  [
   "9:16",
   "Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
  ],
  [
   "9:17",
   "Sillabusun akademik dürüstlük bölməsinə görə tələbə süni intellekt vasitəsilə əldə edilmiş məlumatın, istinadın və statistik göstəricinin düzgünlüyünü müstəqil yoxlamalı və təqdim etdiyi işin yekun məzmununa görə şəxsən məsuliyyət daşımalıdır."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "9/4": [
  [
   "6:8",
   "Optik simvol tanıma (Optical Character Recognition, OCR) təsvirdəki çap olunmuş və ya əlyazma mətni maşın tərəfindən oxuna bilən mətnə çevirən texnologiyadır."
  ],
  [
   "6:8",
   "• OCR təsvirdə görünən simvolları çıxarır, yəni sənəddə nə yazıldığını müəyyənləşdirir;\n• NLP alınmış mətni təhlil edir, yəni onun mənasını emal edir: sənədin növünü müəyyənləşdirir, ondan ad, tarix, sənəd nömrəsi kimi məlumatları çıxarır."
  ],
  [
   "6:9",
   "Birinci addımdakı səhv də eyni qaydada sonrakı addıma keçir: OCR «8» rəqəmini «B» hərfi kimi tanıyarsa, NLP sistemi səhv sənəd nömrəsi çıxaracaq. OCR-in keyfiyyəti sənədin vəziyyətindən güclü asılıdır. Aydın çap olunmuş mətn adətən yaxşı tanınır. Köhnə, zədələnmiş sənədlər, aşağı keyfiyyətli skanlar və əlyazma isə səhvlərin sayını artırır."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:10",
   "Yekun prompt müraciət mətni ilə birlikdə belə görünür: Aşağıda dövlət qurumuna daxil olmuş rəsmi vətəndaş müraciəti verilib. Layihə məsul əməkdaş tərəfindən yoxlanıldıqdan sonra vətəndaşa göndəriləcək. [MÜRACİƏTİN MƏTNİ] Vətəndaş müraciətlərinin emalı üzrə əməkdaş kimi müraciətin əsas mövzusunu və vətəndaşın tələbini müəyyən et, sonra cavab məktubunun layihəsini hazırla. Yalnız müraciətin mətnindəki faktlardan istifadə et. Problemin səbəbi və ya bərpa tarixi barədə fərziyyə irəli sürmə; mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et. Rəsmi işgüzar üslubda, 150 sözə qədər yaz. Cavabı dörd bölmədə ver:\n1. Əsas mövzu.\n2. Vətəndaşın tələbi.\n3. Çatışmayan məlumat.\n4. Cavab layihəsi."
  ]
 ],
 "9/5": [
  [
   "9:16",
   "Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
  ],
  [
   "9:16",
   "Faktiki düzgünlük ilə mənbəyə sadiqlik oxşar görünsə də, fərqli meyarlardır. Cavab müraciətin mətninə tam sadiq ola, lakin müraciətdəki səhv məlumatı təkrarladığı üçün faktiki baxımdan yanlış ola bilər. Əksinə, cavab faktiki baxımdan doğru, lakin verilmiş mətndə olmayan məlumata əsaslandığı üçün mənbəyə qeyri-sadiq ola bilər."
  ],
  [
   "9:15",
   "Faktiki düzgünlük (factual correctness). Faktlar doğrudurmu? Bu meyar yalnız etibarlı mənbə ilə tutuşdurma yolu ilə yoxlanılır: sənəd, rəsmi məlumat bazası və ya mütəxəssis. Səlis və inamlı mətn düzgünlüyün sübutu deyil."
  ],
  [
   "10:17",
   "Lakin istinadın özü cavabın doğru olduğunu sübut etmir. İstinad edilən sənəd:\n• cavabdakı iddianı ümumiyyətlə dəstəkləməyə bilər;\n• iddianın yalnız bir hissəsini dəstəkləyə bilər;\n• köhnəlmiş ola bilər."
  ],
  [
   "10:17",
   "İstinad yoxlamağa imkan verir; yoxlamanı əvəz etmir."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ]
 ],
 "3/4": [
  [
   "10:11",
   "Retrieval-Augmented Generation (RAG), axtarışla zənginləşdirilmiş generasiya, istifadəçinin sorğusuna uyğun məlumatı xarici mənbədən sorğu zamanı tapıb həmin materialı generativ modelin cari kontekstinə əlavə edən və bu kontekst əsasında cavab yaradan yanaşmadır."
  ],
  [
   "10:12",
   "II. Sorğu. İstifadəçi sual verdikdə sualın sorğu embedding-i hesablanır və vektor bazasında ona ən yaxın fraqmentlər axtarılır. Seçilmiş fraqmentlər sual və təlimatla birlikdə kontekst təşkil edir: məsələn, «yalnız bu mənbələrə əsaslan, mənbəni göstər, cavab tapılmırsa bunu bildir». LLM bu kontekst əsasında cavab yaradır və cavab mənbə istinadları ilə istifadəçiyə qaytarılır; vacib hallarda onu insan yoxlayır."
  ],
  [
   "10:15",
   "Modelə yalnız GOV.UK təlimatlarına əsaslanmaq və istifadə etdiyi məzmuna istinad etmək tapşırılır; tam cavab tapılmadıqda qismən cavab verilir."
  ],
  [
   "10:16",
   "5. Generasiya. Lazımi məlumat kontekstdədir, lakin model onu səhv şərh edib, buraxıb və ya mənbədə olmayan məzmun əlavə edib."
  ],
  [
   "10:17",
   "Lakin istinadın özü cavabın doğru olduğunu sübut etmir. İstinad edilən sənəd:\n• cavabdakı iddianı ümumiyyətlə dəstəkləməyə bilər;\n• iddianın yalnız bir hissəsini dəstəkləyə bilər;\n• köhnəlmiş ola bilər."
  ],
  [
   "10:17",
   "İstinad yoxlamağa imkan verir; yoxlamanı əvəz etmir."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ]
 ],
 "5/5": [
  [
   "10:4",
   "Bilik bazası (knowledge base) sahə haqqında ümumi fakt və qaydaları saxlayır və «nə bilirik?» sualına cavab verir. Məsələn: «Kəsilmə 48 saatdan çox davam edibsə və planlı deyilsə, hal kompensasiya baxışına aiddir.» Faktlar, yaxud iş yaddaşı (working memory), konkret hal haqqında məlumatı saxlayır: «Bu müraciətdə kəsilmə 72 saat davam edib.» Bilik bazası bütün hallar üçün eynidir, faktlar isə hər hal üçün dəyişir."
  ],
  [
   "10:4",
   "İzah modulu (explanation facility) nəticənin hansı qaydalardan çıxdığını göstərir: «niyə belə nəticə?»"
  ],
  [
   "10:19",
   "Bilik dəqiq meyar şəklində ifadə oluna bilir və nəticə hər dəfə eyni olmalıdır? Bəli olduqda qaydalar və ya ekspert sistemi uyğun ola bilər."
  ],
  [
   "12:14",
   "Assistent vətəndaşın hüquqi statusunu dəyişmir və onun müavinətə və ya xidmətə uyğunluğunu müəyyən etmir. Uyğunluq barədə qərarı qanunla səlahiyyət verilmiş orqan verir."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:9",
   "Format iki fayda verir. Birincisi, nəticə istifadəyə yararlı olur: əməkdaş lazım olan hissəni dərhal tapır. İkincisi, nəticə müqayisə və qiymətləndirmə üçün yararlı olur: iki cavabı eyni bölmələr üzrə yoxlamaq daha asandır və hansı bölmənin boş qaldığı dərhal görünür."
  ]
 ],
 "7/5": [
  [
   "10:12",
   "80 səhifəlik reqlamentdə sualla əlaqəli olan çox vaxt bir-iki abzasdır və modelə məhz onu vermək lazımdır."
  ],
  [
   "10:16",
   "4. Kontekst. Fraqment tapılıb, lakin modelə verilən kontekstə düşməyib, yaxud çoxlu aidiyyətsiz fraqmentlər arasında itib."
  ],
  [
   "9:12",
   "Bir mərhələdə edilən səhv yekun cavabda görünməz qalır. Tapşırığın mərhələlərə bölünməsi (task decomposition) bu problemi azaldır: mürəkkəb tapşırıq ayrıca yoxlanıla bilən kiçik addımlara bölünür."
  ],
  [
   "9:12",
   "İnsanın idarə etdiyi ardıcıl promptlar (prompt chaining). Tərif: bir mərhələnin nəticəsini insan yoxlayır və növbəti promptda istifadə edir. Nə vaxt faydalıdır: aralıq nəticəni yoxlamaq vacib olduqda. Nümunə: birinci prompt faktları çıxarır, əməkdaş onları yoxlayır, ikinci prompt yalnız təsdiqlənmiş faktlarla məktub yazır."
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ],
  [
   "9:9",
   "Format iki fayda verir. Birincisi, nəticə istifadəyə yararlı olur: əməkdaş lazım olan hissəni dərhal tapır. İkincisi, nəticə müqayisə və qiymətləndirmə üçün yararlı olur: iki cavabı eyni bölmələr üzrə yoxlamaq daha asandır və hansı bölmənin boş qaldığı dərhal görünür."
  ]
 ],
 "8/1": [
  [
   "10:3",
   "Ekspert sistemi (expert system) dar predmet sahəsində ekspert biliyini açıq fakt və qaydalar şəklində saxlayan və həmin biliyə məntiqi nəticəçıxarma tətbiq edərək konkret hal üzrə nəticə və ya tövsiyə verən sistemdir."
  ],
  [
   "10:4",
   "Bilik bazası (knowledge base) sahə haqqında ümumi fakt və qaydaları saxlayır və «nə bilirik?» sualına cavab verir. Məsələn: «Kəsilmə 48 saatdan çox davam edibsə və planlı deyilsə, hal kompensasiya baxışına aiddir.» Faktlar, yaxud iş yaddaşı (working memory), konkret hal haqqında məlumatı saxlayır: «Bu müraciətdə kəsilmə 72 saat davam edib.» Bilik bazası bütün hallar üçün eynidir, faktlar isə hər hal üçün dəyişir. Nəticəçıxarma mexanizmi (inference engine) qaydaları faktlara tətbiq edir və yeni nəticə çıxarır: «bu faktlardan nə çıxır?» İzah modulu (explanation facility) nəticənin hansı qaydalardan çıxdığını göstərir: «niyə belə nəticə?» İstifadəçi interfeysi isə istifadəçidən lazımi məlumatı soruşur və nəticəni göstərir."
  ],
  [
   "10:5",
   "Qaydanın iki hissəsi var: şərt (ƏGƏR hissəsi) və nəticə (ONDA hissəsi). Şərt ödənirsə, nəticə doğru sayılır."
  ],
  [
   "10:11",
   "Retrieval-Augmented Generation (RAG), axtarışla zənginləşdirilmiş generasiya, istifadəçinin sorğusuna uyğun məlumatı xarici mənbədən sorğu zamanı tapıb həmin materialı generativ modelin cari kontekstinə əlavə edən və bu kontekst əsasında cavab yaradan yanaşmadır."
  ],
  [
   "10:18",
   "İki paradiqmanın fərqi aşağıdakı cədvəldə ümumiləşdirilir.\n• Bilik forması → açıq fakt və qaydalar → təbii dildə yazılmış sənədlər\n• Emal üsulu → məntiqi nəticəçıxarma → axtarış və generativ model\n• Yeni bilik → qaydanın yazılması və yoxlanması → sənədin korpusa əlavə edilməsi"
  ],
  [
   "10:19",
   "Tapşırıq A (kompensasiyaya ilkin uyğunluq) dəqiq meyarlara əsaslanır və nəticə hər vətəndaş üçün eyni məntiqlə alınmalıdır: bu, qaydalar sistemi üçün tipik tapşırıqdır. Tapşırıq B («hara müraciət etməliyəm və cavab neçə günə verilir?») sərbəst dildə verilir, cavab isə dəyişən sənədlərdə səpələnib: bu, RAG üçün tipik tapşırıqdır."
  ],
  [
   "10:19",
   "Bilik dəqiq meyar şəklində ifadə oluna bilir və nəticə hər dəfə eyni olmalıdır? Bəli olduqda qaydalar və ya ekspert sistemi uyğun ola bilər. Bilik çoxlu sənədlərdə səpələnib və sual sərbəst dildə verilir? Bəli olduqda RAG uyğun ola bilər."
  ],
  [
   "10:19",
   "Hər iki cavab «bəli» olduqda birləşmiş həll mümkündür: RAG sənədlərdən lazımi məlumatı tapır, qaydalar yekun uyğunluğu yoxlayır, qərarı isə əməkdaş verir."
  ]
 ],
 "8/5": [
  [
   "10:17",
   "Ziddiyyətli prosedurlar: iki təlimatda eyni məsələ fərqli qaydada təsvir olunub."
  ],
  [
   "10:19",
   "Bilik dəqiq meyar şəklində ifadə oluna bilir və nəticə hər dəfə eyni olmalıdır? Bəli olduqda qaydalar və ya ekspert sistemi uyğun ola bilər."
  ],
  [
   "11:11",
   "Agentin nə vaxt dayanmalı olduğu texniki deyil, idarəetmə sualıdır. Agent aşağıdakı hallarda dayanmalı və ya işi insana yönləndirməlidir:\n• məqsədə çatılıb;\n• uğur meyarı yoxlanılıb və nəticə alətin cavabı ilə təsdiqlənib;\n• lazımi məlumat çatmır, məsələn abonent nömrəsi yoxdur; agent məlumatı uydurmamalı, soruşmalı və ya dayanmalıdır;\n• alət dəfələrlə uğursuz olur;\n• irəliləyiş yoxdur, yəni eyni addımlar təkrarlanır;\n• addım, vaxt və ya xərc limitinə çatılıb;\n• insan təsdiqi lazımdır, çünki növbəti əməliyyat yüksək təsirlidir;\n• qeyri-müəyyənlik insana yönləndirməni (eskalasiyanı) tələb edir."
  ],
  [
   "9:6",
   "• müqayisə et → oxşarlıqlar və fərqlər → Hər iki tərəf eyni meyarla müqayisə olunubmu?"
  ],
  [
   "9:6",
   "Məqsəd (objective, task goal) modeldən hansı əməliyyatın tələb olunduğunu bildirir. Bu, promptun ən vacib elementidir və demək olar ki, heç vaxt buraxılmır."
  ],
  [
   "9:6",
   "• zəif: «Bu müraciəti analiz et.»\n• daha yaxşı: «Müraciətin əsas mövzusunu, vətəndaşın tələbini və aid olduğu struktur bölməni müəyyən et.» İkinci variantda üç konkret əməliyyat var və hər birinin nəticəsini ayrıca yoxlamaq mümkündür."
  ],
  [
   "9:8",
   "Məhdudiyyət (constraint) cavaba qoyulan şərtdir. Faydalı məhdudiyyətlər bunlardır: uzunluq, dil, ton, icazə verilən mənbə, mütləq daxil edilməli məzmun, qadağan olunan fərziyyələr və məlumat çatmadıqda nə edilməli olduğu."
  ],
  [
   "9:8",
   "Məhdudiyyəti mümkün olduqca konkret və pozitiv formada yazmaq lazımdır, yəni nəyin edilməməli deyil, nəyin edilməli olduğunu göstərmək.\n• «Uzun yazma.» → «Cavab layihəsi 120-150 söz olsun.»\n• «Uydurma.» → «Yalnız müraciətin mətnindəki faktlardan istifadə et. Mətndə olmayan məlumatı “məlumat yoxdur” kimi qeyd et.»"
  ],
  [
   "9:8",
   "«Məlumat çatmırsa nə etməli» qaydası olmadıqda model boşluğu ehtimal olunan, lakin yoxlanılmamış məlumatla doldura bilər: ünvan, tarix və ya problemin səbəbi uydurula bilər. Lakin bu qayda da yalnız uydurma riskini azaldır, onu aradan qaldırmır."
  ],
  [
   "9:9",
   "Nəticə formatı (output format) cavabın strukturunu müəyyən edir: abzas, siyahı, cədvəl, başlıqlı bölmələr, sabit sahələr və ya strukturlaşdırılmış nəticə (structured output)."
  ]
 ],
 "2/5": [
  [
   "11:16",
   "Agentin məqsədi: «Müraciətə cavab layihəsi hazırla və təsdiq üçün məsul əməkdaşa göndər.» Məhdudiyyətlər: vətəndaşa birbaşa göndərmə; abonent reyestrində yalnız oxu; şəxsi məlumatı layihəyə əlavə etmə. Uğur meyarı: layihə müvafiq proseduru istinad kimi göstərir, müraciətin üç sualının hamısını əhatə edir, çatışmayan məlumatı qeyd edir və təsdiq növbəsindədir."
  ],
  [
   "11:7",
   "• Məqsəd → arzu olunan son vəziyyət; addımları müəyyən etmir → «Vətəndaşın müraciətinə cavab layihəsi hazırla və təsdiqə göndər.»\n• Məhdudiyyət → nə edilə bilməz və ya hansı sərhəd daxilində → «Vətəndaşa birbaşa göndərmə.»\n• Uğur meyarı → məqsədə çatıldığını necə müəyyən edirik «Layihə müvafiq mənbəyə istinad edir və təsdiq növbəsindədir.»"
  ],
  [
   "11:17",
   "1. Müraciəti oxuyur. Mətn cari kontekstə daxil olur. Bu, oxuma əməliyyatıdır.\n2. Məsələni təsnif edir: təchizatın kəsilməsi, əvvəlki müraciətin statusu, kompensasiya sualı. Agent bu təsnifat əsasında ilkin plan qurur.\n3. RAG vasitəsilə müvafiq proseduru tapır. Burada RAG agentin alətlərindən biridir. Tapılmış fraqmentlər iş yaddaşına yazılır.\n4. Əvvəlki müraciətin statusunu yoxlayır. Müraciət sistemi cavab qaytarır: «4 gün əvvəl qeydə alınıb, status: baxılır». Bu, müşahidədir və agent planını yeniləyir: indi cavab layihəsində statusa da toxunmaq lazımdır.\n5. Çatışmayan məlumatı müəyyən edir. Müraciətdə abonent nömrəsi yoxdur. Burada dayanma şərti işləyir: agent nömrəni təxmin etməməli, uydurmamalıdır.\n6. İcazəsi varsa, abonent reyestrindən sorğu edir. Reyestrə yalnız oxuma icazəsi verilib; bu, ən az səlahiyyət prinsipinin tətbiqidir. Nömrə tapılmazsa, agent bunu layihədə qeyd edir.\n7. Cavab layihəsini hazırlayır. Sənəd sistemində layihə yaradılır. Bu, geri qaytarıla bilən yazmadır.\n8. Layihəni təsdiq növbəsinə göndərir. Bu, təsdiq nöqtəsidir: növbəti addım insan olmadan icra olunmur.\n9. Yalnız insan təsdiqindən sonra rəsmi cavab qeydə alınır və vətəndaşa göndərilir. Bu, geri qaytarılmaz əməliyyatdır."
  ],
  [
   "11:11",
   "Agentin nə vaxt dayanmalı olduğu texniki deyil, idarəetmə sualıdır. Agent aşağıdakı hallarda dayanmalı və ya işi insana yönləndirməlidir:\n• məqsədə çatılıb;\n• uğur meyarı yoxlanılıb və nəticə alətin cavabı ilə təsdiqlənib;\n• lazımi məlumat çatmır, məsələn abonent nömrəsi yoxdur; agent məlumatı uydurmamalı, soruşmalı və ya dayanmalıdır;\n• alət dəfələrlə uğursuz olur;\n• irəliləyiş yoxdur, yəni eyni addımlar təkrarlanır;\n• addım, vaxt və ya xərc limitinə çatılıb;\n• insan təsdiqi lazımdır, çünki növbəti əməliyyat yüksək təsirlidir;\n• qeyri-müəyyənlik insana yönləndirməni (eskalasiyanı) tələb edir."
  ],
  [
   "11:11",
   "İnsan nəzarəti dörd mexanizm deməkdir:\n1. yüksək təsirli əməliyyatdan əvvəl təsdiq;\n2. seçilmiş qərar nöqtələrində insan yoxlaması;\n3. qeyri-müəyyənlikdə insana yönləndirmə;\n4. agentin işini dayandırmaq və ya ləğv etmək imkanı."
  ],
  [
   "11:10",
   "Bütün əməliyyatlar eyni təsirə malik deyil.\n• Yüksək təsirli və ya geri qaytarılmaz → rəsmi məktubun göndərilməsi, ödənişin təsdiqi, hüquqi statusun dəyişdirilməsi, məlumatın silinməsi, rəsmi qərar → adətən əvvəlcədən insan təsdiqi; bəzi hallarda agentin icazələrindən tamamilə çıxarılır"
  ]
 ],
 "9/1": [
  [
   "11:5",
   "Deterministik iş axını: tetikləyici → əvvəlcədən müəyyən addım → əvvəlcədən müəyyən addım → nəticə. Agent əsaslı avtomatlaşdırma: məqsəd → vəziyyəti qiymətləndir → növbəti əməliyyatı seç → icra et → nəticəni yoxla → uyğunlaş → dayan."
  ],
  [
   "11:15",
   "Deterministik iş axını proses sabit, girişlər strukturlaşdırılmış, ardıcıllıq məlum, qeyri-müəyyənlik az və istisnalar əvvəlcədən müəyyən olduqda uyğundur. Onun güclü tərəfləri bunlardır: proqnozlaşdırıla bilir, daha ucuzdur, auditi asandır və sınaqdan keçirmək asandır."
  ],
  [
   "11:4",
   "LLM əsaslı proqram agentini bu kursda dörd meyarla tanıyırıq.\n1. Məqsəd üzrə işləyir. Sistem bir suala bir cavab vermir; o, bir neçə addım tələb edə bilən daha geniş tapşırığı yerinə yetirir. Məsələn: «Müraciətə cavab layihəsi hazırla və təsdiqə göndər».\n2. Növbəti addımı seçir. Sistem cari vəziyyətə əsasən mümkün əməliyyatlar arasından seçim edir. Bu seçim yoxdursa, yəni hər addım əvvəlcədən proqram kodunda yazılıbsa, sistem agent deyil, iş axınıdır.\n3. Mətndən kənar əməliyyat icra edir. Sistem yalnız mətn yaratmır, xarici sistemdə nəsə edir: reyestri oxuyur, sənəd yaradır, təqvimdə qeyd edir. Bu, adətən alət vasitəsilə baş verir.\n4. Nəticəni müşahidə edir və davam etmək və ya dayanmaq qərarı verir. Sistem əməliyyatın nəticəsini görür və ona əsasən növbəti addımı seçir və ya işi bitirir."
  ],
  [
   "11:6",
   "• Deterministik iş axını → proqram kodu, əvvəlcədən → qaydalarla forma → qeydiyyat → bildiriş\n• Süni intellekt agenti → model, verilmiş sərhədlər daxilində"
  ],
  [
   "11:16",
   "Proses sabitdir, giriş strukturlaşdırılıb, ardıcıllıq dəyişmir? Deterministik iş axını və ya RPA. Ardıcıllıq sabitdir, lakin bir və ya bir neçə addımda dil və ya sənəd emalı tələb olunur? Süni intellekt dəstəkli iş axını. Girişlər dəyişkəndir, istisnalar tez-tezdir, növbəti addım dinamikdir, bir neçə alət və ya mənbə lazımdır? Məhdud icazələrlə işləyən tək agent uyğun ola bilər."
  ],
  [
   "11:17",
   "Agent kompensasiyanın hüquqi olaraq verilib-verilməməsinə qərar vermir. Bu qərar səlahiyyətli əməkdaşda qalır. Agent dəstək avtomatlaşdırması edir: oxuyur, tapır, yoxlayır və layihə hazırlayır."
  ],
  [
   "11:20",
   "Dəstək avtomatlaşdırması qərar səlahiyyəti demək deyil. Agent müraciəti emal edə, məlumat toplaya və layihə hazırlaya bilər. Bu mühazirənin dövlət xidməti çərçivəsində yüksək təsirli və hüquqi nəticə yaradan qərarların agentə avtonom şəkildə həvalə edilməsi tövsiyə edilmir; belə qərarlarda səlahiyyətli insanın qərarı və təsdiqi saxlanılır."
  ]
 ],
 "1/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "3:38",
   "Məlumat idarəetməsinin və infrastrukturunun təkmilləşdirilməsi Strategiyada ayrıca prioritet istiqamət kimi müəyyən edilmişdir."
  ],
  [
   "12:16",
   "Dövlətdə Sİ-nin hər tətbiqi bir rəqəmsal təmələ dayanır. Bu təmələ bəzən rəqəmsal ictimai infrastruktur (digital public infrastructure, DPI) deyilir. Onun əsas elementləri bunlardır:\n• rəqəmsal identiklik - vətəndaşın onlayn mühitdə etibarlı şəkildə tanınması;\n• registrlər - əhali, əmlak, müəssisələr və digər əsas dövlət məlumat bazaları;\n• qarşılıqlı fəaliyyət qabiliyyəti (interoperability) və məlumat mübadiləsi;\n• dövlət buludu və ortaq infrastruktur;\n• zəruri hallarda rəqəmsal ödənişlər."
  ],
  [
   "12:16",
   "Bu elementlər olmadan Sİ ya işləmir, ya da yanlış işləyir."
  ],
  [
   "12:16",
   "Süni intellekt zəif rəqəmsal təməli kompensasiya etmir."
  ],
  [
   "12:14+12:15",
   "İnnovasiya və Rəqəmsal İnkişaf Agentliyinin (İRİA) rəsmisi 2025-ci ilin noyabrında bildirib ki, dövlət buludu G-Cloud-da mövcud hesablama resursları ilə milli dil modelinin hazırlanmasına başlanılıb."
  ],
  [
   "12:15",
   "Bu, rəsmi açıqlamadır; modelin nəticələri və istifadəyə verilməsi barədə dərc olunmuş məlumat yoxdur."
  ],
  [
   "12:21",
   "İnfrastruktur: registrlər, qarşılıqlı fəaliyyət qabiliyyəti, rəqəmsal identiklik və hesablama resursları mövcuddurmu?"
  ]
 ],
 "2/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:15",
   "Akademik tədqiqatlar isə Azərbaycan dilinin Sİ üçün az resurslu dil olduğunu və keyfiyyətli mətn korpusunun yaradılmasının əsas çətinlik olduğunu göstərir."
  ],
  [
   "6:14",
   "Dil və sahə məhdudiyyətləri. NLP və nitqin tanınması sistemləri təlim verilənləri çox olan dillərdə daha yaxşı işləyir. Az resurslu dillərdə, dialektlərdə və ixtisaslaşmış terminologiyada keyfiyyət aşağı ola bilər."
  ],
  [
   "3:24",
   "Nəzarətli öyrənmə (supervised learning) - modelin etiketləri məlum olan nümunələr əsasında öyrəndiyi və yeni nümunələr üçün etiketi proqnozlaşdırmağı bacarmalı olduğu maşın öyrənməsi istiqamətidir."
  ],
  [
   "3:16",
   "Vətəndaş müraciətləri şəxsi məlumatları ehtiva edir: adlar, ünvanlar, sənəd nömrələri, bəzi hallarda isə sağlamlıq barədə məlumatlar. Verilənlərin texniki cəhətdən əlçatan olması onların modelin öyrədilməsi üçün istifadəsinə hüquqi əsas vermir."
  ],
  [
   "12:19",
   "Əsas açıq suallar: Azərbaycan dilində keyfiyyətli məlumat, dövlət qulluqçularının bacarıqları və nəticələrin ölçülməsi mexanizmi."
  ],
  [
   "12:20",
   "Texniki nəticə ictimai təsirin sübutu deyil."
  ]
 ],
 "2/3": [
  [
   "12:14",
   "Vətəndaşa yönəlik assistent izah edə, məlumat tapa, istiqamət verə və müraciət layihəsi hazırlaya bilər. Bu, onun qərar səlahiyyəti olduğu demək deyil. Assistent vətəndaşın hüquqi statusunu dəyişmir və onun müavinətə və ya xidmətə uyğunluğunu müəyyən etmir. Uyğunluq barədə qərarı qanunla səlahiyyət verilmiş orqan verir."
  ],
  [
   "12:14",
   "Assistentin vətəndaşa izah verməsi onun qərar səlahiyyəti olduğu demək deyil. Bu fərqi vətəndaşa da aydın göstərmək lazımdır."
  ],
  [
   "12:14",
   "Əgər assistent «siz bu müavinəti alacaqsınız» desə və sonra qurum fərqli qərar versə, vətəndaşın dövlətə etimadı zədələnir."
  ],
  [
   "11:11",
   "Agentin nə vaxt dayanmalı olduğu texniki deyil, idarəetmə sualıdır. Agent aşağıdakı hallarda dayanmalı və ya işi insana yönləndirməlidir:\n• məqsədə çatılıb;\n• uğur meyarı yoxlanılıb və nəticə alətin cavabı ilə təsdiqlənib;\n• lazımi məlumat çatmır, məsələn abonent nömrəsi yoxdur; agent məlumatı uydurmamalı, soruşmalı və ya dayanmalıdır;\n• alət dəfələrlə uğursuz olur;\n• irəliləyiş yoxdur, yəni eyni addımlar təkrarlanır;\n• addım, vaxt və ya xərc limitinə çatılıb;\n• insan təsdiqi lazımdır, çünki növbəti əməliyyat yüksək təsirlidir;\n• qeyri-müəyyənlik insana yönləndirməni (eskalasiyanı) tələb edir."
  ],
  [
   "12:4",
   "• xidmət davamlı və əlçatan olmalıdır → rəqəmsal kanalın yanında alternativ kanal saxlanılır"
  ],
  [
   "12:13",
   "Vətəndaşla kommunikasiya Sİ-nin dövlətdə ən görünən tətbiq sahəsidir: çatbotlar, virtual assistentlər, səsli botlar, çoxdilli məlumat xidmətləri. Lakin bu sistemlər bir-birindən çox fərqlidir.\n• Statik məlumat (FAQ) → hazır suallara hazır cavablar verir\n• Kontekstual yardım → rəsmi mənbələrə əsaslanaraq sərbəst suala cavab hazırlayır\n• Əməliyyat icrası → xidməti söhbət içində icra edir"
  ]
 ],
 "3/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:18",
   "Bu sənədlər istiqaməti və hədəfləri müəyyən edir. Onları artıq əldə edilmiş nəticə kimi oxumaq olmaz. Strategiya istifadədə olan Sİ sistemi deyil, Fəaliyyət Planındakı proaktiv xidmət hədəfi isə hələ həyata keçirilməli olan vəzifədir."
  ],
  [
   "3:38",
   "Məlumat idarəetməsinin və infrastrukturunun təkmilləşdirilməsi Strategiyada ayrıca prioritet istiqamət kimi müəyyən edilmişdir."
  ],
  [
   "3:16",
   "Vətəndaş müraciətləri şəxsi məlumatları ehtiva edir: adlar, ünvanlar, sənəd nömrələri, bəzi hallarda isə sağlamlıq barədə məlumatlar. Verilənlərin texniki cəhətdən əlçatan olması onların modelin öyrədilməsi üçün istifadəsinə hüquqi əsas vermir. Məsələnin hüquqi tərəfi 13-cü və 14-cü mühazirələrdə araşdırılacaqdır; hazırda prinsipin qeyd edilməsi kifayətdir: «buna hüququmuz varmı» sualı toplamadan sonra deyil, ondan əvvəl verilməlidir."
  ],
  [
   "9:11",
   "Real iş şəraitində şəxsi və məxfi məlumat yalnız təşkilatın istifadəsinə icazə verdiyi süni intellekt sisteminə daxil edilməlidir."
  ],
  [
   "10:17",
   "Təşkilati sənədləri süni intellekt sisteminə qoşmazdan əvvəl dörd sual verilməlidir. Bu sənəd həmin sistemdə istifadə üçün icazəlidirmi? Bu istifadəçi həmin sənədi görmək hüququna malikdirmi? Sənəddə şəxsi və ya məxfi məlumat varmı? Sənəd aktual və rəsmidirmi?"
  ]
 ],
 "4/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:18",
   "Bu sənədlər istiqaməti və hədəfləri müəyyən edir. Onları artıq əldə edilmiş nəticə kimi oxumaq olmaz. Strategiya istifadədə olan Sİ sistemi deyil, Fəaliyyət Planındakı proaktiv xidmət hədəfi isə hələ həyata keçirilməli olan vəzifədir."
  ],
  [
   "12:21",
   "Elan niyyəti göstərir. «Agentli hökumət» modeli bu mərhələdədir. Pilot layihə sistemin məhdud şəraitdə işlədiyini göstərir, lakin geniş miqyasda işləyəcəyini sübut etmir; Copilot və Consult sınaqları bu mərhələdədir. İstifadəyə verilmə sistemin əlçatan olduğunu göstərir, insanların ondan istifadə etdiyini yox. Faktiki istifadə istifadəçi sayını göstərir, keyfiyyəti və təsiri yox; Polşa assistentinin 600 000 istifadəsi və söhbətlərin 44%-nin pis qiymətləndirilməsi bunun nümunəsidir. Ölçülmüş nəticə isə dəyişikliyi sübutla göstərir, lakin həmişə onun səbəbini yox."
  ],
  [
   "12:20",
   "«10 000 sənəd avtomatik təsnif edilib» bilavasitə nəticədir. «Sənədin emal müddəti iki gündən bir günə enib» son nəticədir. «Vətəndaş cavabı daha tez və daha düzgün alır» isə ictimai dəyərdir. Hər pillə ayrıca sübut tələb edir."
  ],
  [
   "12:21",
   "Pilot haqqında press-reliz effektivliyin sübutu deyil."
  ],
  [
   "12:21",
   "İnsanlar: əməkdaşlar sistemin nəticəsini yoxlaya, şərh edə və düzəldə bilirlərmi?"
  ]
 ],
 "5/2": [
  [
   "12:14",
   "Rəsmi fakt. «Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» Azərbaycan dilində Sİ həllərinin inkişafını mühüm istiqamət kimi müəyyən edir."
  ],
  [
   "12:15",
   "Akademik tədqiqatlar isə Azərbaycan dilinin Sİ üçün az resurslu dil olduğunu və keyfiyyətli mətn korpusunun yaradılmasının əsas çətinlik olduğunu göstərir."
  ],
  [
   "7:15",
   "Azərbaycan dili kimi böyük həcmli açıq mətn resursları ingilis dilinə nisbətən az olan dillər üçün bu, xüsusi əhəmiyyət daşıyır: geniş istifadə olunan təməl model Azərbaycan dilini zəif bilirsə, onun əsasında qurulan bütün sistemlər Azərbaycan dilində daha aşağı keyfiyyətli nəticə verəcək."
  ],
  [
   "6:14",
   "Dil və sahə məhdudiyyətləri. NLP və nitqin tanınması sistemləri təlim verilənləri çox olan dillərdə daha yaxşı işləyir. Az resurslu dillərdə, dialektlərdə və ixtisaslaşmış terminologiyada keyfiyyət aşağı ola bilər."
  ],
  [
   "12:14",
   "Kommersiya imkanı. Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi ilə Google şirkəti 2026-cı ilin fevralında Gemini modelinin Azərbaycan dilində əlçatan olduğunu elan edib. Bu, kommersiya modelinin dil dəstəyidir, dövlət Sİ sistemi deyil."
  ],
  [
   "7:16",
   "Strategiyada nəzərdə tutulmuş istiqamət həmin həllərin dövlət xidmətlərində artıq tətbiq olunması demək deyil: konkret dövlət xidmətində generativ süni intellektdən istifadə olunduğunu yalnız rəsmi mənbə əsasında iddia etmək olar."
  ],
  [
   "12:19",
   "Erkən və nisbətən aşağı riskli Sİ imkanları bunlar ola bilər: Azərbaycan dilində informasiya yardımı, müraciətlərin təsnifatı və yönləndirilməsi, sənədlərin xülasəsi."
  ]
 ],
 "5/3": [
  [
   "3:38",
   "Verilənlərin mənşəyi məlum olmalıdır: haradan, nə vaxt, kim tərəfindən və hansı məqsədlə toplanmışdır, hansı hüquqi əsasla istifadə olunur."
  ],
  [
   "3:16",
   "Vətəndaş müraciətləri şəxsi məlumatları ehtiva edir: adlar, ünvanlar, sənəd nömrələri, bəzi hallarda isə sağlamlıq barədə məlumatlar. Verilənlərin texniki cəhətdən əlçatan olması onların modelin öyrədilməsi üçün istifadəsinə hüquqi əsas vermir. Məsələnin hüquqi tərəfi 13-cü və 14-cü mühazirələrdə araşdırılacaqdır; hazırda prinsipin qeyd edilməsi kifayətdir: «buna hüququmuz varmı» sualı toplamadan sonra deyil, ondan əvvəl verilməlidir."
  ],
  [
   "9:7",
   "Kontekstlə bağlı tipik səhv bütün yazışmanı, bütün sənədləri və şəxsi məlumatları «hər ehtimala qarşı» prompta əlavə etməkdir. Bu, həm tapşırığın aydınlığını azaldır, həm də lazımsız risk yaradır."
  ],
  [
   "3:38",
   "Dövlət sektorunun verilənləri idarəetmə və hesabatlılıq tələb edir. Onların arxasında öyrədici dəstə daxil edilib-edilməməsini seçmək imkanı olmayan vətəndaşlar və həmin vətəndaşların həyatından asılı olan qərarlar dayanır."
  ],
  [
   "12:18",
   "«Yalnız bir dəfə» prinsipi (once-only principle) - dövlətin vətəndaşdan artıq özündə olan məlumatı yenidən tələb etməməsi prinsipidir. Qurumlar lazımi məlumatı bir-birindən alırlar."
  ],
  [
   "10:17",
   "İstifadəçi yalnız görmək hüququ olan sənədlərə əsaslanan cavab almalıdır."
  ],
  [
   "12:21",
   "Məlumat: lazımi məlumat mövcuddurmu, keyfiyyətlidirmi və onu istifadə etməyə hüquqi əsas varmı?"
  ]
 ],
 "6/2": [
  [
   "11:20",
   "2026-cı ilin 29 oktyabrında Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi ilə Wonderful şirkəti arasında anlaşma memorandumu imzalanıb. Rəsmi məlumata görə memorandum şirkətin platforması əsasında süni intellekt həllərinin nazirliklərdə, dövlət qurumlarında və dövlət şirkətlərində tətbiqi imkanlarının araşdırılması üçün çərçivə yaradır (AZƏRTAC, 2026). Bu, araşdırma çərçivəsidir, istifadəyə verilmiş agent sistemi deyil."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:3",
   "Bu sistemlər dövlətin hüquqi səlahiyyəti çərçivəsində və insan məsuliyyəti altında işləyir."
  ],
  [
   "12:4",
   "Dövlət qurumu Sİ-ni yalnız «işi sürətləndirən alət» kimi qiymətləndirə bilməz. O, həm də soruşmalıdır: bu sistem kimin hüququna toxunur, səhv olarsa nə baş verir və yekun qərara kim cavabdehdir?"
  ],
  [
   "12:12",
   "Rəsmi sənədin məzmununa və hüquqi nəticəsinə görə məsuliyyət sistemə deyil, onu imzalayan şəxsə və quruma aiddir."
  ],
  [
   "12:21",
   "İnstitutlar: məsuliyyət, qərar səlahiyyəti və nəticələrin ölçülməsi qaydası müəyyən edilibmi?"
  ],
  [
   "12:21",
   "Pilot layihə sistemin məhdud şəraitdə işlədiyini göstərir, lakin geniş miqyasda işləyəcəyini sübut etmir."
  ]
 ],
 "7/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:20",
   "Texniki nəticə ictimai təsirin sübutu deyil."
  ],
  [
   "12:19",
   "Bilavasitə nəticə (output) - sistemin birbaşa yaratdığı məhsul: təsnif edilmiş sənədlər, cavablandırılmış suallar, bildirilən vaxt qənaəti. Son nəticə (outcome) - bu məhsulun işə və ya xidmətə təsiri: emal müddətinin qısalması, məhsuldarlığın artması. İctimai dəyər - vətəndaşın və cəmiyyətin aldığı fayda: xidmətin daha sürətli, daha keyfiyyətli və ya daha ədalətli olması."
  ],
  [
   "12:20",
   "«10 000 sənəd avtomatik təsnif edilib» bilavasitə nəticədir. «Sənədin emal müddəti iki gündən bir günə enib» son nəticədir. «Vətəndaş cavabı daha tez və daha düzgün alır» isə ictimai dəyərdir. Hər pillə ayrıca sübut tələb edir."
  ],
  [
   "12:21",
   "Pilot layihə sistemin məhdud şəraitdə işlədiyini göstərir, lakin geniş miqyasda işləyəcəyini sübut etmir."
  ],
  [
   "12:21",
   "Ölçülmüş nəticə isə dəyişikliyi sübutla göstərir, lakin həmişə onun səbəbini yox."
  ],
  [
   "3:37",
   "Səhv şöbəyə yönləndirilmiş müraciət vətəndaş üçün bir neçə gün itki deməkdir."
  ],
  [
   "3:37",
   "Şöbənin düzgün müəyyən edilməsi vətəndaşın məsələsinin həll olunduğunu bildirmir. Model müraciətləri bölüşdürür, onlara baxmır."
  ]
 ],
 "8/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:4",
   "Təsnifat və yönləndirmə - müraciətin mövzusu müəyyən edilir və o, müvafiq quruma və ya şöbəyə ötürülür."
  ],
  [
   "12:19",
   "Erkən və nisbətən aşağı riskli Sİ imkanları bunlar ola bilər: Azərbaycan dilində informasiya yardımı, müraciətlərin təsnifatı və yönləndirilməsi, sənədlərin xülasəsi. Bunlar «yüksək fayda, aşağı risk» məntiqinə yaxındır. Risk qiymətləndirməsi və avtomatlaşdırılmış qərarlar isə daha keyfiyyətli məlumat, prosesin yenidən qurulması və aydın insan yoxlaması qaydaları tələb edir."
  ],
  [
   "12:21",
   "Pilot layihə sistemin məhdud şəraitdə işlədiyini göstərir, lakin geniş miqyasda işləyəcəyini sübut etmir."
  ],
  [
   "4:20",
   "Öz təlim verilənləri üzərində yoxlanmış model onları nə qədər yaxşı əzbərlədiyini göstərir. Bizi isə ümumiləşdirmə – yeni hallarda düzgün işləmək qabiliyyəti maraqlandırır."
  ],
  [
   "12:20",
   "«10 000 sənəd avtomatik təsnif edilib» bilavasitə nəticədir. «Sənədin emal müddəti iki gündən bir günə enib» son nəticədir. «Vətəndaş cavabı daha tez və daha düzgün alır» isə ictimai dəyərdir. Hər pillə ayrıca sübut tələb edir."
  ],
  [
   "12:21",
   "• Məlumat: lazımi məlumat mövcuddurmu, keyfiyyətlidirmi və onu istifadə etməyə hüquqi əsas varmı?\n• Proses: proses aydın təsvir edilibmi və avtomatlaşdırmadan əvvəl yenidən qurulubmu?\n• İnfrastruktur: registrlər, qarşılıqlı fəaliyyət qabiliyyəti, rəqəmsal identiklik və hesablama resursları mövcuddurmu?\n• İnsanlar: əməkdaşlar sistemin nəticəsini yoxlaya, şərh edə və düzəldə bilirlərmi?\n• İnstitutlar: məsuliyyət, qərar səlahiyyəti və nəticələrin ölçülməsi qaydası müəyyən edilibmi?"
  ]
 ],
 "8/3": [
  [
   "12:14",
   "Vətəndaşa yönəlik assistent izah edə, məlumat tapa, istiqamət verə və müraciət layihəsi hazırlaya bilər. Bu, onun qərar səlahiyyəti olduğu demək deyil. Assistent vətəndaşın hüquqi statusunu dəyişmir və onun müavinətə və ya xidmətə uyğunluğunu müəyyən etmir. Uyğunluq barədə qərarı qanunla səlahiyyət verilmiş orqan verir."
  ],
  [
   "12:14",
   "Əgər assistent «siz bu müavinəti alacaqsınız» desə və sonra qurum fərqli qərar versə, vətəndaşın dövlətə etimadı zədələnir."
  ],
  [
   "12:12",
   "Rəsmi sənədin məzmununa və hüquqi nəticəsinə görə məsuliyyət sistemə deyil, onu imzalayan şəxsə və quruma aiddir."
  ],
  [
   "12:4",
   "Dövlət qurumu Sİ-ni yalnız «işi sürətləndirən alət» kimi qiymətləndirə bilməz. O, həm də soruşmalıdır: bu sistem kimin hüququna toxunur, səhv olarsa nə baş verir və yekun qərara kim cavabdehdir?"
  ],
  [
   "12:3",
   "• vətəndaşın çox vaxt alternativi yoxdur → xidmətin keyfiyyəti dövlətin öhdəliyidir"
  ],
  [
   "7:15",
   "Generativ sistemin yaratdığı məzmun yekun nəticə deyil, layihədir. Vətəndaşa göndərilən cavab, rəsmi arayış və ya ictimaiyyətə təqdim olunan məlumat yalnız məsul şəxs yoxladıqdan sonra istifadə olunmalıdır."
  ],
  [
   "10:16",
   "1. Mənbə. Sənəd yanlışdır, köhnəlib və ya natamamdır. Sistem düzgün işləsə də, cavab mənbənin səhvini təkrarlayacaq."
  ]
 ],
 "9/2": [
  [
   "12:17",
   "«Azərbaycan Respublikasının 2025-2028-ci illər üçün süni intellekt Strategiyası» - Prezidentin 19 mart 2025-ci il tarixli 530 nömrəli Sərəncamı ilə təsdiq edilib."
  ],
  [
   "12:18",
   "Strategiyada dövlət qulluqçuları və rəhbər şəxslər üçün Sİ və məlumatların idarə edilməsi üzrə təlimlər, Sİ tətbiqini genişləndirmək üçün pilot layihələr və Azərbaycan dilində Sİ həllərinin inkişafı nəzərdə tutulur."
  ],
  [
   "12:19",
   "Əsas açıq suallar: Azərbaycan dilində keyfiyyətli məlumat, dövlət qulluqçularının bacarıqları və nəticələrin ölçülməsi mexanizmi."
  ],
  [
   "12:21",
   "İnsanlar: əməkdaşlar sistemin nəticəsini yoxlaya, şərh edə və düzəldə bilirlərmi?"
  ],
  [
   "12:4",
   "«son sözü insan deyir» ifadəsi yalnız insanın nəticəni həqiqətən yoxlamaq üçün məlumatı, vaxtı və səlahiyyəti olduqda məna daşıyır."
  ],
  [
   "9:17",
   "Süni intellekt tapşırığın yerinə yetirilməsinə kömək edir; məsuliyyət tələb olunan yerdə qiymətləndirmə və qərar insanda qalır."
  ],
  [
   "9:15",
   "Faktiki düzgünlük (factual correctness). Faktlar doğrudurmu? Bu meyar yalnız etibarlı mənbə ilə tutuşdurma yolu ilə yoxlanılır: sənəd, rəsmi məlumat bazası və ya mütəxəssis. Səlis və inamlı mətn düzgünlüyün sübutu deyil."
  ],
  [
   "9:16",
   "Mənbəyə sadiqlik (faithfulness, groundedness). Verilmiş mətn və ya mənbədən əsassız şəkildə kənara çıxılıbmı? Cavabdakı hər iddianı mənbədəki bir cümləyə bağlamaq mümkündürmü?"
  ]
 ],
 "9/3": [
  [
   "12:7",
   "Qərarların dəstəklənməsi (decision support) - Sİ məlumatı təhlil edir, nümunə tapır, proqnoz və ya tövsiyə verir; qərarı səlahiyyətli şəxs verir. Bu funksiyanı yerinə yetirən sistem qərar dəstək sistemi adlanır. Avtomatlaşdırılmış qərar (automated decision) - sistem inzibati nəticəni özü müəyyən edir: müavinət təyin olunur, borc hesablanır, ərizə rədd edilir."
  ],
  [
   "12:7",
   "Formal olaraq «dəstək» olan sistem praktikada qərara çevrilə bilər, əgər məmur tövsiyəni yoxlamadan təsdiqləyirsə. Ona görə sistemin necə adlandırıldığına deyil, faktiki iş prosesinə baxmaq lazımdır."
  ],
  [
   "12:4",
   "«son sözü insan deyir» ifadəsi yalnız insanın nəticəni həqiqətən yoxlamaq üçün məlumatı, vaxtı və səlahiyyəti olduqda məna daşıyır."
  ],
  [
   "12:14",
   "Uyğunluq barədə qərarı qanunla səlahiyyət verilmiş orqan verir."
  ],
  [
   "12:10",
   "İşarələnmiş hal saxtakarlığın sübutu deyil. Sistem şübhəli nümunəni işarələyə bilər; hüquqi nəticəni müəyyən etmir."
  ],
  [
   "12:10",
   "İnzibati prosedurun ümumi məntiqi belədir:\n• Sİ obyekti və ya uyğunsuzluğu aşkarlayır;\n• nəticə registrlə (bu halda kadastrla) müqayisə olunur;\n• hal yoxlama üçün işarələnir;\n• səlahiyyətli əməkdaş halı yoxlayır;\n• vətəndaş məlumatlandırılır və izah verə və ya məlumatı düzəldə bilir;\n• yalnız bundan sonra inzibati və ya vergi nəticəsi yaranır."
  ],
  [
   "12:9",
   "Üç halda isə yanıldıcı ola bilər:\n• keçmiş məlumat keçmiş siyasəti və keçmiş səhvləri əks etdirdikdə;\n• proqnoz konkret şəxsin «gələcək davranışı» haqqında hökmə çevrildikdə;\n• proqnoz yoxlanılmadan sanksiya üçün əsas götürüldükdə."
  ],
  [
   "12:11",
   "Sistemin «ağıllı» olub-olmamasından asılı olmayaraq, uyğunsuzluğu borca çevirən hər avtomatlaşdırma güclü insan yoxlaması və vətəndaşın etiraz imkanı tələb edir."
  ]
 ]
}
// Three questions for each lesson part: [question, [right, wrong, wrong, wrong], paragraph with the answer]
const partQuiz={
 "1.1": [
  [
   "AI, ML və DL arasında münasibət necədir?",
   [
    "DL ML-in, ML isə AI-nin tərkib hissəsidir",
    "AI ML-in, ML isə DL-in tərkib hissəsidir",
    "Üçü də eyni anlayışın sinonimləridir",
    "ML və DL AI-dən kənar sahələrdir"
   ],
   4
  ],
  [
   "Dərin öyrənmə nəyə əsaslanır?",
   [
    "Çoxqatlı neyron şəbəkələrə",
    "Əl ilə yazılmış qaydalara",
    "Elektron cədvəllərdəki düsturlara",
    "Ekspert sistemlərinə"
   ],
   3
  ],
  [
   "Elektron cədvəldə cəmin hesablanması niyə süni intellekt sayılmır?",
   [
    "Qeyri-müəyyənlik və qiymətləndirmə elementi yoxdur",
    "Neyron şəbəkə çox kiçikdir",
    "Nəticə həmişə səhv olur",
    "Rəqəmlərlə işləyən sistem AI ola bilməz"
   ],
   5
  ]
 ],
 "1.2": [
  [
   "Turinq «düşünmək» sözü üzrə mübahisə əvəzinə nə təklif etdi?",
   [
    "Müşahidə olunan davranışa əsaslanan sınaq",
    "Beynin quruluşunu təqlid edən maşın",
    "Şüuru ölçən cihaz",
    "Şahmat üzrə yarış"
   ],
   0
  ],
  [
   "Maşın nə vaxt sınağı keçmiş sayılır?",
   [
    "Qiymətləndirici onu insandan etibarlı ayıra bilmədikdə",
    "Bütün suallara faktiki düzgün cavab verdikdə",
    "İnsandan daha sürətli cavab verdikdə",
    "Şüurlu olduğunu sübut etdikdə"
   ],
   1
  ],
  [
   "Çin otağı arqumenti nəyi göstərir?",
   [
    "Simvolları qaydaya görə emal etmək onları anlamaq deyil",
    "Maşın çin dilini heç vaxt emal edə bilməz",
    "Qaydalar toplusu həmişə səhv cavab verir",
    "Sınağı keçən sistem mütləq anlayır"
   ],
   5
  ]
 ],
 "1.3": [
  [
   "Dartmut layihəsinin təklifi və özü hansı illərə aiddir?",
   [
    "Təklif 1955, layihə 1956",
    "Təklif 1956, layihə 1955",
    "Təklif 1950, layihə 1955",
    "Hər ikisi 1997"
   ],
   2
  ],
  [
   "«AI winter» nə deməkdir?",
   [
    "Elmi maraq və maliyyələşmənin xeyli azaldığı dövrlər",
    "Dartmut layihəsinin qış mərhələsi",
    "Süni intellektin ən sürətli yüksəlişi",
    "Serverlərin soyudulması üsulu"
   ],
   4
  ],
  [
   "Pilot mərhələnin uğuru nəyi bildirir?",
   [
    "Miqyaslandırmanın uğuruna zəmanət vermir",
    "Sistemin hər yerdə işləyəcəyini sübut edir",
    "Əlavə sınağın lazım olmadığını göstərir",
    "Maliyyələşmənin artacağını təmin edir"
   ],
   5
  ]
 ],
 "1.4": [
  [
   "Deep Blue hansı növ sistem idi?",
   [
    "Yalnız şahmat üçün ixtisaslaşmış kompleks",
    "İstənilən tapşırığı həll edən ümumi AI",
    "Mətn yaradan dil modeli",
    "Go oyunu üçün neyron şəbəkə"
   ],
   0
  ],
  [
   "Deep Blue əsasən nəyə söykənirdi?",
   [
    "Axtarış və heuristik qiymətləndirməyə",
    "Dərin öyrənməyə",
    "Diffuziya prosesinə",
    "Növbəti tokenin proqnozuna"
   ],
   2
  ],
  [
   "AlphaGo 2016-cı ildə kimi məğlub etdi?",
   [
    "Lee Sedolu",
    "Garry Kasparovu",
    "Claude Shannonu",
    "Alan Turinqi"
   ],
   5
  ]
 ],
 "2.1": [
  [
   "Agent nədir?",
   [
    "Mühiti sensorlarla qavrayan və ona təsir göstərən sistem",
    "Yalnız fiziki bədəni olan robot",
    "Məlumatı saxlayan baza",
    "Yalnız mətn yaradan model"
   ],
   0
  ],
  [
   "Tozsoran robotun icra vasitələri hansılardır?",
   [
    "Təkərlər və sorucu qurğu",
    "Toz detektoru və kamera",
    "Müşahidə və yaddaş",
    "Otaq və toz"
   ],
   3
  ],
  [
   "Agent funksiyası ilə agent proqramı necə fərqlənir?",
   [
    "Funksiya nə etdiyini, proqram bunu necə etdiyini göstərir",
    "Funksiya koddur, proqram riyazi təsvirdir",
    "Funksiya sensor, proqram icra vasitəsidir",
    "Aralarında heç bir fərq yoxdur"
   ],
   6
  ]
 ],
 "2.2": [
  [
   "PEAS-də P nəyi bildirir?",
   [
    "Fəaliyyət meyarını",
    "Planlaşdırmanı",
    "Proqnozu",
    "Parametrləri"
   ],
   1
  ],
  [
   "Cədvəli oxuyan, lakin rezervasiya yarada bilməyən sistemdə nə natamamdır?",
   [
    "İcra vasitələri",
    "Sensorlar",
    "Fəaliyyət meyarı",
    "Mühit"
   ],
   5
  ],
  [
   "Fəaliyyət meyarı nəyi ölçməlidir?",
   [
    "Mühitdəki nəticəni",
    "Agentin etdiyi hərəkətlərin sayını",
    "Göndərilmiş bildirişlərin sayını",
    "Agentin sürətini"
   ],
   3
  ]
 ],
 "2.3": [
  [
   "Rasional agent hansı hərəkəti seçir?",
   [
    "Meyarın gözlənilən qiymətini maksimuma çatdıranı",
    "Faktiki nəticənin ən yaxşı olacağına zəmanət verəni",
    "Ən tez icra olunanı",
    "Ən az məlumat tələb edəni"
   ],
   0
  ],
  [
   "Nəticə pis olubsa, qərar mütləq irrasional idimi?",
   [
    "Xeyr, qərar və nəticə ayrı qiymətləndirilir",
    "Bəli, pis nəticə pis qərar deməkdir",
    "Bəli, agent gələcəyi bilməli idi",
    "Xeyr, çünki rasional agentin nəticəsi pis olmur"
   ],
   5
  ],
  [
   "Mükəmməl agent niyə real şəraitdə əlçatan deyil?",
   [
    "Gələcəyin tam biliyini tələb edir",
    "Çox enerji sərf edir",
    "Sensorları ola bilməz",
    "Yalnız oyunlarda işləyir"
   ],
   3
  ]
 ],
 "2.4": [
  [
   "Ən sadə quruluşlu agent nəyə istinad edir?",
   [
    "Yalnız cari müşahidəyə",
    "Bütün keçmiş müşahidələrə",
    "Gələcəyin proqnozuna",
    "İnsanın hər addımdakı təsdiqinə"
   ],
   0
  ],
  [
   "Məqsədə əsaslanan agent əlavə olaraq hansı sualı verir?",
   [
    "«A hərəkətini etsəm, nə olacaq?»",
    "«Bu mesajı kim yazıb?»",
    "«Keçən dəfə nə vaxt işləmişəm?»",
    "«Neçə sensorum var?»"
   ],
   3
  ],
  [
   "Öyrənmə elementi nəyi dəyişdirir?",
   [
    "Qərar qaydasının özünü",
    "Yalnız cari qərarı",
    "Mühitin qanunlarını",
    "Sensorların sayını"
   ],
   5
  ]
 ],
 "3.1": [
  [
   "Hansı nümunə strukturlaşdırılmamış verilənlərdir?",
   [
    "Müraciətin mətni",
    "Müraciətin tarixi",
    "Şöbə kodu",
    "Müraciət kanalı"
   ],
   2
  ],
  [
   "Cədvəlin bir sətri nəyi təşkil edir?",
   [
    "Bir nümunəni",
    "Bir etiketi",
    "Bir modeli",
    "Bir parametri"
   ],
   3
  ],
  [
   "Verilənlərdə əks olunmayan məlumat model üçün nədir?",
   [
    "Mövcud deyil",
    "Avtomatik tapılır",
    "Təxmini olaraq məlumdur",
    "Etiketə çevrilir"
   ],
   1
  ]
 ],
 "3.2": [
  [
   "Öyrənmə alqoritminin nəticəsi nədir?",
   [
    "Suallara cavab verən başqa proqram, yəni model",
    "Suala verilən hazır cavab",
    "Təmizlənmiş cədvəl",
    "Etiketlərin siyahısı"
   ],
   0
  ],
  [
   "Modelin parametrlərini kim müəyyən edir?",
   [
    "Öyrənmə gedişində alqoritm",
    "Proqramçı əl ilə",
    "Müraciəti yazan vətəndaş",
    "Etiketləyən əməkdaş"
   ],
   4
  ],
  [
   "Eyni alqoritm başqa verilənlər üzərində öyrədilsə, nə alınır?",
   [
    "Başqa model",
    "Eyni model",
    "Başqa alqoritm",
    "Heç bir nəticə"
   ],
   1
  ]
 ],
 "3.3": [
  [
   "Eyni müraciətin üç dəfə göndərilməsi modelə necə təsir edir?",
   [
    "Model ona üçqat çəki verir",
    "Model onu avtomatik silir",
    "Heç bir təsiri olmur",
    "Modelin dəqiqliyini üç dəfə artırır"
   ],
   7
  ],
  [
   "Təmsilçilik nə tələb edir?",
   [
    "Öyrədici məlumat istismarda rastlanacaq hallara uyğun olsun",
    "Verilənlər yalnız bir rayondan toplansın",
    "Bütün etiketləri bir nəfər qoysun",
    "Verilənlər ən azı on illik olsun"
   ],
   4
  ],
  [
   "Etiketləyənlər uzlaşmadıqda nə yaranır?",
   [
    "Etiket küyü",
    "Dublikat",
    "Hiperparametr",
    "Köhnəlmə"
   ],
   8
  ]
 ],
 "3.4": [
  [
   "Nəzarətli öyrənmədə nəzarətçi funksiyasını nə yerinə yetirir?",
   [
    "Etiketlər sütunu",
    "Mükafat siqnalı",
    "Öyrənməni izləyən operator",
    "Klasterlərin sayı"
   ],
   2
  ],
  [
   "«Nəzarətsiz öyrənmə» termini nəyi bildirir?",
   [
    "Nümunələrin etiketi yoxdur",
    "İnsan prosesdə heç iştirak etmir",
    "Model verilənlərsiz öyrənir",
    "Nəticəni yoxlamaq olmaz"
   ],
   6
  ],
  [
   "Agentin ədədi mükafat siqnalları ilə öyrənməsi necə adlanır?",
   [
    "Möhkəmləndirici öyrənmə",
    "Nəzarətli öyrənmə",
    "Nəzarətsiz öyrənmə",
    "Klasterləşdirmə"
   ],
   7
  ]
 ],
 "4.1": [
  [
   "Müraciətin baxılma müddətini gün sayı ilə proqnozlaşdırmaq hansı tapşırıqdır?",
   [
    "Reqressiya",
    "Klassifikasiya",
    "Klasterləşdirmə",
    "Seqmentasiya"
   ],
   0
  ],
  [
   "Klasterləşdirmə klassifikasiyadan nə ilə fərqlənir?",
   [
    "Əvvəlcədən məlum etiketlər yoxdur",
    "Nəticəsi həmişə ədəddir",
    "Yalnız təsvirlərlə işləyir",
    "Daha çox etiket tələb edir"
   ],
   0
  ],
  [
   "Logistik funksiya istənilən ədədi hansı aralığa çevirir?",
   [
    "0 ilə 1 arasına",
    "−1 ilə 1 arasına",
    "1 ilə 100 arasına",
    "0 ilə 10 arasına"
   ],
   6
  ]
 ],
 "4.2": [
  [
   "Hiperparametrlər hansı verilənlər üzərində seçilir?",
   [
    "Validasiya",
    "Test",
    "Təlim",
    "İstismar"
   ],
   2
  ],
  [
   "Test verilənləri nə vaxt istifadə olunur?",
   [
    "Bir dəfə, ən sonda",
    "Hər epoxadan sonra",
    "Model variantlarını seçərkən",
    "Parametrləri yeniləyərkən"
   ],
   2
  ],
  [
   "Verilənlər beş hissəyə bölünübsə, model neçə dəfə öyrədilir?",
   [
    "Beş",
    "Bir",
    "Dörd",
    "On"
   ],
   5
  ]
 ],
 "4.3": [
  [
   "Həddən artıq uyğunlaşmanın əlaməti nədir?",
   [
    "Təlimdə xəta aşağı, validasiyada xeyli yüksəkdir",
    "Hər iki xəta yüksəkdir",
    "Hər iki xəta aşağı və yaxındır",
    "Təlimdə xəta yüksək, validasiyada aşağıdır"
   ],
   2
  ],
  [
   "Yetərsiz uyğunlaşmanın səbəbi nədir?",
   [
    "Model həddən artıq sadədir",
    "Model küyü də əzbərləyib",
    "Təlim verilənləri həddən çoxdur",
    "Test verilənləri tez açılıb"
   ],
   0
  ],
  [
   "Həddən artıq uyğunlaşmaya qarşı nə kömək edir?",
   [
    "Daha çox təlim verilənləri toplamaq",
    "Ağacın dərinliyini artırmaq",
    "Validasiyanı ləğv etmək",
    "Modeli mürəkkəbləşdirmək"
   ],
   4
  ]
 ],
 "4.4": [
  [
   "Müraciət təcilidir, model isə «təcili deyil» deyib. Bu hansı haldır?",
   [
    "Yalançı mənfi (FN)",
    "Yalançı müsbət (FP)",
    "Həqiqi müsbət (TP)",
    "Həqiqi mənfi (TN)"
   ],
   0
  ],
  [
   "Dəqiqliyin (precision) düsturu hansıdır?",
   [
    "TP / (TP + FP)",
    "TP / (TP + FN)",
    "(TP + TN) / cəmi",
    "TN / (TN + FP)"
   ],
   5
  ],
  [
   "Hər müraciətə «təcili deyil» deyən B modelinin əhatəliliyi neçədir?",
   [
    "0",
    "95 %",
    "50 %",
    "70 %"
   ],
   8
  ]
 ],
 "5.1": [
  [
   "Mənfi çəki nəyi bildirir?",
   [
    "Girişin artması nəticəni azaldır",
    "Girişin təsiri yoxdur",
    "Girişin artması nəticəni artırır",
    "Giriş səhv daxil edilib"
   ],
   2
  ],
  [
   "Bias parametri nədir?",
   [
    "Neyronun özünə aid sabit əlavə",
    "Hər nümunədə dəyişən giriş",
    "Girişlərin sayı",
    "Öyrənmə sürəti"
   ],
   5
  ],
  [
   "Çəkilər 1,2 və 0,8, bias −1,5-dir. Hər iki əlamət olduqda cəm neçədir?",
   [
    "0,5",
    "2,0",
    "−0,3",
    "3,5"
   ],
   6
  ]
 ],
 "5.2": [
  [
   "Aktivləşdirmə funksiyası hansı qiymətə tətbiq olunur?",
   [
    "Çəkili cəmlə bias-ın cəminə",
    "Yalnız birinci girişə",
    "İtki funksiyasının nəticəsinə",
    "Nümunələrin sayına"
   ],
   0
  ],
  [
   "Giriş layı nə edir?",
   [
    "Xüsusiyyətləri qəbul edib növbəti laya ötürür",
    "Yekun cavabı formalaşdırır",
    "Çəkiləri yeniləyir",
    "İtkini hesablayır"
   ],
   2
  ],
  [
   "Müraciət dörd şöbədən birinə yönləndirilirsə, çıxış layında neçə neyron olur?",
   [
    "Dörd",
    "Bir",
    "İki",
    "On"
   ],
   6
  ]
 ],
 "5.3": [
  [
   "İtki (loss) nəyi ölçür?",
   [
    "Proqnozla düzgün cavab arasındakı fərqi",
    "Şəbəkənin sürətini",
    "Layların sayını",
    "Parametrlərin sayını"
   ],
   1
  ],
  [
   "Parametrləri faktiki olaraq nə yeniləyir?",
   [
    "Qradiyent enməsi",
    "Xətanın geriyə yayılması",
    "İrəli keçid",
    "İtki funksiyası"
   ],
   7
  ],
  [
   "Öyrənmə sürəti nəyi müəyyən edir?",
   [
    "Yenilənmə addımının ölçüsünü",
    "Proqnozun dəqiqliyini",
    "Paketdəki nümunələrin sayını",
    "Gizli layların sayını"
   ],
   6
  ]
 ],
 "5.4": [
  [
   "Epoxa nədir?",
   [
    "Bütün təlim verilənlərinin şəbəkədən bir dəfə keçməsi",
    "Parametrlərin bir dəfə yenilənməsi",
    "Bir nümunənin emalı",
    "Modelin yekun sınağı"
   ],
   2
  ],
  [
   "10 000 nümunə, paket 100 nümunədirsə, bir epoxada neçə yenilənmə olur?",
   [
    "100",
    "1",
    "1000",
    "10 000"
   ],
   2
  ],
  [
   "«Son sözü insan deyir» nə vaxt məna daşıyır?",
   [
    "İnsanın yoxlamaq üçün məlumatı, vaxtı və səlahiyyəti olduqda",
    "Sistem «dəstək» adlandırıldıqda",
    "Məmur tövsiyəni dərhal təsdiqlədikdə",
    "Model neyron şəbəkə olduqda"
   ],
   6
  ]
 ],
 "6.1": [
  [
   "OCR nə edir?",
   [
    "Təsvirdəki mətni maşın oxuyan mətnə çevirir",
    "Mətnin mənasını təhlil edir",
    "Səsi mətnə çevirir",
    "Mətni başqa dilə tərcümə edir"
   ],
   1
  ],
  [
   "Sənəddən ad, tarix və nömrəni çıxarmaq hansının işidir?",
   [
    "NLP",
    "OCR",
    "ASR",
    "Skaner"
   ],
   2
  ],
  [
   "Birinci addımdakı tanıma səhvi nəyə səbəb olur?",
   [
    "Sonrakı addımlara keçib nəticəni təhrif edə bilər",
    "Həmişə avtomatik düzəlir",
    "Yalnız səs faylını dəyişir",
    "Sonrakı addımlara təsir etmir"
   ],
   5
  ]
 ],
 "6.2": [
  [
   "Müraciəti «vergi» və ya «kommunal xidmətlər» kateqoriyasına aid etmək nədir?",
   [
    "Mətn klassifikasiyası",
    "Məlumatın çıxarılması",
    "Maşın tərcüməsi",
    "Nitqin tanınması"
   ],
   0
  ],
  [
   "NER «Bakı şəhəri» ifadəsini necə işarələyər?",
   [
    "Yer",
    "Şəxs",
    "Tarix",
    "Məbləğ"
   ],
   3
  ],
  [
   "Müasir maşın tərcüməsi sistemləri nə üzərində öyrədilir?",
   [
    "Bir-birinin tərcüməsi olan mətn cütləri",
    "Yalnız lüğətdəki sözlər",
    "Səs yazıları",
    "Etiketlənmiş şəkillər"
   ],
   5
  ]
 ],
 "6.3": [
  [
   "Təsvirin klassifikasiyası nə verir?",
   [
    "Bütöv təsvir üçün bir kateqoriya",
    "Hər obyektin yerini",
    "Hər pikselin sinfini",
    "Təsvirdəki mətni"
   ],
   1
  ],
  [
   "Obyektin yeri adətən nə ilə göstərilir?",
   [
    "Məhdudlaşdırıcı çərçivə ilə",
    "Dəqiq konturla",
    "Token nömrəsi ilə",
    "Kateqoriyanın adı ilə"
   ],
   3
  ],
  [
   "Orqanın dəqiq sərhədi lazımdırsa, hansı üsul uyğundur?",
   [
    "Seqmentasiya",
    "Təsvirin klassifikasiyası",
    "OCR",
    "Obyektlərin aşkarlanması"
   ],
   5
  ]
 ],
 "6.4": [
  [
   "Sistemi multimodal edən nədir?",
   [
    "Birdən çox modalıqla işləmək imkanı",
    "Hər sorğuda bütün modalıqlardan istifadə",
    "Çox böyük mətn korpusu",
    "Bir neçə dildə cavab vermək"
   ],
   2
  ],
  [
   "Arayışın fotosu və yazılı sual verilibsə, cavab nədən yaranır?",
   [
    "İki modalığın birləşməsindən",
    "Yalnız fotodan",
    "Yalnız sualdan",
    "Modelin keçmiş söhbətindən"
   ],
   4
  ],
  [
   "Vətəndaşın hüququna təsir edən qərarda sistemin nəticəsi nədir?",
   [
    "Qərar üçün köməkçi məlumat",
    "Qərarın özü",
    "Hüquqi sənəd",
    "Mütəxəssis rəyinin əvəzi"
   ],
   7
  ]
 ],
 "7.1": [
  [
   "Generativ tapşırığın nəticəsi nədir?",
   [
    "Yeni məzmun",
    "Hazır kateqoriya",
    "Obyektin yeri",
    "Bazadan tapılmış köhnə cavab"
   ],
   5
  ],
  [
   "Rəsmi məktublarla öyrədilmiş model yeni məktubu necə yaradır?",
   [
    "Öyrəndiyi qanunauyğunluqlara uyğun yeni mətn qurur",
    "Məktublardan birini köçürür",
    "Bazadan hazır cavab gətirir",
    "Mənanı insan kimi dərk edib yazır"
   ],
   3
  ],
  [
   "Nəticənin yeni olması nəyi sübut edir?",
   [
    "Nə faktiki düzgünlüyü, nə də hüquqi orijinallığı",
    "Faktların yoxlandığını",
    "Modelin şüurlu olduğunu",
    "Müəlliflik hüququnun modeldə olduğunu"
   ],
   4
  ]
 ],
 "7.2": [
  [
   "Avtoreqressiv model nəticəni necə qurur?",
   [
    "Hissə-hissə, əvvəlki hissələrə əsaslanaraq",
    "Təsadüfi küyü təmizləyərək",
    "Bir dəfəyə bütöv şəkildə",
    "Bazadan hissələri seçərək"
   ],
   0
  ],
  [
   "Diffuziya modeli məzmun yaratmağa nədən başlayır?",
   [
    "Təsadüfi küydən",
    "İlk sözdən",
    "Hazır şəkildən",
    "Boş cədvəldən"
   ],
   2
  ],
  [
   "Hansı fikir düzgündür?",
   [
    "Generativ sistem diffuziya modelinə də əsaslana bilər",
    "Generativ AI və Transformer eyni anlayışdır",
    "Müasir LLM-lərin əksəriyyəti diffuziya modelidir",
    "Diffuziya ilə Transformer birləşə bilməz"
   ],
   5
  ]
 ],
 "7.3": [
  [
   "Təməl model nə üçün öyrədilir?",
   [
    "Ümumi qanunauyğunluqları mənimsəmək üçün",
    "Yalnız bir konkret tapşırıq üçün",
    "Yalnız tərcümə etmək üçün",
    "Sənədləri arxivləmək üçün"
   ],
   1
  ],
  [
   "Təməl modelin konkret tapşırığa uyğunlaşdırılması necə adlanır?",
   [
    "Adaptasiya",
    "Tokenləşdirmə",
    "Diffuziya",
    "İndeksləmə"
   ],
   4
  ],
  [
   "Transformer nədir?",
   [
    "Neyron şəbəkənin arxitekturası",
    "Yeni məzmun yaradan tapşırıq növü",
    "Dil məlumatları korpusu",
    "Etiketləmə üsulu"
   ],
   5
  ]
 ],
 "7.4": [
  [
   "Hallusinasiya nədir?",
   [
    "Dil baxımından inandırıcı, lakin faktiki səhv nəticə",
    "Modelin cavab verməkdən imtinası",
    "Gözə görünməyən işarə",
    "İnsan səsinin təqlidi"
   ],
   0
  ],
  [
   "Dipfeyk nədir?",
   [
    "Real insanın görüntü və ya səsini təqlid edən sintetik məzmun",
    "İstənilən süni yaradılmış mətn",
    "Köhnəlmiş sənəd versiyası",
    "Su nişanı olan şəkil"
   ],
   2
  ],
  [
   "Rəqəmsal su nişanı niyə tam həll deyil?",
   [
    "Mətn yenidən yazılanda aşkar edilməsi çətinləşir",
    "Məzmunu oxunmaz edir",
    "Yalnız kağız sənədlərdə işləyir",
    "Faktları səhv dəyişir"
   ],
   6
  ]
 ],
 "8.1": [
  [
   "Token nə ola bilər?",
   [
    "Söz, sözün hissəsi, durğu işarəsi və ya simvol",
    "Yalnız bütöv söz",
    "Yalnız tək hərf",
    "Yalnız bütöv cümlə"
   ],
   1
  ],
  [
   "Token ID-lərin ardıcıl olması nəyi göstərir?",
   [
    "Mənaca yaxınlıq barədə heç nəyi",
    "Sözlərin sinonim olduğunu",
    "Sözlərin eyni kökdən olduğunu",
    "Tokenlərin eyni cümlədə olduğunu"
   ],
   3
  ],
  [
   "Embedding nədir?",
   [
    "Tokenin öyrənilmiş ədədi təqdimatı",
    "Tokenin lüğətdəki sıra nömrəsi",
    "Mətni tokenlərə bölən proqram",
    "Sözün qrammatik kökü"
   ],
   4
  ]
 ],
 "8.2": [
  [
   "Attention nə edir?",
   [
    "Tokenlər arasındakı əlaqələrə müxtəlif çəkilər verir",
    "Mətni hərflərə bölür",
    "Sözləri insan kimi oxuyur",
    "Səhv cavabları silir"
   ],
   0
  ],
  [
   "Səbəbli self-attention-da token haradan məlumat ala bilər?",
   [
    "Özündən və əvvəlki tokenlərdən",
    "Yalnız sonrakı tokenlərdən",
    "Mətnin bütün tokenlərindən",
    "Yalnız birinci tokendən"
   ],
   2
  ],
  [
   "LLM cavabı necə yaradır?",
   [
    "Token-token",
    "Bir dəfəyə bütöv",
    "Sondan əvvələ doğru",
    "Hazır cümlələri birləşdirərək"
   ],
   6
  ]
 ],
 "8.3": [
  [
   "Kontekst pəncərəsi nə ilə ölçülür?",
   [
    "Tokenlərlə",
    "Sözlərlə",
    "Səhifələrlə",
    "Mesajların sayı ilə"
   ],
   0
  ],
  [
   "Uzun söhbətdə ilk mesajlar niyə «unudulur»?",
   [
    "Cari kontekst pəncərəsindən çıxır",
    "Modelin çəkiləri silinir",
    "İstifadəçi onları pozur",
    "Tokenizator dəyişir"
   ],
   1
  ],
  [
   "Vacib məlumat uzun kontekstin harasında olduqda nəticə zəifləyə bilər?",
   [
    "Ortasında",
    "Əvvəlində",
    "Sonunda",
    "Yeri heç vaxt təsir etmir"
   ],
   4
  ]
 ],
 "8.4": [
  [
   "İlkin təlimdə düzgün cavabı nə verir?",
   [
    "Mətnin özü: növbəti token artıq məlumdur",
    "İnsanın yazdığı etiketlər",
    "İstifadəçinin sorğuları",
    "Axtarış sistemi"
   ],
   2
  ],
  [
   "Əlavə təlim (fine-tuning) nə edir?",
   [
    "Öyrədilmiş modeli müəyyən tapşırığa yönəldir",
    "Modeli sıfırdan qurur",
    "Yalnız kontekstə mətn əlavə edir",
    "Cavabları tokenlərə bölür"
   ],
   4
  ],
  [
   "Adi inference zamanı sorğu modelin çəkilərinə necə təsir edir?",
   [
    "Onları dəyişmir",
    "Hər sorğuda yeniləyir",
    "Yalnız uzun söhbətdə dəyişir",
    "Onları sıfırlayır"
   ],
   6
  ]
 ],
 "9.1": [
  [
   "Hansı ifadə mövzu yox, məqsəddir?",
   [
    "«Müraciətə cavab layihəsi hazırla»",
    "«Qaz təchizatı haqqında»",
    "«Vətəndaş müraciətləri»",
    "«Kommunal xidmətlər barədə»"
   ],
   4
  ],
  [
   "Kontekst verilmədikdə model nə yaradır?",
   [
    "Ümumi, tipik cavab",
    "Daha dəqiq cavab",
    "Heç bir cavab",
    "Yalnız cədvəl"
   ],
   5
  ],
  [
   "Rolun faydalı forması nəyi müəyyən edir?",
   [
    "Perspektivi, auditoriyanı və meyarları",
    "Modelin prestijini",
    "Faktların doğruluğunu",
    "Modelin çəkilərini"
   ],
   8
  ]
 ],
 "9.2": [
  [
   "«Uzun yazma» məhdudiyyətini necə yaxşılaşdırmaq olar?",
   [
    "«Cavab layihəsi 120-150 söz olsun»",
    "«Heç vaxt uzun yazma»",
    "«Çox qısa və çox ətraflı yaz»",
    "«Normal uzunluqda yaz»"
   ],
   1
  ],
  [
   "Promptda «məlumat çatmırsa nə etməli» qaydası yoxdursa, nə baş verə bilər?",
   [
    "Model boşluğu yoxlanılmamış məlumatla doldurar",
    "Model həmişə işi dayandırar",
    "Model məlumatı reyestrdən alar",
    "Nəticə daha dəqiq olar"
   ],
   2
  ],
  [
   "Nəticə formatı nəyi müəyyən edir?",
   [
    "Cavabın strukturunu",
    "Faktların düzgünlüyünü",
    "Modelin rolunu",
    "Məlumatın mənbəyini"
   ],
   4
  ]
 ],
 "9.3": [
  [
   "Few-shot promptda nə verilir?",
   [
    "Təlimat və bir neçə nümunə",
    "Yalnız təlimat",
    "Təlimat və bir nümunə",
    "Yalnız yeni təlim verilənləri"
   ],
   0
  ],
  [
   "Few-shot nümunələri modelin çəkilərini dəyişirmi?",
   [
    "Xeyr, onlar yalnız cari kontekstdədir",
    "Bəli, həmişəlik",
    "Bəli, növbəti söhbətə qədər",
    "Yalnız nümunə pis olduqda"
   ],
   1
  ],
  [
   "Ardıcıl promptlarda (prompt chaining) aralıq nəticəni kim yoxlayır?",
   [
    "İnsan",
    "Tokenizator",
    "Vektor bazası",
    "Heç kim"
   ],
   5
  ]
 ],
 "9.4": [
  [
   "«Daha yaxşı yaz» niyə zəif dəqiqləşdirmədir?",
   [
    "Nəyin pis olduğunu göstərmir",
    "Çox uzundur",
    "Faktları silir",
    "Modelin çəkilərini korlayır"
   ],
   1
  ],
  [
   "Faktiki düzgünlük necə yoxlanılır?",
   [
    "Etibarlı mənbə ilə tutuşdurmaqla",
    "Mətnin səlisliyinə baxmaqla",
    "Promptu uzatmaqla",
    "Modeldən «əminsən?» soruşmaqla"
   ],
   3
  ],
  [
   "Cavab müraciətdəki səhv məlumatı olduğu kimi təkrarlayırsa, o necədir?",
   [
    "Mənbəyə sadiq, faktiki yanlış",
    "Mənbəyə qeyri-sadiq, faktiki doğru",
    "Həm sadiq, həm faktiki doğru",
    "Formatca yanlış, faktiki doğru"
   ],
   5
  ]
 ],
 "10.1": [
  [
   "Bilik bazası hansı suala cavab verir?",
   [
    "«Nə bilirik?»",
    "«Niyə belə nəticə?»",
    "«Bu faktlardan nə çıxır?»",
    "«İstifadəçi kimdir?»"
   ],
   1
  ],
  [
   "Qaydaları faktlara tətbiq edən hissə hansıdır?",
   [
    "Nəticəçıxarma mexanizmi",
    "İzah modulu",
    "İş yaddaşı",
    "İstifadəçi interfeysi"
   ],
   2
  ],
  [
   "«Bu müraciətdə kəsilmə 72 saat davam edib» harada saxlanılır?",
   [
    "İş yaddaşında",
    "Bilik bazasında",
    "İzah modulunda",
    "Nəticəçıxarma mexanizmində"
   ],
   1
  ]
 ],
 "10.2": [
  [
   "RAG-da «augment» mərhələsində nə olur?",
   [
    "Tapılmış fraqmentlər modelin kontekstinə əlavə olunur",
    "Sənədlər fraqmentlərə bölünür",
    "Modelin çəkiləri yenilənir",
    "Köhnə sənədlər silinir"
   ],
   1
  ],
  [
   "Fraqment çox kiçik olduqda hansı risk yaranır?",
   [
    "Ətraf kontekst itə bilər",
    "Aidiyyətsiz məlumat çoxalır",
    "Model yenidən öyrədilməlidir",
    "Axtarış mümkün olmur"
   ],
   5
  ],
  [
   "Bilik çoxlu sənədlərdə səpələnib və sual sərbəst dildədir. Nə uyğundur?",
   [
    "RAG",
    "Ekspert sistemi",
    "Elektron cədvəl",
    "Xətti reqressiya"
   ],
   6
  ]
 ],
 "10.3": [
  [
   "Semantik axtarış nə tapır?",
   [
    "Mənaca oxşar fraqmentləri",
    "Yalnız eyni sözləri olan sənədləri",
    "Ən yeni sənədləri",
    "Ən qısa fraqmentləri"
   ],
   0
  ],
  [
   "«Reqlamentin 4.2-ci maddəsi» sorğusu üçün hansı axtarış daha etibarlıdır?",
   [
    "Açar söz axtarışı",
    "Semantik axtarış",
    "Təsvir axtarışı",
    "Klasterləşdirmə"
   ],
   4
  ],
  [
   "Hibrid axtarış nədir?",
   [
    "Açar söz və semantik axtarışın birləşməsi",
    "İki vektor bazasının müqayisəsi",
    "İnsanla modelin birgə axtarışı",
    "Mətnlə şəklin birgə axtarışı"
   ],
   4
  ]
 ],
 "10.4": [
  [
   "Cavabda mənbəyə istinad olması nəyi sübut edir?",
   [
    "Cavabın doğru olduğunu sübut etmir",
    "Cavabın tam doğru olduğunu",
    "Sənədin qüvvədə olduğunu",
    "Modelin səhv etmədiyini"
   ],
   3
  ],
  [
   "Reqlament yenilənəndə yeni sənədi əlavə etməkdən başqa nə lazımdır?",
   [
    "Köhnə versiyanı istifadədən çıxarmaq",
    "Modeli sıfırdan öyrətmək",
    "Vektor bazasını ləğv etmək",
    "İstinadları silmək"
   ],
   5
  ],
  [
   "RAG hallusinasiyaya necə təsir edir?",
   [
    "Azalda bilər, lakin aradan qaldırmır",
    "Tamamilə aradan qaldırır",
    "Həmişə artırır",
    "Heç təsir edə bilməz"
   ],
   2
  ]
 ],
 "11.1": [
  [
   "Hər addım əvvəlcədən kodda yazılıbsa, sistem nədir?",
   [
    "İş axını",
    "Agent",
    "Ekspert",
    "Təməl model"
   ],
   1
  ],
  [
   "Deterministik iş axınının güclü tərəfi nədir?",
   [
    "Proqnozlaşdırıla bilir və auditi asandır",
    "Gözlənilməz hallara özü uyğunlaşır",
    "Növbəti addımı özü seçir",
    "Sərbəst dildə plan qurur"
   ],
   3
  ],
  [
   "Sistemin agent olub-olmadığını bilmək üçün nə soruşulur?",
   [
    "Növbəti addımı kim seçir və real əməliyyat icra olunurmu?",
    "Çat pəncərəsi varmı?",
    "Model neçə dildə danışır?",
    "Cavab nə qədər uzundur?"
   ],
   6
  ]
 ],
 "11.2": [
  [
   "Planlaşdırma nədir?",
   [
    "Lazım ola biləcək ara addımlara qərar vermək",
    "Alətin cavabını arxivə yazmaq",
    "Modelin çəkilərini yeniləmək",
    "İnsanın işi dayandırması"
   ],
   2
  ],
  [
   "Sabit planın zəif tərəfi nədir?",
   [
    "İlkin səhv bütün sonrakı addımlara keçir",
    "İnsanla razılaşdırmaq mümkün deyil",
    "Hər addımdan sonra dəyişir",
    "Addımları əvvəlcədən görünmür"
   ],
   3
  ],
  [
   "Agent sistemində yaddaş nədir?",
   [
    "Kontekstdə və ya xarici sistemdə saxlanan məlumat",
    "Modelin insan kimi xatırlaması",
    "Çəkilərin hər söhbətdə dəyişməsi",
    "Alətlərin siyahısı"
   ],
   5
  ]
 ],
 "11.3": [
  [
   "Model «görüş yaradıram» yazıbsa, bu nəyi göstərir?",
   [
    "Yalnız mətndir, əməliyyat olmaya bilər",
    "Görüş təqvimdə artıq var",
    "Alət uğurla işləyib",
    "İnsan təsdiq verib"
   ],
   0
  ],
  [
   "Lazımi məlumat çatmırsa, agent nə etməlidir?",
   [
    "Soruşmalı və ya dayanmalıdır",
    "Məlumatı təxmin etməlidir",
    "Eyni addımı təkrarlamalıdır",
    "İşi «hazır» elan etməlidir"
   ],
   2
  ],
  [
   "Hansı əməliyyat adətən əvvəlcədən insan təsdiqi tələb edir?",
   [
    "Rəsmi məktubun göndərilməsi",
    "Reyestrdən oxuma",
    "Axtarış",
    "Layihənin yaradılması"
   ],
   4
  ]
 ],
 "11.4": [
  [
   "Agentin yalnız təklif etdiyi, hər şeyi insanın icra etdiyi səviyyə hansıdır?",
   [
    "Səviyyə 0",
    "Səviyyə 1",
    "Səviyyə 2",
    "Səviyyə 3"
   ],
   0
  ],
  [
   "Səviyyə 2-də yüksək təsirli əməliyyatları kim təsdiqləyir?",
   [
    "İnsan",
    "Agent özü",
    "Başqa agent",
    "Heç kim"
   ],
   0
  ],
  [
   "Kompensasiyanın verilməsinə kim qərar verir?",
   [
    "Səlahiyyətli əməkdaş",
    "Agent",
    "RAG sistemi",
    "Abonent reyestri"
   ],
   4
  ]
 ],
 "12.1": [
  [
   "Onlayn ərizə forması və elektron imza süni intellektdirmi?",
   [
    "Xeyr, onlar rəqəmsal həllərdir",
    "Bəli, hər rəqəmsal həll AI-dir",
    "Yalnız elektron imza AI-dir",
    "Yalnız onlayn forma AI-dir"
   ],
   1
  ],
  [
   "Rəsmi sənədin məzmununa görə kim məsuliyyət daşıyır?",
   [
    "İmzalayan şəxs və qurum",
    "Süni intellekt sistemi",
    "Proqramın istehsalçısı",
    "Sənədi alan vətəndaş"
   ],
   7
  ],
  [
   "Vətəndaşa yönəlik assistent nə edə bilər?",
   [
    "İzah edə və müraciət layihəsi hazırlaya",
    "Müavinət barədə qərar verə",
    "Vergi borcu təyin edə",
    "Rəsmi sənədi imzalaya"
   ],
   5
  ]
 ],
 "12.2": [
  [
   "Qərar dəstəyində yekun qərarı kim verir?",
   [
    "Səlahiyyətli şəxs",
    "Sistem",
    "Model istehsalçısı",
    "Vətəndaş"
   ],
   0
  ],
  [
   "«Nə baş verə bilər?» sualına hansı analitika cavab verir?",
   [
    "Proqnozlaşdırıcı",
    "Təsviri",
    "Diaqnostik",
    "Preskriptiv"
   ],
   7
  ],
  [
   "«Dəstək» sistemi nə vaxt faktiki qərara çevrilə bilər?",
   [
    "Məmur tövsiyəni yoxlamadan təsdiqlədikdə",
    "Nəticə registrlə müqayisə olunduqda",
    "Vətəndaş izah verdikdə",
    "Əməkdaş halı yoxladıqda"
   ],
   2
  ]
 ],
 "12.3": [
  [
   "Azərbaycanın Sİ Strategiyası hansı illəri əhatə edir?",
   [
    "2025-2028",
    "2020-2025",
    "2023-2026",
    "2026-2030"
   ],
   0
  ],
  [
   "Rəqəmsal hökumət elektron hökumətdən nə ilə fərqlənir?",
   [
    "Prosesin özü yenidən qurulur",
    "Yalnız onlayn forma əlavə olunur",
    "İnternetdən istifadə edilmir",
    "Bütün qərarları AI verir"
   ],
   8
  ],
  [
   "Verilənlərin texniki əlçatan olması nə demək deyil?",
   [
    "Onları model üçün istifadəyə hüquqi əsas var",
    "Onları oxumaq mümkündür",
    "Onlar bazada saxlanılır",
    "Onların mənşəyi məlum ola bilər"
   ],
   12
  ]
 ],
 "12.4": [
  [
   "«10 000 sənəd avtomatik təsnif edilib» nədir?",
   [
    "Bilavasitə nəticə (output)",
    "Son nəticə (outcome)",
    "İctimai dəyər",
    "Niyyət"
   ],
   1
  ],
  [
   "Hansı nümunə son nəticədir (outcome)?",
   [
    "Emal müddəti iki gündən bir günə enib",
    "600 000 dəfə istifadə olunub",
    "10 000 sənəd təsnif edilib",
    "Yeni layihə elan edilib"
   ],
   1
  ],
  [
   "Pis qurulmuş prosesi AI ilə avtomatlaşdırmaq nə verir?",
   [
    "Səhvləri daha sürətli və geniş təkrarlaya bilər",
    "Prosesi avtomatik yaxşılaşdırır",
    "Səhvləri tamamilə silir",
    "Ölçməyə ehtiyacı aradan qaldırır"
   ],
   4
  ]
 ]
}

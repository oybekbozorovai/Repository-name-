# -*- coding: utf-8 -*-
# Kirish darsi 2: topishmoq yo'nalishi. Dvigatel: F:\YouTube Kursi darslari\Simulyatsiya oyinlar\_ish\engine.py
# Ishlatish (kompyuterda): python K2.py fetch -> python K2.py av 80 -> av*.mp4 ni hflip -> python K2.py preview -> python K2.py render
import os,sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from engine import *
X=1798113600  # ElevenLabs havolalari shu vaqtgacha yaroqli; eskirsa creative_get_generations bilan yangi imzo olinadi
ID={ # bo'lak: (session, generation, imzo)
'A':('5TThl700aJsMnXeQH1bP','Q2fWagDUiUQPfolWysxe','_LxKZ64N2KuslH1Xzq_sF17DCss='),
'B':('6NEXqDt1aECB3JywhfQe','FGZipFmYz4XTa44HojFy',''),
'C':('C6ukVrhQe4kD9hi49Ae8','jBamErV2Jw1zvsjudj4I','R5EltsMZbTynIkKNqBkd88ks01Q='),
'D':('6R8pUCTKE4LGWmZwPoTm','O5LqLztEWjqRASW3hBzi',''),
'E':('gQ26Rn5xU9Qq9BGcZspv','oIfPu9d7OiMEaj24EN0h','O6cpEA0Maisr6t4InZV28ketcB0='),
'F':('m7phtH7QiKZBpIR9AREe','7ml7NO262XaakhSJvczM',''),
'G':('dYEfuhmBvKdw1HWMc0a3','vKxRuVmVxHRdNTkh9KWb','BoRmkPpzKPlM5eN9YnXuQD70l5c='),
'H':('4fLqUBp37o2XYTGZcBue','MYxGFLqyhs1FLpSkKB2q',''),
'I':('qEtyZARV6EK1qWVVlGP7','JWXS3NuCjQGiHUOCQAxz',''),
'J':('4GBhKFwNJuxVmqCi7CWb','2vQHJGIflNKuYlzjwgtK','QDgPSs1lLdY5EDEM35STK-YXtSc='),
'K':('BkAQnWYJJ1fb1eHbpjNf','XMkEmuzRY2Meiukc3e4j',''),
'L':('pg88ccpdXAnpDdoObs8w','btJgtOvscPJZoedHB8lX','H5WZzVdSQp9AnZxJm0i9WnE05HA='),
'M':('4S43joGPWT27A1L3MDmC','hSpbXjfxXsLMEFhudcEI',''),
'N':('KNWDj6KRxmvHySioGauU','exzeYViBI1urfoSWpjR6','ARQy-Gfq53sObMF2OG_8bEpeDfo='),
'O':('qllG2XFvVEjAVyTF4zpA','s7Jpxt4UPfChPmCexveL',''),
'P':('4kHpo0LcjIJWUIzeK0nv','NEXB17o7Am6l3LeHuTsX','yi4ktd0A2TJ-plbZTQqPCsUQu58='),
'Q':('zH5QTnwvENXvnqOU8b2X','Qwp6oXchLLC50b58jaeW',''),
'R':('LfWykLmQ0maMWNtldj2j','UYEwT3kOumHseGWJ3WcC','oNxdjVx-Vg_zpzvdfbDadBT6_dY='),
}
AV={'A':'2a97e857e1d8b3bec01770908ac7dcc4','C':'1a4c4100c00bd42e32ccb6076e94450a','E':'fd5ccc5a9630b141785f8e0c2994b07b','G':'dac49ee2833c45f512551a0c48843d72','J':'f970e366e6bd97a2ebed9aa2711e8583','L':'b1c01adcabb2244474624ecc35198951','N':'c5d029563f6ef1cb2ee0ddd527ac7422','P':'060036c314ae018c5149de647b61a0b9','R':'be1945f7d9a916c8886bc14678066796'}
L=Lesson('K2','Kirish darsi 2 - Topishmoq yonalishi','doska',chip="TOPISHMOQ YO'NALISHI")
def S(kind,text,scenes,beats):
    k='ABCDEFGHIJKLMNOPQRST'[len(L.segs)]; L.seg(kind,text,el=ID[k]+(X,),av=AV.get(k),scenes=scenes,beats=beats)
S('av',"Assalomu alaykum. Bugun ikkinchi yo'nalishni birga ko'rib chiqamiz: topishmoq yo'nalishi. Bu qanaqa video? Ekranga savol chiqadi, vaqt sanaladi, keyin javob ko'rsatiladi. Tomoshabin o'zini sinaydi. Video o'zi yasaladi, siz uni yozib olasiz. Masalan, ekranda yuzta yigirma yetti raqami turibdi, ichida bitta yetmish ikki bor. Uni o'n soniyada topish kerak. Yoki ikkita rasm orasidagi farqni topish. Yoki tez hisoblash. Savollar ketma-ket keladi: oson, o'rta, qiyin. Bugun to'rt narsani ko'rib chiqamiz. Nega aynan topishmoq yo'nalishi. Bu videolarni qancha odam ko'radi. O'nta kanal: kim qachon boshlagan, qancha ko'rish olyapti. Va pul hisobi. Men faqat chiroyli tomonini ko'rsatmayman, borini boricha aytaman. Shunda qaror qilish sizga oson bo'ladi.",
 [('','full'),('Bu qanaqa video','split'),("Bugun to'rt",'full')],
 [T('Bugun ikkinchi','KIRISH DARSI',"Topishmoq yo'nalishi"),
  K('Bu qanaqa video',"Savol chiqadi, vaqt sanaladi,\njavob ko'rsatiladi",hi='Savol'),N("o'zini sinaydi","Tomoshabin o'zini sinaydi",ic='ok'),N('yuzta yigirma yetti',"100 ta 27 ichida bitta 72"),N("o'n soniyada","10 soniyada topish kerak"),N('farqni topish',"Farqni top, tez hisob"),N('ketma-ket',"Oson — o'rta — qiyin",ic='ok'),
  N('Nega aynan topishmoq',"1. Nega aynan topishmoq"),N('qancha odam',"2. Qancha odam ko'radi"),N("O'nta kanal","3. O'nta kanal"),N('Va pul hisobi',"4. Pul hisobi"),N('borini boricha',"Borini boricha aytaman",big=True)])
S('vis',"Nega aynan topishmoq yo'nalishi? Buning mantig'i bor. Birinchi sabab: tomoshabin o'zi ishtirok etadi. U shunchaki qarab o'tirmaydi, javob qidiradi. Topdimi, yo'qmi, bilgisi keladi. Keyingi savol qiyinroq bo'lishini ham biladi. Shuning uchun videoni oxirigacha ko'radi. Ikkinchi sabab: kommentariya o'zi yoziladi. Video oxirida nechta topdingiz deb so'raladi. Odam natijasini yozadi, boshqasi men ko'proq topdim deydi. Kommentariya ko'payadi. Yutub esa odamlar faol bo'lgan videoni ko'proq odamga ko'rsatishga harakat qiladi. Ya'ni bu videoning tarqalishiga yordam berishi mumkin.",
 [('','board'),('Ikkinchi sabab','board')],
 [T('Nega aynan','1-SABAB',"O'zi ishtirok etadi"),N("o'zi ishtirok","Tomoshabin o'zi ishtirok etadi",ic='1',big=True),N('javob qidiradi',"Qarab o'tirmaydi — javob qidiradi"),N('bilgisi keladi',"Topdimi, yo'qmi — bilgisi keladi"),N('qiyinroq',"Keyingi savol qiyinroq"),N('oxirigacha',"Videoni oxirigacha ko'radi",ic='ok'),
  T('Ikkinchi sabab','2-SABAB','Kommentariya'),N('nechta topdingiz',"«Nechta topdingiz?»",ic='2',big=True),N('natijasini yozadi',"Odam natijasini yozadi"),N("men ko'proq","«Men ko'proq topdim»"),N('faol bo',"YouTube faol videoni ko'proq ko'rsatadi"),N('yordam berishi',"Tarqalishga yordam berishi mumkin",ic='ok')])
S('av',"Uchinchi sabab: foydasi bor. Bu yo'nalish odamga zarar emas, foyda beradi. Bolalar raqam va harflarni taniydi, tez hisoblashni mashq qiladi. Kattalar diqqatini jamlaydi, ko'zini sinaydi. Ota-ona bunday videoni bolasiga bemalol qo'yib beradi. Oila bilan birga ko'rsa ham bo'ladi: kim birinchi topadi. To'rtinchi sabab: til deyarli kerak emas. Raqamni, harfni, shaklni butun dunyo tushunadi. Sizning tomoshabiningiz bitta davlat emas, hamma davlat.",
 [('','split'),("To'rtinchi sabab",'full')],
 [T('Uchinchi sabab','3-SABAB','Foydasi bor'),N('zarar emas',"Zarar emas — foyda beradi",ic='ok'),N('Bolalar raqam',"Bolalar: raqam, harf, tez hisob"),N('Kattalar',"Kattalar: diqqat va ko'z mashqi"),N('bemalol',"Ota-ona bemalol qo'yib beradi",ic='ok'),N('kim birinchi',"Oila bilan: kim birinchi topadi?"),
  T("To'rtinchi sabab",'4-SABAB','Til deyarli kerak emas'),N('butun dunyo tushunadi',"Raqam va shaklni butun dunyo tushunadi"),N('hamma davlat',"Tomoshabin — hamma davlat",big=True)])
S('vis',"Beshinchi sabab: video o'zi uzun chiqadi. O'ttiz oltita savol bo'lsa, video o'n besh daqiqa bo'ladi. Uzun video esa Shortsdan ancha ko'p to'laydi. Bu haqda pul hisobida aytaman. Oltinchi sabab: qilish oson. Oddiy telefon yetadi. Yuzingizni ko'rsatmaysiz, ovozingizni yozmaysiz. Videoda inglizcha boshlovchi ovozi tayyor turibdi. Qilish osonligini o'zingiz ham ko'ryapsiz. Keyingi darslarda men o'zim qilgan o'yinlarimda hammasini ko'rsatib beraman. Bitta narsani shu yerda aytib ketay. Oson narsani boshqalar ham qila oladi. Shuning uchun keyinroq biz har biringizga Klod sun'iy intellekti bilan o'zingizning topishmog'ingizni yasaymiz. Bu haqda keyingi darslarda gaplashamiz.",
 [('','board'),('Oltinchi sabab','board'),('Bitta narsani','board')],
 [T('Beshinchi sabab','5-SABAB',"Video o'zi uzun"),NUM("O'ttiz oltita",'36',"ta savol = 15 daqiqalik video"),N("ancha ko'p to'laydi","Uzun video Shorts'dan ancha ko'p to'laydi",ic='ok'),
  T('Oltinchi sabab','6-SABAB','Qilish oson'),N('Oddiy telefon',"Oddiy telefon yetadi",ic='ok',big=True),N('Yuzingizni',"Yuz ham, ovoz ham kerak emas",ic='ok'),N('inglizcha boshlovchi',"Inglizcha boshlovchi ovozi tayyor"),N("o'zim qilgan","Keyingi darslarda o'z o'yinlarimda ko'rsataman"),
  K('Oson narsani',"Oson narsani boshqalar ham\nqila oladi",hi='boshqalar'),N("Klod sun'iy","Claude bilan o'z topishmog'ingizni yasaymiz",ic='ok',big=True),N('keyingi darslarda gaplashamiz',"Bu haqda keyingi darslarda")])
S('av',"Endi eng qiziq savol: bunday videolarni o'zi kim ko'radi, qancha odam ko'radi? Men o'nta kanalni birma-bir ochib tekshirdim. Shu o'nta kanalning o'zi jami bir milliarddan ortiq ko'rish yig'gan. Bu faqat o'nta kanal. Yutubda bunday kanallar bundan ancha ko'p.",
 [('','full'),("Men o'nta",'split')],
 [N('kim ko',"Kim ko'radi? Qancha odam ko'radi?",ic='?',big=True),
  NUM("o'nta kanalni",'10',"ta kanalni birma-bir tekshirdim"),NUM('bir milliarddan','1 mlrd',"dan ortiq ko'rish — shu 10 ta kanalda"),N('ancha ko',"YouTube'da bunday kanallar bundan ancha ko'p")])
S('vis',"Eng kattasidan boshlaymiz. Kviz Blits. Ikki ming yigirma uchinchi yil fevralda ochilgan. Hozir ikki yarim million obunachi, bir ming ikki yuz o'n to'qqizta video, besh yuz sakson ikki million ko'rish. Har kuni bitta uzun video chiqaradi. Oxirgi yigirma sakkiz kunda yigirma to'rt million olti yuz ming ko'rish olgan. Oxirgi uch oyda o'sib boryapti: sentabrda o'n besh million, oktabrda yigirma million, noyabrda yigirma besh million.",
 [('','board','qb'),('Oxirgi yigirma','board')],
 [T('Eng kattasidan','ENG KATTASI','Quiz Blitz'),N('fevralda',"2023-yil fevralda ochilgan"),N('ikki yarim million',"2,5 mln obunachi"),N("o'n to'qqizta","1 219 ta video"),N('besh yuz sakson',"582 mln ko'rish",big=True),N('Har kuni bitta',"Har kuni bitta uzun video",ic='ok'),
  NUM("yigirma to'rt million",'24,6 mln',"ko'rish — oxirgi 28 kunda"),N('sentabrda',"Sentabr — 15 mln"),N('oktabrda',"Oktabr — 20 mln"),N('noyabrda',"Noyabr — 25 mln",big=True)])
S('av',"Bizga eng qizig'i shu: ularning shu oydagi ikkita videosi aynan biz ishlaydigan turda. Ortiqchasini top, raqam va harf videosi to'qqiz kunda ikki yuz yigirma yetti ming ko'rish olgan. Matematika videosi o'n ikki kunda bir million yuz ming olgan. Ya'ni bu tur hozir ham ko'rilyapti. Bitta e'tibor: bu kanal to'rt yilga yaqin ishlagan va mingdan ortiq video chiqargan. Biz ular bilan poyga qilmaymiz, ulardan o'rganamiz.",
 [('','split'),('Bitta e','full')],
 [T('Bizga eng','BIZNING TUR',"Shu oydagi 2 ta video"),N('Ortiqchasini top',"«Ortiqchasini top»: 9 kunda 227 ming"),N('Matematika videosi',"Matematika: 12 kunda 1,1 mln",big=True),N('hozir ham',"Bu tur hozir ham ko'rilyapti",ic='ok'),
  N("to'rt yilga","4 yilga yaqin ishlagan, 1 000 dan ortiq video"),N('ulardan',"Poyga qilmaymiz — ulardan o'rganamiz",ic='ok',big=True)])
S('vis',"Endi savol: katta kanalga yetib bo'lmaydi, kichik kanal nima qila oladi? Deyli Kviz. Ikki ming yigirma beshinchi yil martda ochilgan. Atigi yigirma ikki ming obunachi. Lekin oyiga taxminan uch million ko'rish oladi. Ular faqat bitta ish qiladi: ortiqchasini top. Har kuni bitta video. Hammasi bir xil uzunlikda: o'n to'rt daqiqa ellik uch soniya, o'ttiz oltita topishmoq. O'sishiga qarang: iyulda to'qqiz yuz ming, avgustda bir million, sentabrda bir million to'qqiz yuz ming, oktabrda uch million ikki yuz ming, noyabrda uch million.",
 [('','board'),('Deyli Kviz','board','dq'),("O'sishiga",'board')],
 [K('Endi savol',"Kichik kanal nima qila oladi?",hi='Kichik'),
  T('Deyli Kviz','KICHIK KANAL','Daily Quiz'),N('martda ochilgan',"2025-yil martda ochilgan"),N('yigirma ikki ming',"Atigi 22 ming obunachi"),N('uch million ko',"Oyiga taxminan 3 mln ko'rish",big=True),N('faqat bitta ish',"Faqat bitta ish: «ortiqchasini top»"),N("o'n to'rt daqiqa","Har video: 14:53, 36 ta topishmoq"),
  T("O'sishiga","O'SISH",'Daily Quiz'),N('iyulda',"Iyul — 0,9 mln"),N('avgustda',"Avgust — 1 mln"),N('sentabrda',"Sentabr — 1,9 mln"),N('oktabrda',"Oktabr — 3,2 mln",big=True),N('noyabrda',"Noyabr — 3 mln")])
S('vis',"Ikkinchisi: Kviz Netvork. O'ttiz bir ming obunachi, oyiga taxminan bir yarim million ko'rish. Har kuni bitta video, hammasi o'n yetti daqiqa o'n olti soniya. Bitta videosi ikki oy ichida bir million ikki yuz ming olgan. Demak yigirma-o'ttiz ming obunachisi bor kichik kanal ham oyiga millionlab ko'rish olishi mumkin.",
 [('','board','qn')],
 [T('Ikkinchisi','KICHIK KANAL','Quiz Network'),N("O'ttiz bir ming","31 ming obunachi"),N('bir yarim million',"Oyiga taxminan 1,5 mln ko'rish",big=True),N("o'n yetti daqiqa","Har kuni bitta video: 17:16"),N('ikki oy ichida',"Bitta videosi 2 oyda 1,2 mln"),
  K('Demak',"Kichik kanal ham oyiga\nmillionlab ko'rish olishi mumkin",hi='millionlab')])
S('av',"Bu ikki kanal nima qilyapti? Format bitta, lekin mavzu har safar boshqa: raqamlar, mevalar, sabzavotlar, qish, bayram. Muqovada har safar boshqa savol turadi.",
 [('','full')],
 [N('Format bitta',"Format bitta — mavzu har safar boshqa",big=True),N('raqamlar, mevalar',"Raqamlar, mevalar, sabzavotlar, qish, bayram"),N('Muqovada',"Muqovada har safar boshqa savol")])
S('vis',"Endi aniq gap, uni ham ko'rsatishim kerak. Kviz King. Xuddi shu format. U ham har kuni video chiqaradi. Obunachisi ham deyarli bir xil: yigirma to'rt ming. Lekin oxirgi yigirma sakkiz kunda bor-yo'g'i to'qson to'rt ming ko'rish olgan. Deyli Kvizdan o'ttiz baravar kam. Bir yil oldin bu kanalning bitta videosi bir million uch yuz ming olgan edi, keyin sekinlashgan. Nega? Aniq sababini hech kim bilmaydi. Lekin ko'zga tashlanadigan farq bor: ularning sarlavhasi va muqovasi har kuni deyarli bir xil. O'sayotgan ikki kanal esa mavzuni almashtirib turadi. Yana bir misol. Kviz Kingdom: sakkiz yuz ellik sakkiz ming obunachi. Lekin yangi videolari besh yuztadan yetti minggacha ko'rish olyapti. Ya'ni obunachi soni katta bo'lishi videolar ko'rilishini anglatmaydi.",
 [('','board'),('Kviz King.','board','qk'),('Nega?','board'),('Yana bir misol','board')],
 [K('Endi aniq',"Aniq gap: hammada bir xil chiqmaydi",hi='Aniq'),
  T('Kviz King.','ANIQ GAP','Quiz King'),N('Xuddi shu format',"Xuddi shu format, har kuni video"),N("yigirma to'rt ming","24 ming obunachi"),N("to'qson to'rt ming","28 kunda bor-yo'g'i 94 ming ko'rish",ic='x',big=True),N("o'ttiz baravar","Daily Quiz'dan 30 baravar kam"),N('sekinlashgan',"Bir yil oldin 1,3 mln olgan, keyin sekinlashgan"),
  T('Nega?','NEGA?','Farq nimada'),N('hech kim bilmaydi',"Aniq sababini hech kim bilmaydi"),N('deyarli bir xil.',"Sarlavha va muqova har kuni deyarli bir xil",ic='x'),N('almashtirib turadi',"O'sayotganlar mavzuni almashtirib turadi",ic='ok'),
  T('Yana bir misol','YANA MISOL','Quiz Kingdom'),N('sakkiz yuz ellik',"858 ming obunachi"),N('besh yuztadan',"Yangi videolari: 500 — 7 ming ko'rish",ic='x'),N('anglatmaydi',"Obunachi ko'p — ko'rish ko'p degani emas",big=True)])
S('av',"Xulosa oddiy: har video rekomendatsiyaga chiqmaydi, bu hammada shunday. Bir xil ish qilgan ikki kanal ikki xil natija olishi mumkin. Muhimi bir joyda turib qolmaslik: qaysi video yaxshi chiqqanini kuzatasiz va har videoni oldingisidan biroz boshqacha qilasiz.",
 [('','split')],
 [N('har video rek',"Har video rekomendatsiyaga chiqmaydi"),N('ikki xil natija',"Bir xil ish — ikki xil natija bo'lishi mumkin"),N('turib qolmaslik',"Muhimi — bir joyda turib qolmaslik",ic='ok',big=True),N('biroz boshqacha',"Har videoni oldingisidan biroz boshqacha qiling")])
S('vis',"Endi pul haqida. Avval bitta so'zni eslatib o'taman: ar-pi-em. Bu Yutub sizga har ming ko'rish uchun o'rtacha qancha to'lashi. Bu yo'nalishda ham ikki xil video bor va ular ikki xil to'laydi. Birinchisi Shorts, bir daqiqagacha bo'lgan video. Tez tarqaladi, lekin to'lovi kichik: ming ko'rishga taxminan ikki sentdan besh sentgacha. Bir million ko'rish yigirma dollardan ellik dollargacha degani. Ikkinchisi uzun video. Bu yo'nalishda uzun videoda ming ko'rishga o'rtacha o'ttiz sentdan ikki dollargacha chiqadi. Bir million ko'rish uch yuz dollardan ikki ming dollargacha degani.",
 [('','board'),('Birinchisi Shorts','board'),('Ikkinchisi uzun','board')],
 [T('Endi pul','PUL HISOBI','RPM'),K('ar-pi-em',"RPM",hi='RPM'),N('har ming',"YouTube har 1 000 ko'rishga o'rtacha qancha to'laydi",big=True),N('ikki xil video',"Ikki xil video — ikki xil to'lov"),
  T('Birinchisi Shorts','1-TUR','Shorts'),N('Tez tarqaladi',"Tez tarqaladi",ic='ok'),N('ikki sentdan',"1 000 ko'rishga: 2–5 sent",ic='x'),N('yigirma dollardan',"1 million ko'rish = 20–50 dollar",big=True),
  T('Ikkinchisi uzun','2-TUR','Uzun video'),N("o'ttiz sentdan","1 000 ko'rishga: 30 sent — 2 dollar",ic='ok'),N('uch yuz dollardan',"1 million ko'rish = 300 — 2 000 dollar",big=True)])
S('av',"Nega oraliq bunchalik keng? Chunki tomoshabin qaysi davlatdan ekaniga bog'liq. Amerika va Yevropadan ko'rsa ko'proq, boshqa davlatlardan ko'rsa kamroq to'lanadi. Topishmoq yo'nalishining kuchli tomoni shu yerda: videolar o'zi uzun chiqadi. Biz ko'rgan kichik kanallarning hammasi o'n besh, o'n yetti daqiqalik video chiqaradi. Endi bir misolda hisoblaymiz. Deyli Kviz oyiga taxminan uch million ko'rish oladi, hammasi uzun video. Shu hisobda bu taxminan to'qqiz yuz dollardan olti ming dollargacha chiqadi. Statistika saytlari bundan ko'proq baholaydi, lekin men ehtiyotkor hisobni olaman. Bu mening hisobim, kanal egasining haqiqiy daromadi emas, uni faqat o'zi biladi. Bu raqamlarni maqsad sifatida oling, va'da sifatida emas. Kanal avval daromadga ulanishi kerak, bunga vaqt ketadi.",
 [('','split'),('Topishmoq yo','full'),('Endi bir misolda','split'),('Bu raqamlarni','full')],
 [N('Nega oraliq',"Nega oraliq bunchalik keng?",ic='?',big=True),N('qaysi davlatdan',"Tomoshabin qaysi davlatdan — shunga bog'liq"),N('Amerika va',"Amerika, Yevropa — ko'proq",ic='ok'),
  N("o'zi uzun chiqadi","Kuchli tomoni: videolar o'zi uzun chiqadi",big=True),N("o'n besh, o'n yetti","Kichik kanallar: 15–17 daqiqalik video"),
  T('Endi bir misolda','MISOL','Daily Quiz'),N('uch million',"Oyiga taxminan 3 mln ko'rish, hammasi uzun video"),N("to'qqiz yuz dollardan","Taxminan 900 — 6 000 dollar",big=True),N('ehtiyotkor',"Men ehtiyotkor hisobni olaman"),N('mening hisobim',"Bu mening hisobim, haqiqiy daromad emas"),
  N('maqsad sifatida',"Maqsad sifatida oling, va'da sifatida emas",big=True),N('vaqt ketadi',"Daromadga ulanishga vaqt ketadi")])
S('vis',"Bu kanallardan uchta narsani o'rgandik. Video qilishdan oldin shularni yodda tuting. Birinchi: bitta format tanlang, lekin mavzuni har safar almashtiring. Bugun raqamlar, ertaga mevalar, keyin mavsumga mos mavzu. Ikkinchi: sarlavhada aniq son va daraja bo'lsin. Masalan: o'ttiz oltita topishmoq: oson, o'rta, qiyin. Buni men sizga tushunishingiz uchun hozir o'zbek tilida aytyapman. Aslida video nomlari ingliz tilida yoziladi. Video nomlarini qanday yozish bo'yicha keyingi darslarda, video yuklashni o'rgatganimda aytib o'taman. Uchinchi: har video boshqacha bo'lsin. Yutub bir xil videolarni yoqtirmaydi. Savollar ham, ranglar ham, muqova ham har safar boshqa bo'lsin. Birovning multfilm qahramoni, qo'shig'i yoki logotipini ham ishlatmaymiz.",
 [('','board'),('Ikkinchi: sarlavhada','board'),('Uchinchi: har','board')],
 [T('Bu kanallardan','1-QOIDA','Mavzuni almashtiring'),N('Birinchi: bitta',"Format bitta — mavzu har safar boshqa",ic='1',big=True),N('Bugun raqamlar',"Bugun raqamlar, ertaga mevalar, keyin mavsum"),
  T('Ikkinchi: sarlavhada','2-QOIDA','Sarlavha'),N('aniq son',"Sarlavhada aniq son va daraja",ic='2',big=True),N("o'ttiz oltita topishmoq","«36 ta topishmoq: oson, o'rta, qiyin»"),N('ingliz tilida yoziladi',"Video nomlari ingliz tilida yoziladi"),N('video yuklashni',"Buni video yuklash darsida o'rgataman"),
  T('Uchinchi: har','3-QOIDA','Takrorlamang'),N('boshqacha',"Har video boshqacha bo'lsin",ic='3',big=True),N('Savollar ham',"Savol, rang, muqova — har safar boshqa",ic='ok'),N('logotipini',"Birovning qahramoni, qo'shig'i, logotipi — yo'q",ic='x')])
S('av',"Endi ochiq gaplashaylik. Bu gapni ko'p aytganman, yana aytaman. Biz bitta qayiqdamiz. Qayiqning ikkita eshkagi bor. Birinchi eshkak: ishonch. Bu yo'nalish ishlaydi, raqamlarni o'zingiz ko'rdingiz. Kichik kanallar ham oyiga millionlab ko'rish olyapti. Ikkinchi eshkak: sabr. Hech narsa oldindan kafolatlanmagan. Yo'lda nimadir bo'lishi mumkin: video kutgandek ko'rilmasligi, kanal daromadga darrov ulanmasligi, Yutub qoidasi o'zgarishi mumkin. Bu qo'rqish uchun emas, tayyor turish uchun aytilyapti.",
 [('','full'),('Birinchi eshkak','split'),('Ikkinchi eshkak','full')],
 [N('bitta qayiqdamiz',"Biz bitta qayiqdamiz",big=True),N('ikkita eshkagi',"Qayiqning ikkita eshkagi bor"),
  T('Birinchi eshkak','1-ESHKAK','Ishonch'),N("yo'nalish ishlaydi","Bu yo'nalish ishlaydi — raqamlarni ko'rdingiz",ic='ok'),N('Kichik kanallar',"Kichik kanallar ham millionlab ko'rish olyapti",ic='ok'),
  T('Ikkinchi eshkak','2-ESHKAK','Sabr'),N('kafolatlanmagan',"Hech narsa oldindan kafolatlanmagan"),N('tayyor turish',"Qo'rqish uchun emas — tayyor turish uchun",big=True)])
S('vis',"Shuning uchun bitta videoga ham, bitta kanalga ham tayanib qolmang. Bittasi ketmasa, ikkinchisini sinaysiz. Yonida ustoz bo'lsa, bu yo'l ancha oson o'tadi. Kanal yurdimi yoki yo'qmi, buni qachon aniqlaymiz, ikkinchi kanalni qachon ochish kerak: bular haqida sizga sovg'a sifatida berilgan Yutub Strategiya kursimda to'liq tushuntirib berganman. Ko'rmaganlar bo'lsa, vaqt topib albatta ko'rib chiqing. U Menta platformasida, Sovg'a kurslar bo'limida turibdi. Agar ichingizda menda natija bo'larmikan degan savol bo'lsa, natijalar nuqta uz saytiga kiring va shogirdlarimiz natijalarini ko'ring. Ular ham noldan boshlagan. Ular ham boshida ishonmagan.",
 [('','board'),('Kanal yurdimi','board'),('Agar ichingizda','board','nat')],
 [K('bitta videoga',"Bitta kanalga\ntayanib qolmang",hi='tayanib'),N('ikkinchisini sinaysiz',"Bittasi ketmasa — ikkinchisini sinaysiz",ic='ok'),N('ustoz',"Ustoz bilan yo'l ancha oson o'tadi",ic='ok'),
  T('Kanal yurdimi',"SOVG'A KURS",'YouTube Strategiya'),N('qachon aniqlaymiz',"Kanal yurdimi — qachon aniqlaymiz?",ic='?'),N('ikkinchi kanalni',"Ikkinchi kanalni qachon ochish kerak?",ic='?'),N('albatta',"Ko'rmagan bo'lsangiz — albatta ko'ring",ic='ok'),N('Menta platformasida',"Menta — «Sovg'a kurslar» bo'limi"),
  T('Agar ichingizda','NATIJALAR','natijalar.uz'),N('menda natija',"«Menda natija bo'larmikan?»",ic='?'),N('shogirdlarimiz',"Shogirdlar natijalarini ko'ring",ic='ok'),N('noldan boshlagan',"Ular ham noldan boshlagan"),N('ishonmagan',"Ular ham boshida ishonmagan")])
S('av',"Xulosa qilamiz. Topishmoq yo'nalishidagi videolar dunyo bo'ylab ko'riladi: o'nta kanalning o'zi bir milliarddan ortiq ko'rish yig'gan. Video o'zi uzun chiqadi. Boshlash uchun telefon yetadi. Lekin bitta savol ochiq qoldi: birinchi videoni qanday olasiz? Qaysi topishmoqni tanlaysiz, Shorts qilasizmi yoki uzun video? Buni siz yo'nalishlarni ko'rib chiqib o'zingiz tanlaysiz. Keyingi darsda men o'zim noldan ishlab chiqqan o'yinlarimda qanday video qilishni ko'rsataman. Dars oxirida sizda bitta tayyor Shorts va bitta tayyor uzun video bo'ladi. Keyingi darsda ko'rishguncha.",
 [('','full'),('Lekin bitta savol','split'),('Keyingi darsda men','full')],
 [N('dunyo bo',"Topishmoq videolari dunyo bo'ylab ko'riladi",ic='ok'),N("o'zi uzun","Video o'zi uzun chiqadi",ic='ok'),N('telefon yetadi',"Boshlash uchun telefon yetadi",ic='ok'),
  N('birinchi videoni',"Birinchi videoni qanday olasiz?",ic='?',big=True),N('Qaysi topishmoqni',"Qaysi topishmoq? Shorts yoki uzun video?"),N("o'zingiz tanlaysiz","Buni o'zingiz tanlaysiz"),
  NX('Keyingi darsda men',"O'z o'yinlarimda video qilishni ko'rsataman","Bitta tayyor Shorts va bitta tayyor uzun video")])
L.music(('A','x'),('H','x'),('N','x'))
run(L)

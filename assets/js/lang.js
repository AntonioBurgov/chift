/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:chift', ANCHORS = [["header .bagb", "before"]], NAME = 'чифт', AT = [];
const D = {
"Основно меню":"Main menu",
"Към съдържанието":"Skip to content",
"Доставка и връщане":"Delivery and returns",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Поръчка":"Order",
"Телефон":"Phone",
"До офис на куриер":"To a courier office",
"До адрес":"To an address",
"Твоята поръчка":"Your order",
"Поръчай":"Place order",
"Напиши улица и номер.":"Enter a street and number.",
"Номер":"Number",
"Още е празна.":"Still empty.",
"Доставката е безплатна.":"Delivery is free.",
"Лични данни":"Personal details",
"Избери номер":"Choose a size",
"Град":"Town",
"Торба":"Bag",
"Затвори торбата":"Close the bag",
"Неделя":"Sunday",
"Безплатно":"Free",
"Бутилково зелено":"Bottle green",
"Тъмен шоколад":"Dark chocolate",
"Черно":"Black",
"Име":"Name",
"Торбата е празна.":"Your bag is empty.",
"Тютюн":"Tobacco",
"Бяло":"White",
"Пясък":"Sand",
"Торба, {}":"Bag, {}",
"Още {} до безплатна доставка.":"{} more for free delivery.",
"Напиши града.":"Enter the town.",
"Напиши кой офис.":"Enter the office.",
"Офис на куриер":"Courier office",
"Улица и номер":"Street and number",
"{} от {}":"{} of {}",
"Двайсет чифта маратонки на една стена, на ул. „Шишман“ в София. Избираш номер, ние ги пазим 24 часа.":"Twenty pairs of sneakers on one wall, on Shishman Street in Sofia. You pick a size, we keep them for 24 hours.",
"Чифт, магазин за маратонки в София":"Chift, sneaker store in Sofia",
"Чифт, начало":"Chift, home",
"Витрината":"The shop window",
"Стената с десет чифта":"The wall with ten pairs",
"Мъгла, 129 €, виж отблизо":"Mist, €129, look closer",
"Диагонал, 169 €, виж отблизо":"Diagonal, €169, look closer",
"Корт, 119 €, виж отблизо":"Court, €119, look closer",
"Керемида, 135 €, виж отблизо":"Brick, €135, look closer",
"Рила, 159 €, виж отблизо":"Rila, €159, look closer",
"Такси, 89 €, виж отблизо":"Taxi, €89, look closer",
"Трибуна, 115 €, виж отблизо":"Terrace, €115, look closer",
"Тебешир, 99 €, виж отблизо":"Chalk, €99, look closer",
"Хижа, 165 €, виж отблизо":"Hut, €165, look closer",
"Салон, 125 €, виж отблизо":"Hall, €125, look closer",
"Обратно към стената":"Back to the wall",
"Мъгла, сребристо сиво":"Mist, silver grey",
"Диагонал, мръсно бяло и бордо":"Diagonal, off-white and burgundy",
"Корт, тъмносиньо и екрю":"Court, navy and ecru",
"Керемида, керемидено":"Brick, brick red",
"Рила, черно":"Rila, black",
"Такси, жълто и черно":"Taxi, yellow and black",
"Трибуна, бяло и зелено":"Terrace, white and green",
"Тебешир, бяло":"Chalk, white",
"Хижа, синьо и бежово":"Hut, blue and beige",
"Салон, крем и зелено":"Hall, cream and green",
"Скреж, ледено сиво":"Frost, ice grey",
"Втора кожа, пясък":"Second Skin, sand",
"Пътека, горско зелено":"Trail, forest green",
"Коняк, коняк":"Cognac, cognac",
"Червена стрела, червено":"Red Arrow, red",
"Кадифе, тъмен шоколад":"Cord, dark chocolate",
"Платно, черно":"Canvas, black",
"Рампа, тютюн":"Ramp, tobacco",
"Физкултура, бутилково зелено":"Gym Class, bottle green",
"Юрган, светлосиво":"Quilt, light grey",
"Карта: ул. „Шишман“, София":"Map: Shishman Street, Sofia",
"Всички чифтове":"All pairs",
"Магазинът":"The store",
"Мъгла":"Mist",
"Диагонал":"Diagonal",
"Корт":"Court",
"Керемида":"Brick",
"Рила":"Rila",
"Такси":"Taxi",
"Трибуна":"Terrace",
"Тебешир":"Chalk",
"Хижа":"Hut",
"Салон":"Hall",
"Двайсет чифта. Избери един.":"Twenty pairs. Choose one.",
"Магазин за маратонки на ул. „Шишман“ в София.":"A sneaker store on Shishman Street in Sofia.",
"Виж всички чифтове":"See all pairs",
"Светваме.":"Lights on.",
"Заповядай.":"Come in.",
"Всеки със своя светлина.":"Each in its own light.",
"24 см":"24 cm",
"24,5 см":"24.5 cm",
"25 см":"25 cm",
"26 см":"26 cm",
"26,5 см":"26.5 cm",
"27,5 см":"27.5 cm",
"28 см":"28 cm",
"29 см":"29 cm",
"Всичко за модела":"All about this model",
"Предишен":"Previous",
"Следващ":"Next",
"На ред":"In rows",
"Всеки чифт на своя линия":"Every pair on its own line",
"Скреж":"Frost",
"Втора кожа":"Second Skin",
"Пътека":"Trail",
"Коняк":"Cognac",
"Червена стрела":"Red Arrow",
"Кадифе":"Cord",
"Платно":"Canvas",
"Рампа":"Ramp",
"Физкултура":"Gym Class",
"Юрган":"Quilt",
"ул. „Шишман“, София":"Shishman Street, Sofia",
"Понеделник до събота":"Monday to Saturday",
"Измислен магазин. Демо сайт на Elunex.":"A made-up store. Demo site by Elunex.",
"Виж чифтовете":"See the pairs",
"Червена стрела, 95 €. Маратонка за бягане от времето, когато се бягаше по шосето.":"Red Arrow, €95. A running shoe from the days when people ran on the road.",
"Червена стрела, червено | Чифт":"Red Arrow, red | Chift",
"Червена стрела, червено, отстрани":"Red Arrow, red, side view",
"41, няма го":"41, sold out",
"Червено":"Red",
"Маратонка за бягане от времето, когато се бягаше по шосето.":"A running shoe from the days when people ran on the road.",
"Можеш и да ги пробваш: пазим ги 24 часа в магазина.":"You can try them on too: we keep them for 24 hours in the store.",
"Кройка":"Cut",
"Ниски":"Low",
"Горна част":"Upper",
"Найлон, мрежа и велур":"Nylon, mesh and suede",
"Подметка":"Sole",
"Пяна, бяла":"Foam, white",
"Диагонал, 169 €. Една лента минава от глезена до подметката и друга украса няма.":"Diagonal, €169. One stripe runs from the ankle to the sole, and there’s no other decoration.",
"Диагонал, мръсно бяло и бордо | Чифт":"Diagonal, off-white and burgundy | Chift",
"Диагонал, мръсно бяло и бордо, отстрани":"Diagonal, off-white and burgundy, side view",
"39, няма го":"39, sold out",
"45, няма го":"45, sold out",
"Мръсно бяло и бордо":"Off-white and burgundy",
"Една лента минава от глезена до подметката и друга украса няма.":"One stripe runs from the ankle to the sole, and there’s no other decoration.",
"Високи":"High",
"Зърнеста кожа и велур":"Grained leather and suede",
"Гума, бордо":"Rubber, burgundy",
"Доставка, замяна, номера в сантиметри и лични данни.":"Delivery, exchanges, sizes in centimetres and personal details.",
"Доставка и връщане | Чифт":"Delivery and returns | Chift",
"Взимам ги от магазина":"I’ll pick them up from the store",
"Пазим ги 24 часа":"We keep them for 24 hours",
"1–2 работни дни":"1–2 working days",
"При поръчка над 150 € доставката е за наша сметка.":"On orders over €150 we pay for delivery.",
"Не ти стават":"They don’t fit",
"Имаш 14 дни да ги върнеш или да смениш номера. Само да не са носени навън и да са в кутията си.":"You have 14 days to return them or change the size. They just can’t have been worn outside and must be in their box.",
"Смяната на номер в магазина става веднага, ако го имаме.":"In the store we change the size right away, if we have it.",
"Кой номер си":"What’s your size",
"Стъпи на лист, отбележи петата и най-дългия пръст и измери между тях. Ако си между два номера, вземи по-големия.":"Stand on a sheet of paper, mark your heel and your longest toe, and measure between them. If you’re between two sizes, take the bigger one.",
"Стъпало до":"Foot up to",
"Сайтът помни торбата само в твоя браузър. Това, което пишеш в поръчката, не се изпраща никъде.":"The site remembers your bag only in your browser. What you write in the order isn’t sent anywhere.",
"Картата долу е от Google. Когато се зареди, Google получава IP адреса ти.":"The map below is from Google. When it loads, Google receives your IP address.",
"Физкултура, 109 €. Салонна гуменка във велур. Тънка, гъвкава и тиха по паркет.":"Gym Class, €109. An indoor shoe in suede. Thin, flexible and quiet on a wooden floor.",
"Физкултура, бутилково зелено | Чифт":"Gym Class, bottle green | Chift",
"Физкултура, бутилково зелено, отстрани":"Gym Class, bottle green, side view",
"43, няма го":"43, sold out",
"Салонна гуменка във велур. Тънка, гъвкава и тиха по паркет.":"An indoor shoe in suede. Thin, flexible and quiet on a wooden floor.",
"Велур":"Suede",
"Каучук, карамел":"Natural rubber, caramel",
"Хижа, 165 €. Туристическа обувка за хора, които ходят на планина в неделя, а в понеделник на работа.":"Hut, €165. A hiking shoe for people who go to the mountains on Sunday and to work on Monday.",
"Хижа, синьо и бежово | Чифт":"Hut, blue and beige | Chift",
"Хижа, синьо и бежово, отстрани":"Hut, blue and beige, side view",
"38, няма го":"38, sold out",
"Синьо и бежово":"Blue and beige",
"Туристическа обувка за хора, които ходят на планина в неделя, а в понеделник на работа.":"A hiking shoe for people who go to the mountains on Sunday and to work on Monday.",
"Средни":"Mid",
"Восъчен велур":"Waxed suede",
"Гума с грайфер":"Rubber with a tread",
"Кадифе, 105 €. Кадифе на едри рипсове, най-топлият нисък чифт в магазина.":"Cord, €105. Wide-rib corduroy, the warmest low pair in the store.",
"Кадифе, тъмен шоколад | Чифт":"Cord, dark chocolate | Chift",
"Кадифе, тъмен шоколад, отстрани":"Cord, dark chocolate, side view",
"Кадифе на едри рипсове, най-топлият нисък чифт в магазина.":"Wide-rib corduroy, the warmest low pair in the store.",
"Рипсено кадифе":"Ribbed corduroy",
"Гума, кремава":"Rubber, cream",
"Керемида, 135 €. Мокасинен шев на ръба и мека крепова подметка. Стоят добре и с панталон.":"Brick, €135. A moccasin seam along the edge and a soft crepe sole. They look good with trousers too.",
"Керемида, керемидено | Чифт":"Brick, brick red | Chift",
"Керемида, керемидено, отстрани":"Brick, brick red, side view",
"Керемидено":"Brick red",
"Мокасинен шев на ръба и мека крепова подметка. Стоят добре и с панталон.":"A moccasin seam along the edge and a soft crepe sole. They look good with trousers too.",
"Набук":"Nubuck",
"Креп":"Crepe",
"Коняк, 179 €. Почти без видими шевове. Кожата потъмнява с носенето.":"Cognac, €179. Almost no visible seams. The leather darkens as you wear them.",
"Коняк, коняк | Чифт":"Cognac, cognac | Chift",
"Коняк, коняк, отстрани":"Cognac, cognac, side view",
"44, няма го":"44, sold out",
"Почти без видими шевове. Кожата потъмнява с носенето.":"Almost no visible seams. The leather darkens as you wear them.",
"Гладка кожа":"Smooth leather",
"Корт, 119 €. Кройка от старите тенис кортове, с перфориран връх.":"Court, €119. A cut from the old tennis courts, with a perforated toe.",
"Корт, тъмносиньо и екрю | Чифт":"Court, navy and ecru | Chift",
"Корт, тъмносиньо и екрю, отстрани":"Court, navy and ecru, side view",
"Тъмносиньо и екрю":"Navy and ecru",
"Кройка от старите тенис кортове, с перфориран връх.":"A cut from the old tennis courts, with a perforated toe.",
"Гума, бяла":"Rubber, white",
"Мъгла, 129 €. За дълги дни на крак. Мрежата диша, а дебелата пяна омекотява паветата.":"Mist, €129. For long days on your feet. The mesh breathes and the thick foam softens the cobbles.",
"Мъгла, сребристо сиво | Чифт":"Mist, silver grey | Chift",
"Мъгла, сребристо сиво, отстрани":"Mist, silver grey, side view",
"Сребристо сиво":"Silver grey",
"За дълги дни на крак. Мрежата диша, а дебелата пяна омекотява паветата.":"For long days on your feet. The mesh breathes and the thick foam softens the cobbles.",
"Мрежа и велур":"Mesh and suede",
"Пяна, кремава":"Foam, cream",
"Пътека, 149 €. За Витоша след дъжд. Отпред гумата пази пръстите от камъните.":"Trail, €149. For Vitosha after rain. The rubber at the front keeps your toes safe from the rocks.",
"Пътека, горско зелено | Чифт":"Trail, forest green | Chift",
"Пътека, горско зелено, отстрани":"Trail, forest green, side view",
"Горско зелено":"Forest green",
"За Витоша след дъжд. Отпред гумата пази пръстите от камъните.":"For Vitosha after rain. The rubber at the front keeps your toes safe from the rocks.",
"Рипстоп и гума":"Ripstop and rubber",
"Гума с дълбок грайфер":"Rubber with a deep tread",
"Платно, 65 €. Черно платно, бял шев и нищо друго. Перат се на ръка.":"Canvas, €65. Black canvas, white stitching and nothing else. Wash them by hand.",
"Платно, черно | Чифт":"Canvas, black | Chift",
"Платно, черно, отстрани":"Canvas, black, side view",
"Черно платно, бял шев и нищо друго. Перат се на ръка.":"Black canvas, white stitching and nothing else. Wash them by hand.",
"Памучно платно":"Cotton canvas",
"Поръчка на маратонки от Чифт.":"Order sneakers from Chift.",
"Поръчка | Чифт":"Order | Chift",
"Как ги искаш":"How do you want them",
"За кого са":"Who are they for",
"Офис":"Office",
"Това е демо. Нищо не се изпраща и нищо не се плаща.":"This is a demo. Nothing is sent and nothing is paid.",
"Чифтове":"Pairs",
"Рампа, 99 €. Подсилен връх и подплатен език за дъската. Подметката е плоска и лепи.":"Ramp, €99. A reinforced toe and a padded tongue for the board. The sole is flat and grippy.",
"Рампа, тютюн | Чифт":"Ramp, tobacco | Chift",
"Рампа, тютюн, отстрани":"Ramp, tobacco, side view",
"40, няма го":"40, sold out",
"Подсилен връх и подплатен език за дъската. Подметката е плоска и лепи.":"A reinforced toe and a padded tongue for the board. The sole is flat and grippy.",
"Гума, плоска":"Rubber, flat",
"Рила, 159 €. Държат глезена по камък и стават за града през зимата.":"Rila, €159. They hold the ankle on rock and work in the city in winter.",
"Рила, черно | Чифт":"Rila, black | Chift",
"Рила, черно, отстрани":"Rila, black, side view",
"Държат глезена по камък и стават за града през зимата.":"They hold the ankle on rock and work in the city in winter.",
"Набук и мрежа":"Nubuck and mesh",
"Салон, 125 €. Баскетболни отпреди да станат високи. Отстрани кожата е на дупки и диша.":"Hall, €125. Basketball shoes from before they went high. The leather on the sides is perforated and breathes.",
"Салон, крем и зелено | Чифт":"Hall, cream and green | Chift",
"Салон, крем и зелено, отстрани":"Hall, cream and green, side view",
"Крем и зелено":"Cream and green",
"Баскетболни отпреди да станат високи. Отстрани кожата е на дупки и диша.":"Basketball shoes from before they went high. The leather on the sides is perforated and breathes.",
"Перфорирана кожа":"Perforated leather",
"Скреж, 139 €. Връзката се стяга с едно дръпване. Подметката е от едно парче.":"Frost, €139. The lace tightens with one pull. The sole is made in one piece.",
"Скреж, ледено сиво | Чифт":"Frost, ice grey | Chift",
"Скреж, ледено сиво, отстрани":"Frost, ice grey, side view",
"42, няма го":"42, sold out",
"Ледено сиво":"Ice grey",
"Връзката се стяга с едно дръпване. Подметката е от едно парче.":"The lace tightens with one pull. The sole is made in one piece.",
"Рипстоп":"Ripstop",
"Пяна, черна":"Foam, black",
"Такси, 89 €. Леки и ниски, с тънка подметка. Усещаш улицата под себе си.":"Taxi, €89. Light and low, with a thin sole. You feel the street under you.",
"Такси, жълто и черно | Чифт":"Taxi, yellow and black | Chift",
"Такси, жълто и черно, отстрани":"Taxi, yellow and black, side view",
"Жълто и черно":"Yellow and black",
"Леки и ниски, с тънка подметка. Усещаш улицата под себе си.":"Light and low, with a thin sole. You feel the street under you.",
"Найлон и велур":"Nylon and suede",
"Гума, тънка":"Rubber, thin",
"Тебешир, 99 €. Изцяло бели, до последната връзка. Избърсват се с влажна кърпа.":"Chalk, €99. All white, down to the last lace. They wipe clean with a damp cloth.",
"Тебешир, бяло | Чифт":"Chalk, white | Chift",
"Тебешир, бяло, отстрани":"Chalk, white, side view",
"Изцяло бели, до последната връзка. Избърсват се с влажна кърпа.":"All white, down to the last lace. They wipe clean with a damp cloth.",
"Трибуна, 115 €. Тесен силует с велурен връх, както са ги носили по трибуните.":"Terrace, €115. A slim shape with a suede toe, the way they wore them on the terraces.",
"Трибуна, бяло и зелено | Чифт":"Terrace, white and green | Chift",
"Трибуна, бяло и зелено, отстрани":"Terrace, white and green, side view",
"Бяло и зелено":"White and green",
"Тесен силует с велурен връх, както са ги носили по трибуните.":"A slim shape with a suede toe, the way they wore them on the terraces.",
"Кожа и велур":"Leather and suede",
"Каучук, тъмен":"Natural rubber, dark",
"Втора кожа, 109 €. Обуват се като чорап. Плетивото се разтяга по стъпалото.":"Second Skin, €109. They go on like a sock. The knit stretches along your foot.",
"Втора кожа, пясък | Чифт":"Second Skin, sand | Chift",
"Втора кожа, пясък, отстрани":"Second Skin, sand, side view",
"Обуват се като чорап. Плетивото се разтяга по стъпалото.":"They go on like a sock. The knit stretches along your foot.",
"Плетиво без шевове":"Seamless knit",
"Гума, меден цвят":"Rubber, honey",
"Юрган, 145 €. Ватирани като яке и подплатени до глезена. За януари.":"Quilt, €145. Padded like a jacket and lined to the ankle. For January.",
"Юрган, светлосиво | Чифт":"Quilt, light grey | Chift",
"Юрган, светлосиво, отстрани":"Quilt, light grey, side view",
"Светлосиво":"Light grey",
"Ватирани като яке и подплатени до глезена. За януари.":"Padded like a jacket and lined to the ankle. For January.",
"Ватиран найлон":"Quilted nylon",
"Пяна, светлосива":"Foam, light grey",
"Номер {}, {}":"Size {}, {}",
"Един чифт по-малко":"One pair fewer",
"Още един чифт":"One pair more",
"Стъпало до {}":"Foot up to {}",
"В торбата, {}":"Add to bag, {}",
"{}, няма го":"{}, sold out",
"{}см":"{}cm",
"1 чифт":"1 pair",
"{} чифта":"{} pairs",
"Напиши името си.":"Enter your name.",
"Телефонът изглежда непълен. Пример: 0888 123 456.":"The phone number looks incomplete. Example: 0888 123 456.",
"Чифт":"Chift",
"ул. „Шишман“":"Shishman Street",
"София":"Sofia",
"ул. „Цар Иван Шишман“, 1000 Център, София":"Tsar Ivan Shishman Street, 1000 Centre, Sofia",
"Готово":"Done",
"{}Това е демо, нищо не е изпратено.":"{}This is a demo, nothing was sent.",
"Чифтът щеше да те чака 24 часа в магазина.":"The pair would have waited for you in the store for 24 hours.",
"Пратката щеше да тръгне утре.":"The parcel would have left tomorrow.",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Торба,":"Bag,",
"В торбата,":"Add to bag,",
", няма го":", sold out",
"чифта":"pairs",
"Това е демо, нищо не е изпратено.":"This is a demo, nothing was sent.",
"Махни":"Remove"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();

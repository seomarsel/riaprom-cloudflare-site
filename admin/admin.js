const CONTENT_PATH = 'site/data/content.json';
const SESSION_KEY = 'edgepress_github_session';
const DEFAULT_CONTENT = {"brandName":"АВТОЦЕНТР РИАПРОМ","tagline":"«Риапром» — современный автосервис в Уфе, работающий с 1996 года.","heroTitle":"Ремонт ходовой","heroLines":["Ремонт ходовой","Ремонт двигателя","Техническое обслуживание"],"heroDescription":"Перезвоним и ответим на все вопросы","heroCtaText":"Жду звонка!","heroCtaHref":"#contacts","heroRatings":[{"id":"rat-1","kind":"star","textBefore":"4,8 из 5 рейтинг на ","linkText":"Яндекс","href":"#contacts"},{"id":"rat-2","kind":"dot","textBefore":"5 из 5 рейтинг на ","linkText":"2ГИС","href":"#contacts"}],"heroReviewsBtnText":"Перейти к отзывам","headerCtaText":"Рассчитать стоимость","socialLinks":[{"id":"soc-1","label":"MAX","platform":"max","url":"#contacts"},{"id":"soc-2","label":"Telegram","platform":"telegram","url":"#contacts"}],"navItems":[{"id":"nav-1","label":"Главная","href":"#top","subItems":[]},{"id":"nav-2","label":"Услуги автосервиса","href":"#prices","subItems":[{"id":"ns-1","label":"Ремонт ходовой","href":"#p3"},{"id":"ns-2","label":"Ремонт двигателя","href":"#p9"},{"id":"ns-3","label":"Техническое обслуживание","href":"#p0"},{"id":"ns-4","label":"Диагностика","href":"#p2"},{"id":"ns-5","label":"Сход-развал","href":"#p6"},{"id":"ns-6","label":"Цены на ремонт","href":"#prices"}]},{"id":"nav-3","label":"АКЦИИ!","href":"#prices","subItems":[]},{"id":"nav-4","label":"Выполненные работы","href":"#gallery","subItems":[]},{"id":"nav-5","label":"Отзывы","href":"#reviews","subItems":[]},{"id":"nav-6","label":"Преимущества","href":"#about","subItems":[{"id":"ns-7","label":"Гарантия на работы","href":"#about"},{"id":"ns-8","label":"Опыт работы с 1996 года","href":"#about"},{"id":"ns-9","label":"Удобная запись","href":"#contacts"}]},{"id":"nav-7","label":"О нас","href":"#about","subItems":[{"id":"ns-10","label":"О компании","href":"#about"},{"id":"ns-11","label":"Фотогалерея сервиса","href":"#gallery"},{"id":"ns-12","label":"Контакты","href":"#contacts"}]},{"id":"nav-8","label":"Контакты","href":"#contacts","subItems":[]}],"pricesHeading":"Цены на ремонт","pricesNote":"Если вы не нашли нужной услуги, обратитесь к менеджеру по телефону","priceCategories":[{"id":"cat-0","quickLabel":"ТО","title":"Техническое обслуживание","items":[{"id":"c0-1","name":"Замена масла в двигателе автомобиля","price":"от 992 ₽"},{"id":"c0-2","name":"Замена щеток стеклоочистителя","price":"от 280 ₽"},{"id":"c0-3","name":"Замена воздушного фильтра","price":"от 200 ₽"},{"id":"c0-4","name":"Замена салонного фильтра","price":"от 420 ₽"},{"id":"c0-5","name":"Замена цепи ГРМ","price":"от 15 120 ₽"},{"id":"c0-6","name":"Замена ремня ГРМ","price":"от 4 620 ₽"},{"id":"c0-7","name":"Замена приводного ремня","price":"от 900 ₽"},{"id":"c0-8","name":"Замена свечей зажигания","price":"от 770 ₽"},{"id":"c0-9","name":"Замена антифриза","price":"от 1 540 ₽"},{"id":"c0-10","name":"Замена топливного фильтра","price":"от 1 100 ₽"},{"id":"c0-11","name":"Замена тормозной жидкости","price":"от 1 600 ₽"},{"id":"c0-12","name":"Сброс сервисного интервала","price":"от 300 ₽"},{"id":"c0-13","name":"Чтение и сброс ошибок","price":"от 1 080 ₽"}]},{"id":"cat-1","quickLabel":"Масло и жидкости","title":"Замена масла и жидкостей","items":[{"id":"c1-1","name":"Замена моторного масла ДВС","price":"от 980 ₽"},{"id":"c1-2","name":"Замена масла в АКПП (коробке автомат)","price":"от 1 000 ₽"},{"id":"c1-3","name":"Замена масла в вариаторе","price":"от 1 850 ₽"},{"id":"c1-4","name":"Замена масла в редукторе","price":"от 980 ₽"}]},{"id":"cat-2","quickLabel":"Диагностика","title":"Диагностика автомобиля","items":[{"id":"c2-1","name":"Компьютерная диагностика автомобиля","price":"от 1 400 ₽"},{"id":"c2-2","name":"Диагностика автомобиля перед покупкой","price":"от 850 ₽"},{"id":"c2-3","name":"Диагностика ходовой части","price":"от 600 ₽"},{"id":"c2-4","name":"Диагностика инжектора","price":"от 1 100 ₽"},{"id":"c2-5","name":"Диагностика аккумулятора автомобиля","price":"от 500 ₽"},{"id":"c2-6","name":"Диагностика топливной системы","price":"от 1 120 ₽"}]},{"id":"cat-3","quickLabel":"Ходовая часть","title":"Ремонт ходовой части","items":[{"id":"c3-1","name":"Диагностика подвески","price":"от 850 ₽"},{"id":"c3-2","name":"Замена амортизаторов","price":"от 1 690 ₽"},{"id":"c3-3","name":"Замена пружин ходовой части","price":"от 1 690 ₽"},{"id":"c3-4","name":"Замена рычагов ходовой части","price":"от 1 400 ₽"},{"id":"c3-5","name":"Перепрессовка сайлентблоков","price":"от 980 ₽"},{"id":"c3-6","name":"Замена стабилизатора поперечной устойчивости","price":"от 1 000 ₽"},{"id":"c3-7","name":"Замена подрамника автомобиля","price":"от 4 800 ₽"},{"id":"c3-8","name":"Замена стоек амортизаторов","price":"от 1 540 ₽"},{"id":"c3-9","name":"Замена ступицы колеса","price":"от 1 400 ₽"},{"id":"c3-10","name":"Замена ступичных подшипников","price":"от 1 400 ₽"},{"id":"c3-11","name":"Замена поворотного кулака","price":"от 2 800 ₽"},{"id":"c3-12","name":"Замена стоек стабилизатора","price":"от 400 ₽"},{"id":"c3-13","name":"Замена втулок стабилизатора","price":"от 1 000 ₽"},{"id":"c3-14","name":"Замена балок автомобиля","price":"от 3 800 ₽"}]},{"id":"cat-4","quickLabel":"Тормоза","title":"Ремонт тормозной системы","items":[{"id":"c4-1","name":"Диагностика тормозной системы","price":"от 300 ₽"},{"id":"c4-2","name":"Замена вакуумного усилителя","price":"от 1 000 ₽"},{"id":"c4-3","name":"Замена тормозных цилиндров","price":"от 1 000 ₽"},{"id":"c4-4","name":"Замена тормозных дисков","price":"от 1 400 ₽"},{"id":"c4-5","name":"Замена тормозных колодок","price":"от 1 400 ₽"},{"id":"c4-6","name":"Замена тормозных шлангов и трубок","price":"от 700 ₽"},{"id":"c4-7","name":"Прокачка тормозной системы","price":"от 1 200 ₽"},{"id":"c4-8","name":"Ремонт тормозного суппорта","price":"от 1 900 ₽"},{"id":"c4-9","name":"Замена тормозного суппорта","price":"от 1 400 ₽"},{"id":"c4-10","name":"Ремонт ручника автомобиля","price":"от 2 100 ₽"}]},{"id":"cat-5","quickLabel":"Рулевое управление","title":"Ремонт рулевого управления","items":[{"id":"c5-1","name":"Замена шаровой опоры","price":"от 1 260 ₽"},{"id":"c5-2","name":"Замена насоса ГУР","price":"от 2 800 ₽"},{"id":"c5-3","name":"Замена рулевых наконечников","price":"от 1 400 ₽"},{"id":"c5-4","name":"Замена жидкости ГУР","price":"от 980 ₽"},{"id":"c5-5","name":"Замена рулевой тяги автомобиля","price":"от 980 ₽"}]},{"id":"cat-6","quickLabel":"Сход-развал","title":"Сход-развал","items":[{"id":"c6-1","name":"Развал-схождение всех колес","price":"от 2 600 ₽"},{"id":"c6-2","name":"Развал-схождение передних колес","price":"от 1 300 ₽"},{"id":"c6-3","name":"Развал-схождение задних колес","price":"от 1 300 ₽"}]},{"id":"cat-7","quickLabel":"Охлаждение","title":"Ремонт системы охлаждения","items":[{"id":"c7-1","name":"Замена радиатора автомобиля","price":"от 3 800 ₽"},{"id":"c7-2","name":"Замена теплообменника","price":"от 2 400 ₽"},{"id":"c7-3","name":"Замена патрубков радиатора автомобиля","price":"от 800 ₽"},{"id":"c7-4","name":"Замена термостата автомобиля","price":"от 1 980 ₽"},{"id":"c7-5","name":"Замена вентилятора радиатора","price":"от 1 400 ₽"},{"id":"c7-6","name":"Ремонт вентилятора радиатора","price":"от 1 800 ₽"},{"id":"c7-7","name":"Промывка радиатора","price":"от 2 000 ₽"},{"id":"c7-8","name":"Промывка системы охлаждения","price":"от 2 000 ₽"}]},{"id":"cat-8","quickLabel":"Топливная система","title":"Ремонт топливной системы","items":[{"id":"c8-1","name":"Замена бензонасоса автомобиля","price":"от 1 800 ₽"},{"id":"c8-2","name":"Промывка бензиновых форсунок","price":"от 2 000 ₽"},{"id":"c8-3","name":"Чистка дроссельной заслонки","price":"от 1 000 ₽"},{"id":"c8-4","name":"Замена топливной рампы","price":"от 1 200 ₽"},{"id":"c8-5","name":"Замена впускного коллектора","price":"от 3 700 ₽"},{"id":"c8-6","name":"Замена выпускного коллектора","price":"от 2 100 ₽"},{"id":"c8-7","name":"Замена бензиновых форсунок","price":"от 2 300 ₽"}]},{"id":"cat-9","quickLabel":"Двигатель","title":"Ремонт двигателя","items":[{"id":"c9-1","name":"Диагностика двигателя автомобиля","price":"от 1 400 ₽"},{"id":"c9-2","name":"Замер компрессии двигателя автомобиля","price":"от 300 ₽"},{"id":"c9-3","name":"Замена помпы двигателя (водяного насоса)","price":"от 1 400 ₽"},{"id":"c9-4","name":"Замена подушек двигателя","price":"от 1 980 ₽"},{"id":"c9-5","name":"Замена поддона двигателя","price":"от 2 800 ₽"},{"id":"c9-6","name":"Замена поршневых колец двигателя","price":"от 45 000 ₽"},{"id":"c9-7","name":"Замена прокладки поддона","price":"от 2 800 ₽"},{"id":"c9-8","name":"Замена распредвала","price":"от 6 000 ₽"},{"id":"c9-9","name":"Замена катушки зажигания (модуля)","price":"от 200 ₽"},{"id":"c9-10","name":"Замена масляного насоса","price":"от 6 000 ₽"},{"id":"c9-11","name":"Замена двигателя в сборе","price":"от 16 000 ₽"},{"id":"c9-12","name":"Установка защиты картера","price":"от 300 ₽"}]},{"id":"cat-10","quickLabel":"Трансмиссия","title":"Ремонт трансмиссии","items":[{"id":"c10-1","name":"Замена привода колес","price":"от 2 000 ₽"},{"id":"c10-2","name":"Ремонт раздаточной коробки","price":"от 3 000 ₽"},{"id":"c10-3","name":"Замена масла в раздаточной коробке","price":"от 980 ₽"},{"id":"c10-4","name":"Замена ШРУСа","price":"от 2 400 ₽"}]},{"id":"cat-11","quickLabel":"Автоэлектрика","title":"Ремонт автоэлектрики","items":[{"id":"c11-1","name":"Замена аккумулятора автомобиля","price":"от 250 ₽"},{"id":"c11-2","name":"Замена лампочки в фаре","price":"от 200 ₽"},{"id":"c11-3","name":"Замена блока предохранителей автомобиля","price":"от 600 ₽"},{"id":"c11-4","name":"Замена фары","price":"от 800 ₽"},{"id":"c11-5","name":"Ремонт печки автомобиля","price":"от 2 000 ₽"},{"id":"c11-6","name":"Ремонт системы зажигания","price":"от 600 ₽"},{"id":"c11-7","name":"Замена датчиков системы топлива","price":"от 600 ₽"},{"id":"c11-8","name":"Замена датчиков управления двигателем","price":"от 600 ₽"},{"id":"c11-9","name":"Замена датчиков уровня жидкостей","price":"от 980 ₽"},{"id":"c11-10","name":"Замена датчиков охлаждения двигателя","price":"от 980 ₽"},{"id":"c11-11","name":"Замена датчиков выхлопа автомобиля","price":"от 1 980 ₽"},{"id":"c11-12","name":"Замена датчиков тормозной системы","price":"от 600 ₽"},{"id":"c11-13","name":"Замена датчиков рулевой системы","price":"от 600 ₽"},{"id":"c11-14","name":"Замена датчиков автокондиционера","price":"от 600 ₽"},{"id":"c11-15","name":"Замена датчиков системы безопасности","price":"от 2 800 ₽"},{"id":"c11-16","name":"Автоэлектрик","price":"от 1 200 ₽"},{"id":"c11-17","name":"Установка сигнализации","price":"от 13 360 ₽"}]},{"id":"cat-12","quickLabel":"Кондиционер","title":"Обслуживание кондиционера","items":[{"id":"c12-1","name":"Заправка кондиционера автомобиля","price":"от 1 400 ₽"},{"id":"c12-2","name":"Дезинфекция кондиционера автомобиля","price":"от 1 600 ₽"},{"id":"c12-3","name":"Замена ремня компрессора кондиционера","price":"от 600 ₽"},{"id":"c12-4","name":"Ремонт автокондиционера","price":"от 1 400 ₽"},{"id":"c12-5","name":"Замена компрессора автокондиционера","price":"от 2 800 ₽"},{"id":"c12-6","name":"Замена трубок автокондиционера","price":"от 1 400 ₽"},{"id":"c12-7","name":"Замена радиатора печки","price":"от 4 000 ₽"}]},{"id":"cat-13","quickLabel":"Выхлоп","title":"Ремонт выхлопных систем","items":[{"id":"c13-1","name":"Замена глушителя","price":"от 1 200 ₽"},{"id":"c13-2","name":"Замена гофры глушителя автомобиля","price":"от 3 000 ₽"},{"id":"c13-3","name":"Замена резонатора глушителя","price":"от 1 800 ₽"},{"id":"c13-4","name":"Ремонт глушителя автомобиля","price":"от 2 800 ₽"}]}],"galleryEyebrow":"Фотогалерея","galleryHeading":"Как выглядит сервис","galleryItems":[{"id":"gal-1","title":"Зона приёмки","text":"Встречаем, осматриваем авто и согласуем работы","src":"","icon":"car"},{"id":"gal-2","title":"Посты ремонта","text":"Подъёмники и профессиональное оборудование","src":"","icon":"lift"},{"id":"gal-3","title":"Ремонт двигателей","text":"Диагностика и капитальный ремонт двигателей","src":"","icon":"wrench"},{"id":"gal-4","title":"Мастера за работой","text":"Узкопрофильные специалисты с аттестацией","src":"","icon":"car"},{"id":"gal-5","title":"Сход-развал","text":"Компьютерный стенд регулировки углов","src":"","icon":"tire"},{"id":"gal-6","title":"Ремонт ходовой","text":"Подвеска, рулевое управление, тормозная система","src":"","icon":"parts"}],"reviewsEyebrow":"Отзывы","reviewsHeading":"Что говорят наши клиенты","reviewsMoreText":"Больше отзывов","reviewItems":[{"id":"rev-1","name":"Александр","car":"BMW","from":"Яндекс","src":"","icon":"tire","text":"Отличное отношение к клиентам, человеческий подход к решению проблемы, адекватная стоимость ремонта. Мастер-приёмщик и механик Сергей — спасибо за решённую проблему с ремонтом и сход-развалом. Рекомендую сервис к посещению."},{"id":"rev-2","name":"Артём","car":"Porsche Macan","from":"2ГИС","src":"","icon":"lift","text":"Неоднократно бывал в этом сервисе. Высокая компетентность мастеров и качество, которое я получаю по ремонту автомобиля, сопоставимы с дилерским. Мастер знает и умеет от ремонта электрики до разбора мотора и коробки, всегда подскажет, что нужно делать срочно, а что можно отложить."},{"id":"rev-3","name":"Виталий","car":"Lada Granta Sport","from":"Яндекс","src":"","icon":"car","text":"Обращаюсь уже не первый раз и каждый раз остаюсь доволен качеством обслуживания. Хочу отметить администратора — он всегда готов помочь в решении любых вопросов. Каждый этап ремонта на связи с клиентом. Свою машину доверяю только им."},{"id":"rev-4","name":"Марина","car":"Kia Rio","from":"2ГИС","src":"","icon":"tire","text":"Делали ремонт ходовой: меняли рычаги и стойки стабилизатора. Показали старые детали, объяснили, что именно изношено. Сроки выдержали, о каждом этапе предупреждали по телефону."},{"id":"rev-5","name":"Ильдар","car":"Toyota Camry","from":"Яндекс","src":"","icon":"wrench","text":"Приехал на плановое ТО. Сделали быстро, показали замененные детали, объяснили, что стоит поменять в ближайшее время, а что подождёт. Без навязывания лишнего — это дорогого стоит."},{"id":"rev-6","name":"Екатерина","car":"Hyundai Solaris","from":"2ГИС","src":"","icon":"wrench","text":"Обращалась с ремонтом двигателя. Мастер сразу назвал причину неисправности и точную стоимость, гарантию на работы дали письменно. Машина работает как новая, обязательно вернусь."}],"aboutEyebrow":"О нас","aboutHeading":"Автосервис «Риапром»","aboutText":"Наш сервис оснащён современным оборудованием, которое позволяет выполнять работы любой сложности — от планового технического обслуживания до капитального ремонта двигателя и сложного ремонта ходовой части.","aboutBadgeTags":["Современное оборудование","Узкие специалисты","Гарантия на работы"],"aboutCards":[{"id":"ab-1","number":"01","title":"Узкопрофильные специалисты","paragraphs":["Мы убеждены: чтобы обеспечить высокий уровень ремонта, каждый сотрудник должен быть экспертом в своей области. Поэтому в нашем сервисе работают мастера с узкой специализацией:","Все специалисты проходят регулярное обучение и аттестации, чтобы соответствовать современным требованиям и стандартам."],"tags":["Ходовая часть","Двигатели","Автоэлектрика"],"bullets":[]},{"id":"ab-2","number":"02","title":"Гарантия качества и честный сервис","paragraphs":["Мы уделяем особое внимание качеству услуг. Все этапы работ контролируются, а на выполненные работы предоставляется гарантия. Мы не экономим на расходниках, инструментах или технологиях — потому что дорожим вашей безопасностью и доверием.","Нам важно, чтобы каждый клиент оставался доволен не только результатом, но и процессом. Поэтому мы:"],"tags":[],"bullets":["обеспечиваем удобную запись и прозрачную коммуникацию;","готовы предложить оптимальное решение по срокам и бюджету."]},{"id":"ab-3","number":"03","title":"Клиентоориентированность и выгода","paragraphs":["Мы стремимся быть не просто автосервисом, а вашим партнёром по обслуживанию автомобиля. Постоянно внедряем новые услуги и проводим акции, чтобы сделать обслуживание максимально доступным и выгодным. А постоянным клиентам всегда предлагаем лояльные условия."],"tags":[],"bullets":[]}],"aboutCtaHeading":"«Риапром» — это автосервис в Уфе, где ремонтируют так, как если бы делали для себя.","aboutCtaText":"Доверяйте профессионалам — и ваш автомобиль будет в надёжных руках.","aboutCtaBtnText":"Рассчитать стоимость","contactsEyebrow":"Контакты","contactsHeading":"Как нас найти","contactsCtaText":"Рассчитать стоимость","mapEmbedUrl":"https://yandex.ru/map-widget/v1/?ll=55.995769%2C54.737927\u0026mode=search\u0026oid=164406265705\u0026ol=biz\u0026z=16.42","mapOrgUrl":"https://yandex.ru/maps/org/g_energy_service/164406265705/?utm_medium=mapframe\u0026utm_source=maps","accentTheme":"terracotta","metrics":[{"id":"m1","value":"1996","label":"год, с которого мы работаем в Уфе"},{"id":"m2","value":"4,8 / 5","label":"рейтинг на Яндекс Картах"},{"id":"m3","value":"5 / 5","label":"рейтинг в 2ГИС"}],"services":[{"id":"srv-1","title":"Техническое обслуживание","category":"13 услуг","summary":"Замена масла, фильтров, свечей зажигания, цепи и ремня ГРМ, тормозной жидкости.","priceLabel":"от 200 ₽","published":true},{"id":"srv-2","title":"Ремонт ходовой части","category":"14 услуг","summary":"Диагностика подвески, замена амортизаторов, пружин, рычагов, сайлентблоков и ступиц.","priceLabel":"от 400 ₽","published":true},{"id":"srv-3","title":"Ремонт двигателя","category":"12 услуг","summary":"Диагностика ДВС, замер компрессии, замена помпы, подушек, распредвала и капремонт.","priceLabel":"от 200 ₽","published":true},{"id":"srv-4","title":"Диагностика автомобиля","category":"6 услуг","summary":"Компьютерная диагностика, проверка перед покупкой, диагностика инжектора и АКБ.","priceLabel":"от 500 ₽","published":true}],"phone":"+7 (347) 200-08-74","hours":"8:00-20:00 ежедневно","address":"г. Уфа, Заводская улица, 11","contactEmail":"info@riaprom.example","contactTelegram":"@riaprom_ufa","city":"Уфа","footerHeadline":"АВТОЦЕНТР РИАПРОМ — автосервис в г. Уфа","footerSocialHeading":"Напишите нам!","footerColumns":[{"id":"fc-1","title":"Ремонт и обслуживание","links":[{"id":"fl-1","label":"Техническое обслуживание","href":"#p0"},{"id":"fl-2","label":"Замена масла и жидкостей","href":"#p1"},{"id":"fl-3","label":"Диагностика автомобиля","href":"#p2"},{"id":"fl-4","label":"Ремонт ходовой части","href":"#p3"},{"id":"fl-5","label":"Ремонт тормозной системы","href":"#p4"},{"id":"fl-6","label":"Ремонт рулевого управления","href":"#p5"},{"id":"fl-7","label":"Сход-развал","href":"#p6"}]},{"id":"fc-2","title":"Системы автомобиля","links":[{"id":"fl-8","label":"Ремонт системы охлаждения","href":"#p7"},{"id":"fl-9","label":"Ремонт топливной системы","href":"#p8"},{"id":"fl-10","label":"Ремонт двигателя","href":"#p9"},{"id":"fl-11","label":"Ремонт трансмиссии","href":"#p10"},{"id":"fl-12","label":"Ремонт автоэлектрики","href":"#p11"},{"id":"fl-13","label":"Обслуживание кондиционера","href":"#p12"},{"id":"fl-14","label":"Ремонт выхлопных систем","href":"#p13"}]},{"id":"fc-3","title":"Воспользуйтесь","links":[{"id":"fl-15","label":"Рассчитать стоимость","href":"#contacts","action":"calc"},{"id":"fl-16","label":"Веб-камера в сервисе","href":"#contacts","action":"live"},{"id":"fl-17","label":"Цены на ремонт","href":"#prices"}]}],"footerNote":"© 2026 Автоцентр РиаПром. Все права защищены.","updatedAt":"2026-12-04T23:10:00Z"};

let currentSha = '';
let currentContent = null;
let sessionConfig = null;
let activeSection = 'header';
let activePriceCatIdx = 0;
let dragState = null;
let allowDrag = true;

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBase64Utf8(b64) {
  const clean = b64.replace(/\n/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function ensureContentShape(raw) {
  const def = structuredClone(DEFAULT_CONTENT);
  if (!raw || typeof raw !== 'object') return def;
  const c = structuredClone(raw);

  const nonEmptyArrayKeys = [
    'socialLinks',
    'navItems',
    'heroLines',
    'heroRatings',
    'priceCategories',
    'galleryItems',
    'reviewItems',
    'aboutBadgeTags',
    'aboutCards',
    'metrics',
    'footerColumns'
  ];

  Object.keys(def).forEach((key) => {
    const defVal = def[key];
    if (Array.isArray(defVal)) {
      if (!Array.isArray(c[key]) || (nonEmptyArrayKeys.includes(key) && c[key].length === 0)) {
        c[key] = defVal;
      }
    } else if (typeof defVal === 'string') {
      if (typeof c[key] !== 'string' || !c[key].trim()) {
        c[key] = defVal;
      }
    }
  });

  if (c.heroTitle && Array.isArray(c.heroLines) && c.heroLines.length > 0 && !raw.heroLines) {
    c.heroLines[0] = c.heroTitle;
  }
  c.navItems = c.navItems.map((item) => ({
    ...item,
    subItems: Array.isArray(item && item.subItems) ? item.subItems : []
  }));
  c.priceCategories = c.priceCategories.map((cat) => ({
    ...cat,
    items: Array.isArray(cat && cat.items) ? cat.items : []
  }));
  c.footerColumns = c.footerColumns.map((col) => ({
    ...col,
    links: Array.isArray(col && col.links) ? col.links : []
  }));
  return c;
}

function showStatus(message, isError) {
  const banner = document.getElementById('status-banner');
  if (!banner) return;
  banner.hidden = false;
  banner.textContent = message;
  banner.style.background = isError ? '#FEF2F2' : '#F0FDF4';
  banner.style.borderColor = isError ? '#FECACA' : '#BBF7D0';
  banner.style.color = isError ? '#B91C1C' : '#166534';
}

function mkInput(type, value, placeholder, onInput) {
  const el = document.createElement('input');
  el.type = type;
  el.value = value || '';
  if (placeholder) el.placeholder = placeholder;
  el.addEventListener('input', (e) => onInput(e.target.value));
  return el;
}

function mkSelect(options, value, onChange) {
  const sel = document.createElement('select');
  options.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt.value;
    o.textContent = opt.label;
    if (opt.value === value) o.selected = true;
    sel.appendChild(o);
  });
  sel.addEventListener('change', (e) => onChange(e.target.value));
  return sel;
}

function mkDelBtn(label, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-danger';
  btn.textContent = label || 'Удалить';
  btn.addEventListener('click', onClick);
  return btn;
}

function mkLabeled(labelText, controlEl) {
  const wrap = document.createElement('label');
  wrap.className = 'field';
  const span = document.createElement('span');
  span.textContent = labelText;
  wrap.append(span, controlEl);
  return wrap;
}

function reorderArray(arr, fromIdx, toIdx) {
  if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= arr.length || toIdx >= arr.length) return;
  const moved = arr.splice(fromIdx, 1)[0];
  arr.splice(toIdx, 0, moved);
}

function mkDragHandle(title, onStep) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'drag-handle';
  btn.setAttribute('data-drag-handle', '1');
  btn.setAttribute('aria-label', title || 'Перетащить');
  btn.title = title || 'Перетащите для изменения порядка';
  btn.textContent = '⋮⋮';
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); onStep(-1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); onStep(1); }
  });
  return btn;
}

function makeDraggableItem(itemEl, scopeKey, idx, onReorder) {
  itemEl.draggable = true;
  itemEl.setAttribute('data-drag-scope', scopeKey);
  itemEl.setAttribute('data-drag-idx', String(idx));
  itemEl.addEventListener('pointerdown', (e) => {
    const t = e.target;
    const blocked = t.closest('input, textarea, select, option') || t.closest('button:not([data-drag-handle])');
    allowDrag = !blocked;
  }, true);
  itemEl.addEventListener('dragstart', (e) => {
    e.stopPropagation();
    if (!allowDrag) { e.preventDefault(); return; }
    dragState = { scopeKey: scopeKey, fromIdx: idx };
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      try { e.dataTransfer.setData('text/plain', scopeKey + ':' + idx); } catch {}
    }
    requestAnimationFrame(() => itemEl.classList.add('is-dragging'));
  });
  itemEl.addEventListener('dragover', (e) => {
    if (!dragState || dragState.scopeKey !== scopeKey) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    document.querySelectorAll('.is-drop-target').forEach((n) => n.classList.remove('is-drop-target'));
    if (dragState.fromIdx !== idx) itemEl.classList.add('is-drop-target');
  });
  itemEl.addEventListener('dragleave', () => {
    itemEl.classList.remove('is-drop-target');
  });
  itemEl.addEventListener('drop', (e) => {
    if (!dragState || dragState.scopeKey !== scopeKey) return;
    e.preventDefault();
    e.stopPropagation();
    const fromIdx = dragState.fromIdx;
    dragState = null;
    document.querySelectorAll('.is-dragging, .is-drop-target').forEach((n) => n.classList.remove('is-dragging', 'is-drop-target'));
    if (fromIdx !== idx) onReorder(fromIdx, idx);
  });
  itemEl.addEventListener('dragend', (e) => {
    e.stopPropagation();
    dragState = null;
    document.querySelectorAll('.is-dragging, .is-drop-target').forEach((n) => n.classList.remove('is-dragging', 'is-drop-target'));
  });
}

function switchSection(secId) {
  activeSection = secId;
  document.querySelectorAll('.sec-pane').forEach((pane) => {
    pane.hidden = pane.dataset.pane !== secId;
  });
  document.querySelectorAll('[data-sec]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sec === secId);
  });
  const homeToggle = document.getElementById('home-toggle');
  if (homeToggle) {
    homeToggle.classList.toggle('is-parent-active', secId.startsWith('home-'));
  }
}

/* ---------- Section Renderers ---------- */

function renderSocialEditor() {
  const box = document.getElementById('social-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.socialLinks.forEach((soc, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card row-grid row-social';
    card.append(
      mkLabeled(
        'Платформа',
        mkSelect(
          [
            { value: 'max', label: 'MAX' },
            { value: 'telegram', label: 'Telegram' },
            { value: 'vk', label: 'ВКонтакте' },
            { value: 'whatsapp', label: 'WhatsApp' }
          ],
          soc.platform || 'max',
          (v) => { currentContent.socialLinks[idx].platform = v; }
        )
      ),
      mkLabeled('Подпись', mkInput('text', soc.label, 'Название', (v) => { currentContent.socialLinks[idx].label = v; })),
      mkLabeled('Ссылка', mkInput('text', soc.url, 'https://... или #contacts', (v) => { currentContent.socialLinks[idx].url = v; })),
      mkDelBtn('Удалить', () => {
        currentContent.socialLinks.splice(idx, 1);
        renderSocialEditor();
      })
    );
    box.appendChild(card);
  });
}

function renderNavEditor() {
  const box = document.getElementById('nav-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.navItems.forEach((nav, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    makeDraggableItem(card, 'nav', idx, (fromIdx, toIdx) => {
      reorderArray(currentContent.navItems, fromIdx, toIdx);
      renderNavEditor();
    });

    const top = document.createElement('div');
    top.className = 'row-grid row-nav-drag';
    top.append(
      mkDragHandle('Перетащить пункт ' + (nav.label || ''), (dir) => {
        reorderArray(currentContent.navItems, idx, idx + dir);
        renderNavEditor();
      }),
      mkLabeled('Пункт меню', mkInput('text', nav.label, 'Название пункта', (v) => { currentContent.navItems[idx].label = v; })),
      mkLabeled('Ссылка', mkInput('text', nav.href, '#prices', (v) => { currentContent.navItems[idx].href = v; })),
      mkDelBtn('Удалить', () => {
        currentContent.navItems.splice(idx, 1);
        renderNavEditor();
      })
    );
    card.appendChild(top);

    const subHead = document.createElement('div');
    subHead.className = 'subblock-head';
    subHead.style.marginBottom = '4px';
    const subTitle = document.createElement('span');
    subTitle.className = 'muted';
    subTitle.textContent = 'Подпункты (' + ((nav.subItems && nav.subItems.length) || 0) + ')';
    const addSub = document.createElement('button');
    addSub.type = 'button';
    addSub.className = 'btn-secondary btn-sm';
    addSub.textContent = '+ Подпункт';
    addSub.addEventListener('click', () => {
      if (!Array.isArray(currentContent.navItems[idx].subItems)) {
        currentContent.navItems[idx].subItems = [];
      }
      currentContent.navItems[idx].subItems.push({
        id: 'ns-' + Date.now(),
        label: 'Новый подпункт',
        href: '#prices'
      });
      renderNavEditor();
    });
    subHead.append(subTitle, addSub);
    card.appendChild(subHead);

    if (Array.isArray(nav.subItems) && nav.subItems.length > 0) {
      const subWrap = document.createElement('div');
      subWrap.className = 'sub-indent';
      nav.subItems.forEach((sub, sIdx) => {
        const sRow = document.createElement('div');
        sRow.className = 'row-grid row-nav-drag sub-row-card';
        makeDraggableItem(sRow, 'nav-sub-' + idx, sIdx, (fromIdx, toIdx) => {
          reorderArray(currentContent.navItems[idx].subItems, fromIdx, toIdx);
          renderNavEditor();
        });
        sRow.append(
          mkDragHandle('Перетащить подпункт ' + (sub.label || ''), (dir) => {
            reorderArray(currentContent.navItems[idx].subItems, sIdx, sIdx + dir);
            renderNavEditor();
          }),
          mkLabeled('Подпункт', mkInput('text', sub.label, 'Название подпункта', (v) => {
            currentContent.navItems[idx].subItems[sIdx].label = v;
          })),
          mkLabeled('Ссылка', mkInput('text', sub.href, '#prices', (v) => {
            currentContent.navItems[idx].subItems[sIdx].href = v;
          })),
          mkDelBtn('Удалить', () => {
            currentContent.navItems[idx].subItems.splice(sIdx, 1);
            renderNavEditor();
          })
        );
        subWrap.appendChild(sRow);
      });
      card.appendChild(subWrap);
    }

    box.appendChild(card);
  });
}

function renderRatingsEditor() {
  const box = document.getElementById('ratings-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.heroRatings.forEach((rat, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card row-grid row-rating';
    card.append(
      mkLabeled(
        'Вид',
        mkSelect(
          [
            { value: 'star', label: 'Звезда' },
            { value: 'dot', label: 'Точка 2ГИС' }
          ],
          rat.kind || 'star',
          (v) => { currentContent.heroRatings[idx].kind = v; }
        )
      ),
      mkLabeled('Текст', mkInput('text', rat.textBefore, 'Текст перед ссылкой', (v) => { currentContent.heroRatings[idx].textBefore = v; })),
      mkLabeled('Ссылка-источник', mkInput('text', rat.linkText, 'Яндекс / 2ГИС', (v) => { currentContent.heroRatings[idx].linkText = v; })),
      mkLabeled('URL', mkInput('text', rat.href, '#contacts', (v) => { currentContent.heroRatings[idx].href = v; })),
      mkDelBtn('Удалить', () => {
        currentContent.heroRatings.splice(idx, 1);
        renderRatingsEditor();
      })
    );
    box.appendChild(card);
  });
}

function renderPricesEditor() {
  const tabs = document.getElementById('price-cat-tabs');
  const ed = document.getElementById('price-cat-editor');
  if (!tabs || !ed || !currentContent) return;

  tabs.replaceChildren();
  ed.replaceChildren();

  const cats = currentContent.priceCategories;
  if (cats.length === 0) return;
  if (activePriceCatIdx >= cats.length) activePriceCatIdx = cats.length - 1;

  cats.forEach((cat, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-tab' + (idx === activePriceCatIdx ? ' is-active' : '');
    btn.textContent = (cat.quickLabel || cat.title) + ' (' + ((cat.items && cat.items.length) || 0) + ')';
    btn.addEventListener('click', () => {
      activePriceCatIdx = idx;
      renderPricesEditor();
    });
    tabs.appendChild(btn);
  });

  const cat = cats[activePriceCatIdx];
  const metaGrid = document.createElement('div');
  metaGrid.className = 'form-grid two-col';

  const fQuick = document.createElement('label');
  fQuick.className = 'field';
  const sQ = document.createElement('span');
  sQ.textContent = 'Текст быстрой ссылки';
  fQuick.append(sQ, mkInput('text', cat.quickLabel, 'ТО', (v) => {
    cat.quickLabel = v;
    const activeTab = tabs.children[activePriceCatIdx];
    if (activeTab) activeTab.textContent = (v || cat.title) + ' (' + cat.items.length + ')';
  }));

  const fTitle = document.createElement('label');
  fTitle.className = 'field';
  const sT = document.createElement('span');
  sT.textContent = 'Название категории';
  fTitle.append(sT, mkInput('text', cat.title, 'Техническое обслуживание', (v) => { cat.title = v; }));

  metaGrid.append(fQuick, fTitle);
  ed.appendChild(metaGrid);

  const subHead = document.createElement('div');
  subHead.className = 'subblock-head';
  subHead.style.marginTop = '8px';
  const h = document.createElement('span');
  h.className = 'muted';
  h.textContent = 'Услуги категории (' + cat.items.length + ') — перетащите за ⋮⋮';

  const btnGroup = document.createElement('div');
  btnGroup.style.display = 'flex';
  btnGroup.style.gap = '8px';

  const addRowBtn = document.createElement('button');
  addRowBtn.type = 'button';
  addRowBtn.className = 'btn-secondary btn-sm';
  addRowBtn.textContent = '+ Добавить услугу';
  addRowBtn.addEventListener('click', () => {
    cat.items.push({ id: 'row-' + Date.now(), name: 'Новая услуга', price: 'от 1 000 ₽' });
    renderPricesEditor();
  });

  btnGroup.appendChild(addRowBtn);
  if (cats.length > 1) {
    btnGroup.appendChild(mkDelBtn('Удалить категорию', () => {
      cats.splice(activePriceCatIdx, 1);
      activePriceCatIdx = Math.max(0, activePriceCatIdx - 1);
      renderPricesEditor();
    }));
  }

  subHead.append(h, btnGroup);
  ed.appendChild(subHead);

  const rowsWrap = document.createElement('div');
  rowsWrap.className = 'stack-list';
  cat.items.forEach((row, rIdx) => {
    const r = document.createElement('div');
    r.className = 'row-grid row-price-drag sub-row-card';
    makeDraggableItem(r, 'price-' + activePriceCatIdx, rIdx, (fromIdx, toIdx) => {
      reorderArray(cat.items, fromIdx, toIdx);
      renderPricesEditor();
    });
    r.append(
      mkDragHandle('Перетащить услугу ' + (row.name || ''), (dir) => {
        reorderArray(cat.items, rIdx, rIdx + dir);
        renderPricesEditor();
      }),
      mkLabeled('Услуга', mkInput('text', row.name, 'Название услуги', (v) => { cat.items[rIdx].name = v; })),
      mkLabeled('Цена', mkInput('text', row.price, 'Цена', (v) => { cat.items[rIdx].price = v; })),
      mkDelBtn('Удалить', () => {
        cat.items.splice(rIdx, 1);
        renderPricesEditor();
      })
    );
    rowsWrap.appendChild(r);
  });
  ed.appendChild(rowsWrap);
}

function renderGalleryEditor() {
  const box = document.getElementById('gallery-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.galleryItems.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    makeDraggableItem(card, 'gallery', idx, (fromIdx, toIdx) => {
      reorderArray(currentContent.galleryItems, fromIdx, toIdx);
      renderGalleryEditor();
    });

    const top = document.createElement('div');
    top.className = 'row-grid row-gallery-drag';
    top.append(
      mkDragHandle('Перетащить фото ' + (item.title || ''), (dir) => {
        reorderArray(currentContent.galleryItems, idx, idx + dir);
        renderGalleryEditor();
      }),
      mkLabeled('Заголовок', mkInput('text', item.title, 'Заголовок фото', (v) => { currentContent.galleryItems[idx].title = v; })),
      mkLabeled(
        'Иконка',
        mkSelect(
          [
            { value: 'car', label: 'Автомобиль' },
            { value: 'lift', label: 'Подъёмник' },
            { value: 'wrench', label: 'Двигатель' },
            { value: 'tire', label: 'Колесо' },
            { value: 'parts', label: 'Детали' }
          ],
          item.icon || 'car',
          (v) => { currentContent.galleryItems[idx].icon = v; }
        )
      ),
      mkDelBtn('Удалить', () => {
        currentContent.galleryItems.splice(idx, 1);
        renderGalleryEditor();
      })
    );

    const bottom = document.createElement('div');
    bottom.className = 'form-grid two-col';
    bottom.append(
      mkLabeled('Описание', mkInput('text', item.text, 'Подпись к фото', (v) => { currentContent.galleryItems[idx].text = v; })),
      mkLabeled('URL фото', mkInput('url', item.src, 'URL изображения (опционально)', (v) => { currentContent.galleryItems[idx].src = v; }))
    );

    card.append(top, bottom);
    box.appendChild(card);
  });
}

function renderReviewsEditor() {
  const box = document.getElementById('reviews-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.reviewItems.forEach((rev, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    makeDraggableItem(card, 'reviews', idx, (fromIdx, toIdx) => {
      reorderArray(currentContent.reviewItems, fromIdx, toIdx);
      renderReviewsEditor();
    });

    const top = document.createElement('div');
    top.className = 'row-grid row-review-drag';
    top.append(
      mkDragHandle('Перетащить отзыв ' + (rev.name || ''), (dir) => {
        reorderArray(currentContent.reviewItems, idx, idx + dir);
        renderReviewsEditor();
      }),
      mkLabeled('Имя', mkInput('text', rev.name, 'Имя клиента', (v) => { currentContent.reviewItems[idx].name = v; })),
      mkLabeled('Авто', mkInput('text', rev.car, 'Автомобиль', (v) => { currentContent.reviewItems[idx].car = v; })),
      mkLabeled('Источник', mkInput('text', rev.from, 'Источник', (v) => { currentContent.reviewItems[idx].from = v; })),
      mkDelBtn('Удалить', () => {
        currentContent.reviewItems.splice(idx, 1);
        renderReviewsEditor();
      })
    );

    const ta = document.createElement('textarea');
    ta.rows = 3;
    ta.value = rev.text || '';
    ta.placeholder = 'Текст отзыва';
    ta.addEventListener('input', (e) => { currentContent.reviewItems[idx].text = e.target.value; });

    const bot = document.createElement('div');
    bot.className = 'form-grid two-col';
    bot.append(
      mkLabeled(
        'Иконка',
        mkSelect(
          [
            { value: 'car', label: 'Автомобиль' },
            { value: 'lift', label: 'Подъёмник' },
            { value: 'wrench', label: 'Ремонт' },
            { value: 'tire', label: 'Колесо' }
          ],
          rev.icon || 'car',
          (v) => { currentContent.reviewItems[idx].icon = v; }
        )
      ),
      mkLabeled('URL фото', mkInput('url', rev.src, 'URL фото (опционально)', (v) => { currentContent.reviewItems[idx].src = v; }))
    );

    card.append(top, mkLabeled('Текст отзыва', ta), bot);
    box.appendChild(card);
  });
}

function renderAboutCardsEditor() {
  const box = document.getElementById('about-cards-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.aboutCards.forEach((cardData, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';

    const top = document.createElement('div');
    top.className = 'row-grid row-gallery';
    top.append(
      mkInput('text', cardData.title, 'Заголовок карточки', (v) => { currentContent.aboutCards[idx].title = v; }),
      mkInput('text', cardData.number, '01', (v) => { currentContent.aboutCards[idx].number = v; }),
      mkDelBtn('Удалить', () => {
        currentContent.aboutCards.splice(idx, 1);
        renderAboutCardsEditor();
      })
    );

    const taP = document.createElement('textarea');
    taP.rows = 3;
    taP.value = (cardData.paragraphs || []).join('\n');
    taP.placeholder = 'Абзацы текста (по одному на строке)';
    taP.addEventListener('input', (e) => {
      currentContent.aboutCards[idx].paragraphs = e.target.value.split('\n');
    });

    const bot = document.createElement('div');
    bot.className = 'form-grid two-col';
    bot.append(
      mkInput('text', (cardData.tags || []).join(', '), 'Теги через запятую', (v) => {
        currentContent.aboutCards[idx].tags = v.split(',').map((s) => s.trim()).filter(Boolean);
      }),
      mkInput('text', (cardData.bullets || []).join(', '), 'Пункты с галочками (через запятую)', (v) => {
        currentContent.aboutCards[idx].bullets = v.split(',').map((s) => s.trim()).filter(Boolean);
      })
    );

    card.append(top, taP, bot);
    box.appendChild(card);
  });
}

function renderFooterColsEditor() {
  const box = document.getElementById('footer-cols-list');
  if (!box || !currentContent) return;
  box.replaceChildren();

  currentContent.footerColumns.forEach((col, colIdx) => {
    const card = document.createElement('div');
    card.className = 'item-card';

    const head = document.createElement('div');
    head.className = 'row-grid row-price';
    head.append(
      mkInput('text', col.title, 'Заголовок колонки', (v) => { currentContent.footerColumns[colIdx].title = v; }),
      (() => {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn-secondary btn-sm';
        addBtn.textContent = '+ Ссылка';
        addBtn.addEventListener('click', () => {
          currentContent.footerColumns[colIdx].links.push({
            id: 'fl-' + Date.now(),
            label: 'Новая ссылка',
            href: '#prices',
            action: ''
          });
          renderFooterColsEditor();
        });
        return addBtn;
      })(),
      mkDelBtn('Удалить колонку', () => {
        currentContent.footerColumns.splice(colIdx, 1);
        renderFooterColsEditor();
      })
    );
    card.appendChild(head);

    const linksWrap = document.createElement('div');
    linksWrap.className = 'stack-list';
    (col.links || []).forEach((lnk, lIdx) => {
      const r = document.createElement('div');
      r.className = 'row-grid row-footer-link';
      r.append(
        mkInput('text', lnk.label, 'Текст ссылки', (v) => {
          currentContent.footerColumns[colIdx].links[lIdx].label = v;
        }),
        mkInput('text', lnk.href, '#prices', (v) => {
          currentContent.footerColumns[colIdx].links[lIdx].href = v;
        }),
        mkSelect(
          [
            { value: '', label: 'Обычная ссылка' },
            { value: 'calc', label: 'Окно «Расчёт»' },
            { value: 'live', label: 'Окно «Веб-камера»' }
          ],
          lnk.action || '',
          (v) => { currentContent.footerColumns[colIdx].links[lIdx].action = v; }
        ),
        mkDelBtn('Удалить', () => {
          currentContent.footerColumns[colIdx].links.splice(lIdx, 1);
          renderFooterColsEditor();
        })
      );
      linksWrap.appendChild(r);
    });
    card.appendChild(linksWrap);

    box.appendChild(card);
  });
}

function populateEditor(data) {
  currentContent = ensureContentShape(data);

  const directFields = [
    'phone', 'hours', 'address', 'headerCtaText',
    'brandName', 'accentTheme', 'heroDescription', 'heroCtaText', 'heroReviewsBtnText',
    'pricesHeading', 'pricesNote',
    'galleryEyebrow', 'galleryHeading',
    'reviewsEyebrow', 'reviewsHeading', 'reviewsMoreText',
    'aboutEyebrow', 'aboutHeading', 'tagline', 'aboutText',
    'aboutCtaHeading', 'aboutCtaText', 'aboutCtaBtnText',
    'contactsEyebrow', 'contactsHeading', 'contactsCtaText',
    'city', 'contactEmail', 'contactTelegram', 'mapEmbedUrl', 'mapOrgUrl',
    'footerHeadline', 'footerSocialHeading', 'footerNote'
  ];

  directFields.forEach((key) => {
    const el = document.getElementById('ed-' + key);
    if (el) el.value = currentContent[key] || '';
  });

  const ctPhone = document.getElementById('ed-ct-phone');
  const ctHours = document.getElementById('ed-ct-hours');
  const ctAddr = document.getElementById('ed-ct-address');
  if (ctPhone) ctPhone.value = currentContent.phone || '';
  if (ctHours) ctHours.value = currentContent.hours || '';
  if (ctAddr) ctAddr.value = currentContent.address || '';

  const hlEl = document.getElementById('ed-heroLines');
  if (hlEl) hlEl.value = (currentContent.heroLines || []).join('\n');

  const bVal = document.getElementById('ed-badgeVal');
  const bLbl = document.getElementById('ed-badgeLbl');
  const bTags = document.getElementById('ed-aboutBadgeTags');
  if (bVal) bVal.value = (currentContent.metrics[0] && currentContent.metrics[0].value) || '1996';
  if (bLbl) bLbl.value = (currentContent.metrics[0] && currentContent.metrics[0].label) || '';
  if (bTags) bTags.value = (currentContent.aboutBadgeTags || []).join(', ');

  renderSocialEditor();
  renderNavEditor();
  renderRatingsEditor();
  renderPricesEditor();
  renderGalleryEditor();
  renderReviewsEditor();
  renderAboutCardsEditor();
  renderFooterColsEditor();
}

function readEditorFields() {
  if (!currentContent) return;
  const directFields = [
    'phone', 'hours', 'address', 'headerCtaText',
    'brandName', 'accentTheme', 'heroDescription', 'heroCtaText', 'heroReviewsBtnText',
    'pricesHeading', 'pricesNote',
    'galleryEyebrow', 'galleryHeading',
    'reviewsEyebrow', 'reviewsHeading', 'reviewsMoreText',
    'aboutEyebrow', 'aboutHeading', 'tagline', 'aboutText',
    'aboutCtaHeading', 'aboutCtaText', 'aboutCtaBtnText',
    'contactsEyebrow', 'contactsHeading', 'contactsCtaText',
    'city', 'contactEmail', 'contactTelegram', 'mapEmbedUrl', 'mapOrgUrl',
    'footerHeadline', 'footerSocialHeading', 'footerNote'
  ];

  directFields.forEach((key) => {
    const el = document.getElementById('ed-' + key);
    if (el) currentContent[key] = el.value.trim();
  });

  const hlEl = document.getElementById('ed-heroLines');
  if (hlEl) {
    const lines = hlEl.value.split('\n').map((s) => s.trim()).filter(Boolean);
    currentContent.heroLines = lines;
    if (lines[0]) currentContent.heroTitle = lines[0];
  }

  const bVal = document.getElementById('ed-badgeVal');
  const bLbl = document.getElementById('ed-badgeLbl');
  const bTags = document.getElementById('ed-aboutBadgeTags');
  if (bVal) currentContent.metrics[0].value = bVal.value.trim();
  if (bLbl) currentContent.metrics[0].label = bLbl.value.trim();
  if (bTags) {
    currentContent.aboutBadgeTags = bTags.value.split(',').map((s) => s.trim()).filter(Boolean);
  }
}

async function fetchRepoContent(cfg) {
  const url = 'https://api.github.com/repos/' +
    encodeURIComponent(cfg.owner) + '/' +
    encodeURIComponent(cfg.repo) + '/contents/' + CONTENT_PATH +
    '?ref=' + encodeURIComponent(cfg.branch);

  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + cfg.token
    }
  });

  if (!response.ok) {
    throw new Error('Ошибка GitHub API (' + response.status + '). Проверьте токен и путь ' + CONTENT_PATH);
  }

  const payload = await response.json();
  currentSha = payload.sha;
  const decoded = decodeBase64Utf8(payload.content);
  return JSON.parse(decoded);
}

async function commitRepoContent(cfg, contentObj) {
  const url = 'https://api.github.com/repos/' +
    encodeURIComponent(cfg.owner) + '/' +
    encodeURIComponent(cfg.repo) + '/contents/' + CONTENT_PATH;

  contentObj.updatedAt = new Date().toISOString();
  const body = {
    message: 'Обновление контента через админ-панель',
    content: encodeBase64Utf8(JSON.stringify(contentObj, null, 2)),
    sha: currentSha,
    branch: cfg.branch
  };

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + cfg.token,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error('Не удалось сохранить изменения (' + response.status + ')');
  }

  const result = await response.json();
  currentSha = result.content.sha;
}

function setLoggedInState(isLoggedIn) {
  document.getElementById('auth-section').hidden = isLoggedIn;
  document.getElementById('editor-section').hidden = !isLoggedIn;
  document.getElementById('logout-btn').hidden = !isLoggedIn;
}

document.addEventListener('DOMContentLoaded', async () => {
  const authForm = document.getElementById('auth-form');
  const authError = document.getElementById('auth-error');

  document.querySelectorAll('[data-sec]').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.dataset.sec));
  });

  const homeToggle = document.getElementById('home-toggle');
  const homeSublist = document.getElementById('home-sublist');
  if (homeToggle && homeSublist) {
    homeToggle.addEventListener('click', () => {
      const nextHidden = !homeSublist.hidden;
      homeSublist.hidden = nextHidden;
      homeToggle.setAttribute('aria-expanded', String(!nextHidden));
    });
  }

  /* Sync shared contact fields between Шапка and Контакты */
  const syncPair = (idA, idB, key) => {
    const a = document.getElementById(idA);
    const b = document.getElementById(idB);
    if (a && b) {
      a.addEventListener('input', () => { b.value = a.value; if (currentContent) currentContent[key] = a.value; });
      b.addEventListener('input', () => { a.value = b.value; if (currentContent) currentContent[key] = b.value; });
    }
  };
  syncPair('ed-phone', 'ed-ct-phone', 'phone');
  syncPair('ed-hours', 'ed-ct-hours', 'hours');
  syncPair('ed-address', 'ed-ct-address', 'address');

  if (window.__PREVIEW_CONTENT__) {
    setLoggedInState(true);
    populateEditor(window.__PREVIEW_CONTENT__);
  }

  const savedRaw = sessionStorage.getItem(SESSION_KEY);
  if (savedRaw && !window.__PREVIEW_CONTENT__) {
    try {
      sessionConfig = JSON.parse(savedRaw);
      const data = await fetchRepoContent(sessionConfig);
      setLoggedInState(true);
      populateEditor(data);
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      authError.textContent = '';

      const cfg = {
        owner: document.getElementById('cfg-owner').value.trim(),
        repo: document.getElementById('cfg-repo').value.trim(),
        branch: document.getElementById('cfg-branch').value.trim() || 'main',
        token: document.getElementById('cfg-token').value.trim()
      };

      try {
        const data = await fetchRepoContent(cfg);
        sessionConfig = cfg;
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(cfg));
        setLoggedInState(true);
        populateEditor(data);
      } catch (err) {
        authError.textContent = err.message;
      }
    });
  }

  document.getElementById('add-social-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.socialLinks.push({ id: 'soc-' + Date.now(), label: 'ВКонтакте', platform: 'vk', url: '#contacts' });
    renderSocialEditor();
  });

  document.getElementById('add-nav-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.navItems.push({ id: 'nav-' + Date.now(), label: 'Новый пункт', href: '#prices', subItems: [] });
    renderNavEditor();
  });

  document.getElementById('add-rating-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.heroRatings.push({ id: 'rat-' + Date.now(), kind: 'star', textBefore: 'Рейтинг на ', linkText: 'Яндекс', href: '#contacts' });
    renderRatingsEditor();
  });

  document.getElementById('add-price-cat-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.priceCategories.push({
      id: 'cat-' + Date.now(),
      quickLabel: 'Новая категория',
      title: 'Новая категория услуг',
      items: [{ id: 'row-' + Date.now(), name: 'Новая услуга', price: 'от 1 000 ₽' }]
    });
    activePriceCatIdx = currentContent.priceCategories.length - 1;
    renderPricesEditor();
  });

  document.getElementById('add-gallery-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.galleryItems.push({ id: 'gal-' + Date.now(), title: 'Новое фото', text: 'Описание', src: '', icon: 'car' });
    renderGalleryEditor();
  });

  document.getElementById('add-review-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.reviewItems.push({ id: 'rev-' + Date.now(), name: 'Клиент', car: 'Авто', from: 'Яндекс', src: '', icon: 'car', text: 'Текст отзыва' });
    renderReviewsEditor();
  });

  document.getElementById('add-about-card-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.aboutCards.push({
      id: 'ab-' + Date.now(),
      number: String(currentContent.aboutCards.length + 1).padStart(2, '0'),
      title: 'Новое преимущество',
      paragraphs: ['Описание преимущества'],
      tags: [],
      bullets: []
    });
    renderAboutCardsEditor();
  });

  document.getElementById('add-fcol-btn')?.addEventListener('click', () => {
    if (!currentContent) return;
    currentContent.footerColumns.push({
      id: 'fc-' + Date.now(),
      title: 'Новая колонка',
      links: [{ id: 'fl-' + Date.now(), label: 'Ссылка', href: '#prices', action: '' }]
    });
    renderFooterColsEditor();
  });

  document.getElementById('reload-btn')?.addEventListener('click', async () => {
    if (!sessionConfig) {
      showStatus('В локальном превью данные синхронизированы со студией.', false);
      return;
    }
    try {
      const data = await fetchRepoContent(sessionConfig);
      populateEditor(data);
      showStatus('Данные успешно обновлены из GitHub.', false);
    } catch (err) {
      showStatus(err.message, true);
    }
  });

  async function handlePublishClick() {
    readEditorFields();
    if (!sessionConfig) {
      showStatus('Режим превью: в боевой версии этот клик создаёт коммит в GitHub и запускает деплой Cloudflare Pages.', false);
      return;
    }
    try {
      await commitRepoContent(sessionConfig, currentContent);
      showStatus('Изменения отправлены в GitHub. Cloudflare Pages обновит публичный сайт в течение ~15 секунд.', false);
    } catch (err) {
      showStatus(err.message, true);
    }
  }

  document.getElementById('publish-btn')?.addEventListener('click', handlePublishClick);
  document.getElementById('publish-btn-bottom')?.addEventListener('click', handlePublishClick);

  document.getElementById('reset-btn')?.addEventListener('click', () => {
    populateEditor(DEFAULT_CONTENT);
    showStatus('Поля восстановлены из шаблона (нажмите «Сохранить и опубликовать» для отправки на сайт).', false);
  });

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    sessionConfig = null;
    setLoggedInState(false);
  });
});

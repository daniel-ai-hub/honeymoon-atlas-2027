'use strict';
// [適用天數, 中文名稱, 費用, 購票或參觀提醒, 官方來源, 連結語言]
const ticketChecked='2026/12/02';
const chineseSources={
  bali:[['烏布｜印尼觀光局（簡中）','https://www.indonesia.travel/cn/zh-cn/destination/bali-nusa-tenggara/bali/ubud'],['烏魯瓦圖｜印尼觀光局（簡中）','https://www.indonesia.travel/cn/zh-cn/destination/bali-nusa-tenggara/bali/uluwatu']],
  maldives:[['出行資訊｜馬爾地夫觀光局（簡中）','https://visitmaldives.com/index.php/cn/maldives/travel-information']],
  greece:[['希臘觀光局中文導覽手冊（簡中，非票價來源）','https://archivecollections.visitgreece.gr/entities/brochure/6adbeaec-28f9-4010-8124-04d5844d56ad']],
  nz:[['米佛峽灣｜紐西蘭旅遊局（簡中）','https://www.newzealand.com/cn/milford-sound/'],['南島旅行體驗｜紐西蘭旅遊局（簡中）','https://www.newzealand.com/cn/feature/11-must-do-kiwi-experiences-in-the-south-island/']]
};
const ticketGuide={
bali:[
 [[1],'峇里島外國旅客觀光費','IDR 150,000／人','這筆是峇里島觀光費，不是印尼簽證費，也不抵景點門票。事先用 Love Bali 查繳費方式並留存憑證。','https://www.indonesia.travel/cn/en/news-update/new-rules-for-foreign-tourists-in-bali-a-summary-you-dont-want-to-miss','英文',['IDR',[150000]]],
 [[3],'聖泉寺與德哥拉朗梯田','分開計費，按入口公告','寺廟參觀、淨身活動、置物與梯田園區的費用可能分開。參觀寺廟穿著合宜，先問包車司機停哪個入口。','https://www.indonesia.travel/id/en/travel-ideas/heritage/6-must-visit-temples-in-bali-to-experience-bliss','英文'],
 [[6],'烏魯瓦圖 Kecak 火舞','成人現場 IDR 150,000／人','這是表演業者網站刊登的現場票價，不含寺廟門票；線上通路與場次可能不同，建議先核對當日票價與表演場。','https://www.uluwatukecakdance.com/pesan-tiket/','印尼文',['IDR',[150000]]],
 [[7],'Padang Padang／Melasti 海灘','入口、車輛與設施費現場確認','這天只選一個海灘。若付了入場費，不代表躺椅、沖洗或停車都包含。','https://www.indonesia.travel/cn/zh-cn/destination/bali-nusa-tenggara/bali/uluwatu','簡中']
],
maldives:[
 [[1,2],'IMUGA 入境旅客申報','免費','在飛抵馬爾地夫的航班起飛前 96 小時內填寫。用移民局 IMUGA，不透過收費代辦。','https://imuga.immigration.gov.mv/notice/self-declaration','英文'],
 [[2,8],'機場與度假村快艇','依飯店與訂房方案','請飯店書面確認兩人來回、稅金、夜間末班與行李；不要假設全包房價就包含快艇。Centara 官網可查接駁說明。','https://www.centarahotelsresorts.com/centara/crf/transfer','英文'],
 [[3,4,5],'全包方案、特色餐廳與活動','依房價方案內容','以 Lobigili 的方案頁為例，訂前要把餐廳、出海、SPA、浮潛裝備及需預約項目逐條對過；不同島的規則不通用。','https://www.coloursofoblu.com/oblu-select-lobigili/lobi-plan','英文']
],
punta:[
 [[1,2,9],'多明尼加入出境 eTicket','免費','搭商業航班入境及離境都要填；辦理航空公司報到前完成，入、出境 QR 各留一份截圖。','https://www.godominicanrepublic.com/travel/entry-requirements','英文'],
 [[4,7],'Saona 島一日遊','依船型、出發地與接送報價','沒有把所有行程都涵蓋的固定官網票價。下單核對飯店接送、船型、午餐、保護區費及天候退費；通常從 Bayahíbe 一帶搭船。','https://www.godominicanrepublic.com/things-to-do/isla-saona','英文'],
 [[3,5,6],'Cap Cana 飯店活動','依全包方案，升級另價','酒類、SPA、主廚餐桌與出海不要假設都包含；到店先訂想吃的餐廳，避免外出日和固定用餐時段衝突。','https://www.godominicanrepublic.com/destinations/punta-cana','英文']
],
mauritius:[
 [[4],'Chamarel 七色土、瀑布與象龜','外國成人票以園區售票頁為準','可在入口購票，官網接受信用卡或模里西斯盧比現金。七色土和瀑布觀景點都在園區內，咖啡莊園導覽另問。','https://chamarel7colouredearth.com/','英文'],
 [[3],'Le Morne Brabant 登山','嚮導與接送依業者報價','只想看山景可選公共海灘；若要登山，先看天候和路線，再向合法嚮導確認集合、取消與體能要求。','https://tourism.govmu.org/Pages/Services/Tourist-Sites.aspx','英文'],
 [[8],'鹿島船遊','船班或一日團按日期報價','先分清單純來回船票與含餐套裝，再查東岸出發碼頭和取消條款；不是住北岸就從飯店門口發船。','https://tourism.govmu.org/Pages/Services/Tourist-Sites.aspx','英文']
],
greece:[
 [[3],'雅典衛城與山坡遺址','成人一般票 €30／人','這是山上的衛城，不含衛城博物館。官網選日期與入場時段，想避暑可先看早場。','https://www.hh.gr/en/destinations/acropolis-of-athens/','英文',['EUR',[30]]],
 [[3],'衛城博物館','成人一般票 €20／人','和衛城是兩張票。不符合官網優惠條件就選一般票，可到櫃台或線上購票。','https://www.theacropolismuseum.gr/en/plan-your-visit','英文',['EUR',[20]]],
 [[8,11],'聖托里尼 → 米洛斯渡輪','依日期、船班和艙等','先查直達船是否有班次。希臘海島的港口和機場不在同一處，往雅典時也別把港口碼頭當成機場。','https://www.seajets.com/','英文'],
 [[7,10],'火山／Kleftiko 船遊','依業者及班次','按出發港、船遊長度、海況取消和改期政策比價；Kleftiko 是米洛斯當地活動，別訂成從聖托里尼出發。','https://www.visitgreece.gr/en/islands/Cicladi/Milos','英文']
],
italy:[
 [[2],'米蘭大教堂','依是否上屋頂、走樓梯或搭電梯','如果只想逛廣場不用買門票；要上屋頂才選含屋頂票，並確認票券是否也包含教堂。','https://www.duomomilano.it/en/','英文'],
 [[4,5],'Seceda／Alpe di Siusi 纜車','依路線、單程／來回及季節','兩天是不同纜車，不以同一張票推估。六月初或九月底先確認開放和末班，再決定要買單線還是多日通票。','https://www.valgardena.it/en/summer-holidays-dolomites/lifts/','英文'],
 [[9],'烏菲茲美術館','成人單館：當天買 €25；預購 €29','預購較貴，但熱門日期較能鎖定時段。瓦薩里走廊不是這張單館票，通常需選包含走廊的票。','https://www.uffizi.it/en/tickets','英文',['EUR',[25, 29]]],
 [[13],'羅馬競技場 24 小時基本票','成人全票 €18／人','有競技場時段和古羅馬廣場／帕拉蒂尼山。基本票不含競技場地下層與競技場地板，想看要選別的票種。','https://colosseo.it/en/tickets/colosseum-roman-forum-palatine/','英文',['EUR',[18]]]
],
nz:[
 [[6],'Hooker Valley／Kea Point 步道','官網重點是開放狀態，不是購票','出發早上查 DOC 的橋梁與限流。走不到預定路段就改 Kea Point；不要把私人導覽費當成步道門票。','https://www.doc.govt.nz/hooker-valley-track/','英文'],
 [[12],'米佛峽灣遊船：RealNZ Signature','NZD 199 起；依日期確認','比價時分清純遊船和含巴士接送的方案；自駕停車和餐食不視為包含。若不想開山路，再買蒂阿瑙接駁套票。','https://www.realnz.com/en/experiences/day-cruises/milford-sound-signature-cruise/','英文',['NZD',[199]]],
 [[11,12],'米佛峽灣公路','自駕另抓停車與油費','先查路況和停車報到步行時間。遊船公司的報到時間不是從蒂阿瑙出發的時間。','https://www.doc.govt.nz/milfordroad/','英文']
],
iceland:[
 [[3],'Þingvellir 國家公園指定停車場','五座以下小客車 ISK 1,000／車','這是車輛停車服務費，不是每人門票；同一天可用於 P1、P2、P5。自駕記得用租車車牌結帳。','https://www.thingvellir.is/en/service/parking-service/','英文',['ISK',[1000]]],
 [[4],'Reynisfjara 黑沙灘','停車與臨時封閉依現場公告','這段先看風浪及警示，而不是看買票了沒。遇管制不要進入，直接改瀑布或維克小鎮。','https://safetravel.is/','英文'],
 [[5],'冰河湖、鑽石沙灘與冰川團','冰河湖停車：五座以下 ISK 1,110／車','這是國家公園在冰河湖收的停車服務費；船遊與冰川嚮導另計，預約時看集合點與天候退改。','https://www.vatnajokulsthjodgardur.is/en/communities--businesses/pricelist','英文',['ISK',[1110]]]
],
argentina:[
 [[6,7],'冰川國家公園：Perito Moreno 冰川','一般票 ARS 50,000／人','選 Los Glaciares；票表另一個叫 Perito Moreno 的國家公園是不同景點。門票不含遊船、交通或冰川健行。','https://www.argentina.gob.ar/parquesnacionales/tarifas','西文',['ARS',[50000]]],
 [[9,10],'冰川國家公園：El Chaltén 收費入口','一般票 ARS 50,000／人','票表列 Los Glaciares – Portada El Chaltén。進山前查當天走的入口與是否適用多日票，不直接沿用冰川南區舊票。','https://www.argentina.gob.ar/parquesnacionales/tarifas','西文',['ARS',[50000]]],
 [[12],'火地島國家公園','一般票 ARS 40,000／人','園區票不等於世界盡頭火車票。要搭火車再另外看時段、進出園方式和預算。','https://www.argentina.gob.ar/parquesnacionales/tarifas','西文',['ARS',[40000]]]
],
'south-africa':[
 [[3,5],'桌山纜車','成人線上來回 ZAR 475／人','此價公布適用至 2027/06/30。本路線推薦 9–10 月，出發前務必查新價。2026/12/15 起標準票改為抵達前向官方通路線上買；遇強風可能停駛。','https://www.tablemountain.net/our-blog/visiting-table-mountain-this-festive-season-book-your-cableway-tickets-online','英文',['ZAR',[475]]],
 [[4],'好望角與 Boulders 企鵝棧道','外國成人：好望角 ZAR 592；Boulders ZAR 282／人','兩處分開收保育費。這組費率適用 2026/11/01–2027/10/31；Cape Point 園內纜車另外買。','https://www.sanparks.org/wp-content/uploads/2026/02/daily_conservation_fees_2026_27.pdf','英文',['ZAR',[592, 282]]],
 [[7],'Franschhoek 酒莊電車','成人 Hop-On Hop-Off ZAR 370／人','這張是交通路線票，品酒及午餐不含。若想搭特定路線和時段，建議預約再安排餐廳。','https://winetram.co.za/hop-on-hop-off/','英文',['ZAR',[370]]],
 [[9,10,11],'私人保護區 Safari Lodge','依住宿方案報價','確認早晚巡遊、餐費、保育費與機場接送是否包含。Kruger 國家公園的費率不能直接套用到私人保護區。','https://www.sanparks.org/parks/kruger','英文']
]};
const zhMaps={
 'Tegallalang Rice Terrace Bali':'德哥拉朗梯田',
 'Tirta Empul Temple Bali':'聖泉寺',
 'Ubud Palace Bali':'烏布皇宮',
 'Ubud Art Market Bali':'烏布藝術市場',
 'Uluwatu Temple Bali':'烏魯瓦圖寺',
 'Kecak Fire Dance Uluwatu Bali':'烏魯瓦圖火舞',
 'Isla Saona Dominican Republic':'Saona 島',
 'Chamarel Seven Coloured Earth Mauritius':'Chamarel 七色土',
 'Ile aux Cerfs Mauritius':'鹿島',
 'Acropolis of Athens':'雅典衛城',
 'Acropolis Museum Athens':'衛城博物館',
 'Athinios Port Santorini':'聖托里尼渡輪港',
 'Adamas Port Milos':'米洛斯 Adamas 港',
 'Sarakiniko Beach Milos':'米洛斯白色岩岸',
 'Duomo di Milano':'米蘭大教堂',
 'Uffizi Galleries Florence':'烏菲茲美術館',
 'Colosseum Rome':'羅馬競技場',
 'Roman Forum Rome':'古羅馬廣場',
 'Hooker Valley Track White Horse Hill Car Park':'胡克谷步道停車場',
 'Kea Point Track Aoraki':'Kea Point 步道',
 'Milford Sound Visitor Terminal':'米佛峽灣遊船碼頭',
 'Thingvellir National Park Iceland':'Þingvellir 國家公園',
 'Reynisfjara Beach Iceland':'雷尼斯黑沙灘',
 'Jokulsarlon Glacier Lagoon':'傑古沙龍冰河湖',
 'Diamond Beach Iceland':'鑽石沙灘',
 'Pasarelas Glaciar Perito Moreno Argentina':'佩里托莫雷諾冰川觀景步道',
 'Portal Base Fitz Roy Avenida San Martin El Chalten':'共同起點｜Fitz Roy 鎮北登山口（Av. San Martín 盡頭）',
 'Laguna Capri El Chalten':'短版折返點｜Laguna Capri 湖',
 'Laguna de los Tres El Chalten':'長版折返點｜Laguna de los Tres 三湖',
 'Ushuaia Airport USH':'烏斯懷亞機場（USH）',
 'Tierra del Fuego National Park Ushuaia':'火地島國家公園',
 'Table Mountain Aerial Cableway Cape Town':'桌山纜車',
 'Cape Point South Africa':'好望角 Cape Point',
 'Boulders Beach Simonstown':'Boulders 企鵝海灘',
 'Franschhoek Wine Tram Terminal':'Franschhoek 酒莊電車站'
};

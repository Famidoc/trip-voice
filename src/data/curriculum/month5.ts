import type { Lesson } from '../../types';

/**
 * Month 5: 行前實戰總複習 (Weeks 19–22, 20 lessons)
 * Focus: 跨場景綜合串聯、快語速盲聽、歐洲多國高頻互動、出發前 10 天全流程口袋總演練
 */
export const MONTH5_LESSONS: Lesson[] = [
  // Week 19: 跨場景實戰串聯
  {
    id: 'w19-d1', order: 91, month: 5, week: 19, dayInWeek: 1,
    title: '實戰串聯：下機直奔市區飯店', subtitle: '從領行李到寄放房卡一氣呵成', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w19-d1-p1', en: 'We just landed from Taipei—could you point us to the express train?', zh: '我們剛從台北降落，可以指引我們去機場快線嗎？', linkingNote: '快速從機場切換至交通場景，重點抓方向與票價。', variants: ['tap contactless', 'city center'] },
      { id: 'w19-d1-p2', en: 'We are a few hours early, so storing our bags first would be ideal.', zh: '我們早到了幾小時，先寄放行李就太理想了。', linkingNote: 'ideal 唸作「eye-DEAL」，語氣輕鬆自然。', variants: ['until check-in', 'grab lunch nearby'] },
      { id: 'w19-d1-p3', en: 'Just checking—does the rate include breakfast and city tax?', zh: '順便確認一下，房價包含早餐和城市稅嗎？', linkingNote: 'Just checking 讓確認聽起來一點也不咄咄逼人。', variants: ['deposit hold', 'checkout time'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, we just landed—can we tap Apple Pay for the express train?', zh: '不好意思我們剛降落，機場快線能直接刷 Apple Pay 嗎？' },
      { speaker: 'local', roleLabel: '機場人員', en: 'Yes, tap right at the barrier. It runs every fifteen minutes.', zh: '可以，閘門直接刷，每十五分鐘一班。' },
      { speaker: 'me', roleLabel: '我', en: 'Brilliant! And once we reach downtown, is it easy to walk to Old Town?', zh: '太好了！到市區後走路去老城方便嗎？' },
      { speaker: 'local', roleLabel: '機場人員', en: 'Super easy—less than ten minutes from the north exit.', zh: '超方便，北出口走不到十分鐘。' },
    ],
    roleplay: {
      partnerRole: '倫敦希斯洛接應大使',
      context: '練習用三句話俐落搞定機場快線感應付款與到市區後的銜接方式。',
      openingEn: 'Welcome to London! First time flying into Heathrow?',
      openingZh: '歡迎來到倫敦！第一次飛希斯洛機場嗎？',
      goalZh: '問清快線月台、付款方式及到市中心後的轉乘/步行距離。',
    },
  },
  {
    id: 'w19-d2', order: 92, month: 5, week: 19, dayInWeek: 2,
    title: '實戰串聯：咖啡廳到美術館半日遊', subtitle: '內用、借廁所、買票與寄包連貫練', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w19-d2-p1', en: 'One oat flat white to have in, and could I get the restroom code?', zh: '一杯燕麥奶澳白內用，另外可以給我廁所密碼嗎？', linkingNote: '一句話流暢合併兩項需求，節約排隊時間。', variants: ['takeaway', 'receipt'] },
      { id: 'w19-d2-p2', en: 'We have 11 o’clock timed tickets—is this the fast-track queue?', zh: '我們有十一點預約票，這條是快速通道嗎？', linkingNote: 'fast-track / timed entry 是熱門景點必聽詞。', variants: ['cloakroom', 'audio guide'] },
      { id: 'w19-d2-p3', en: 'Where is the best spot in the gallery for a photo without flash?', zh: '請問館內哪個點最適合不開閃光燈拍照？', linkingNote: '展現懂規矩又熱愛藝術的旅人態度。', variants: ['main hall', 'rooftop terrace'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, we have 11 AM timed tickets. Is this the right line?', zh: '嗨我們有十一點預約票，是排這條嗎？' },
      { speaker: 'local', roleLabel: '工作人員', en: 'Yep, right here—just pop your backpack in the lockers first.', zh: '對就是這條，先把後背包放進置物櫃。' },
      { speaker: 'me', roleLabel: '我', en: 'Got it! Do I need a coin for the locker?', zh: '了解！置物櫃需要投硬幣嗎？' },
      { speaker: 'local', roleLabel: '工作人員', en: 'One euro coin, and you get it right back afterward.', zh: '一枚一歐元硬幣，結束後會退還給您。' },
    ],
    roleplay: {
      partnerRole: '博物館入口導覽員',
      context: '同時確認預約入口、置物櫃硬幣需求與是否能無閃光燈拍照。',
      openingEn: 'Morning! Tickets ready? Let me know if you have bags to store.',
      openingZh: '早安！門票準備好了嗎？有包包要寄放可以跟我說喔。',
      goalZh: '確認排隊通道、寄物櫃規定與館內拍照規則。',
    },
  },
  {
    id: 'w19-d3', order: 93, month: 5, week: 19, dayInWeek: 3,
    title: '實戰串聯：預約晚餐到優雅結帳', subtitle: '從候位到分卡 AA 零卡頓', category: 'review', accent: 'US',
    phrases: [
      { id: 'w19-d3-p1', en: 'Just tap water for the table, and we would love to share two starters.', zh: '我們這桌只要一般飲用水就好，前菜想點兩道一起分。', linkingNote: 'starters（英）／appetizers（美），指前菜。', variants: ['house wine', 'main courses'] },
      { id: 'w19-d3-p2', en: 'Could we double check this dish is nut-free before placing the order?', zh: '點餐前可以再確認一下這道沒有堅果嗎？', linkingNote: 'double check 在送單前說最保險。', variants: ['shellfish-free', 'less spicy'] },
      { id: 'w19-d3-p3', en: 'We are ready for the check—no rush, and could we split it evenly?', zh: '我們準備結帳了，不急，可以幫我們平分嗎？', linkingNote: '禮貌又有節奏感。', variants: ['service included', 'box to go'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'Good evening! Welcome to Bistro Oak—drinks first?', zh: '晚安歡迎光臨！要先點飲料嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Just tap water for now, and could we double check if the pesto has pine nuts?', zh: '先來一般飲用水，想確認青醬裡面有松子嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'It does, actually! I can ask the chef to swap it for tomato basil sauce.', zh: '裡面有喔！我可以請主廚換成番茄羅勒醬。' },
      { speaker: 'me', roleLabel: '我', en: 'That would be wonderful, thank you so much!', zh: '那真是太棒了，非常感謝！' },
    ],
    roleplay: {
      partnerRole: '五星好評餐館侍者',
      context: '完整走一次點水、確認堅果過敏、請教推薦菜並完成結帳。',
      openingEn: 'Good evening! Have you got a reservation or just walking in?',
      openingZh: '晚安！請問有訂位還是現場候位呢？',
      goalZh: '點免費水、提醒過敏並詢問能否分食及服務費是否內含。',
    },
  },
  {
    id: 'w19-d4', order: 94, month: 5, week: 19, dayInWeek: 4,
    title: '實戰串聯：逛街、試穿、退稅與寄放', subtitle: '戰利品滿載也不慌亂', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w19-d4-p1', en: 'If I hit the tax-free minimum, could I combine receipts from today?', zh: '如果我有達到退稅門檻，可以合併今天的收據嗎？', linkingNote: '百貨公司通常同日可合併，街邊獨立店不行。', variants: ['single transaction', 'Global Blue'] },
      { id: 'w19-d4-p2', en: 'Could I hold this item behind the counter while I grab coffee?', zh: '我去買杯咖啡時，可以先幫我把這件留櫃檯嗎？', linkingNote: '歐美店員大多很願意暫時保留（hold it for an hour）。', variants: ['pick it up later', 'larger size'] },
      { id: 'w19-d4-p3', en: 'Could you please pack it securely so it survives the flight home?', zh: '可以幫我包裝牢固一點，方便我帶上飛機回國嗎？', linkingNote: '買陶瓷、玻璃或酒類必說這句！', variants: ['bubble wrap', 'fragile sticker'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'These ceramic mugs are gorgeous! Can you pack them securely for flying?', zh: '這對陶瓷杯超美！可以幫我包好方便帶上飛機嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Of course, I will double-wrap each one in bubble wrap.', zh: '當然，我會每個都用氣泡紙包兩層。' },
      { speaker: 'me', roleLabel: '我', en: 'Awesome—and if I spend over 100 euros, can I get a tax-free form?', zh: '太好了！如果滿一百歐可以開退稅單嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Yes, just show your passport when we ring it up.', zh: '可以的，結帳時出示護照即可。' },
    ],
    roleplay: {
      partnerRole: '歐洲設計選物店店長',
      context: '買易碎伴手禮並達退稅門檻，同時要求氣泡紙包裝與退稅單。',
      openingEn: 'Love your taste! Bringing these back home as gifts?',
      openingZh: '品味超好！要帶這些回國當禮物嗎？',
      goalZh: '請店員防撞包裝、詢問退稅門檻並出示護照資料。',
    },
  },
  {
    id: 'w19-d5', order: 95, month: 5, week: 19, dayInWeek: 5,
    title: '實戰串聯：突發狀況三連發', subtitle: '誤點＋頭痛＋問藥房冷靜處理', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w19-d5-p1', en: 'First things first—I need to rebook my canceled train and find a pharmacy.', zh: '先處理要緊的，我需要改訂取消的火車並找間藥局。', linkingNote: 'First things first 是釐清優先順序的漂亮開場。', variants: ['urgent care', 'station desk'] },
      { id: 'w19-d5-p2', en: 'Could I pause and write down the exact platform number?', zh: '我可以停一下把確切的月台號碼寫下來嗎？', linkingNote: '壓力大時放慢節奏把關鍵字記下最可靠。', variants: ['take a photo of the screen', 'confirm the time'] },
      { id: 'w19-d5-p3', en: 'You have been so patient—thank you for helping me sort everything out.', zh: '您真的太有耐心了，謝謝幫我把每件事都理清楚。', linkingNote: '溫柔有禮讓原本緊張的一天瞬間轉好。', variants: ['truly grateful', 'made my day'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Sorry, first things first—where do I rebook the canceled 4 PM train?', zh: '抱歉先問最重要的，請問取消的四點列車要去哪改票？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Right at Window 3, and the next departure is 4:40 from Platform 8.', zh: '就在三號窗口，下一班四點四十從第八月台開。' },
      { speaker: 'me', roleLabel: '我', en: 'Let me jot that down: 4:40, Platform 8. And is there a pharmacy inside the station?', zh: '我記一下：四點四十、第八月台。請問站內有藥局嗎？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Yes, right next to the newsstand on your left.', zh: '有，就在你左邊書報攤旁邊。' },
    ],
    roleplay: {
      partnerRole: '車站旅客救援組人員',
      context: '練習同時處理兩項小突發並保持沉著冷靜、逐項記下關鍵數字。',
      openingEn: 'Hey, you look like you have a lot going on—how can I help first?',
      openingZh: '嗨看起來你碰上不少狀況，先幫你處理哪一件事？',
      goalZh: '沉著確認改票窗口、下一班時間月台及藥局位置。',
    },
  },

  // Week 20: 快語速盲聽與精準提問
  {
    id: 'w20-d1', order: 96, month: 5, week: 20, dayInWeek: 1,
    title: '盲聽挑戰：登機口與車站廣播', subtitle: '學會只抓「數字＋動詞＋地點」', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w20-d1-p1', en: 'Final boarding call for flight LH902 at gate B22.', zh: 'LH902 班機最後登機廣播，請至 B22 登機門。', linkingNote: '聽到 final call 或 last call 立刻確認是不是自己的班號！', variants: ['gate change', 'boarding now'] },
      { id: 'w20-d1-p2', en: 'The train approaching Platform 5 does not stop at East Croydon.', zh: '第五月台進站的列車不停靠 East Croydon 站。', linkingNote: '快車（fast/express）常跳站，聽到 does not stop 一定要警覺！', variants: ['rear coaches', 'change at'] },
      { id: 'w20-d1-p3', en: 'Excuse me, did that announcement say our train moved to platform nine?', zh: '不好意思，剛才的廣播是說我們的車改到第九月台了嗎？', linkingNote: '聽不清廣播馬上問旁邊當地乘客最快！', variants: ['delayed twenty minutes', 'cancelled'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '鄰座乘客', en: 'Heads up, they just switched the gate to B22!', zh: '提醒一下，剛剛廣播把登機門換到 B22 了！' },
      { speaker: 'me', roleLabel: '我', en: 'Oh, thank goodness you caught that! Is that for the Zurich flight?', zh: '天哪幸好你聽到了！是飛蘇黎世那班嗎？' },
      { speaker: 'local', roleLabel: '鄰座乘客', en: 'Yes, final boarding call is in about ten minutes.', zh: '對，大概十分鐘後就要最後登機了。' },
      { speaker: 'me', roleLabel: '我', en: 'Let us head straight over—thanks so much!', zh: '那我趕緊過去，真的太感謝了！' },
    ],
    roleplay: {
      partnerRole: '同班機熱心乘客',
      context: '廣播很吵沒聽清，迅速向旁邊乘客確認是不是自己的班機或火車換了月台。',
      openingEn: 'Did you hear that? Sounds like they moved something to platform nine.',
      openingZh: '你有聽到嗎？好像改到第九月台了。',
      goalZh: '確認是哪一班車/飛機、新登機門或月台以及剩幾分鐘。',
    },
  },
  {
    id: 'w20-d2', order: 97, month: 5, week: 20, dayInWeek: 2,
    title: '盲聽挑戰：電話語音與預約確認', subtitle: '沒有嘴型輔助也能聽懂重點', category: 'review', accent: 'US',
    phrases: [
      { id: 'w20-d2-p1', en: 'Press two for reservations, or stay on the line for an operator.', zh: '預約請按二，或留在線上等候總機人員。', linkingNote: '歐美客服電話常有長語音，耐心聽關鍵字 representative / operator。', variants: ['speak to an agent', 'business hours'] },
      { id: 'w20-d2-p2', en: 'Could you text or email me that confirmation number?', zh: '可以把那個確認編號傳簡訊或寄信給我嗎？', linkingNote: '電話中怕聽錯英數混雜代碼時的神句！', variants: ['read it phonetically', 'repeat slowly'] },
      { id: 'w20-d2-p3', en: 'Sorry, you are breaking up a little—could you repeat the time?', zh: '抱歉訊號有點斷斷續續，可以重複一下時間嗎？', linkingNote: 'breaking up = 通話斷訊，超道地。', variants: ['bad reception', 'call right back'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Sorry, you are breaking up a little—did you say 6:30 PM?', zh: '抱歉有點斷訊，您是說晚上六點半嗎？' },
      { speaker: 'local', roleLabel: '餐廳客服', en: 'Yes, 6:30 PM under Chang. Confirmation code is K-9-4.', zh: '對，六點半 Chang，確認碼是 K-9-4。' },
      { speaker: 'me', roleLabel: '我', en: 'Could you email that confirmation code to me just to be safe?', zh: '保險起見可以寄信給我那個確認碼嗎？' },
      { speaker: 'local', roleLabel: '餐廳客服', en: 'Of course, sending it over right now!', zh: '當然可以，馬上寄給您！' },
    ],
    roleplay: {
      partnerRole: '訊號不太穩的接線生',
      context: '電話裡確認訂位時間與代碼，遇斷訊時自然反映並要求寄信備查。',
      openingEn: 'Hi, calling to confirm your table—did you prefer 6:30 or 7:15?',
      openingZh: '嗨打來確認您的訂位，偏好六點半還是七點十五？',
      goalZh: '敲定時間、反映有點聽不清並請對方寄出書面確認碼。',
    },
  },
  {
    id: 'w20-d3', order: 98, month: 5, week: 20, dayInWeek: 3,
    title: '盲聽挑戰：餐廳快問菜單推薦', subtitle: '用反問句掌控對話節奏', category: 'review', accent: 'US',
    phrases: [
      { id: 'w20-d3-p1', en: 'Wait—that sounded amazing! Which dish had the roasted garlic?', zh: '等等那聽起來超讚！是哪一道有烤大蒜？', linkingNote: '當服務生一口氣背五道今日特餐，直接鎖定一道反問！', variants: ['the spicy one', 'the seafood special'] },
      { id: 'w20-d3-p2', en: 'Could you point to that item on the menu for me?', zh: '可以幫我在菜單上指一下那一道嗎？', linkingNote: '口頭特餐沒印在菜單上時，請對方說價格也不失禮。', variants: ['how much is the special', 'comes with sides'] },
      { id: 'w20-d3-p3', en: 'If I had to pick just one, which would you order yourself?', zh: '如果只能選一道，你自己會點哪一道？', linkingNote: '讓對方幫你做決定，常常命中率 100%！', variants: ['your top pick', 'never fails'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'Today we have pan-seared sea bass with fennel, slow-braised short rib, and lemon truffle pasta.', zh: '今天有香煎海鱸配茴香、慢燉牛小排跟檸檬松露麵。' },
      { speaker: 'me', roleLabel: '我', en: 'Whoa, they all sound amazing! If you had to pick one, which is your favorite?', zh: '哇全部聽起來都超棒！如果只能選一道你最推哪個？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Honestly, the lemon truffle pasta—everyone raves about it.', zh: '老實說檸檬松露麵，每個人吃過都大讚。' },
      { speaker: 'me', roleLabel: '我', en: 'Sold! We will take that one and the sea bass to share.', zh: '成交！我們就點那道跟海鱸魚一起分。' },
    ],
    roleplay: {
      partnerRole: '超快語速介紹特餐的服務生',
      context: '服務生像念 rap 一樣講完三道今日特餐，用聰明反問鎖定最招牌的一道。',
      openingEn: 'Evening specials are wild mushroom soup, duck confit with crispy potatoes, and grilled octopus!',
      openingZh: '今晚特餐是野菇湯、脆皮馬鈴薯油封鴨和炭烤章魚！',
      goalZh: '針對其中一道反問詳情或價格，並請對方選出自己最推的一道。',
    },
  },
  {
    id: 'w20-d4', order: 99, month: 5, week: 20, dayInWeek: 4,
    title: '盲聽挑戰：長距離問路與地標筆記', subtitle: '把 30 秒說明濃縮成 3 個步驟', category: 'review', accent: 'AU',
    phrases: [
      { id: 'w20-d4-p1', en: 'So step one is the blue bridge, then turn right at the pub, right?', zh: '所以第一步是藍橋，然後在酒館右轉對嗎？', linkingNote: '用自己的話拆成 1-2-3 確認，記憶率飆升。', variants: ['second light', 'up the hill'] },
      { id: 'w20-d4-p2', en: 'Is that shortcut safe to walk after dark?', zh: '請問那條捷徑天黑之後走安全嗎？', linkingNote: '安全永遠優先！晚間寧願走燈光明亮的大路。', variants: ['main road instead', 'well-lit street'] },
      { id: 'w20-d4-p3', en: 'Got it locked in—appreciate the local tip!', zh: '完全記住了，謝謝你的在地指引！', linkingNote: '輕鬆有力的收尾。', variants: ['easy enough', 'cheers for that'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '居民', en: 'Cut through the park, cross the footbridge, follow the tram line until the clock tower.', zh: '穿過公園、過人行橋，沿電車線走到鐘樓。' },
      { speaker: 'me', roleLabel: '我', en: 'So park, footbridge, then follow the tram to the clock tower—got it!', zh: '所以公園、人行橋，再沿電車線到鐘樓，懂了！' },
      { speaker: 'local', roleLabel: '居民', en: 'Spot on! Only takes about twelve minutes.', zh: '完全正確！只要約十二分鐘。' },
      { speaker: 'me', roleLabel: '我', en: 'Is that park okay to walk through after dark?', zh: '那個公園天黑後穿過安全嗎？' },
    ],
    roleplay: {
      partnerRole: '當地晨跑居民',
      context: '聽懂一段三步驟捷徑並用複誦確認，順便問天黑後走這條安不安全。',
      openingEn: 'Just duck past the library, go over the stone bridge, and follow the river path to the market.',
      openingZh: '從圖書館旁邊穿過去、過石橋，沿河邊步道走到市集。',
      goalZh: '將指示複誦確認為三步驟，並詢問晚上適不適合走這條路。',
    },
  },
  {
    id: 'w20-d5', order: 100, month: 5, week: 20, dayInWeek: 5,
    title: '百課里程碑！自信表達自己的意見', subtitle: '從「存活」進化成「享受聊天」', category: 'review', accent: 'US',
    phrases: [
      { id: 'w20-d5-p1', en: 'Actually, I am open to suggestions—what feels most authentic?', zh: '其實我都很開放，什麼體驗最道地呢？', linkingNote: '恭喜你來到第 100 堂！這句讓對方更樂於分享深度文化。', variants: ['hidden gem', 'off the beaten path'] },
      { id: 'w20-d5-p2', en: 'That reminds me of a small mountain town back home in Taiwan.', zh: '這讓我想起台灣故鄉的一座小山城。', linkingNote: '開始能把旅行所見跟自己的生命經驗連結！', variants: ['similar vibe', 'totally different charm'] },
      { id: 'w20-d5-p3', en: 'Honestly, moments like this are why we love traveling.', zh: '老實說，像這樣子的片刻就是我們熱愛旅行的原因。', linkingNote: '帶著這份從容與喜悅，迎接最後兩週的出發倒數！', variants: ['unforgettable', 'glad we came'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '民宿主人', en: 'How are you liking this quiet village compared to the big cities?', zh: '跟大城市比起來，你們喜歡這個安靜的小村莊嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'We adore it! Honestly, it reminds me of a cozy mountain town in Taiwan.', zh: '我們超喜歡！老實說它讓我想起台灣溫暖的山城。' },
      { speaker: 'local', roleLabel: '民宿主人', en: 'That makes me so happy to hear! Are you free for coffee tomorrow morning?', zh: '聽了真開心！明早有空一起喝杯咖啡嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'We would love that—moments like this are why we love traveling!', zh: '非常樂意！這樣的片刻就是我們熱愛旅行的原因！' },
    ],
    roleplay: {
      partnerRole: '溫柔的歐洲鄉間民宿主人',
      context: '慶祝第 100 堂課里程碑！用英文聊這次最難忘的片段並交流台灣家鄉的風景。',
      openingEn: 'You have been exploring all week—what has been your favorite moment so far?',
      openingZh: '你們這週逛了不少地方，目前最喜歡的片刻是什麼呢？',
      goalZh: '自然分享一段感受、連結到台灣家鄉，並給對方溫暖回應。',
    },
  },

  // Week 21: 歐洲多國高頻微情境
  {
    id: 'w21-d1', order: 101, month: 5, week: 21, dayInWeek: 1,
    title: '郵局寄明信片與買郵票', subtitle: '問清國際郵資與正確郵筒', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w21-d1-p1', en: 'Could I buy five international postage stamps for postcards to Taiwan?', zh: '可以買五張寄回台灣的國際明信片郵票嗎？', linkingNote: '歐盟常會依地區區分國內與國際郵資。', variants: ['airmail sticker', 'priority mail'] },
      { id: 'w21-d1-p2', en: 'Which color postbox should I drop international mail into?', zh: '請問國際信件要投哪一種顏色的郵筒？', linkingNote: '部分歐洲國家黃筒/紅筒或左右洞口有分國內外！', variants: ['the left slot', 'at the counter'] },
      { id: 'w21-d1-p3', en: 'Roughly how long does it take to arrive in Asia?', zh: '請問寄到亞洲大概要多久呢？', linkingNote: '通常 10–21 天不等，提前寄回家超有儀式感。', variants: ['tracked parcel', 'flat envelope'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I need four international stamps for postcards to Taiwan.', zh: '嗨我需要四張寄台灣的國際明信片郵票。' },
      { speaker: 'local', roleLabel: '郵局員', en: 'Sure! Would you like airmail priority stickers as well?', zh: '好的！需要航空優先貼紙嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, please. Should I drop them in the red box outside?', zh: '麻煩了！要投外面那個紅色郵筒嗎？' },
      { speaker: 'local', roleLabel: '郵局員', en: 'Yes, the right-hand slot marked Abroad.', zh: '對，右邊寫著國外的那個投遞口。' },
    ],
    roleplay: {
      partnerRole: '郵局櫃檯人員',
      context: '買國際郵票寄明信片回台灣，問清郵筒顏色與寄達時間。',
      openingEn: 'Hello! Sending letters or parcels today?',
      openingZh: '你好！今天要寄信還是包裹呢？',
      goalZh: '買寄往台灣的明信片郵票並確認投哪個郵筒及大約幾天到。',
    },
  },
  {
    id: 'w21-d2', order: 102, month: 5, week: 21, dayInWeek: 2,
    title: '搭渡輪、纜車與觀光船', subtitle: '問清天氣停駛與最後一班', category: 'transport', accent: 'UK',
    phrases: [
      { id: 'w21-d2-p1', en: 'Are the cable cars running today despite the windy weather?', zh: '請問今天風有點大，纜車有正常行駛嗎？', linkingNote: '瑞士、奧地利山區纜車常因風大暫停，出發前先確認！', variants: ['ferry service', 'panoramic route'] },
      { id: 'w21-d2-p2', en: 'What time is the very last boat back down?', zh: '請問下山的最後一班船是幾點？', linkingNote: '錯過末班船或末班纜車可就麻煩了，上山第一句就先問。', variants: ['last gondola', 'last return bus'] },
      { id: 'w21-d2-p3', en: 'Can we get a refund if visibility is zero at the summit?', zh: '如果山頂能見度是零的話可以退票嗎？', linkingNote: '許多高海拔景點都會播放即時攝影機畫面供確認。', variants: ['live webcam', 'round-trip pass'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Morning! Is the cable car to the summit running today?', zh: '早安！今天往山頂的纜車有開嗎？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Yes, it is clear up top right now—great views!', zh: '有開喔，上面現在很晴朗，風景超棒！' },
      { speaker: 'me', roleLabel: '我', en: 'Awesome! What time is the very last gondola coming back down?', zh: '太好了！最後一班下山纜車是幾點？' },
      { speaker: 'local', roleLabel: '站務員', en: '4:45 PM sharp, so aim to be back by 4:30.', zh: '準時四點四十五分，建議四點半回來排隊。' },
    ],
    roleplay: {
      partnerRole: '阿爾卑斯山區纜車站員',
      context: '準備搭纜車上山，確認天候是否開放、山頂能見度與末班下山時間。',
      openingEn: 'Good morning! Thinking of heading up to the peak?',
      openingZh: '早安！打算搭車上山頂嗎？',
      goalZh: '確認纜車運行狀況、山頂天氣與最後一班回程時間。',
    },
  },
  {
    id: 'w21-d3', order: 103, month: 5, week: 21, dayInWeek: 3,
    title: '音樂會、歌劇院與演出禮儀', subtitle: '問清穿著規定與中場休息', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w21-d3-p1', en: 'Is there a dress code for tonight’s concert?', zh: '請問今晚的音樂會有服裝規定嗎？', linkingNote: 'smart casual（輕鬆正式）是歐洲劇院最常見要求。', variants: ['smart casual', 'no jeans'] },
      { id: 'w21-d3-p2', en: 'How long is the performance, and is there an intermission?', zh: '請問演出多長？有中場休息嗎？', linkingNote: '英國稱 interval，美國稱 intermission。', variants: ['interval', 'pre-order drinks'] },
      { id: 'w21-d3-p3', en: 'Could you help me find Box 12, Seat B?', zh: '可以幫我找一下 12 號包廂 B 座嗎？', linkingNote: '老歌劇院像迷宮一樣，給驗票員看票最快。', variants: ['balcony level', 'stalls'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, could you point us toward Seat 14 in the balcony?', zh: '不好意思，可以指引我們去樓上座位區 14 號嗎？' },
      { speaker: 'local', roleLabel: '帶位員', en: 'Take the grand staircase to level two and turn left.', zh: '走主樓梯上二樓後左轉即可。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you—and is there an interval tonight?', zh: '謝謝！請問今晚有中場休息嗎？' },
      { speaker: 'local', roleLabel: '帶位員', en: 'Yes, twenty minutes after the first act.', zh: '有的，第一幕結束後休息二十分鐘。' },
    ],
    roleplay: {
      partnerRole: '古典劇院帶位人員',
      context: '第一次在維也納或倫敦看演出，問座位區方向、中場休息長度與能否帶水入場。',
      openingEn: 'Good evening! Welcome to the concert hall—may I see your tickets?',
      openingZh: '晚安歡迎光臨音樂廳，方便看一下門票嗎？',
      goalZh: '問清座位位置、中場休息多久以及是否禁帶飲料入內。',
    },
  },
  {
    id: 'w21-d4', order: 104, month: 5, week: 21, dayInWeek: 4,
    title: '租單車與腳踏車道規則', subtitle: '享受歐洲最棒的慢旅行視角', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w21-d4-p1', en: 'Could we rent two city bikes with helmets and a sturdy lock?', zh: '可以租兩台城市單車，附安全帽和堅固大鎖嗎？', linkingNote: '荷蘭、丹麥與河濱步道騎車超舒服，記得問清鎖法！', variants: ['e-bikes', 'half-day rate'] },
      { id: 'w21-d4-p2', en: 'Are there any bike-lane rules or areas we should walk the bike?', zh: '請問有什麼腳踏車道規則，或需要牽車的地方嗎？', linkingNote: '歐美許多廣場行人優先區禁止騎乘。', variants: ['pedestrian zone', 'hand signals'] },
      { id: 'w21-d4-p3', en: 'What time do we need to return them before the shop closes?', zh: '請問打烊前最晚幾點要把車還回來？', linkingNote: '確認是否收押金與護照核對。', variants: ['late return fee', 'phone mount'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, we would like to rent two e-bikes for the afternoon.', zh: '嗨我們下午想租兩台電輔車。' },
      { speaker: 'local', roleLabel: '車行老闆', en: 'Great choice! Helmets and locks are included—just bring them back by 6 PM.', zh: '好選擇！安全帽跟大鎖都有附，六點前還回來就好。' },
      { speaker: 'me', roleLabel: '我', en: 'Could you recommend a scenic route along the river?', zh: '可以推薦一條沿河的風景路線嗎？' },
      { speaker: 'local', roleLabel: '車行老闆', en: 'Head west past the windmill—super flat and bike-friendly.', zh: '往西騎過風車那邊，路超平又好騎！' },
    ],
    roleplay: {
      partnerRole: '河濱單車租借老闆',
      context: '租兩台單車悠閒逛河岸，確認配備、歸還時間與安全騎乘路線。',
      openingEn: 'Afternoon! Looking for regular cruisers or e-bikes today?',
      openingZh: '午安！今天想租一般單車還是電輔車呢？',
      goalZh: '租車並確認安全帽、大鎖、還車時間與推薦路線。',
    },
  },
  {
    id: 'w21-d5', order: 105, month: 5, week: 21, dayInWeek: 5,
    title: '當地 eSIM 與電信門市求助', subtitle: '訊號連不上時的三句排解', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w21-d5-p1', en: 'I activated a travel eSIM, but I still have no mobile data.', zh: '我啟用了旅遊 eSIM，但還是沒有行動網路。', linkingNote: '常見原因是忘了開啟「數據漫遊（Data Roaming）」！', variants: ['data roaming', 'local SIM card'] },
      { id: 'w21-d5-p2', en: 'Do you sell a prepaid data SIM that works across the EU?', zh: '請問有賣可以跨歐盟使用的預付上網卡嗎？', linkingNote: '歐盟境內漫遊通常免額外費用，但瑞士與英國有時獨立計算。', variants: ['10 GB plan', 'passport needed'] },
      { id: 'w21-d5-p3', en: 'Could you help me check my APN settings for a second?', zh: '可以幫我看一下我的 APN 設定嗎？', linkingNote: '把設定畫面轉給店員看，三十秒搞定。', variants: ['restart the phone', 'select carrier manually'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, I bought a prepaid eSIM but have no data connection.', zh: '不好意思我買了預付 eSIM 但一直連不上網路。' },
      { speaker: 'local', roleLabel: '店員', en: 'Let me check—oh, data roaming is switched off for this line.', zh: '我看一下——啊，這個門號的數據漫遊關著。' },
      { speaker: 'me', roleLabel: '我', en: 'Oh, switching it on right now... yay, 5G just popped up!', zh: '喔現在打開……太好了 5G 出現了！' },
      { speaker: 'local', roleLabel: '店員', en: 'Easy fix! Enjoy your trip.', zh: '小事一樁！祝旅途愉快。' },
    ],
    roleplay: {
      partnerRole: '電信門市技術專員',
      context: '剛換城市手機突然沒訊號，請專員幫忙檢查數據漫遊或建議買一張新預付卡。',
      openingEn: 'Hi there, having trouble connecting to the network?',
      openingZh: '嗨，手機網路連線有遇到狀況嗎？',
      goalZh: '說明啟用 eSIM 後無訊號，並請對方協助檢查設定或漫遊開關。',
    },
  },

  // Week 22: 出發前最終全流程口袋演練
  {
    id: 'w22-d1', order: 106, month: 5, week: 22, dayInWeek: 1,
    title: '出發倒數 5 天：起飛前全套快問', subtitle: '機場報到＋安檢＋海關流暢接龍', category: 'review', accent: 'US',
    phrases: [
      { id: 'w22-d1-p1', en: 'Window or aisle? I would prefer an aisle seat with my bag checked through.', zh: '靠窗還靠走道？我想選靠走道，行李幫我直掛。', linkingNote: '把報到流程核心濃縮成一句俐落回答。', variants: ['carry-on only', 'connecting flight'] },
      { id: 'w22-d1-p2', en: 'I am visiting for two weeks on vacation and have my return ticket ready.', zh: '我來度假兩週，回程機票已經準備好了。', linkingNote: '海關面對你的沉著微笑通常十秒就蓋章！', variants: ['hotel address', 'nothing to declare'] },
      { id: 'w22-d1-p3', en: 'Could I have an extra blanket and warm water, please?', zh: '麻煩多給我一條毛毯跟溫水。', linkingNote: '安心睡飽，迎接落地後的精彩旅程。', variants: ['herbal tea', 'eye mask'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '海關官員', en: 'Good afternoon! Purpose of your trip and how long?', zh: '午安！入境目的與停留天數？' },
      { speaker: 'me', roleLabel: '我', en: 'Vacation for two weeks. Here is my hotel booking and return ticket.', zh: '度假兩週，這是飯店訂房和回程機票。' },
      { speaker: 'local', roleLabel: '海關官員', en: 'Anything to declare today?', zh: '今天有任何要申報的物品嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Nothing to declare. Have a great day!', zh: '沒有要申報的，祝您有美好的一天！' },
    ],
    roleplay: {
      partnerRole: '海關官員＋地勤混合挑戰',
      context: '出發前模擬快速過關：清楚流暢回答報到座位、直掛行李、海關目的與申報。',
      openingEn: 'Passport please! What brings you here, how long are you staying, and where?',
      openingZh: '護照請出示！來做什麼、停多久、住哪裡？',
      goalZh: '一口氣自信回答旅遊目的、天數、住宿與回程安排。',
    },
  },
  {
    id: 'w22-d2', order: 107, month: 5, week: 22, dayInWeek: 2,
    title: '出發倒數 4 天：食衣住行精選快答', subtitle: '把最容易忘的 3 句再唸順', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w22-d2-p1', en: 'Just tap water is fine, and could we check for nut allergies?', zh: '一般飲用水就好，另外想確認有沒有堅果過敏原。', linkingNote: '餐廳必勝組合句！', variants: ['split evenly', 'service included'] },
      { id: 'w22-d2-p2', en: 'Do I need to validate this ticket, and tap out when exiting?', zh: '這張票需要先打卡嗎？出站要再感應嗎？', linkingNote: '交通零罰單護身符！', variants: ['direct train', 'step-free access'] },
      { id: 'w22-d2-p3', en: 'Do you offer tax-free forms, and is the checkout time eleven?', zh: '請問有提供退稅單嗎？另外退房時間是十一點嗎？', linkingNote: '購物退稅＋飯店退房一次複習。', variants: ['late checkout', 'store luggage'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'Still or sparkling water tonight?', zh: '今晚要礦泉水還是氣泡水？' },
      { speaker: 'me', roleLabel: '我', en: 'Just tap water is fine, thanks! And any nuts in the house salad?', zh: '一般飲用水就好謝謝！請問招牌沙拉有含堅果嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Walnuts on top, which we can easily leave off.', zh: '上面有核桃，但我們可以輕鬆幫您拿掉。' },
      { speaker: 'me', roleLabel: '我', en: 'Perfect, thank you so much!', zh: '太好了，非常感謝！' },
    ],
    roleplay: {
      partnerRole: '快問快答旅遊考官',
      context: '練習用最精簡道地的英文連環回應水種、過敏、打卡與退稅問題。',
      openingEn: 'Quick round! Sparkling water? And are you taking the regional train later?',
      openingZh: '快問快答！要氣泡水嗎？晚點要搭區域火車嗎？',
      goalZh: '流暢切換回答飲水偏好並順帶確認車票打卡或過敏提醒。',
    },
  },
  {
    id: 'w22-d3', order: 108, month: 5, week: 22, dayInWeek: 3,
    title: '出發倒數 3 天：把翻譯機練熟', subtitle: '搭配「旅聲手札」實戰手勢', category: 'review', accent: 'US',
    phrases: [
      { id: 'w22-d3-p1', en: 'One moment, let me show you on my translator so I get this right.', zh: '等我一下，我用翻譯機給您看確保表達正確。', linkingNote: '善用工具不是英文差，而是重視雙方溝通精準！', variants: ['hear that clearly', 'read this card'] },
      { id: 'w22-d3-p2', en: 'Could you speak closer to the mic so it catches your answer?', zh: '可以稍微靠近麥克風說嗎？這樣它聽得比較清楚。', linkingNote: '吵雜街頭使用本 App「雙向對話」時的超好用引導句。', variants: ['a little slower', 'show the menu'] },
      { id: 'w22-d3-p3', en: 'Perfect, now I completely understand—thank you!', zh: '太好了，現在我完全懂了，謝謝您！', linkingNote: '用微笑與眼神收尾，把焦慮留在手機外。', variants: ['crystal clear', 'much appreciated'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Sorry, my medicine details are specific—let me show you this big card.', zh: '抱歉我的用藥細節比較特定，讓我出示這張大字卡。' },
      { speaker: 'local', roleLabel: '藥師', en: 'Oh, how helpful! I see you are allergic to aspirin.', zh: '喔這太方便了！原來您對阿斯匹靈過敏。' },
      { speaker: 'me', roleLabel: '我', en: 'Yes! Could you speak into my translator so I get the dosage exact?', zh: '對的！方便對著翻譯機說嗎？這樣劑量我才能聽最準。' },
      { speaker: 'local', roleLabel: '藥師', en: 'Sure: take two tablets after dinner, max four per day.', zh: '當然：晚餐後吃兩顆，一天最多四顆。' },
    ],
    roleplay: {
      partnerRole: '耐心的當地店員／藥師',
      context: '練習在遇到專業詞彙時，自然掏出手機翻譯機與大字翻轉卡請對方配合溝通。',
      openingEn: 'Ooh, that technical detail might be easier if you want to check your phone?',
      openingZh: '喔那個專業細節用手機確認可能比較清楚喔？',
      goalZh: '大方邀請對方配合使用翻譯機或看大字卡，確認懂了之後熱情道謝。',
    },
  },
  {
    id: 'w22-d4', order: 109, month: 5, week: 22, dayInWeek: 4,
    title: '出發倒數 2 天：回程退稅與機場道別', subtitle: '把退稅章、託運與免稅袋做完美收尾', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w22-d4-p1', en: 'Where is the customs stamp desk for VAT refunds before checking in?', zh: '請問在報到託運之前，辦理退稅海關蓋章的櫃檯在哪？', linkingNote: '若要退稅的商品在託運箱裡，務必「先找海關蓋章再託運」！', variants: ['digital kiosk', 'Planet Refund'] },
      { id: 'w22-d4-p2', en: 'I have kept the items unused with all original receipts attached.', zh: '我把商品都維持未使用狀態，並附上所有原始收據。', linkingNote: '海關抽查時回答清楚，秒速蓋章通過。', variants: ['in my carry-on', 'credit card refund'] },
      { id: 'w22-d4-p3', en: 'Thank you for making our trip so memorable—see you next time!', zh: '謝謝你們讓我們的旅程如此難忘，下次見！', linkingNote: '帶著滿滿回憶與自信踏上回程班機！', variants: ['wonderful hospitality', 'safe travels'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, where can I get my VAT refund forms stamped before check-in?', zh: '不好意思，請問報到前要去哪裡幫退稅單蓋海關章？' },
      { speaker: 'local', roleLabel: '機場引導員', en: 'Right behind Zone D. Have your boarding pass and unused items handy.', zh: '就在 D 區後面，把登機證和未使用商品準備好。' },
      { speaker: 'me', roleLabel: '我', en: 'All packed and ready! Thanks for all your help.', zh: '都準備好了！謝謝您的幫忙。' },
      { speaker: 'local', roleLabel: '機場引導員', en: 'Safe flight back to Taiwan!', zh: '祝您平安飛回台灣！' },
    ],
    roleplay: {
      partnerRole: '歐洲機場退稅海關官員',
      context: '回程前最後一關！流暢說明商品未使用、出示退稅單與護照，並確認退款方式。',
      openingEn: 'Hello, tax-free validation? Passport, receipts, and show me the purse please.',
      openingZh: '你好要辦退稅驗證嗎？護照、收據，還有請出示包包。',
      goalZh: '流暢出示文件、確認退款退回信用卡並道謝告別。',
    },
  },
  {
    id: 'w22-d5', order: 110, month: 5, week: 22, dayInWeek: 5,
    title: '第 110 堂畢業典禮！放心出發吧', subtitle: '五個月 110 堂練完，你準備好了', category: 'review', accent: 'US',
    phrases: [
      { id: 'w22-d5-p1', en: 'I am ready to explore, ask questions, and enjoy every single moment.', zh: '我準備好去探索、發問，並享受每一個當下了。', linkingNote: '語言的目的從來不是零錯誤，而是連結世界。', variants: ['embrace the adventure', 'meet new people'] },
      { id: 'w22-d5-p2', en: 'If I ever get stuck, I just smile, slow down, and try again.', zh: '如果真的卡住了，我就微笑、放慢速度，再試一次。', linkingNote: '你永遠比自己以為的更敢開口！', variants: ['stay curious', 'speak slowly'] },
      { id: 'w22-d5-p3', en: 'Bon voyage—time to put these five months into action!', zh: '一路順風，是時候把這五個月的累積派上用場了！', linkingNote: '旅途中歡迎隨時切換底部的「翻譯機」與「急救卡」陪伴你！', variants: ['have the trip of a lifetime', 'safe travels'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '旅聲教練', en: 'Five months and 110 lessons complete! How are you feeling about the trip?', zh: '五個月 110 堂課全部完成了！現在對這趟旅行感覺如何？' },
      { speaker: 'me', roleLabel: '我', en: 'Honestly, so much more confident! I am ready to enjoy every moment.', zh: '老實說自信多了！我準備好享受每一個當下了。' },
      { speaker: 'local', roleLabel: '旅聲教練', en: 'Remember—your pocket translator and emergency cards are always one tap away.', zh: '記得，口袋翻譯機和急救卡永遠就在你手邊一鍵可開。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you for walking with me. Bon voyage—here we go!', zh: '謝謝你陪我走過這段準備期，出發囉！' },
    ],
    roleplay: {
      partnerRole: '旅聲 AI 畢業考官',
      context: '最終畢業自由對話！用英文分享你這趟旅行最期待的一件事，為五個月的努力蓋上最後一枚護照章。',
      openingEn: 'Congratulations on reaching lesson 110! What are you most excited to experience first on your trip?',
      openingZh: '恭喜來到第 110 堂課！這趟旅行你最期待先體驗什麼呢？',
      goalZh: '自由分享最期待的美食、景點或體驗，開心迎接旅程啟程！',
    },
  },
];

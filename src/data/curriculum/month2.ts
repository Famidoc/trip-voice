import type { Lesson } from '../../types';

/**
 * Month 2: 啟程與住宿 (Weeks 5–9, 25 lessons)
 * Focus: 機場報到托運、安檢海關、機上服務、轉機領行李、機場進市區、飯店入住/退房/寄放/報修
 */
export const MONTH2_LESSONS: Lesson[] = [
  // Week 5: 機場報到與行李托運
  {
    id: 'w05-d1', order: 21, month: 2, week: 5, dayInWeek: 1,
    title: '報到櫃檯與選位需求', subtitle: '要求靠走道或窗邊座位', category: 'airport', accent: 'US',
    phrases: [
      { id: 'w05-d1-p1', en: 'I would like to check in for the flight to London.', zh: '我要辦理飛往倫敦班機的報到。', linkingNote: 'check in for 連讀成「che-KIN-fer」，搭配護照一起遞出。', variants: ['Paris', 'San Francisco'] },
      { id: 'w05-d1-p2', en: 'Is it possible to get an aisle seat, please?', zh: '請問可以幫我安排靠走道的位置嗎？', linkingNote: 'aisle seat 唸作「eye-ul seat」，s 不發音。', variants: ['a window seat', 'seats together'] },
      { id: 'w05-d1-p3', en: 'Are there any extra-legroom seats available?', zh: '請問還有伸腳空間較大的座位嗎？', linkingNote: 'legroom 指腿部空間，長途飛行非常實用。', variants: ['front row seats', 'upgrade options'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '地勤', en: 'Good morning! Passport and booking confirmation, please.', zh: '早安！請出示護照和訂位確認單。' },
      { speaker: 'me', roleLabel: '我', en: 'Here you go. I would like to check in for the flight to London.', zh: '給您，我要辦理飛往倫敦的報到。' },
      { speaker: 'local', roleLabel: '地勤', en: 'Do you have a seat preference today?', zh: '請問今天有偏好的座位嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Is it possible to get an aisle seat, please?', zh: '可以幫我安排靠走道的位子嗎？' },
    ],
    roleplay: {
      partnerRole: '航空公司報到地勤',
      context: '你在機場準備長途飛行報到，提出靠走道或與旅伴相鄰座位的偏好。',
      openingEn: 'Hello! Where are you flying to today, and how many bags are you checking?',
      openingZh: '你好！今天飛往哪裡？有幾件行李要託運？',
      goalZh: '完成報到並成功表達你的座位偏好。',
    },
  },
  {
    id: 'w05-d2', order: 22, month: 2, week: 5, dayInWeek: 2,
    title: '行李重量與直掛確認', subtitle: '轉機不漏問這三句最安心', category: 'airport', accent: 'US',
    phrases: [
      { id: 'w05-d2-p1', en: 'Will my bag be checked all the way through to Rome?', zh: '我的行李會直接掛到羅馬嗎？', linkingNote: 'checked all the way through 是轉機必聽關鍵句。', variants: ['my final destination', 'Zurich'] },
      { id: 'w05-d2-p2', en: 'Oh, it is slightly over the weight limit.', zh: '喔，它好像稍微超重了。', linkingNote: 'slightly over 表示只超過一點點，語氣緩和。', variants: ['two kilos over', 'right at the limit'] },
      { id: 'w05-d2-p3', en: 'Give me one second, I will move a few things to my carry-on.', zh: '等我一下，我把幾件東西移到隨身行李。', linkingNote: 'carry-on（美）／hand luggage（英）指登機箱。', variants: ['repack it quickly', 'wear the jacket'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '地勤', en: 'Place your suitcase on the scale, please. Looks like it is two kilos over.', zh: '請把行李放上秤。看起來超重兩公斤喔。' },
      { speaker: 'me', roleLabel: '我', en: 'Give me one second, I will move a few things to my carry-on.', zh: '等我一下，我拿幾樣東西到隨身包裡。' },
      { speaker: 'local', roleLabel: '地勤', en: 'Great, now it is fine. Here is your baggage tag.', zh: '太好了，現在可以了。這是您的行李條。' },
      { speaker: 'me', roleLabel: '我', en: 'Will my bag be checked all the way through to Rome?', zh: '請問行李會直掛到羅馬嗎？' },
    ],
    roleplay: {
      partnerRole: '託運櫃檯地勤',
      context: '你的行李稍微超重兩公斤，要現場調整並確認轉機是否直掛目的地。',
      openingEn: 'Your bag is 25 kilos, and the limit is 23. How would you like to handle it?',
      openingZh: '您的行李 25 公斤，上限是 23 公斤，請問想怎麼處理？',
      goalZh: '表示將物品移至登機包，並確認行李是否直掛最終目的地。',
    },
  },
  {
    id: 'w05-d3', order: 23, month: 2, week: 5, dayInWeek: 3,
    title: '安檢口指令秒懂', subtitle: '筆電、液體、皮帶快速過關', category: 'airport', accent: 'US',
    phrases: [
      { id: 'w05-d3-p1', en: 'Do I need to take my laptop out of the bag?', zh: '我需要把筆電從包包拿出來嗎？', linkingNote: 'take ... out of 連讀成「tay-kow-tuv」，各機場規定常不同。', variants: ['my tablet', 'my shoes off'] },
      { id: 'w05-d3-p2', en: 'All my liquids are under 100 milliliters in a clear bag.', zh: '我的液體都小於 100 毫升且裝在透明袋裡。', linkingNote: 'liquids 複數常見於安檢告示。', variants: ['in this ziplock bag', 'empty water bottle'] },
      { id: 'w05-d3-p3', en: 'Should I keep my belt and watch on?', zh: '皮帶跟手錶要留著還是拿下來？', linkingNote: 'keep ... on 表示繼續戴著，問法清楚快速。', variants: ['my jacket', 'my coins'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '安檢人員', en: 'Electronics out, liquids in a separate bin, and empty your pockets!', zh: '電子產品拿出來，液體另放一籃，口袋清空！' },
      { speaker: 'me', roleLabel: '我', en: 'Do I need to take my shoes off as well?', zh: '我需要把鞋子也脫掉嗎？' },
      { speaker: 'local', roleLabel: '安檢人員', en: 'Only boots or thick sneakers. Regular flats are fine.', zh: '只有靴子或厚底球鞋需要，一般平底鞋不用。' },
      { speaker: 'me', roleLabel: '我', en: 'Got it, thank you!', zh: '了解，謝謝您！' },
    ],
    roleplay: {
      partnerRole: '節奏快速的機場安檢員',
      context: '安檢現場很忙，快速聽懂對方指示並確認哪些物品要拿出來。',
      openingEn: 'Step forward, please! Laptops and large cameras out into the tray.',
      openingZh: '請往前！筆電和大型相機拿出來放進托盤。',
      goalZh: '確認鞋子、皮帶或空水壺是否需要另外取出。',
    },
  },
  {
    id: 'w05-d4', order: 24, month: 2, week: 5, dayInWeek: 4,
    title: '聽懂登機門廣播與改閘口', subtitle: '別錯過 last call 與 gate change', category: 'airport', accent: 'UK',
    phrases: [
      { id: 'w05-d4-p1', en: 'Excuse me, has the boarding gate changed for flight BA26?', zh: '不好意思，BA26 班機的登機門有換嗎？', linkingNote: 'boarding gate 與螢幕上的 Gate changed 搭配看最保險。', variants: ['started boarding yet', 'been delayed'] },
      { id: 'w05-d4-p2', en: 'What group number are they boarding right now?', zh: '請問現在叫到第幾組登機了？', linkingNote: '歐美航司常分 Group 1–5 或 Zone A–E 登機。', variants: ['priority boarding', 'zone three'] },
      { id: 'w05-d4-p3', en: 'How long does it take to walk to gate B14?', zh: '走到 B14 登機門大概要多久？', linkingNote: '大機場（如希斯洛、史基浦）有時要走 20 分鐘或搭接駁電車。', variants: ['take the shuttle train', 'the satellite terminal'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, my app says the boarding gate changed to C12.', zh: '不好意思，我的 App 顯示登機門改到 C12 了。' },
      { speaker: 'local', roleLabel: '機場人員', en: 'Yes, they just switched it five minutes ago.', zh: '對，五分鐘前剛換過去。' },
      { speaker: 'me', roleLabel: '我', en: 'How long does it take to walk to gate C12?', zh: '走到 C12 大概需要多久？' },
      { speaker: 'local', roleLabel: '機場人員', en: 'About fifteen minutes, so I would head there now.', zh: '大約十五分鐘，我建議現在就走過去。' },
    ],
    roleplay: {
      partnerRole: '航廈服務人員',
      context: '你在免稅店逛街突然聽到好像提到自己的航班，趕緊確認新登機門與步行時間。',
      openingEn: 'Yes, can I help you? Which flight are you on?',
      openingZh: '請問有什麼能幫您？您搭乘哪一班機？',
      goalZh: '確認登機門是否變更、現在登機到第幾組以及走到那邊要多久。',
    },
  },
  {
    id: 'w05-d5', order: 25, month: 2, week: 5, dayInWeek: 5,
    title: '免稅店購物與隨身限重', subtitle: '別買太多害登機口加收費', category: 'airport', accent: 'UK',
    phrases: [
      { id: 'w05-d5-p1', en: 'Could you seal this bottle for my connecting flight?', zh: '可以幫我把這瓶酒封袋，方便我轉機過安檢嗎？', linkingNote: '在機場買液體若要轉機，一定要請店員封入 STEB 防拆透明袋。', variants: ['duty-free bag', 'keep the receipt inside'] },
      { id: 'w05-d5-p2', en: 'Does a duty-free bag count as an extra carry-on?', zh: '免稅店提袋會算成多一件隨身行李嗎？', linkingNote: '廉航或嚴格航司會特別計算手提袋件數。', variants: ['one personal item', 'fit under the seat'] },
      { id: 'w05-d5-p3', en: 'Is this gift already duty-free or do I claim VAT later?', zh: '這個禮品已經免稅了，還是之後還要退稅？', linkingNote: '英國目前無一般觀光退稅，歐盟則常需辦理 VAT Refund。', variants: ['tax-free', 'customs stamp'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'I have a connecting flight in Frankfurt. Could you seal this perfume?', zh: '我會在法蘭克福轉機，可以幫我把這瓶香水封袋嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Of course! I will put it in a sealed security bag with the receipt.', zh: '當然可以！我會連收據一起裝進防拆安全袋。' },
      { speaker: 'me', roleLabel: '我', en: 'Please do not open it until I arrive, right?', zh: '在抵達前都不要拆開對吧？' },
      { speaker: 'local', roleLabel: '店員', en: 'Exactly, otherwise security may confiscate it.', zh: '沒錯，不然安檢可能會沒收。' },
    ],
    roleplay: {
      partnerRole: '機場免稅店店員',
      context: '你在轉機前想買香水送人，確認防拆封袋與手提行李計算規定。',
      openingEn: 'Lovely choice! Are you flying straight home or connecting today?',
      openingZh: '很棒的選擇！您今天是直飛還是轉機呢？',
      goalZh: '告知有轉機需求，請店員封袋並保留收據在袋內。',
    },
  },

  // Week 6: 入境海關與機上服務
  {
    id: 'w06-d1', order: 26, month: 2, week: 6, dayInWeek: 1,
    title: '入境海關必考五題', subtitle: '簡短自信回答目的、天數與住宿', category: 'airport', accent: 'US',
    phrases: [
      { id: 'w06-d1-p1', en: 'I am here on vacation for twelve days.', zh: '我來這裡度假十二天。', linkingNote: '海關最愛簡短直接的答案，不必解釋太長。', variants: ['sightseeing', 'two weeks'] },
      { id: 'w06-d1-p2', en: 'I am staying at the Hilton Downtown. Here is my reservation.', zh: '我住在市中心的希爾頓飯店，這是訂房證明。', linkingNote: '準備好列印或手機離線訂房單，邊說邊出示最順。', variants: ['with my family', 'at an Airbnb'] },
      { id: 'w06-d1-p3', en: 'I have my return ticket booked for the twenty-fourth.', zh: '我已經訂好二十四號的回程機票。', linkingNote: 'return ticket（英）／round-trip ticket（美）。', variants: ['leaving from Paris', 'flying back to Taipei'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '海關官員', en: 'What is the purpose of your visit, and how long are you staying?', zh: '請問入境目的？預計停留多久？' },
      { speaker: 'me', roleLabel: '我', en: 'I am here on vacation for twelve days.', zh: '我來度假十二天。' },
      { speaker: 'local', roleLabel: '海關官員', en: 'Where will you be staying?', zh: '您會住在哪裡？' },
      { speaker: 'me', roleLabel: '我', en: 'At the Park Hotel downtown. Would you like to see the confirmation?', zh: '市中心的公園飯店，需要看訂房證明嗎？' },
    ],
    roleplay: {
      partnerRole: '語氣平靜的入境海關官員',
      context: '練習用清晰、有自信的短句回答海關關於旅遊目的、天數、住宿與回程機票的提問。',
      openingEn: 'Next! May I see your passport? What brings you to our country?',
      openingZh: '下一位！請出示護照。請問是什麼目的入境呢？',
      goalZh: '清楚說明觀光天數、住宿飯店與回程日期。',
    },
  },
  {
    id: 'w06-d2', order: 27, month: 2, week: 6, dayInWeek: 2,
    title: '海關進階問答與申報', subtitle: '食品、現金與同行親友說明', category: 'airport', accent: 'AU',
    phrases: [
      { id: 'w06-d2-p1', en: 'I have nothing to declare—only personal clothes and snacks.', zh: '我沒有需要申報的物品，只有個人衣物和零食。', linkingNote: '澳洲與紐西蘭海關極嚴格，有食物一定要主動勾選申報！', variants: ['instant noodles without meat', 'sealed tea leaves'] },
      { id: 'w06-d2-p2', en: 'Just to be safe, I declared these sealed tea boxes.', zh: '為了安全起見，我申報了這些密封茶葉盒。', linkingNote: 'honest declaration 永遠比被罰款划算，澳洲官員都很欣賞。', variants: ['prescription medicine', 'packaged biscuits'] },
      { id: 'w06-d2-p3', en: 'Yes, we are traveling together as a family.', zh: '是的，我們是一家人一起旅遊。', linkingNote: '海關常問 Who are you traveling with?，直接清楚答。', variants: ['with my spouse', 'with a friend'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '檢疫官員', en: 'Are you carrying any meat, fruit, or dairy products today?', zh: '請問今天有攜帶任何肉類、水果或乳製品嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'No meat or fruit. Just to be safe, I declared these sealed tea boxes.', zh: '沒有肉類或水果。保險起見我申報了這些密封茶葉。' },
      { speaker: 'local', roleLabel: '檢疫官員', en: 'Thanks for declaring them. You are good to go!', zh: '謝謝您主動申報，可以順利通關了！' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you very much!', zh: '非常感謝您！' },
    ],
    roleplay: {
      partnerRole: '澳洲檢疫官員',
      context: '你有帶密封台灣茶葉伴手禮，要誠實申報並確認沒有攜帶違禁肉品。',
      openingEn: 'G’day! You ticked the food box on your card. What have you got in there?',
      openingZh: '你好！你在入境卡上勾選了食物，裡面帶了什麼呢？',
      goalZh: '誠實說明只帶了密封茶葉、沒有肉類水果或新鮮植物。',
    },
  },
  {
    id: 'w06-d3', order: 28, month: 2, week: 6, dayInWeek: 3,
    title: '機上餐飲與備品需求', subtitle: '聽懂 Chicken or pasta 與飲料選項', category: 'airport', accent: 'US',
    phrases: [
      { id: 'w06-d3-p1', en: 'I will go with the pasta and a glass of warm water, please.', zh: '我要義大利麵，再麻煩一杯溫水。', linkingNote: 'go with 是點餐最道地的口語說法，比 I want 更有禮貌。', variants: ['chicken', 'apple juice without ice'] },
      { id: 'w06-d3-p2', en: 'Could I have an extra blanket and a pillow?', zh: '可以多給我一條毛毯和一顆枕頭嗎？', linkingNote: '機艙半夜常很冷，主動開口很正常。', variants: ['a pair of earplugs', 'a cup of herbal tea'] },
      { id: 'w06-d3-p3', en: 'I pre-ordered a special meal. Could you double check?', zh: '我有預訂特別餐，可以幫我確認一下嗎？', linkingNote: 'special meal 如低鈉、素食或無麩質通常會提前發放。', variants: ['vegetarian meal', 'no-beef meal'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '空服員', en: 'Chicken with rice or creamy mushroom pasta tonight?', zh: '今晚要雞肉飯還是奶油蘑菇義大利麵？' },
      { speaker: 'me', roleLabel: '我', en: 'I will go with the pasta, please.', zh: '麻煩給我義大利麵。' },
      { speaker: 'local', roleLabel: '空服員', en: 'And anything to drink with that?', zh: '請問要喝點什麼？' },
      { speaker: 'me', roleLabel: '我', en: 'Just a cup of warm water, thanks. Could I also have a blanket?', zh: '一杯溫水就好，謝謝。也可以再給我一條毛毯嗎？' },
    ],
    roleplay: {
      partnerRole: '親切的空服員',
      context: '長途班機送餐時間，選擇餐點、飲料並多要一條毛毯。',
      openingEn: 'Good evening! For dinner we have braised beef or herb chicken. Which would you prefer?',
      openingZh: '晚安！今晚有燉牛肉或香草雞肉，請問想要哪一種？',
      goalZh: '點出餐點與飲料，並順便提出毛毯或耳塞的需求。',
    },
  },
  {
    id: 'w06-d4', order: 29, month: 2, week: 6, dayInWeek: 4,
    title: '行李轉盤與找推車', subtitle: '搞懂 Carousel 與 oversized baggage', category: 'airport', accent: 'UK',
    phrases: [
      { id: 'w06-d4-p1', en: 'Which carousel is the flight from Taipei arriving on?', zh: '請問從台北來的班機在哪個行李轉盤？', linkingNote: '英國常說 baggage reclaim，美國說 baggage claim。', variants: ['belt number', 'oversized luggage area'] },
      { id: 'w06-d4-p2', en: 'Do these luggage carts take coins or credit cards?', zh: '這些行李推車需要投硬幣還是刷卡？', linkingNote: '歐洲不少機場推車需押 1 歐元硬幣，美國常需刷卡付費。', variants: ['trolleys', 'two-euro coin'] },
      { id: 'w06-d4-p3', en: 'Excuse me, I think that black suitcase might be mine.', zh: '不好意思，那個黑色行李箱好像是我的。', linkingNote: '確認行李條姓名，避免誤拿相同款式的箱子。', variants: ['let me check the tag', 'oops, my mistake'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, do you know which carousel has bags from Taipei?', zh: '不好意思，請問您知道台北班機的行李在哪個轉盤嗎？' },
      { speaker: 'local', roleLabel: '機場人員', en: 'Check the board—it should be belt number seven.', zh: '看一下螢幕，應該在七號轉盤。' },
      { speaker: 'me', roleLabel: '我', en: 'And are the luggage trolleys free here?', zh: '請問這裡的行李推車是免費的嗎？' },
      { speaker: 'local', roleLabel: '機場人員', en: 'Yes, just grab one right by the exit doors.', zh: '是的，出口門旁邊就可以直接推。' },
    ],
    roleplay: {
      partnerRole: '行李提領區工作人員',
      context: '下機後找不到轉盤編號，順便詢問行李推車要不要投幣。',
      openingEn: 'Hi there, looking for your luggage? Which city did you fly in from?',
      openingZh: '嗨，在找行李嗎？請問您從哪個城市飛來的？',
      goalZh: '問到正確的轉盤編號並確認推車是否免費或需要押金硬幣。',
    },
  },
  {
    id: 'w06-d5', order: 30, month: 2, week: 6, dayInWeek: 5,
    title: '從機場進市區最佳方案', subtitle: '機場快線、巴士與計程車比較', category: 'airport', accent: 'UK',
    phrases: [
      { id: 'w06-d5-p1', en: 'What is the easiest way to get to the city center from here?', zh: '從這裡去市中心最簡單的方式是什麼？', linkingNote: 'airport express 機場快線通常最不怕塞車。', variants: ['the main train station', 'the financial district'] },
      { id: 'w06-d5-p2', en: 'Is the fare fixed or by the meter?', zh: '車資是固定價還是跳錶計算？', linkingNote: '搭機場計程車前一定先問這句，避免被繞路喊價！', variants: ['flat rate', 'roughly how much'] },
      { id: 'w06-d5-p3', en: 'Where is the official rideshare pickup zone?', zh: '請問合法的叫車軟體（Uber）上車點在哪裡？', linkingNote: '很多歐美機場的 Uber 都在停車場特定樓層，不可在航廈門口上車。', variants: ['taxi rank', 'shuttle bus stop'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, where is the official taxi stand or Uber pickup?', zh: '不好意思，請問正規計程車排班處或 Uber 上車點在哪？' },
      { speaker: 'local', roleLabel: '旅客中心', en: 'Taxi rank is right outside Door 2. Uber is on Level 1 of the parking garage.', zh: '計程車就在二號門外；Uber 在停車場一樓。' },
      { speaker: 'me', roleLabel: '我', en: 'Is the taxi fare to the city center fixed?', zh: '請問計程車到市中心是固定價嗎？' },
      { speaker: 'local', roleLabel: '旅客中心', en: 'Yes, it is a flat rate of fifty euros including luggage.', zh: '是的，含行李固定價五十歐元。' },
    ],
    roleplay: {
      partnerRole: '機場旅遊服務台人員',
      context: '剛出關拖著兩咖大行李，詢問進市區搭快線還是叫計程車方便、以及車資怎麼算。',
      openingEn: 'Welcome! Do you need help getting into town today?',
      openingZh: '歡迎來到這裡！今天需要協助前往市區嗎？',
      goalZh: '比較機場快線與計程車，確認固定車資或叫車上車點。',
    },
  },

  // Week 7: 飯店 Check-in 與設施溝通
  {
    id: 'w07-d1', order: 31, month: 2, week: 7, dayInWeek: 1,
    title: '飯店入住報到流程', subtitle: '一次聽懂押金、早餐與城市稅', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w07-d1-p1', en: 'Hi, I have a reservation under the name Chang.', zh: '嗨，我有訂房，登記姓名是 Chang。', linkingNote: 'under the name 是預約入住與餐廳訂位的標準開場。', variants: ['for two nights', 'a queen room'] },
      { id: 'w07-d1-p2', en: 'Is this charge a refundable deposit or a city tax?', zh: '請問這筆刷卡是可退還的押金還是城市稅？', linkingNote: '歐洲飯店常見每人每晚數歐元的 city tax，需現場另付。', variants: ['incidentals hold', 'released upon checkout'] },
      { id: 'w07-d1-p3', en: 'What time and floor is breakfast served on?', zh: '請問早餐在幾樓、幾點供應？', linkingNote: 'served on 連讀輕快，也可順便確認是否含在房價裡。', variants: ['included in our rate', 'available on weekends'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I have a reservation under the name Chang for three nights.', zh: '嗨，我訂了三晚，姓名是 Chang。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Found it! I just need a card for the refundable deposit.', zh: '找到了！麻煩刷一張卡作為可退還押金。' },
      { speaker: 'me', roleLabel: '我', en: 'Sure. Is the city tax included already?', zh: '好的。請問城市稅已經包含在內了嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'No, that is four euros per night, payable at checkout.', zh: '還沒，每晚四歐元，退房時再付即可。' },
    ],
    roleplay: {
      partnerRole: '精品飯店櫃檯人員',
      context: '抵達飯店辦理入住，確認刷卡押金、城市稅與早餐時間地點。',
      openingEn: 'Welcome to the Hotel Lumiere! Checking in today?',
      openingZh: '歡迎光臨盧米埃飯店！今天要辦理入住嗎？',
      goalZh: '報出訂房姓名、確認押金性質與詢問早餐時間。',
    },
  },
  {
    id: 'w07-d2', order: 32, month: 2, week: 7, dayInWeek: 2,
    title: '提前抵達寄放行李', subtitle: '先去玩再回來拿房卡', category: 'hotel', accent: 'UK',
    phrases: [
      { id: 'w07-d2-p1', en: 'I know we are early—could we leave our luggage here for now?', zh: '我知道我們提早到了，可以先寄放行李在這裡嗎？', linkingNote: 'leave our luggage 是最自然的說法，也可說 store our bags。', variants: ['until check-in time', 'after we check out'] },
      { id: 'w07-d2-p2', en: 'Could we get a claim ticket for our two suitcases?', zh: '可以給我兩件行李的領取牌嗎？', linkingNote: 'claim ticket 確保回來取件時不會拿錯。', variants: ['baggage tag', 'locked storage room'] },
      { id: 'w07-d2-p3', en: 'Could you text or email me when the room is ready?', zh: '房間準備好時可以傳訊息或寄信通知我嗎？', linkingNote: '歐美許多飯店願意在房間提前整理好時主動通知。', variants: ['around two o’clock', 'leave it at reception'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, we are a bit early. Could we leave our luggage here?', zh: '嗨我們提早到了，可以先寄放行李嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Of course! Your room should be ready around three.', zh: '當然！房間大約三點會準備好。' },
      { speaker: 'me', roleLabel: '我', en: 'Great, could we get a claim ticket for the two bags?', zh: '太好了，可以給我兩件行李的領取牌嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Here you go—just show this when you come back.', zh: '給您，回來時出示這個就可以了。' },
    ],
    roleplay: {
      partnerRole: '飯店禮賓部人員',
      context: '早上 10 點就到飯店，想先寄放行李出門逛景點並問何時能拿房卡。',
      openingEn: 'Good morning! Check-in normally starts at 3 PM. How can I help?',
      openingZh: '早安！一般入住時間是下午三點，請問有什麼需要？',
      goalZh: '禮貌要求寄放行李、領取號碼牌並確認最快可入住時間。',
    },
  },
  {
    id: 'w07-d3', order: 33, month: 2, week: 7, dayInWeek: 3,
    title: '房型要求與安靜樓層', subtitle: '爭取高樓層、遠離電梯或加被子', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w07-d3-p1', en: 'If possible, could we have a quiet room away from the elevator?', zh: '如果方便的話，可以給我們安靜、遠離電梯的房間嗎？', linkingNote: 'If possible 語氣極佳，櫃檯通常很願意幫你調整。', variants: ['on a higher floor', 'facing the courtyard'] },
      { id: 'w07-d3-p2', en: 'We noticed the bed only has one duvet. Could we get an extra blanket?', zh: '我們發現床上只有一條被子，可以再多拿一條毛毯嗎？', linkingNote: '歐洲常給兩張單人被或一條薄被，事先開口睡更暖。', variants: ['extra pillows', 'fresh towels'] },
      { id: 'w07-d3-p3', en: 'Do you happen to have a plug adapter I can borrow?', zh: '請問有萬用轉接頭可以借嗎？', linkingNote: 'adapter 轉接頭、converter 變壓器，別搞混囉。', variants: ['an electric kettle', 'a hairdryer'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, could we possibly get a quiet room on a higher floor?', zh: '不好意思，方便幫我們安排高樓層安靜的房間嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Let me check. Yes, I have one on the sixth floor facing the courtyard.', zh: '我查一下。有喔，六樓有一間面中庭的。' },
      { speaker: 'me', roleLabel: '我', en: 'That sounds perfect! Also, do you have a plug adapter we can borrow?', zh: '太完美了！另外有轉接頭可以借嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Sure, just bring it back when you check out.', zh: '可以喔，退房時還回來就好。' },
    ],
    roleplay: {
      partnerRole: '飯店櫃檯',
      context: '你有點淺眠且忘記帶轉接頭，入住時禮貌提出房間偏好與備品出借。',
      openingEn: 'I have a standard double room ready for you on the second floor near the street.',
      openingZh: '我幫您準備好二樓靠馬路的標準雙人房囉。',
      goalZh: '委婉詢問能否換到較安靜的樓層，並借用一個轉接頭。',
    },
  },
  {
    id: 'w07-d4', order: 34, month: 2, week: 7, dayInWeek: 4,
    title: '了解電梯與門禁規定', subtitle: '歐式 B1 / Ground Floor 不按錯', category: 'hotel', accent: 'UK',
    phrases: [
      { id: 'w07-d4-p1', en: 'Do we need to tap our key card inside the elevator?', zh: '我們在電梯裡面需要刷房卡嗎？', linkingNote: '歐洲一樓常標示 G / 0，台灣的二樓是英國的 1st floor。', variants: ['the lift', 'press the floor button'] },
      { id: 'w07-d4-p2', en: 'Is the main entrance locked after midnight?', zh: '請問大門過了午夜會鎖起來嗎？', linkingNote: '小旅館晚上會鎖門，通常需用房卡或側門密碼進入。', variants: ['front desk 24 hours', 'side door code'] },
      { id: 'w07-d4-p3', en: 'Which button takes us to the lobby?', zh: '請問哪個按鈕是到大廳？', linkingNote: '看到 L、G、0 或 RC 常常就是大廳樓層。', variants: ['ground floor', 'reception'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '櫃檯', en: 'Your room is 104—that is on the first floor, one level up.', zh: '您的房號 104，在一樓——也就是往上一層。' },
      { speaker: 'me', roleLabel: '我', en: 'Got it, European first floor! Do we need to tap our key card in the lift?', zh: '懂了，歐式的 1 樓！電梯要刷房卡嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Yes, tap it before pressing one. Also, the front door locks at 11 PM.', zh: '要喔，刷了再按 1。另外大門十一點會上鎖。' },
      { speaker: 'me', roleLabel: '我', en: 'Oh good to know. How do we get back in if we are late?', zh: '幸好先問了，晚回來的話怎麼開門？' },
    ],
    roleplay: {
      partnerRole: '歐洲老城旅宿主人',
      context: '確認房號對應樓層、電梯操作與夜間門禁進入方式。',
      openingEn: 'Here are your keys. Your room is on the second floor, right above the terrace.',
      openingZh: '這是鑰匙，房間在二樓露台正上方。',
      goalZh: '確認樓層怎麼算以及晚上大門上鎖後該怎麼進來。',
    },
  },
  {
    id: 'w07-d5', order: 35, month: 2, week: 7, dayInWeek: 5,
    title: '詢問周邊餐廳與交通推薦', subtitle: '飯店櫃檯是最強在地雷達', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w07-d5-p1', en: 'Where do locals usually go for dinner around here?', zh: '這附近當地人平常都去哪裡吃晚餐？', linkingNote: '問 where locals go 常能避開觀光客雷店！', variants: ['breakfast', 'a relaxed drink'] },
      { id: 'w07-d5-p2', en: 'Could you mark it on the map for us?', zh: '可以幫我們在地圖上標出來嗎？', linkingNote: 'mark it on 連音成「MAR-ki-ton」，實用又好記。', variants: ['circle the street', 'pin the location'] },
      { id: 'w07-d5-p3', en: 'Should we make a reservation beforehand?', zh: '我們需要事先訂位嗎？', linkingNote: '歐美熱門餐廳晚餐常常客滿，問 beforehand 很保險。', variants: ['call ahead', 'just walk in'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'We want to try authentic local food. Where do locals go around here?', zh: '我們想吃道地當地菜，附近當地人都去哪吃？' },
      { speaker: 'local', roleLabel: '禮賓人員', en: 'Try Bistro Verde, just two blocks behind the hotel.', zh: '推薦 Bistro Verde，就在飯店後面兩個街區。' },
      { speaker: 'me', roleLabel: '我', en: 'Awesome, should we make a reservation beforehand?', zh: '太棒了，我們需要事先訂位嗎？' },
      { speaker: 'local', roleLabel: '禮賓人員', en: 'Yes, I can call and book a table for you at seven if you like.', zh: '需要喔，如果你們喜歡我可以幫你們訂七點。' },
    ],
    roleplay: {
      partnerRole: '超懂吃的飯店禮賓人員',
      context: '你想請櫃檯推薦非觀光客取向的在地餐廳，並請對方幫忙訂位。',
      openingEn: 'Are you folks all settled in? Let me know if you need dinner ideas!',
      openingZh: '大家都安頓好了嗎？如果想找晚餐好去處儘管問我！',
      goalZh: '詢問當地人愛去的店、確認步行位置並詢問需不需要訂位。',
    },
  },

  // Week 8: 房間問題排解與 Housekeeping
  {
    id: 'w08-d1', order: 36, month: 2, week: 8, dayInWeek: 1,
    title: '冷氣、暖氣與熱水報修', subtitle: '清楚描述問題不焦慮', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w08-d1-p1', en: 'The air conditioning in our room does not seem to be cooling.', zh: '我們房間的冷氣好像不會冷。', linkingNote: 'does not seem to be 語氣委婉客氣，對方會更積極處理。', variants: ['the heater', 'the shower drain'] },
      { id: 'w08-d1-p2', en: 'The water in the shower stays lukewarm and never gets hot.', zh: '淋浴的水一直溫溫的都不會熱。', linkingNote: 'lukewarm 指「溫涼的、不夠熱」，非常精準。', variants: ['has no hot water', 'low water pressure'] },
      { id: 'w08-d1-p3', en: 'Is it possible to switch to another room if it cannot be fixed?', zh: '如果修不好的話，有可能幫我們換到別間房嗎？', linkingNote: '提出合理備案，效率最高。', variants: ['send maintenance up', 'check it this evening'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I am calling from room 408. The shower stays lukewarm and never gets hot.', zh: '嗨我是 408 房，淋浴的水一直不夠熱。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'I am so sorry about that! I will send maintenance right up.', zh: '真抱歉！我馬上請維修人員上去看。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you. If it takes a while, could we switch rooms?', zh: '謝謝。如果要修很久的話可以幫我們換房嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Absolutely, we will let you know within fifteen minutes.', zh: '當然可以，我們十五分鐘內回覆您。' },
    ],
    roleplay: {
      partnerRole: '飯店值班經理',
      context: '晚上回來發現房間沒熱水或冷氣故障，打電話向櫃檯客氣反映並確認處理時間。',
      openingEn: 'Front desk speaking, how may I assist you tonight?',
      openingZh: '這裡是櫃檯，今晚有什麼需要協助的嗎？',
      goalZh: '報上房號、說明水溫或冷氣問題，並確認能否修復或換房。',
    },
  },
  {
    id: 'w08-d2', order: 37, month: 2, week: 8, dayInWeek: 2,
    title: '房卡消磁與被鎖門外', subtitle: '一分鐘救回房門開關', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w08-d2-p1', en: 'My key card stopped working—the light just blinks red.', zh: '我的房卡刷不開了，燈只會一直閃紅燈。', linkingNote: '常因房卡和手機貼一起導致消磁。', variants: ['demagnetized', 'keeps flashing'] },
      { id: 'w08-d2-p2', en: 'I accidentally locked myself out of room 512.', zh: '我不小心把自己鎖在 512 房門外了。', linkingNote: 'locked myself out 連音自然，對方會核對證件後補發卡。', variants: ['left my key inside', 'need a spare key'] },
      { id: 'w08-d2-p3', en: 'Could I get a second key card for my travel partner?', zh: '可以幫我的旅伴多開一張副卡嗎？', linkingNote: '兩個人分開行動時，多要一張房卡超方便。', variants: ['my husband', 'my wife'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, my key card stopped working.', zh: '不好意思，我的房卡刷不開了。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'No problem—did it sit next to your phone? Let me reset it.', zh: '沒問題，是不是跟手機放一起了？我幫你重刷。' },
      { speaker: 'me', roleLabel: '我', en: 'Probably! Could we also get a second card?', zh: '應該是的！順便可以多給一張副卡嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Here you go—two fresh cards for room 512.', zh: '給您，512 房兩張重新設定好的房卡。' },
    ],
    roleplay: {
      partnerRole: '櫃檯人員',
      context: '回到門口發現房卡一直亮紅燈，下樓請櫃檯重設並多申請一張副卡。',
      openingEn: 'Hello again! How can I help you?',
      openingZh: '你好！需要什麼幫忙嗎？',
      goalZh: '說明房卡失效狀況、報出姓名驗證身分並多索取一張房卡。',
    },
  },
  {
    id: 'w08-d3', order: 38, month: 2, week: 8, dayInWeek: 3,
    title: '客房清潔與補備品', subtitle: '掌握不用打掃或只要換毛巾', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w08-d3-p1', en: 'We do not need full cleaning today—just fresh towels, please.', zh: '我們今天不用大整理，只要幫我們換乾淨毛巾就好。', linkingNote: 'fresh towels 比 clean towels 更常聽見。', variants: ['extra toilet paper', 'empty the trash'] },
      { id: 'w08-d3-p2', en: 'Could we have the room made up after two o’clock?', zh: '可以請人員在兩點之後再來整理房間嗎？', linkingNote: 'have the room made up 是飯店業最道地片語。', variants: ['skip housekeeping today', 'tidy up in the morning'] },
      { id: 'w08-d3-p3', en: 'We are running low on bottled water and coffee pods.', zh: '我們的瓶裝水和膠囊咖啡快沒了。', linkingNote: 'running low on 表示快用完、需要補充。', variants: ['body wash', 'tissue box'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '房務人員', en: 'Housekeeping! Would you like your room cleaned right now?', zh: '房務清潔！請問現在方便整理嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'We do not need full cleaning today—just fresh towels, please.', zh: '今天不用整間打掃，只要換乾淨毛巾就好。' },
      { speaker: 'local', roleLabel: '房務人員', en: 'Sure! Anything else like water or toiletries?', zh: '沒問題！還需要水或盥洗用品嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Oh, we are running low on coffee pods. Thank you!', zh: '喔，膠囊咖啡快沒了，謝謝你！' },
    ],
    roleplay: {
      partnerRole: '房務人員',
      context: '早上準備休息一下不想被打擾，但需要補充乾淨毛巾與礦泉水。',
      openingEn: 'Good morning, housekeeping! Do you need service today?',
      openingZh: '早安，房務服務！請問今天需要整理房間嗎？',
      goalZh: '表達不用整室打掃、只需要毛巾與補充水或備品。',
    },
  },
  {
    id: 'w08-d4', order: 39, month: 2, week: 8, dayInWeek: 4,
    title: '自助洗衣與寄送包裹', subtitle: '長途自由行超實用的後勤句', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w08-d4-p1', en: 'Do you have guest laundry or a nearby laundromat?', zh: '請問飯店有房客自助洗衣房，還是附近有洗衣店？', linkingNote: '英國常稱 launderette，美國稱 laundromat。', variants: ['buy detergent packets', 'dry-cleaning service'] },
      { id: 'w08-d4-p2', en: 'Can I break a twenty for coins to use the washer?', zh: '我可以換開二十元紙鈔成硬幣去洗衣服嗎？', linkingNote: 'break a bill 是換零錢最自然的口語說法。', variants: ['get quarters', 'tap card payment'] },
      { id: 'w08-d4-p3', en: 'Could I have a small package delivered here under my name?', zh: '請問我可以網購一個小包裹寄到飯店收件嗎？', linkingNote: '訂購前務必先問清楚有無代收費。', variants: ['any handling fee', 'arriving tomorrow'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, do you have guest laundry inside the hotel?', zh: '嗨，請問飯店裡面有房客洗衣房嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Yes, down in the basement. The machines take coins.', zh: '有喔，在地下室，機器只收硬幣。' },
      { speaker: 'me', roleLabel: '我', en: 'Great, could I break a twenty for coins?', zh: '太好了，可以把這張二十元換成硬幣嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Of course! And detergent is sold at the little shop next door.', zh: '當然可以，洗衣精旁邊小賣部有賣。' },
    ],
    roleplay: {
      partnerRole: '櫃檯人員',
      context: '旅途第五天想洗衣服，詢問洗衣房位置、付款方式與是否能換零錢。',
      openingEn: 'Hey there! Looking for something around the hotel?',
      openingZh: '嗨！在找飯店裡的什麼設施嗎？',
      goalZh: '問出洗衣房地點並換零錢或詢問洗衣精哪裡買。',
    },
  },
  {
    id: 'w08-d5', order: 40, month: 2, week: 8, dayInWeek: 5,
    title: 'Airbnb 鑰匙盒與入住溝通', subtitle: '順利找到 lockbox 不被鎖門外', category: 'hotel', accent: 'UK',
    phrases: [
      { id: 'w08-d5-p1', en: 'I am right outside the gate, but I cannot locate the lockbox.', zh: '我已經到大門外了，但找不到鑰匙盒。', linkingNote: '民宿自助入住最愛用 lockbox 或 key safe。', variants: ['press the buzzer', 'push the code button'] },
      { id: 'w08-d5-p2', en: 'The key turns halfway, is there a trick to opening the door?', zh: '鑰匙只轉到一半，開這個門有什麼小技巧嗎？', linkingNote: '歐洲老屋門鎖常要「先往上提把手再轉」或「往內推著轉」。', variants: ['lift the handle up', 'push firmly'] },
      { id: 'w08-d5-p3', en: 'Just letting you know we checked in safely—lovely place!', zh: '跟您報個平安我們順利入住了，房子很棒！', linkingNote: '留個友善訊息給房東，後續有事會回應超快。', variants: ['everything looks great', 'thanks for the instructions'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi Sarah, I am at the green door, but the key only turns halfway.', zh: '嗨 Sarah，我在綠門外了，但鑰匙只轉一半。' },
      { speaker: 'local', roleLabel: '房東', en: 'Ah, classic London door! Try lifting the handle up while turning.', zh: '啊，經典倫敦門鎖！試試看一邊把門把往上提一邊轉。' },
      { speaker: 'me', roleLabel: '我', en: 'It worked! Thank you so much.', zh: '打開了！真的太感謝你。' },
      { speaker: 'local', roleLabel: '房東', en: 'Brilliant! Make yourselves at home.', zh: '太好了！就像在自己家一樣放鬆吧。' },
    ],
    roleplay: {
      partnerRole: '倫敦公寓房東',
      context: '自助入住時在門口找不到鑰匙盒或門鎖卡住，打電話給房東求救。',
      openingEn: 'Hi there! Did you find the flat okay?',
      openingZh: '嗨！你們順利找到公寓了嗎？',
      goalZh: '描述門鎖或鑰匙盒遇到的狀況，並報平安說已順利進屋。',
    },
  },

  // Week 9: 退房、寄放與 Airport 轉場綜合演練
  {
    id: 'w09-d1', order: 41, month: 2, week: 9, dayInWeek: 1,
    title: '申請延後退房', subtitle: '爭取多一小時慢慢收拾', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w09-d1-p1', en: 'Would it be possible to request a late checkout tomorrow?', zh: '請問明天可以申請延後退房嗎？', linkingNote: '早一天問成功率最高，常能免費延後 1 小時。', variants: ['until 1 PM', 'one extra hour'] },
      { id: 'w09-d1-p2', en: 'Is there an additional fee for staying until two?', zh: '請問延後到兩點需要額外收費嗎？', linkingNote: '確認是否免費，或改採退房後寄放行李更划算。', variants: ['complimentary', 'half-day rate'] },
      { id: 'w09-d1-p3', en: 'No problem, we will check out on time and store our bags.', zh: '沒關係，那我們準時退房再寄放行李。', linkingNote: '禮貌收尾，完全不尷尬。', variants: ['leave them downstairs', 'pick them up at five'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, would it be possible to have a late checkout tomorrow?', zh: '嗨，明天可以申請延後退房嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Let me check. I can extend it to 12:30 PM at no extra charge.', zh: '我查一下。可以免費延到十二點半。' },
      { speaker: 'me', roleLabel: '我', en: 'That is wonderful! Thank you so much.', zh: '太棒了！非常感謝您。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'My pleasure—I have updated your key card.', zh: '不客氣，我已經更新好您的房卡了。' },
    ],
    roleplay: {
      partnerRole: '飯店櫃檯',
      context: '明天是傍晚班機，想問能不能延後退房並確認是否需要加費。',
      openingEn: 'Good afternoon! Is there anything I can help arrange for tomorrow?',
      openingZh: '午安！明天有什麼需要幫您安排的嗎？',
      goalZh: '提出延後退房需求，並確認費用或改為寄放行李。',
    },
  },
  {
    id: 'w09-d2', order: 42, month: 2, week: 9, dayInWeek: 2,
    title: '退房核對帳單與發票', subtitle: '別讓誤刷項目偷偷溜過', category: 'hotel', accent: 'UK',
    phrases: [
      { id: 'w09-d2-p1', en: 'Could we go over the final bill together?', zh: '可以跟我一起核對一下最後帳單嗎？', linkingNote: 'go over 表示逐項檢視，禮貌又細心。', variants: ['itemized receipt', 'copy by email'] },
      { id: 'w09-d2-p2', en: 'I do not think we used the minibar last night.', zh: '我們昨晚好像沒有拿迷你吧的東西。', linkingNote: '用 I do not think 語氣緩和，避免直接質疑對方出錯。', variants: ['room service', 'parking fee'] },
      { id: 'w09-d2-p3', en: 'When will the deposit hold drop off my credit card?', zh: '請問押金預授權大概何時會退回信用卡？', linkingNote: 'drop off / released 通常需 3–7 個工作天。', variants: ['released', 'refunded'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '櫃檯', en: 'Here is your final statement—does everything look right?', zh: '這是您的最終帳單，請問都沒問題嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, I do not think we used the minibar.', zh: '不好意思，我們好像沒有用過迷你吧。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Oh! My apologies, I will remove that charge right away.', zh: '喔真抱歉！我馬上幫您移除這筆費用。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you. And when will the deposit hold be released?', zh: '謝謝。另外押金預授權什麼時候會解除呢？' },
    ],
    roleplay: {
      partnerRole: '退房櫃檯人員',
      context: '退房時發現帳單多了一筆迷你吧飲料費，溫和提出核對並確認押金退還時間。',
      openingEn: 'Checking out of room 302? Your total with the minibar charge is ready here.',
      openingZh: '302 房退房嗎？包含迷你吧的總金額在這裡囉。',
      goalZh: '委婉反映沒使用迷你吧，並確認押金退還時間與索取電子收據。',
    },
  },
  {
    id: 'w09-d3', order: 43, month: 2, week: 9, dayInWeek: 3,
    title: '預約清晨機場接送與晨喚', subtitle: '趕早班機絕不睡過頭', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w09-d3-p1', en: 'Could you arrange a taxi to the airport for 5:15 AM?', zh: '可以幫我預約明早五點十五分去機場的計程車嗎？', linkingNote: '記得確認時間是 AM 還是 PM 以及預計車資。', variants: ['a sedan for two', 'a minivan with four bags'] },
      { id: 'w09-d3-p2', en: 'How long is the drive to Terminal 2 at that hour?', zh: '那個時間開車去第二航廈大概要多久？', linkingNote: 'at that hour 是「在那個時段」的精準說法。', variants: ['with morning traffic', 'on Sunday morning'] },
      { id: 'w09-d3-p3', en: 'Is there a grab-and-go breakfast box since we leave early?', zh: '我們很早出發，有外帶早餐盒可以拿嗎？', linkingNote: '許多歐美飯店可免費準備 early-bird breakfast box。', variants: ['wakeup call at 4:30', 'coffee downstairs'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'We have an early flight tomorrow. Could you arrange a taxi for 5:15 AM?', zh: '我們明天早班機，可以預約五點十五分的車去機場嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'All set! Should I also set a wake-up call for 4:30?', zh: '安排好了！需要幫您設定四點半的晨喚電話嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, please. And do you offer a grab-and-go breakfast?', zh: '麻煩了！另外有提供早鳥外帶早餐嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Yes, we will have two bags waiting for you at the desk.', zh: '有的，我們會準備兩份放在櫃檯等您。' },
    ],
    roleplay: {
      partnerRole: '飯店禮賓櫃檯',
      context: '明天清晨趕飛機，請飯店安排接送車輛、告知行李數量並詢問外帶早餐。',
      openingEn: 'Of course I can book an airport transfer. How many passengers and suitcases?',
      openingZh: '當然可以幫您預約機場接送，請問幾位乘客、幾件行李？',
      goalZh: '交代出發時間、航廈、人數行李與詢問能否準備早鳥早餐盒。',
    },
  },
  {
    id: 'w09-d4', order: 44, month: 2, week: 9, dayInWeek: 4,
    title: '遺留物品在飯店求助', subtitle: '退房後發現充電器忘在床頭', category: 'hotel', accent: 'US',
    phrases: [
      { id: 'w09-d4-p1', en: 'I checked out earlier and think I left my charger in the room.', zh: '我剛剛退房了，好像把充電器忘在房間裡了。', linkingNote: 'think I left my... 後面接物品與位置最容易找。', variants: ['my jacket in the closet', 'my glasses by the bed'] },
      { id: 'w09-d4-p2', en: 'Could you check with housekeeping and give me a call back?', zh: '可以幫我問一下房務人員再回電給我嗎？', linkingNote: 'check with 連讀輕快，記得留下姓名與聯絡方式。', variants: ['send me an email', 'hold it at the desk'] },
      { id: 'w09-d4-p3', en: 'I can swing by later today to pick it up.', zh: '我今天晚點可以順路過去拿。', linkingNote: 'swing by 是超道地的口語，意思是「順道過去一下」。', variants: ['ask a courier', 'mail it to my next hotel'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I checked out of room 215 this morning. I think I left my scarf there.', zh: '嗨我今天早上從 215 退房，好像把圍巾忘在那了。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Oh, let me check our lost and found log. What color is it?', zh: '我查一下失物登記本。是什麼顏色的？' },
      { speaker: 'me', roleLabel: '我', en: 'It is navy blue with small white stripes.', zh: '深藍色有白色細條紋的。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'We have it right here! Stop by anytime to pick it up.', zh: '我們有收到喔！隨時過來拿都可以。' },
    ],
    roleplay: {
      partnerRole: '飯店失物招領人員',
      context: '退房離開半小時才發現忘了東西在床頭櫃，打電話回飯店描述特徵與安排領取。',
      openingEn: 'Thank you for calling the Grand Hotel. How can I help you?',
      openingZh: '感謝致電格蘭飯店，請問有什麼需要協助？',
      goalZh: '報出退房房號、描述遺失物外觀與位置，並確認怎麼回來拿。',
    },
  },
  {
    id: 'w09-d5', order: 45, month: 2, week: 9, dayInWeek: 5,
    title: '第二個月啟程與住宿總複習', subtitle: '海關＋轉機＋飯店一次串聯', category: 'hotel', accent: 'UK',
    phrases: [
      { id: 'w09-d5-p1', en: 'I am here on vacation and staying at the Hotel Royal for four nights.', zh: '我來度假並在皇家飯店住四晚。', linkingNote: '串起入境海關與飯店入住的核心情報。', variants: ['for a week', 'at the City Inn'] },
      { id: 'w09-d5-p2', en: 'Could we store our luggage now and confirm breakfast hours?', zh: '我們可以先寄放行李並確認早餐時間嗎？', linkingNote: '用一個句子同時問完兩件最重要的事！', variants: ['airport shuttle', 'Wi-Fi password'] },
      { id: 'w09-d5-p3', en: 'Everything is clear—thank you for the warm welcome!', zh: '一切都很清楚了，謝謝你們熱情的招待！', linkingNote: '充滿自信的結尾，準備進入第 3 個月美食與購物篇！', variants: ['smooth check-in', 'lovely stay'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '櫃檯', en: 'Welcome in! Long flight from Taipei?', zh: '歡迎！從台北飛過來很累吧？' },
      { speaker: 'me', roleLabel: '我', en: 'A little bit, yes! I have a reservation under Chang for four nights.', zh: '有一點呢！我有訂四晚的房，姓名 Chang。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Room is not quite ready, but I can hold your bags and give you a map.', zh: '房間還沒好，但我可以先寄放行李並給你地圖。' },
      { speaker: 'me', roleLabel: '我', en: 'That would be great. Could you also remind me what time breakfast starts?', zh: '太好了！方便提醒我早餐幾點開始嗎？' },
    ],
    roleplay: {
      partnerRole: '倫敦精品飯店櫃檯',
      context: '綜合複習第 2 個月：剛下飛機拖著行李入住、要求寄放、確認早餐時間與詢問周邊推薦餐廳。',
      openingEn: 'Good morning and welcome to London! How was your journey?',
      openingZh: '早安歡迎來到倫敦！這趟飛行順利嗎？',
      goalZh: '完成入住登記、寄放行李、確認早餐時間並討教在地餐廳推薦。',
    },
  },
];

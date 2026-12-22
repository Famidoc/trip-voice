import type { Lesson } from '../../types';

/**
 * Month 3: 美食與購物 (Weeks 10–13, 20 lessons)
 * Focus: 訂位候位、過敏客製點餐、酒水甜點、結帳小費、服飾尺碼試穿、退稅、景點購票
 */
export const MONTH3_LESSONS: Lesson[] = [
  // Week 10: 餐廳候位與點餐實戰
  {
    id: 'w10-d1', order: 46, month: 3, week: 10, dayInWeek: 1,
    title: '餐廳入座與候位詢問', subtitle: '內外座位偏好與等待時間', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w10-d1-p1', en: 'Do you have a table for two right now?', zh: '請問現在有兩個人的座位嗎？', linkingNote: 'table for two 是最萬用的開場，也可用 party of two。', variants: ['without a reservation', 'for four'] },
      { id: 'w10-d1-p2', en: 'Roughly how long is the wait?', zh: '請問大概要等多久？', linkingNote: 'roughly 意思是「大概」，聽懂 20 minutes or so。', variants: ['for an indoor table', 'on the patio'] },
      { id: 'w10-d1-p3', en: 'Could we sit away from the door if possible?', zh: '如果可以的話，我們能坐離門口遠一點嗎？', linkingNote: '歐洲冬天門口很冷，這句超實用。', variants: ['by the window', 'outside in the shade'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '帶位員', en: 'Hi! Do you have a reservation with us tonight?', zh: '嗨！今晚有訂位嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'No, do you have a table for two right now?', zh: '沒有，請問現在有兩個人的位子嗎？' },
      { speaker: 'local', roleLabel: '帶位員', en: 'There is about a fifteen-minute wait. Would you like to wait at the bar?', zh: '大概要等十五分鐘，要在吧台稍等嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Sure, we can do that. Please put us under Chang.', zh: '好喔沒問題，請幫我們登記 Chang。' },
    ],
    roleplay: {
      partnerRole: '人氣餐館帶位員',
      context: '沒有事先訂位直接走進熱門餐館，詢問兩人座需要等多久並指定室內或窗邊。',
      openingEn: 'Good evening! Welcome in—table for how many?',
      openingZh: '晚安歡迎光臨，請問幾位？',
      goalZh: '詢問候位時間、留下姓氏並表達座位偏好。',
    },
  },
  {
    id: 'w10-d2', order: 47, month: 3, week: 10, dayInWeek: 2,
    title: '請服務生推薦招牌菜', subtitle: '輕鬆點出最道地的一餐', category: 'dining', accent: 'UK',
    phrases: [
      { id: 'w10-d2-p1', en: 'What is your most popular dish here?', zh: '請問你們這裡最受歡迎的菜是什麼？', linkingNote: '也常問 What are you known for?（你們以什麼聞名？）。', variants: ['signature dish', 'personal favorite'] },
      { id: 'w10-d2-p2', en: 'Is that portion big enough to share between two?', zh: '請問那道菜的份量夠兩個人分嗎？', linkingNote: '歐美前菜或主菜常很大盤，先問 avoids 點太多！', variants: ['good for sharing', 'a light dish'] },
      { id: 'w10-d2-p3', en: 'Could we have a couple of minutes more to decide?', zh: '可以再給我們幾分鐘決定嗎？', linkingNote: '服務生太快回來問 Ready to order? 時的最佳緩衝句。', variants: ['still looking', 'start with drinks first'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'Are you ready to order, or do you need another minute?', zh: '準備好點餐了嗎？還是再等一下？' },
      { speaker: 'me', roleLabel: '我', en: 'Almost! What is your most popular dish here?', zh: '快好了！請問你們最招牌的菜是什麼？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Definitely the slow-roasted lamb and the truffle risotto.', zh: '絕對是慢烤羊排和松露燉飯。' },
      { speaker: 'me', roleLabel: '我', en: 'Is the lamb big enough to share between two?', zh: '請問羊排的份量夠兩個人分嗎？' },
    ],
    roleplay: {
      partnerRole: '熱情歐陸餐廳服務生',
      context: '看不懂菜單招牌是什麼，請服務生推薦並確認份量適不適合兩人分食。',
      openingEn: 'Evening folks! Have you had a chance to look over the specials board?',
      openingZh: '晚安！看過今天的特餐黑板了嗎？',
      goalZh: '請服務生推薦招牌菜、詢問能否分食，最後決定點餐或先點飲料。',
    },
  },
  {
    id: 'w10-d3', order: 48, month: 3, week: 10, dayInWeek: 3,
    title: '過敏、熟度與客製化點餐', subtitle: '牛排熟度與不加香菜/堅果', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w10-d3-p1', en: 'I would like my steak cooked medium-rare, please.', zh: '我的牛排麻煩五分熟（偏生嫩）。', linkingNote: '熟度：rare 三分、medium-rare 五分嫩、medium 五到七分、well-done 全熟。', variants: ['medium', 'medium-well'] },
      { id: 'w10-d3-p2', en: 'Could we make that dish without nuts or cilantro?', zh: '請問這道菜可以不加堅果或香菜嗎？', linkingNote: '英國稱香菜 coriander，美國稱 cilantro。', variants: ['no raw onions', 'less salty if possible'] },
      { id: 'w10-d3-p3', en: 'Is there any shellfish in this sauce?', zh: '請問這個醬料裡面有含帶殼海鮮嗎？', linkingNote: '過敏族群點湯品與燉飯前必問的一句。', variants: ['gluten-free option', 'dairy inside'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'How would you like your ribeye cooked?', zh: '請問您的肋眼牛排要幾分熟？' },
      { speaker: 'me', roleLabel: '我', en: 'Medium-rare, please. And could I get the mashed potatoes on the side?', zh: '五分熟嫩一點謝謝，薯泥幫我另外放旁邊。' },
      { speaker: 'local', roleLabel: '服務生', en: 'Any allergies I should let the kitchen know about?', zh: '有任何過敏需要告知廚房的嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, no shellfish please. Thank you for asking!', zh: '有，請不要放帶殼海鮮，謝謝您貼心詢問！' },
    ],
    roleplay: {
      partnerRole: '牛排館服務生',
      context: '點牛排並明確交代熟度、配菜偏好以及飲食禁忌或過敏原。',
      openingEn: 'Great choice on the steak! How would you like that cooked, and any allergies?',
      openingZh: '很棒的牛排選擇！請問幾分熟，以及有任何過敏嗎？',
      goalZh: '回答牛排熟度、配菜選擇，並提醒一種過敏或不吃的食材。',
    },
  },
  {
    id: 'w10-d4', order: 49, month: 3, week: 10, dayInWeek: 4,
    title: '餐酒搭配與甜點咖啡', subtitle: '看懂 house wine 與 espresso', category: 'dining', accent: 'UK',
    phrases: [
      { id: 'w10-d4-p1', en: 'Could I have a glass of the house red wine?', zh: '可以給我一杯店內精選紅酒嗎？', linkingNote: 'house wine 通常是性價比最高且最搭該店料理的選擇。', variants: ['crisp white wine', 'local draft beer'] },
      { id: 'w10-d4-p2', en: 'Do you have a refreshing non-alcoholic drink?', zh: '請問有清爽的無酒精飲品嗎？', linkingNote: 'mocktail（無酒精調酒）在歐美餐廳越來越流行。', variants: ['a mocktail', 'homemade lemonade'] },
      { id: 'w10-d4-p3', en: 'We will share one tiramisu and two spoons, please.', zh: '我們一起吃一份提拉米蘇，麻煩給兩支湯匙。', linkingNote: 'share one 甜點是歐洲旅遊最浪漫又剛好的收尾。', variants: ['with an espresso', 'decaf cappuccino'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'Any room for dessert or coffee tonight?', zh: '今晚還吃得下甜點或來杯咖啡嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'We are pretty full, so we will just share one tiramisu with two spoons.', zh: '我們挺飽的，所以只要一份提拉米蘇和兩支湯匙。' },
      { speaker: 'local', roleLabel: '服務生', en: 'Perfect! Any digestif or tea?', zh: '沒問題！要來點飯後酒或熱茶嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Just a cup of chamomile tea, please.', zh: '一杯洋甘菊茶就好，謝謝。' },
    ],
    roleplay: {
      partnerRole: '義式餐館侍者',
      context: '主餐吃完飽飽的，服務生熱情推銷甜點和咖啡，點一份分食配無咖啡因飲料。',
      openingEn: 'How was everything? Can I tempt you with our homemade desserts?',
      openingZh: '今天餐點還合胃口嗎？要不要試試我們的手工甜點？',
      goalZh: '點一份甜點兩人分食並要求兩支湯匙或一杯無咖啡因熱飲。',
    },
  },
  {
    id: 'w10-d5', order: 50, month: 3, week: 10, dayInWeek: 5,
    title: '結帳、分帳與小費文化', subtitle: '搞懂美式小費 vs 歐式服務費', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w10-d5-p1', en: 'Could we get the check when you have a moment?', zh: '方便的時候可以幫我們結帳嗎？', linkingNote: '歐洲餐廳服務生不會趕人，一定要主動喊 check / bill 才會來。', variants: ['the bill, please', 'box this up to go'] },
      { id: 'w10-d5-p2', en: 'Is the service charge already included?', zh: '請問服務費已經包含在裡面了嗎？', linkingNote: '英國常加收 12.5% optional service charge，看到這行就不用再多給小費。', variants: ['gratuity included', 'tip included'] },
      { id: 'w10-d5-p3', en: 'Could we split this evenly on two cards?', zh: '可以幫我們平均分到兩張卡刷嗎？', linkingNote: 'split evenly 意思就是「平分帳單（AA制）」。', variants: ['pay separately', 'all on one card'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, could we get the check when you have a moment?', zh: '不好意思，有空時可以給我們帳單嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Of course! Paying together or separately?', zh: '當然！一起結還是分開結？' },
      { speaker: 'me', roleLabel: '我', en: 'Could we split it evenly on two cards? Also, is service included?', zh: '可以幫我們平分刷兩張卡嗎？另外服務費有含在裡面嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Service is not included, so you can select the tip on the terminal.', zh: '沒有包含服務費喔，您可以在刷卡機上選小費比例。' },
    ],
    roleplay: {
      partnerRole: '餐廳服務生',
      context: '準備結帳並順便把沒吃完的披薩打包，確認服務費是否內含並分兩張卡刷。',
      openingEn: 'Here is your check! Did you need a box for the leftover pizza?',
      openingZh: '這是帳單！剩下的披薩需要打包盒嗎？',
      goalZh: '要求打包盒、確認服務費並詢問能否分卡付款。',
    },
  },

  // Week 11: 餐廳突發狀況與早午餐市集
  {
    id: 'w11-d1', order: 51, month: 3, week: 11, dayInWeek: 1,
    title: '餐點送錯、太鹹或冷掉了', subtitle: '不傷和氣又有禮貌地反映', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w11-d1-p1', en: 'Excuse me, I think there was a mix-up—I ordered the salmon.', zh: '不好意思，好像弄錯了，我點的是鮭魚。', linkingNote: 'mix-up（弄混）比 You made a mistake 溫和十倍！', variants: ['without onions', 'with fries instead'] },
      { id: 'w11-d1-p2', en: 'Sorry to bother you, but this soup is quite cold.', zh: '抱歉打擾，但這碗湯有點冷掉了。', linkingNote: 'Sorry to bother you 是歐美反映問題最得體的開場。', variants: ['could you warm it up', 'a bit undercooked'] },
      { id: 'w11-d1-p3', en: 'No rush at all, thank you for taking care of it.', zh: '完全不急，謝謝您幫忙處理。', linkingNote: '優雅化解，服務生通常會超用心補救。', variants: ['really appreciate it', 'much better now'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, I think there was a mix-up—I ordered the grilled salmon.', zh: '不好意思，好像送錯了，我點的是烤鮭魚。' },
      { speaker: 'local', roleLabel: '服務生', en: 'Oh, I am so sorry! I will grab the right dish right away.', zh: '啊真是抱歉！我馬上幫您換正確的。' },
      { speaker: 'me', roleLabel: '我', en: 'No rush at all, thank you for fixing it!', zh: '完全不急，謝謝您幫忙處理。' },
      { speaker: 'local', roleLabel: '服務生', en: 'Drinks are on us for the wait.', zh: '不好意思讓您久等，這杯飲料我們請客。' },
    ],
    roleplay: {
      partnerRole: '忙中有錯的服務生',
      context: '送來的義大利麵不是你點的那道，練習溫和清楚地反映並請對方重做。',
      openingEn: 'Here is your chicken pasta—enjoy your meal!',
      openingZh: '這是您的雞肉義大利麵，請慢用！',
      goalZh: '委婉提醒有 mix-up、說出自己原本點的菜並禮貌道謝。',
    },
  },
  {
    id: 'w11-d2', order: 52, month: 3, week: 11, dayInWeek: 2,
    title: '早午餐蛋料理與吐司選項', subtitle: '秒懂 Sunny-side up 與 Scrambled', category: 'dining', accent: 'AU',
    phrases: [
      { id: 'w11-d2-p1', en: 'I will have the eggs poached with sourdough toast.', zh: '我要水波蛋配酸種麵包吐司。', linkingNote: '常見蛋法：poached 水波、scrambled 炒蛋、sunny-side up 太陽蛋、over easy 兩面微煎。', variants: ['scrambled', 'over easy'] },
      { id: 'w11-d2-p2', en: 'Could I swap the bacon for avocado?', zh: '可以把培根換成酪梨嗎？', linkingNote: 'swap A for B 在歐美早午餐店幾乎都行得通！', variants: ['hash browns', 'fruit salad'] },
      { id: 'w11-d2-p3', en: 'Are those pancakes fluffy or thin crepe-style?', zh: '請問那個鬆餅是厚鬆餅還是薄可麗餅風格？', linkingNote: '歐洲 pancake 有時很薄，問清楚不會期待落空。', variants: ['served with maple syrup', 'gluten-free'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'How do you like your eggs on the big breakfast?', zh: '大份早午餐的蛋想怎麼做呢？' },
      { speaker: 'me', roleLabel: '我', en: 'Scrambled, please. And could I swap the sausage for avocado?', zh: '炒蛋謝謝。可以把香腸換成酪梨嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Easy! Sourdough or multigrain toast?', zh: '沒問題！要酸種吐司還是雜糧吐司？' },
      { speaker: 'me', roleLabel: '我', en: 'Sourdough sounds great, thanks!', zh: '酸種吐司很棒，謝謝！' },
    ],
    roleplay: {
      partnerRole: '澳洲早午餐店員',
      context: '點經典大份早午餐，回答蛋的做法、麵包種類並提出把其中一項配菜換掉。',
      openingEn: 'Awesome choice! How would you like your eggs done, and which toast?',
      openingZh: '很棒的選擇！蛋要怎麼料理？吐司要哪一種？',
      goalZh: '指定蛋料理方式、吐司種類，並練習用 swap 更換一項配菜。',
    },
  },
  {
    id: 'w11-d3', order: 53, month: 3, week: 11, dayInWeek: 3,
    title: '傳統市集與街邊小吃', subtitle: '試吃、買小份量與現付零錢', category: 'dining', accent: 'UK',
    phrases: [
      { id: 'w11-d3-p1', en: 'Would it be okay to try a tiny sample first?', zh: '請問可以先試吃一小口嗎？', linkingNote: '歐美起司與火腿攤販通常非常樂意給試吃。', variants: ['taste this cheese', 'smell the olive oil'] },
      { id: 'w11-d3-p2', en: 'Could I just get about 200 grams of that?', zh: '可以幫我切大約兩百公克的這個嗎？', linkingNote: '歐洲熟食市集常論克（grams）或盎司（ounces，美）買。', variants: ['half a pound', 'a small piece'] },
      { id: 'w11-d3-p3', en: 'Do you take card here, or is it cash only?', zh: '這裡可以刷卡還是只收現金？', linkingNote: '露天農夫市集小攤有時只收現金或設低消。', variants: ['minimum spend for card', 'exact change'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'That aged cheddar looks amazing! Could I try a tiny sample?', zh: '那個陳年切達看起來超棒！可以試吃一小口嗎？' },
      { speaker: 'local', roleLabel: '攤商', en: 'Of course—here you go! Quite nutty, right?', zh: '當然可以，嚐嚐看！堅果香氣很濃對吧？' },
      { speaker: 'me', roleLabel: '我', en: 'Delicious! Could I get about 200 grams? And do you take card?', zh: '超好吃！幫我切兩百公克好嗎？可以刷卡嗎？' },
      { speaker: 'local', roleLabel: '攤商', en: 'Yes, tap away—I will vacuum-pack it if you are traveling.', zh: '可以刷卡，如果你要帶上路我也可以真空包裝。' },
    ],
    roleplay: {
      partnerRole: '倫敦波羅市集起司攤商',
      context: '你在知名市集被起司吸引，禮貌試吃後買小份量並詢問能否刷卡與真空包裝。',
      openingEn: 'Hello there! Fancy tasting some of our farmhouse cheese today?',
      openingZh: '嗨！今天想嚐嚐我們的農家手作起司嗎？',
      goalZh: '要求試吃、購買 200g 小份量並確認付款方式。',
    },
  },
  {
    id: 'w11-d4', order: 54, month: 3, week: 11, dayInWeek: 4,
    title: '餐廳臨時改時間或取消', subtitle: '用電話或現場輕鬆調整', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w11-d4-p1', en: 'We have a reservation at seven, but we are running ten minutes late.', zh: '我們有訂七點的位子，但可能會晚到十分鐘。', linkingNote: 'running late 是「要遲到了」最自然片語。', variants: ['stuck in traffic', 'hold our table'] },
      { id: 'w11-d4-p2', en: 'Could we push our booking back by half an hour?', zh: '可以把我們的訂位往後延半小時嗎？', linkingNote: 'push back 表示「往後延」，pull forward 則是提前。', variants: ['move it earlier', 'to eight o’clock'] },
      { id: 'w11-d4-p3', en: 'Unfortunately we need to cancel tonight—sorry for the short notice.', zh: '很遺憾今晚必須取消訂位，抱歉這麼臨時通知。', linkingNote: 'short notice 表臨時通知，非常禮貌有責任感。', variants: ['no cancellation fee', 'rebook for tomorrow'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I have a table booked under Chang at seven, but we are running ten minutes late.', zh: '嗨我訂了七點的 Chang，但可能會晚十分鐘到。' },
      { speaker: 'local', roleLabel: '店員', en: 'Thanks for calling! We will hold your table until 7:20.', zh: '謝謝您打來通知！我們會幫您保留到七點二十。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you so much, we are on our way right now!', zh: '非常感謝，我們正在趕過去的路上！' },
      { speaker: 'local', roleLabel: '店員', en: 'See you soon!', zh: '待會見！' },
    ],
    roleplay: {
      partnerRole: '餐廳接線員',
      context: '捷運誤點讓你趕不上七點訂位，打電話提前禮貌通知會晚十到十五分鐘。',
      openingEn: 'Good evening, Harbour Bistro, how can I help?',
      openingZh: '晚安，海港小酒館，請問有什麼需要？',
      goalZh: '報出姓名與訂位時間，說明會晚到並請店家協助保留座位。',
    },
  },
  {
    id: 'w11-d5', order: 55, month: 3, week: 11, dayInWeek: 5,
    title: '打包外帶與保存提醒', subtitle: '別直接說 packing，用 doggy bag / box', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w11-d5-p1', en: 'Could I get a box to take the rest of this home?', zh: '可以給我一個餐盒把剩下的打包帶走嗎？', linkingNote: '外國人不說 packing，用 get a box / wrap this up to go。', variants: ['wrap this up', 'a takeout container'] },
      { id: 'w11-d5-p2', en: 'Should this go in the fridge tonight?', zh: '這個今晚需要冰冰箱嗎？', linkingNote: '買了起司蛋糕或熟食想明天吃時非常好問。', variants: ['good until tomorrow', 'reheat in the oven'] },
      { id: 'w11-d5-p3', en: 'Please leave the bread and salad dressing separate.', zh: '麻煩麵包跟沙拉醬分開裝。', linkingNote: '避免帶回飯店變軟爛。', variants: ['extra plastic bag', 'pair of chopsticks'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Everything was delicious, but I am stuffed! Could I get a box for the rest?', zh: '每道都超好吃但我太飽了，剩下的可以給我盒子打包嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Sure thing! I will bring you a box and a bag.', zh: '沒問題！我幫您拿餐盒和提袋。' },
      { speaker: 'me', roleLabel: '我', en: 'Should I put this in the fridge tonight?', zh: '這今晚需要冰嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Yes, and it tastes great cold for lunch tomorrow.', zh: '對喔，明天中午冷的吃也很棒。' },
    ],
    roleplay: {
      partnerRole: '餐廳服務生',
      context: '份量太大吃不完，誇獎好吃之後禮貌要求打包並詢問保存方式。',
      openingEn: 'Are you all finished with that, or would you like to take it with you?',
      openingZh: '請問吃完了嗎？還是想打包帶走呢？',
      goalZh: '要求餐盒打包並詢問今晚是否需冷藏。',
    },
  },

  // Week 12: 服飾購物與退稅實戰
  {
    id: 'w12-d1', order: 56, month: 3, week: 12, dayInWeek: 1,
    title: '服飾店找尺寸與試穿', subtitle: '別說 Try it? 改用自然句型', category: 'shopping', accent: 'UK',
    phrases: [
      { id: 'w12-d1-p1', en: 'Do you happen to have this jacket in a medium?', zh: '請問這件外套有 M 號嗎？', linkingNote: 'in a medium / in a smaller size 是最道地的問法。', variants: ['one size up', 'a darker color'] },
      { id: 'w12-d1-p2', en: 'Where are the fitting rooms? How many items can I bring in?', zh: '請問試衣間在哪？最多可以帶幾件？', linkingNote: '美式 fitting room，英式常說 changing room。', variants: ['try this on', 'a mirror'] },
      { id: 'w12-d1-p3', en: 'I am just browsing for now, thanks!', zh: '我先隨便看看而已，謝謝！', linkingNote: '歐美店員一進門常問 Can I help you find anything?，用這句輕鬆回應。', variants: ['just looking', 'let you know if I need help'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '店員', en: 'Hi there! Can I help you find anything today?', zh: '嗨！今天想找什麼嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Actually, do you have this sweater in a medium?', zh: '正好想問，這件毛衣有 M 號嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Let me check the stockroom. Yes, here is the last one!', zh: '我去倉庫查一下。有喔，這是最後一件！' },
      { speaker: 'me', roleLabel: '我', en: 'Awesome, where are the fitting rooms?', zh: '太棒了，請問試衣間在哪裡？' },
    ],
    roleplay: {
      partnerRole: '親切的服飾店店員',
      context: '看到一件喜歡的外套但架上沒有你的尺寸，詢問倉庫有沒有並找試衣間試穿。',
      openingEn: 'Hey! Let me know if you need a different size in anything.',
      openingZh: '嗨！如果有任何想換尺寸的跟我說喔。',
      goalZh: '詢問想要的尺寸或顏色，並問試衣間位置。',
    },
  },
  {
    id: 'w12-d2', order: 57, month: 3, week: 12, dayInWeek: 2,
    title: '談折扣、材質與是否可洗', subtitle: '買回家不怕縮水買貴', category: 'shopping', accent: 'US',
    phrases: [
      { id: 'w12-d2-p1', en: 'Is this part of the seasonal sale?', zh: '請問這件有在換季折扣裡面嗎？', linkingNote: '常聽到 20% off the tagged price（照標籤再打八折）。', variants: ['on clearance', 'extra discount'] },
      { id: 'w12-d2-p2', en: 'What is this coat made of? Is it machine washable?', zh: '請問這件大衣是什麼材質？可以機洗嗎？', linkingNote: '歐美羊毛大衣常標示 dry clean only（只能乾洗）。', variants: ['real leather', 'waterproof'] },
      { id: 'w12-d2-p3', en: 'What is your return or exchange policy?', zh: '請問你們的退換貨規定是什麼？', linkingNote: '注意是不是 final sale（特價品不退不換）。', variants: ['within thirty days', 'for a full refund'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, is this wool scarf machine washable?', zh: '不好意思，這條羊毛圍巾可以機洗嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'No, it is hand wash cold or dry clean only.', zh: '不行喔，建議冷水手洗或乾洗。' },
      { speaker: 'me', roleLabel: '我', en: 'Good to know! And is it part of the sale?', zh: '了解！那它有參與折扣嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Yes, it is twenty percent off today.', zh: '有的，今天打八折。' },
    ],
    roleplay: {
      partnerRole: '百貨專櫃店員',
      context: '想買一條圍巾或外套，確認材質洗滌方式與是否納入特價折扣。',
      openingEn: 'That color looks wonderful on you! Would you like to check it out?',
      openingZh: '那個顏色很襯您耶！想再多了解嗎？',
      goalZh: '詢問材質、洗滌方式與折扣及退換貨條件。',
    },
  },
  {
    id: 'w12-d3', order: 58, month: 3, week: 12, dayInWeek: 3,
    title: '退稅流程（VAT / Tax Free）', subtitle: '結帳馬上喊這句省回 10%–20%', category: 'shopping', accent: 'UK',
    phrases: [
      { id: 'w12-d3-p1', en: 'Do you offer tax-free shopping for international visitors?', zh: '請問你們有提供外國旅客退稅服務嗎？', linkingNote: '歐洲商店（法國、義大利、德國等）通常需單筆滿一定門檻。', variants: ['minimum purchase', 'Global Blue form'] },
      { id: 'w12-d3-p2', en: 'Here is my passport—could you fill out the tax refund form?', zh: '這是我的護照，可以幫我開退稅單嗎？', linkingNote: '記得確認護照號碼、姓名與信用卡/現金退稅選項是否正確。', variants: ['Planet Tax Free', 'passport copy'] },
      { id: 'w12-d3-p3', en: 'Do I get this stamped at the airport customs before leaving?', zh: '我離境前需要到機場海關蓋這個章嗎？', linkingNote: '先蓋章再託運行李，如果東西在託運箱裡就別急著先報到！', variants: ['refund desk', 'digital validation'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, before I pay, do you offer tax-free shopping?', zh: '嗨，結帳前想問有提供退稅嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Yes, for purchases over a hundred euros. Do you have your passport?', zh: '有的，單筆滿一百歐元即可。有帶護照嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Right here! Could I get the refund to my credit card?', zh: '在這裡！可以幫我選退回信用卡嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Sure, just scan this barcode at the airport kiosk before flying home.', zh: '沒問題，回國前去機場機台掃這個條碼就好。' },
    ],
    roleplay: {
      partnerRole: '歐洲精品店店員',
      context: '你在法國或義大利買了超過退稅門檻的禮物，結帳前主動申請退稅單。',
      openingEn: 'Are you all set to check out with this bag?',
      openingZh: '準備好結帳這個包包了嗎？',
      goalZh: '詢問退稅門檻、出示護照並確認機場退稅手續怎麼辦。',
    },
  },
  {
    id: 'w12-d4', order: 59, month: 3, week: 12, dayInWeek: 4,
    title: '退換貨與瑕疵處理', subtitle: '發現扣子掉了別默默吞下', category: 'shopping', accent: 'US',
    phrases: [
      { id: 'w12-d4-p1', en: 'I bought this yesterday, and I noticed a small tear on the sleeve.', zh: '我昨天買了這個，結果發現袖子上有個小破洞。', linkingNote: '帶著發票和原始吊牌回去處理最快。', variants: ['missing button', 'broken zipper'] },
      { id: 'w12-d4-p2', en: 'Could I exchange this for a brand-new one or get a refund?', zh: '請問可以換一件全新的，還是幫我退費？', linkingNote: 'exchange 是換貨，refund 是退費。', variants: ['different size', 'back to my card'] },
      { id: 'w12-d4-p3', en: 'Here is the original receipt and the tags are still on.', zh: '這是原本的收據，吊牌也都還留著。', linkingNote: 'tags are still on 讓店員秒安心同意退換。', variants: ['unworn', 'paid by Visa'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, I bought this shirt yesterday and noticed a missing button.', zh: '不好意思，我昨天買這件襯衫發現掉了一顆扣子。' },
      { speaker: 'local', roleLabel: '店員', en: 'Oh no, let me see! Do you have your receipt?', zh: '哎呀我看看！有保留收據嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, right here, and the tags are still on. Could I exchange it?', zh: '有在這裡，吊牌也還在，可以換一件嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Definitely—grab a fresh one and I will swap it out for you.', zh: '當然可以，挑一件新的我馬上幫你換。' },
    ],
    roleplay: {
      partnerRole: '商店客服櫃檯',
      context: '昨晚買的包包拉鍊卡壞了，帶收據回來客氣要求換全新的一顆或退費。',
      openingEn: 'Hello! Are you returning or exchanging something today?',
      openingZh: '你好！今天是要退貨還是換貨呢？',
      goalZh: '說明瑕疵位置、出示收據並選擇換貨或退費。',
    },
  },
  {
    id: 'w12-d5', order: 60, month: 3, week: 12, dayInWeek: 5,
    title: '藥妝店買伴手禮與防曬', subtitle: '清楚詢問膚質與包裝尺寸', category: 'shopping', accent: 'US',
    phrases: [
      { id: 'w12-d5-p1', en: 'Do you carry this moisturizer in a travel size?', zh: '請問這款保濕乳有賣旅行隨身瓶嗎？', linkingNote: 'travel size 小於 100ml，可以直接帶上飛機。', variants: ['under 100 ml', 'gift set'] },
      { id: 'w12-d5-p2', en: 'Is this sunscreen safe for sensitive skin?', zh: '請問這支防曬敏感肌可以用嗎？', linkingNote: 'fragrance-free 無香精，對敏感肌很關鍵。', variants: ['fragrance-free', 'SPF 50'] },
      { id: 'w12-d5-p3', en: 'Could you gift-wrap these two separately?', zh: '可以幫我把這兩個分開做禮品包裝嗎？', linkingNote: '歐美許多藥妝或百貨提供免費禮品包裝。', variants: ['gift receipt', 'put them in a pouch'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, do you have this hand cream in a travel size?', zh: '不好意思，請問這款護手霜有旅行小包裝嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'Yes, right over by the checkout aisle—there is a buy-two-get-one deal.', zh: '有喔就在結帳區旁邊，現在還買二送一。' },
      { speaker: 'me', roleLabel: '我', en: 'Nice! Is it fragrance-free for sensitive skin?', zh: '太好了！它是適合敏感肌的無香精款嗎？' },
      { speaker: 'local', roleLabel: '店員', en: 'The blue tube is unscented; the pink one has light rose.', zh: '藍色這條是無香的，粉紅色有淡淡玫瑰香。' },
    ],
    roleplay: {
      partnerRole: '歐美美妝店顧問',
      context: '幫親友挑護手霜和防曬當伴手禮，問清楚旅行瓶尺寸與無香精款式。',
      openingEn: 'Hi! Looking for skincare or gifts today?',
      openingZh: '嗨！今天在找保養品還是送人的禮物呢？',
      goalZh: '詢問旅行瓶、敏感肌適用性並確認優惠活動。',
    },
  },

  // Week 13: 景點購票與文化導覽
  {
    id: 'w13-d1', order: 61, month: 3, week: 13, dayInWeek: 1,
    title: '博物館買票與語音導覽', subtitle: '問清免費時段與中文導覽機', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w13-d1-p1', en: 'Two adult tickets for the permanent collection, please.', zh: '請給我兩張常設展的成人票。', linkingNote: 'permanent collection 常設展，special exhibition 特展。', variants: ['timed entry', 'combo ticket'] },
      { id: 'w13-d1-p2', en: 'Do you have an audio guide in Mandarin Chinese?', zh: '請問有提供中文語音導覽機嗎？', linkingNote: '海外講 Mandarin（國語／中文）對方最不易混淆。', variants: ['Traditional Chinese', 'download an app'] },
      { id: 'w13-d1-p3', en: 'Do I have to check my backpack in the cloakroom?', zh: '請問需要把後背包寄放在寄物間嗎？', linkingNote: '歐洲大美術館常禁止雙肩包或大包入場。', variants: ['locker deposit', 'free coat check'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, two adult tickets with Mandarin audio guides, please.', zh: '嗨，請給我兩張成人票加中文語音導覽。' },
      { speaker: 'local', roleLabel: '售票員', en: 'Certainly! Your time slot is 1:30 PM. Do you have a large backpack?', zh: '好的！您的入場時段是下午一點半。請問有大後背包嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, should I leave it in the cloakroom?', zh: '有的，應該要寄放在寄物處嗎？' },
      { speaker: 'local', roleLabel: '售票員', en: 'Yes, it is free right down those stairs.', zh: '沒錯，免費寄放就在那邊樓梯下去。' },
    ],
    roleplay: {
      partnerRole: '大英／羅浮級美術館售票員',
      context: '買兩張門票並租用中文語音導覽，同時確認後背包寄放規則。',
      openingEn: 'Good morning! Are you visiting the permanent galleries or the special show?',
      openingZh: '早安！要參觀常設展還是特展呢？',
      goalZh: '買票、詢問有無中文語音導覽並確認包包規定。',
    },
  },
  {
    id: 'w13-d2', order: 62, month: 3, week: 13, dayInWeek: 2,
    title: '預約制入場與遲到通融', subtitle: '手持 QR Code 也能從容對話', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w13-d2-p1', en: 'We have timed-entry tickets for two o’clock—here is the QR code.', zh: '我們有兩點場次的預約票，這是 QR Code。', linkingNote: 'timed-entry 預約入場制在歐美景點已成常態。', variants: ['skip-the-line pass', 'city pass'] },
      { id: 'w13-d2-p2', en: 'We missed our slot by ten minutes. Can we still go in?', zh: '我們錯過預約場次十分鐘了，還可以入場嗎？', linkingNote: '大多數景點會給 15–30 分鐘緩衝時間。', variants: ['join the next slot', 'exchange the time'] },
      { id: 'w13-d2-p3', en: 'Can we re-enter later today with this same ticket?', zh: '請問這張票今天晚點可以重複入場嗎？', linkingNote: 're-enter 是「再次入場」，逛一整天前務必先問。', variants: ['valid all day', 'stamped on the hand'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Sorry, we missed our 2:00 slot by ten minutes due to the subway. Can we still go in?', zh: '抱歉地鐵延誤我們晚了十分鐘，還能入場嗎？' },
      { speaker: 'local', roleLabel: '驗票員', en: 'You are fine—we give a twenty-minute grace period. Scan your code here.', zh: '沒問題，我們有二十分鐘緩衝。掃這裡即可。' },
      { speaker: 'me', roleLabel: '我', en: 'Phew, thank you! Can we re-enter if we step out for lunch?', zh: '呼謝謝！如果出去吃午飯還能再進來嗎？' },
      { speaker: 'local', roleLabel: '驗票員', en: 'Yes, just keep your wristband on.', zh: '可以，只要留著手環就行。' },
    ],
    roleplay: {
      partnerRole: '觀景台驗票口人員',
      context: '因為交通塞車遲到了十分鐘，禮貌說明並詢問能否通融進場與重複進出。',
      openingEn: 'Hello! Can I scan your timed-entry ticket please?',
      openingZh: '你好！請讓我掃一下您的預約票喔。',
      goalZh: '客氣解釋晚到十分鐘，詢問是否還能入場及能否重複進出。',
    },
  },
  {
    id: 'w13-d3', order: 63, month: 3, week: 13, dayInWeek: 3,
    title: '參加當地步行導覽團', subtitle: '集合點、小費制與耳機借用', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w13-d3-p1', en: 'Is this the meeting point for the Old Town walking tour?', zh: '請問這裡是老城步行導覽的集合點嗎？', linkingNote: '導遊通常會拿顯眼顏色雨傘當標記。', variants: ['food tour', 'the red umbrella group'] },
      { id: 'w13-d3-p2', en: 'Will we have a coffee or restroom break halfway through?', zh: '中途會有喝咖啡或上廁所的休息時間嗎？', linkingNote: 'halfway through 指行程一半時，對體力分配很實用。', variants: ['how much walking', 'end near the station'] },
      { id: 'w13-d3-p3', en: 'That was such an engaging tour—thank you!', zh: '這趟導覽真的超級精彩，謝謝你！', linkingNote: '歐美自由小費導覽（Free Tour）結束通常會給 10–15 歐元／人。', variants: ['learned so much', 'great storytelling'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi! Is this the group for the 10 AM walking tour?', zh: '嗨！這是早上十點的步行導覽團嗎？' },
      { speaker: 'local', roleLabel: '導遊', en: 'Yes it is! Just let me check your name off the list.', zh: '是的！我幫你把名字勾起來。' },
      { speaker: 'me', roleLabel: '我', en: 'Great—will we have a short break halfway through?', zh: '太好了，中途會有短暫休息嗎？' },
      { speaker: 'local', roleLabel: '導遊', en: 'Yes, fifteen minutes at the market square for coffee and restrooms.', zh: '有的，在市集廣場停十五分鐘喝咖啡上廁所。' },
    ],
    roleplay: {
      partnerRole: '幽默的在地導覽員',
      context: '集合時確認報名名單、行程時間與中途休息點。',
      openingEn: 'Welcome everyone! Ready to explore the hidden alleys of the old city?',
      openingZh: '歡迎大家！準備好探索老城的隱藏小巷了嗎？',
      goalZh: '確認報到並詢問行程大概走多久、是否有休息時間及結束地點。',
    },
  },
  {
    id: 'w13-d4', order: 64, month: 3, week: 13, dayInWeek: 4,
    title: '拍照禮儀與無人機/閃光燈規定', subtitle: '在教堂與美術館尊重當地規範', category: 'sightseeing', accent: 'UK',
    phrases: [
      { id: 'w13-d4-p1', en: 'Is photography allowed in here without flash?', zh: '請問這裡可以不開閃光燈拍照嗎？', linkingNote: 'no flash 在美術館超常見，問這句很顯得懂禮貌。', variants: ['video recording', 'with a tripod'] },
      { id: 'w13-d4-p2', en: 'Oh sorry, I did not realize it was a restricted area.', zh: '啊抱歉，我沒發現這裡是禁止區域。', linkingNote: '若不小心被警衛提醒，立即微笑致歉並收起相機。', variants: ['turn off the flash', 'put my phone away'] },
      { id: 'w13-d4-p3', en: 'Could we step closer to the viewpoint for a quick shot?', zh: '我們可以走近觀景台拍一張就離開嗎？', linkingNote: 'step closer 輕聲禮貌詢問其他遊客借過。', variants: ['excuse us for a moment', 'happy to move right after'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, is photography allowed in this chapel?', zh: '不好意思，請問這間禮拜堂可以拍照嗎？' },
      { speaker: 'local', roleLabel: '館方人員', en: 'Photos are fine without flash, but no videos please.', zh: '不開閃光燈可以拍照，但請勿錄影。' },
      { speaker: 'me', roleLabel: '我', en: 'Got it, I will turn off my flash right now.', zh: '了解，我現在就把閃光燈關掉。' },
      { speaker: 'local', roleLabel: '館方人員', en: 'Thank you for your cooperation!', zh: '謝謝您的配合！' },
    ],
    roleplay: {
      partnerRole: '大教堂管理人員',
      context: '想拍美麗彩繪玻璃，先禮貌確認能否拍照、是否禁開閃光燈或錄影。',
      openingEn: 'Good afternoon, please remember this is an active place of worship.',
      openingZh: '午安，請記得這裡是仍在使用的宗教場所喔。',
      goalZh: '確認能否無閃光拍照以及是否禁止錄影或腳架。',
    },
  },
  {
    id: 'w13-d5', order: 65, month: 3, week: 13, dayInWeek: 5,
    title: '第三個月美食與購物總複習', subtitle: '點餐＋結帳＋退稅一次串通', category: 'dining', accent: 'US',
    phrases: [
      { id: 'w13-d5-p1', en: 'Could we share the appetizer and check if there are any nuts?', zh: '我們可以分食前菜嗎？另外想確認裡面有沒有堅果。', linkingNote: '一次完成分享與過敏提醒，流暢又道地。', variants: ['tap water', 'sauce on the side'] },
      { id: 'w13-d5-p2', en: 'Do you offer tax-free forms, and can we split the bill?', zh: '請問可以開退稅單嗎？還有我們能分開結帳嗎？', linkingNote: '把購物與餐廳的結帳金句融會貫通！', variants: ['service charge', 'tap my card'] },
      { id: 'w13-d5-p3', en: 'Everything was fantastic—we will definitely recommend this place!', zh: '一切都超棒，我們一定會推薦這裡給朋友！', linkingNote: '完美收尾，準備進入第 4 個月進階交通與突發急救！', variants: ['wonderful service', 'best meal of the trip'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '服務生', en: 'How was everything tonight? Ready for the bill?', zh: '今晚還滿意嗎？要結帳了嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Everything was fantastic! Could we get the check and split it evenly?', zh: '超棒的！可以給我帳單並平均分兩張卡嗎？' },
      { speaker: 'local', roleLabel: '服務生', en: 'Of course! Just let me know if you need a box for the pasta.', zh: '當然！剩下的麵如果需要打包再跟我說。' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, please! Thank you so much for taking care of us.', zh: '麻煩您了！非常感謝今晚的照顧。' },
    ],
    roleplay: {
      partnerRole: '歐美小餐館店長',
      context: '綜合演練第 3 個月：從確認招牌菜與過敏、分食甜點到結帳分卡與打包收尾。',
      openingEn: 'Welcome! Did you want to order drinks first or jump right into food?',
      openingZh: '歡迎！要先點飲料還是直接一起點餐？',
      goalZh: '點餐並提醒過敏、問份量、最後結帳時要求分卡與確認服務費。',
    },
  },
];

import type { Lesson } from '../../types';

/**
 * Month 4: 進階交通與突發急救 (Weeks 14–18, 25 lessons)
 * Focus: 租車取還保險、歐洲火車地鐵購票改簽、英澳歐口音適應、班機延誤、行李遺失、看診藥局、遺失報警
 */
export const MONTH4_LESSONS: Lesson[] = [
  // Week 14: 租車自駕與加油停車
  {
    id: 'w14-d1', order: 66, month: 4, week: 14, dayInWeek: 1,
    title: '租車櫃檯取車與保險確認', subtitle: '別糊裡糊塗多加不必要的加價項', category: 'transport', accent: 'US',
    phrases: [
      { id: 'w14-d1-p1', en: 'I already have full collision coverage, so I would like to decline extras.', zh: '我已經買好全險碰撞保障，不需要額外加購保險。', linkingNote: '租車櫃檯常強力推銷額外保險，禮貌說 decline extras 最省錢。', variants: ['zero deductible', 'CDW included'] },
      { id: 'w14-d1-p2', en: 'Is the car an automatic transmission, and does it take gas or diesel?', zh: '請問這台是自排車嗎？它加汽油還是柴油？', linkingNote: '歐洲超多手排車（manual），取車必再確認！', variants: ['petrol or diesel', 'hybrid'] },
      { id: 'w14-d1-p3', en: 'Should we note this existing scratch on the inspection form?', zh: '這個原本就有的刮痕要記在車況單上嗎？', linkingNote: '取車時務必繞車錄影一圈，避免還車爭議。', variants: ['take a quick video', 'dent on the bumper'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '租車專員', en: 'Would you like to add roadside assistance and upgraded insurance today?', zh: '請問今天要加購道路救援跟升級保險嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'No thanks, I already have full coverage in my booking.', zh: '不用謝謝，我的訂單已經包含全險了。' },
      { speaker: 'local', roleLabel: '租車專員', en: 'Fair enough! Here are the keys to a white Corolla—automatic, petrol.', zh: '好的沒問題！白色 Corolla 鑰匙給您，自排汽油車。' },
      { speaker: 'me', roleLabel: '我', en: 'Great, I will take a quick walkaround video before pulling out.', zh: '太好了，開出去前我先拍一段車身紀錄影片。' },
    ],
    roleplay: {
      partnerRole: '機場租車櫃檯人員',
      context: '取車時專員推銷一堆加價保險，練習禮貌拒絕、確認自排與油種。',
      openingEn: 'Welcome! I see you booked a compact car. Want to add full insurance at the desk?',
      openingZh: '歡迎！您訂了小型車，要在現場加購全險嗎？',
      goalZh: '禮貌謝絕重複保險，確認是否自排、加什麼油以及既有刮痕紀錄。',
    },
  },
  {
    id: 'w14-d2', order: 67, month: 4, week: 14, dayInWeek: 2,
    title: '加油、過路費與路邊停車', subtitle: '看懂 Pay at pump 與 Permit only', category: 'transport', accent: 'US',
    phrases: [
      { id: 'w14-d2-p1', en: 'Could you put thirty dollars on pump number four?', zh: '可以幫我在四號油槍加三十元嗎？', linkingNote: '美國常需先預付指定油槍金額，歐洲則是加完進去櫃檯報槍號。', variants: ['fill it up', 'unleaded regular'] },
      { id: 'w14-d2-p2', en: 'Does the rental car come with an electronic toll pass?', zh: '請問租的車有附電子過路費感應器嗎？', linkingNote: '避免誤闖收費路段被租車公司收高額行政手續費。', variants: ['vignette sticker', 'pay online'] },
      { id: 'w14-d2-p3', en: 'Is it free to park here after 6 PM?', zh: '請問這裡晚上六點後停車免費嗎？', linkingNote: '歐美路邊停車牌常寫兩三段時段，不確定問當地人最穩。', variants: ['resident permit only', 'pay-by-phone app'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, does this parking sign mean it is free after six?', zh: '不好意思，請問這個告示意思是六點後免費停車嗎？' },
      { speaker: 'local', roleLabel: '路人', en: 'Yes, free after 6 PM on weekdays, and free all day Sunday.', zh: '對，平日六點後免費，週日整天免費。' },
      { speaker: 'me', roleLabel: '我', en: 'Awesome, just wanted to avoid a parking ticket!', zh: '太好了，真怕不小心吃到罰單！' },
      { speaker: 'local', roleLabel: '路人', en: 'Smart move—they check pretty often around here.', zh: '明智之舉，這附近滿常開單的。' },
    ],
    roleplay: {
      partnerRole: '加油站店員',
      context: '自駕第一次在國外加油兼問路邊停車規定，確認油槍編號與收據。',
      openingEn: 'Hey there! Which pump are you on today?',
      openingZh: '嗨！你今天停幾號油槍？',
      goalZh: '報出油槍號、付款方式並確認這附近晚上停車是否免費。',
    },
  },
  {
    id: 'w14-d3', order: 68, month: 4, week: 14, dayInWeek: 3,
    title: '還車驗收與滿油確認', subtitle: '順利拿回押金收據', category: 'transport', accent: 'US',
    phrases: [
      { id: 'w14-d3-p1', en: 'I am returning the car—the tank is completely full.', zh: '我要還車，油箱已經加滿了。', linkingNote: 'full-to-full 規定建議保留距離機場 5 公里內的加油收據。', variants: ['here is the fuel receipt', 'under the name Chang'] },
      { id: 'w14-d3-p2', en: 'Could you email me a signed checkout receipt showing zero balance?', zh: '可以寄給我一張顯示無額外欠款的還車確認單嗎？', linkingNote: '離場前確認 zero balance 最安心。', variants: ['no new damage', 'final invoice'] },
      { id: 'w14-d3-p3', en: 'Which shuttle takes us back to Terminal 3?', zh: '請問哪班接駁車可以送我們回第三航廈？', linkingNote: '租車中心常在航廈外，記得預留 20 分鐘接駁時間。', variants: ['departure level', 'runs every ten minutes'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '驗車員', en: 'All checked in! Looks clean and full of gas.', zh: '驗收完成！車況很乾淨油也滿的。' },
      { speaker: 'me', roleLabel: '我', en: 'Great, could I get a receipt emailed showing zero extra charges?', zh: '太好了，可以寄一封顯示沒有額外費用的收據嗎？' },
      { speaker: 'local', roleLabel: '驗車員', en: 'Sent! You should see it in your inbox right now.', zh: '寄出了！您現在應該收得到了。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you—and where do we catch the shuttle to Terminal 3?', zh: '謝謝！請問去第三航廈的接駁車在哪搭？' },
    ],
    roleplay: {
      partnerRole: '租車還車場人員',
      context: '準備趕飛機還車，確認滿油無新傷並索取電子結清收據。',
      openingEn: 'Hi, pulling in for a return? Leave the keys inside and grab your luggage!',
      openingZh: '嗨要還車嗎？鑰匙留車裡，先把行李拿下來喔！',
      goalZh: '出示加油收據、確認無新車損並問航廈接駁車位置。',
    },
  },
  {
    id: 'w14-d4', order: 69, month: 4, week: 14, dayInWeek: 4,
    title: '爆胎或輕微刮擦報備', subtitle: '保持冷靜聯絡道路救援', category: 'transport', accent: 'US',
    phrases: [
      { id: 'w14-d4-p1', en: 'We have a flat tire on Highway 1 near mile marker 42.', zh: '我們在一號公路 42 號里程碑附近爆胎了。', linkingNote: '安全第一：先打雙黃燈靠邊停、確認周圍無車再通話。', variants: ['warning light came on', 'battery died'] },
      { id: 'w14-d4-p2', en: 'Roughly how long until roadside assistance arrives?', zh: '請問道路救援大概要多久才會到？', linkingNote: 'ask for a reference number 保留通報編號。', variants: ['send a tow truck', 'case number'] },
      { id: 'w14-d4-p3', en: 'Yes, we are all safe and standing behind the guardrail.', zh: '是的，我們大家都安全，站在護欄後面。', linkingNote: '讓客服安心並優先安排救援。', variants: ['hazard lights are on', 'wearing a safety vest'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '救援客服', en: 'Roadside assistance, is everyone safe right now?', zh: '道路救援中心，請問目前大家都安全嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, we are all safe behind the guardrail. We have a flat tire.', zh: '是的大家都安全在護欄後，我們輪胎爆胎了。' },
      { speaker: 'local', roleLabel: '救援客服', en: 'Can you share your exact location or highway marker?', zh: '可以提供確切位置或里程碑嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'We are at mile marker 42 heading north. How long will it take?', zh: '我們在北上 42 號里程碑，大概要多久會到？' },
    ],
    roleplay: {
      partnerRole: '租車道路救援客服',
      context: '公路上輪胎破了，冷靜報平安、說明位置與問題，並詢問抵達時間。',
      openingEn: 'Thank you for calling roadside support. First, are you parked in a safe spot?',
      openingZh: '感謝致電道路救援，請問您目前停在安全的位置嗎？',
      goalZh: '確認安全、清楚說明爆胎位置並索取預估等待時間與案件編號。',
    },
  },
  {
    id: 'w14-d5', order: 70, month: 4, week: 14, dayInWeek: 5,
    title: '搭 Uber / Lyft 核對車牌與下車點', subtitle: '別上錯陌生車的小訣竅', category: 'transport', accent: 'US',
    phrases: [
      { id: 'w14-d5-p1', en: 'Hi, who are you picking up? Just confirming for safety.', zh: '嗨，請問您要載哪位乘客？安全確認一下。', linkingNote: '上車前先讓司機唸出你的名字，比問對方更安全！', variants: ['check the license plate', 'heading to the station'] },
      { id: 'w14-d5-p2', en: 'Could you drop us off right around the corner by the bakery?', zh: '可以在前面轉角麵包店旁邊放我們下車嗎？', linkingNote: 'drop off 指「放人下車」，超口語實用。', variants: ['by the main gate', 'right up ahead is fine'] },
      { id: 'w14-d5-p3', en: 'Do you mind if we put the two suitcases in the trunk?', zh: '請問可以讓我們把兩個行李箱放後車廂嗎？', linkingNote: '美國稱後車廂 trunk，英國稱 boot。', variants: ['in the boot', 'pop the trunk'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi! Who are you picking up?', zh: '嗨！請問您要接的是哪位？' },
      { speaker: 'local', roleLabel: '司機', en: 'Wei-Hua? Going to Central Station?', zh: 'Wei-Hua 對嗎？要去中央車站？' },
      { speaker: 'me', roleLabel: '我', en: 'Yep, that is us! Could you pop the trunk for our suitcases?', zh: '對就是我們！可以麻煩開一下後車廂放行李嗎？' },
      { speaker: 'local', roleLabel: '司機', en: 'Sure, hopping out to help you load them in!', zh: '沒問題，我下車幫你們搬進去！' },
    ],
    roleplay: {
      partnerRole: '友善的 Uber 司機',
      context: '叫車到了，確認乘客姓名、請對方開後車廂，並在抵達前指定方便下車點。',
      openingEn: 'Hey there! Are you heading to the Museum District?',
      openingZh: '嗨！要去博物館區對嗎？',
      goalZh: '確認名字、要求放行李至後車廂並說出希望在哪裡下車。',
    },
  },

  // Week 15: 歐洲火車、地鐵與巴士
  {
    id: 'w15-d1', order: 71, month: 4, week: 15, dayInWeek: 1,
    title: '火車站買票與區分車種', subtitle: '搞懂直達、轉車與劃位費', category: 'transport', accent: 'UK',
    phrases: [
      { id: 'w15-d1-p1', en: 'Two off-peak return tickets to Oxford, please.', zh: '請給我兩張離峰時段來回票到牛津。', linkingNote: '英國離峰票（off-peak）比尖峰票（peak/anytime）便宜超多！', variants: ['single ticket', 'direct train'] },
      { id: 'w15-d1-p2', en: 'Is this a direct train, or do we need to change along the way?', zh: '這班是直達車，還是中途要轉車？', linkingNote: '英國說 change trains，美國常說 transfer。', variants: ['seat reservation included', 'second class'] },
      { id: 'w15-d1-p3', en: 'Can I take any later train on the same day with this ticket?', zh: '這張票當天可以改搭任何比較晚的班次嗎？', linkingNote: '歐洲 Advance / Super Saver 低價票常限搭指定班次。', variants: ['flexible ticket', 'open return'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, two off-peak return tickets to Bath, please.', zh: '嗨，請給我兩張到巴斯的離峰來回票。' },
      { speaker: 'local', roleLabel: '售票員', en: 'Sure! Do you want to come back today or within a month?', zh: '好的！要今天回來還是三十天內回來？' },
      { speaker: 'me', roleLabel: '我', en: 'Coming back tonight. Is it a direct train?', zh: '今晚回來。請問是直達車嗎？' },
      { speaker: 'local', roleLabel: '售票員', en: 'Yes, leaves from Platform 6 in twenty minutes.', zh: '是的，二十分鐘後從第六月台發車。' },
    ],
    roleplay: {
      partnerRole: '歐洲火車站售票員',
      context: '買兩張去近郊小鎮的來回火車票，問清楚直達或轉車與是否限搭特定班次。',
      openingEn: 'Next please! Where are you travelling to today?',
      openingZh: '下一位！今天要去哪裡呢？',
      goalZh: '買離峰票、確認是否直達以及能不能彈性搭其他班次。',
    },
  },
  {
    id: 'w15-d2', order: 72, month: 4, week: 15, dayInWeek: 2,
    title: '別忘記車票打卡（Validate）', subtitle: '避免在義大利、法國被誤罰 50 歐', category: 'transport', accent: 'UK',
    phrases: [
      { id: 'w15-d2-p1', en: 'Do I need to validate this paper ticket before getting on?', zh: '上車前我需要先幫這張紙本車票打卡嗎？', linkingNote: '義大利、奧地利、德國區域火車與電車超常需要黃色／綠色打卡機蓋時間！', variants: ['stamp the ticket', 'already activated'] },
      { id: 'w15-d2-p2', en: 'Which end of the train splits off toward Zurich?', zh: '請問列車哪一節車廂會分開開往蘇黎世？', linkingNote: '歐洲長途列車常會中途「分節」往不同城市，上車前確認車廂號碼！', variants: ['front section', 'carriage C'] },
      { id: 'w15-d2-p3', en: 'Is there a quiet coach or a place for large suitcases?', zh: '請問有安靜車廂或放大行李箱的地方嗎？', linkingNote: '英國常稱 coach / carriage，美國稱 car。', variants: ['luggage rack', 'overhead bin'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, do I need to validate this paper ticket first?', zh: '不好意思，這張紙本票需要先打卡嗎？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Yes! Use the little green machine by the stairs before boarding.', zh: '要喔！上車前去樓梯旁的綠色小機器打卡。' },
      { speaker: 'me', roleLabel: '我', en: 'Oh, thank goodness I asked! Also, which carriage is ours?', zh: '喔幸好有問！另外我們是哪一節車廂？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Carriage 4—stand near section B on the platform.', zh: '第四節車廂，站在月台 B 區等車。' },
    ],
    roleplay: {
      partnerRole: '月台站務人員',
      context: '手上拿著區域火車紙本票，確認是否要打卡與哪一個月台區段等車廂。',
      openingEn: 'Afternoon! That train arrives in about six minutes.',
      openingZh: '午安！那班車大約六分鐘後進站。',
      goalZh: '詢問紙本票是否需要打卡，並確認自己的車廂停靠區段。',
    },
  },
  {
    id: 'w15-d3', order: 73, month: 4, week: 15, dayInWeek: 3,
    title: '火車臨時取消或月台更換', subtitle: '聽懂 Mind the gap 與 rail replacement', category: 'transport', accent: 'UK',
    phrases: [
      { id: 'w15-d3-p1', en: 'The board says our train is canceled—what is our best alternative?', zh: '看板寫我們的車取消了，目前最佳替代方案是什麼？', linkingNote: '歐洲鐵路偶有罷工或工程，早問 alternative 搶先卡位！', variants: ['rail replacement bus', 'delayed indefinitely'] },
      { id: 'w15-d3-p2', en: 'Will this ticket still be valid on the next operator’s train?', zh: '這張票搭下一間營運商的車也有效嗎？', linkingNote: '確認是否需要去窗口免費簽註換票。', variants: ['any route permitted', 'free seat rebooking'] },
      { id: 'w15-d3-p3', en: 'Can I get a delay stamp for travel insurance or a partial refund?', zh: '可以幫我蓋誤點證明章以申請退費或保險嗎？', linkingNote: '歐洲多數高鐵誤點 60 分鐘以上可退 25%–50%。', variants: ['delay repay form', 'proof of cancellation'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, our train to Edinburgh was just canceled. What should we do?', zh: '不好意思，我們去愛丁堡的車剛取消了，請問該怎麼辦？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Hop on the 3:15 train from Platform 9—your tickets are valid on it.', zh: '去第九月台搭三點十五那班，你們的票直接有效。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you! Should we keep our seats or stand?', zh: '謝謝！請問我們有位子還是得站著？' },
      { speaker: 'local', roleLabel: '站務員', en: 'Try Coach G—that one is unreserved seating.', zh: '試試 G 車廂，那節是自由座。' },
    ],
    roleplay: {
      partnerRole: '忙碌的車站資訊櫃檯',
      context: '大看板突然閃紅字顯示 Cancelled，快速問出下一班替代列車與車票是否通用。',
      openingEn: 'Yes, sorry for the disruption today—which destination are you trying to reach?',
      openingZh: '很抱歉今天班次大亂，請問您要去哪一個目的地？',
      goalZh: '問清下一班替代方案、原票能否直接搭，以及哪節車廂是自由座。',
    },
  },
  {
    id: 'w15-d4', order: 74, month: 4, week: 15, dayInWeek: 4,
    title: '地鐵一日券與感應閘門', subtitle: '用對一張信用卡省排隊買票', category: 'transport', accent: 'UK',
    phrases: [
      { id: 'w15-d4-p1', en: 'Can I just tap my contactless card straight at the gate?', zh: '我可以直接拿感應信用卡刷閘門進去嗎？', linkingNote: '倫敦、紐約、荷蘭等地鐵都能直接刷同張信用卡／Apple Pay 且有每日封頂！', variants: ['daily fare cap', 'tap in and tap out'] },
      { id: 'w15-d4-p2', en: 'Do I need to tap out again when I exit the station?', zh: '出站的時候需要再感應一次嗎？', linkingNote: '倫敦忘記 tap out 會被扣最高罰款車資。', variants: ['touch out', 'yellow reader'] },
      { id: 'w15-d4-p3', en: 'Is there an elevator exit? I have two heavy suitcases.', zh: '請問有電梯出口嗎？我有兩個很重的行李箱。', linkingNote: '歐洲老地鐵很多站沒電梯，問 step-free access 最準！', variants: ['step-free access', 'escalator'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, can we use Apple Pay to tap in, and do we need to tap out?', zh: '嗨，可以用 Apple Pay 進站嗎？出站也要刷嗎？' },
      { speaker: 'local', roleLabel: '地鐵員工', en: 'Yes, tap in and tap out with the same device so you get the daily cap.', zh: '可以，進出站都要刷同一支手機才會算每日封頂優惠。' },
      { speaker: 'me', roleLabel: '我', en: 'Awesome. And is there step-free access to the southbound platform?', zh: '太好了。另外往南向月台有無障礙電梯嗎？' },
      { speaker: 'local', roleLabel: '地鐵員工', en: 'Follow the blue wheelchair sign—there is a lift just past the kiosk.', zh: '跟著藍色輪椅標誌走，書報亭後面就是電梯。' },
    ],
    roleplay: {
      partnerRole: '倫敦地鐵（Tube）站務員',
      context: '拖著大行李箱第一次搭地鐵，確認 Apple Pay 感應規則與電梯位置。',
      openingEn: 'Morning! Do you need an Oyster card or help with the ticket barriers?',
      openingZh: '早安！需要買牡蠣卡還是閘門協助嗎？',
      goalZh: '確認能否直接刷感應卡、進出是否都要刷，並詢問電梯位置。',
    },
  },
  {
    id: 'w15-d5', order: 75, month: 4, week: 15, dayInWeek: 5,
    title: '搭公車提醒司機到站', subtitle: '別坐過頭也別在後門喊不出聲', category: 'transport', accent: 'AU',
    phrases: [
      { id: 'w15-d5-p1', en: 'Does this bus stop near the Botanical Gardens?', zh: '請問這班公車有停植物園附近嗎？', linkingNote: '上車前直接問司機，最不怕搭反方向！', variants: ['Central Market', 'Harbour Bridge'] },
      { id: 'w15-d5-p2', en: 'Could you let me know when we are coming up to that stop?', zh: '請問快到那一站的時候可以提醒我一下嗎？', linkingNote: 'coming up to 表示「即將抵達」，司機通常都很樂意幫忙。', variants: ['shout out', 'press the bell'] },
      { id: 'w15-d5-p3', en: 'Back door, please! Thank you, driver!', zh: '麻煩開後門！謝謝司機！', linkingNote: '澳洲與英國乘客下車常熱情喊 Cheers, driver! 或 Thanks!', variants: ['Cheers, drive!', 'Excuse me, getting off!'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, does this bus go to the Botanical Gardens?', zh: '不好意思，請問這班車有到植物園嗎？' },
      { speaker: 'local', roleLabel: '公車司機', en: 'Sure does, mate! It is about six stops down.', zh: '有喔朋友！大約再六站就到了。' },
      { speaker: 'me', roleLabel: '我', en: 'Could you give me a quick nod when we get close?', zh: '快到的時候可以示意我一下嗎？' },
      { speaker: 'local', roleLabel: '公車司機', en: 'No worries, hop right up front and I will tell you.', zh: '沒問題，坐前面一點我會叫你。' },
    ],
    roleplay: {
      partnerRole: '親切的澳洲公車司機',
      context: '國外公車不一定有中文站名，上車確認路線並請司機到站提醒你。',
      openingEn: 'G’day! Where are you headed today?',
      openingZh: '嗨！今天要去哪裡呀？',
      goalZh: '問這班車有沒有停你的景點，並禮貌請對方快到時提醒。',
    },
  },

  // Week 16: 多國口音聽力適應（英／澳／歐）
  {
    id: 'w16-d1', order: 76, month: 4, week: 16, dayInWeek: 1,
    title: '英式日常用詞與腔調實戰', subtitle: '搞懂 Cheers, Brilliant, Lovely, Queue', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w16-d1-p1', en: 'Lovely, cheers for that! Where is the loo?', zh: '太好了，謝謝！請問廁所在哪？', linkingNote: '英國 cheers 常用作「謝謝」、loo 是廁所、lovely 表示很棒。', variants: ['brilliant', 'mate'] },
      { id: 'w16-d1-p2', en: 'Do you fancy a takeaway coffee before we hop on the tube?', zh: '我們搭地鐵前要不要來杯外帶咖啡？', linkingNote: 'fancy = 想要；takeaway = 外帶；tube = 倫敦地鐵。', variants: ['grab a cuppa', 'biscuit'] },
      { id: 'w16-d1-p3', en: 'Sorry, I am just queuing for the lift.', zh: '抱歉，我只是在排隊等電梯。', linkingNote: 'queuing = 排隊，lift = 電梯，chips = 薯條。', variants: ['crisps', 'bill'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '倫敦店員', en: 'You alright? Fancy a cuppa or something takeaway?', zh: '嗨你好嗎？想喝杯茶還是外帶點什麼？' },
      { speaker: 'me', roleLabel: '我', en: 'Yes, lovely! A flat white to takeaway, please.', zh: '好呀！麻煩一杯澳白外帶。' },
      { speaker: 'local', roleLabel: '倫敦店員', en: 'Cheers, that will be three pounds eighty.', zh: '謝囉，這樣是三鎊八十便士。' },
      { speaker: 'me', roleLabel: '我', en: 'Brilliant—just tapped my card. Cheers!', zh: '太棒了，剛感應刷好了，謝謝！' },
    ],
    roleplay: {
      partnerRole: '倫敦街角咖啡店員',
      context: '練習聽懂英式問候（You alright? 只是 Hi 的意思）與常用英式單字。',
      openingEn: 'You alright, love? What are we having today—staying in or takeaway?',
      openingZh: '嗨你好嗎？今天要點什麼？內用還是外帶？',
      goalZh: '用輕鬆道地的英式風格回应問候並完成點單。',
    },
  },
  {
    id: 'w16-d2', order: 77, month: 4, week: 16, dayInWeek: 2,
    title: '澳式口音與縮寫解密', subtitle: 'G’day, Brekkie, Arvo, No worries', category: 'review', accent: 'AU',
    phrases: [
      { id: 'w16-d2-p1', en: 'No worries at all—this arvo works great for us.', zh: '完全沒問題，今天下午很適合我們。', linkingNote: '澳洲人超愛縮寫：arvo（下午）、brekkie（早餐）、sunnies（墨鏡）。', variants: ['too easy', 'good on ya'] },
      { id: 'w16-d2-p2', en: 'Where is a top spot for brekkie nearby?', zh: '附近哪裡有超棒的早餐店？', linkingNote: '澳洲早餐咖啡文化世界一流，點 Avocado smash 就對了。', variants: ['servo', 'bottle-o'] },
      { id: 'w16-d2-p3', en: 'Could we grab a couple of cold waters for the road?', zh: '我們可以買幾瓶冰水路上喝嗎？', linkingNote: 'Aussie 語速滑順且尾音常微上揚，聽起來很像問句。', variants: ['thongs (flip-flops)', 'eshky (cooler)'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '澳州房東', en: 'G’day! Heading out for brekkie this morning? Sunny arvo ahead!', zh: '嗨！今早要出去吃早餐啦？下午會大晴天喔！' },
      { speaker: 'me', roleLabel: '我', en: 'Yeah! Any good spot for a flat white nearby?', zh: '對啊！附近有推薦喝澳白的好地方嗎？' },
      { speaker: 'local', roleLabel: '澳州房東', en: 'Try the corner cafe—too easy to find, right past the chemist.', zh: '試試轉角那家，超好找，就在藥局過去一點。' },
      { speaker: 'me', roleLabel: '我', en: 'No worries, cheers mate!', zh: '沒問題，謝啦朋友！' },
    ],
    roleplay: {
      partnerRole: '雪梨海邊衝浪風房東',
      context: '適應澳洲口音與縮寫詞（brekkie / arvo / chemist 藥局），自然對話。',
      openingEn: 'How ya going, mate? Planning anything fun for this arvo?',
      openingZh: '過得怎樣朋友？今天下午有什麼好玩計畫嗎？',
      goalZh: '聽懂 arvo / brekkie 並請房東推薦咖啡館或下午去處。',
    },
  },
  {
    id: 'w16-d3', order: 78, month: 4, week: 16, dayInWeek: 3,
    title: '聽懂歐洲多國英語口音', subtitle: '重點抓關鍵名詞與數字就穩贏', category: 'review', accent: 'UK',
    phrases: [
      { id: 'w16-d3-p1', en: 'Just to confirm—the train departs at sixteen thirty, correct?', zh: '確認一下，火車是十六點三十分發車沒錯吧？', linkingNote: '歐陸人常習慣用 24 小時制（sixteen thirty = 4:30 PM）。', variants: ['eighteen fifteen', 'twenty hundred'] },
      { id: 'w16-d3-p2', en: 'Could you point to the name on this map for me?', zh: '可以請您在地圖上指給我看那個名字嗎？', linkingNote: '法、義、德地名發音與英文拼法差很大，看字最快！', variants: ['show me on the screen', 'spell it out'] },
      { id: 'w16-d3-p3', en: 'Thank you for speaking English with us—we really appreciate it!', zh: '謝謝您願意跟我們說英文，真的很感激！', linkingNote: '先釋放善意，歐洲人對願意尊重當地的旅客通常超暖心。', variants: ['Bonjour / Grazie', 'Excuse me, do you speak English?'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '歐洲站務員', en: 'Your bus leaves at seventeen fifteen from stand number twelve.', zh: '您的巴士十七點十五分從十二號月台發車。' },
      { speaker: 'me', roleLabel: '我', en: 'Just to confirm—five fifteen PM at stand twelve, correct?', zh: '確認一下，下午五點十五分、十二號月台沒錯吧？' },
      { speaker: 'local', roleLabel: '歐洲站務員', en: 'Yes, exact! Look for the green bus sign.', zh: '沒錯，就是那樣！找綠色的巴士牌子。' },
      { speaker: 'me', roleLabel: '我', en: 'Grazie! Thank you so much for your help.', zh: '謝謝（義語）！非常感謝您的幫忙。' },
    ],
    roleplay: {
      partnerRole: '熱情的歐陸車站人員',
      context: '對方用 24 小時制報時間與地名，用「Just to confirm」換回熟悉格式核對。',
      openingEn: 'Okay, next ferry goes at eighteen twenty from pier four.',
      openingZh: '好的，下一班渡輪十八點二十分從四號碼頭出發。',
      goalZh: '把 18:20 複誦確認為下午 6:20 與四號碼頭，並請對方指一下地圖位置。',
    },
  },
  {
    id: 'w16-d4', order: 79, month: 4, week: 16, dayInWeek: 4,
    title: '跟上快速連音與吞音', subtitle: '听懂 gonna / wanna / gotta / outta', category: 'review', accent: 'US',
    phrases: [
      { id: 'w16-d4-p1', en: 'We are gonna grab lunch soon—do you wanna join?', zh: '我們等一下要去吃午餐，你想一起嗎？', linkingNote: 'gonna = going to，wanna = want to，聽懂就不會卡住。', variants: ['gotta go = got to go', 'kind of = kinda'] },
      { id: 'w16-d4-p2', en: 'Do you know where I can get outta the rain?', zh: '你知道這附近哪裡可以躲一下雨嗎？', linkingNote: 'outta = out of，let me = lemme，give me = gimme。', variants: ['lemme check', 'gimme a sec'] },
      { id: 'w16-d4-p3', en: 'I shoulda brought my umbrella today.', zh: '我今天應該要帶雨傘的。', linkingNote: 'shoulda / coulda / woulda 在美國影集與街頭極常見。', variants: ['coulda been worse', 'woulda loved to'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '美國友人', en: 'Hey, I am gonna grab a quick taco—wanna come with?', zh: '嗨我打算去吃個塔可餅，想一起嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'Totally! Gimme a sec to grab my wallet.', zh: '當然！給我一秒拿錢包。' },
      { speaker: 'local', roleLabel: '美國友人', en: 'No rush, we gotta catch the four o’clock bus after anyway.', zh: '不急，反正我們之後才要趕四點的公車。' },
      { speaker: 'me', roleLabel: '我', en: 'Sounds good, I am ready!', zh: '好耶，我準備好了！' },
    ],
    roleplay: {
      partnerRole: '語速輕快的美國青年旅伴',
      context: '練習快速聽懂 gonna / wanna / gotta / lemme 等自然連音並輕鬆接話。',
      openingEn: 'Looks like it is gonna rain! Wanna duck into that bookstore for a bit?',
      openingZh: '看起來快下雨了！要不要先躲進那間書店一下？',
      goalZh: '自然接話表示同意並練習口語短句。',
    },
  },
  {
    id: 'w16-d5', order: 80, month: 4, week: 16, dayInWeek: 5,
    title: '跟當地人聊行程與台灣文化', subtitle: '打開話匣子的深度交流句', category: 'review', accent: 'US',
    phrases: [
      { id: 'w16-d5-p1', en: 'We are traveling across Europe for three weeks—slowly soaking it all in.', zh: '我們正在歐洲旅行三週，慢慢感受這裡的一切。', linkingNote: 'soaking it in 意思是「細細沉浸享受」，非常優美的旅人句子。', variants: ['road-tripping', 'exploring hidden towns'] },
      { id: 'w16-d5-p2', en: 'If you ever visit Taiwan, you have to try the night markets and mountain tea!', zh: '你以後如果有機會去台灣，一定要試試夜市跟高山茶！', linkingNote: '主動分享家鄉特色，很容易交到外國朋友。', variants: ['bubble tea', 'great hiking trails'] },
      { id: 'w16-d5-p3', en: 'What is one thing in this city most tourists miss?', zh: '請問這座城市有哪個多數觀光客會錯過的好地方？', linkingNote: '問這句通常會收穫超棒的私房景點！', variants: ['underrated neighborhood', 'favorite viewpoint'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '酒吧鄰座客人', en: 'So what brings you guys all the way from Taiwan?', zh: '你們大老遠從台灣來玩，有什麼特別行程嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'We are soaking it in for three weeks! What is one spot most tourists miss here?', zh: '我們打算慢慢玩三週！請問這裡有什麼觀光客常錯過的地方嗎？' },
      { speaker: 'local', roleLabel: '酒吧鄰座客人', en: 'Definitely the sunset park on the east hill—hardly any crowds.', zh: '絕對是東邊山丘上的日落公園，幾乎沒什麼人潮。' },
      { speaker: 'me', roleLabel: '我', en: 'We will check it out tomorrow! And if you ever visit Taiwan, try our night markets.', zh: '我們明天就去！以後你來台灣一定要逛夜市。' },
    ],
    roleplay: {
      partnerRole: '健談的在地酒館老闆',
      context: '晚間小酌聊起你的旅行計畫，介紹台灣並反問對方的私房景點。',
      openingEn: 'Love hearing where travelers come from! Tell me about your route so far.',
      openingZh: '我最愛聽旅人從哪裡來玩了！跟我說說你們這趟去了哪些地方？',
      goalZh: '分享旅行天數與台灣特色，並請教一個在地私房景點。',
    },
  },

  // Week 17: 班機延誤、行李遺失與改票
  {
    id: 'w17-d1', order: 81, month: 4, week: 17, dayInWeek: 1,
    title: '班機延誤與錯過轉機', subtitle: '冷靜搶到下一班最快機位', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w17-d1-p1', en: 'My incoming flight was delayed, so I missed my connection to Zurich.', zh: '我上一班飛機延誤了，所以沒趕上飛蘇黎世的轉機。', linkingNote: '直奔轉機櫃檯同時打開 App 雙管齊下最快。', variants: ['rebook me on the next flight', 'partner airline'] },
      { id: 'w17-d1-p2', en: 'Is the airline providing meal vouchers or a hotel tonight?', zh: '請問航空公司今晚有提供餐券或過境住宿嗎？', linkingNote: '歐洲適用 EU261 法規，延誤超過一定時數可爭取權益。', variants: ['overnight stay', 'written delay letter'] },
      { id: 'w17-d1-p3', en: 'Will my checked luggage automatically transfer to the new flight?', zh: '我的託運行李會自動轉掛到新航班上嗎？', linkingNote: '這句超重要！一定要確認行李會不會跟著改班。', variants: ['pick it up first', 'update the bag tag'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, my previous flight was delayed and I missed my connection.', zh: '嗨，我前一班飛機延誤，錯過轉機了。' },
      { speaker: 'local', roleLabel: '地勤', en: 'Let me scan your boarding pass. I can put you on the 7 AM flight tomorrow.', zh: '我掃一下登機證。我可以幫您改訂明早七點的班機。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you. Does the airline provide a hotel and meal voucher tonight?', zh: '謝謝。請問今晚航司有提供飯店和餐券嗎？' },
      { speaker: 'local', roleLabel: '地勤', en: 'Yes, here are your vouchers and taxi slip to the airport hotel.', zh: '有的，這是您的餐券與去機場飯店的計程車單。' },
    ],
    roleplay: {
      partnerRole: '轉機櫃檯處理人員',
      context: '班機延誤錯過轉機，要求改訂最早替代班機、確認行李轉掛並詢問食宿券。',
      openingEn: 'Sorry about the delay! May I see your boarding pass and passport?',
      openingZh: '不好意思班機延誤了！請出示您的登機證與護照。',
      goalZh: '要求改訂下一班機、確認行李去向並詢問餐券或過境住宿。',
    },
  },
  {
    id: 'w17-d2', order: 82, month: 4, week: 17, dayInWeek: 2,
    title: '行李延遲與遺失申報（PIR）', subtitle: '拿到關鍵追蹤碼與急用補貼', category: 'emergency', accent: 'UK',
    phrases: [
      { id: 'w17-d2-p1', en: 'My suitcase never came out on the carousel—I need to file a report.', zh: '我的行李箱沒有在轉盤出來，我需要申報遺失。', linkingNote: '離開海關前務必去 Lost Baggage 櫃檯開立 PIR 報告！', variants: ['baggage claim stub', 'delayed bag'] },
      { id: 'w17-d2-p2', en: 'It is a hard-shell navy suitcase with a red luggage strap.', zh: '那是一個深藍色硬殼行李箱，綁著紅色束帶。', linkingNote: '平時先拍好行李外觀照，此刻直接出示最準。', variants: ['four spinner wheels', 'silver Rimowa'] },
      { id: 'w17-d2-p3', en: 'Can you deliver it to my hotel, and what is the reimbursement limit for essentials?', zh: '你們可以送到我的飯店嗎？急用必需品的報銷上限是多少？', linkingNote: '保留所有購買換洗衣物與盥洗品的收據以便申請理賠。', variants: ['file reference number', 'tracking link'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, my checked bag did not arrive. Here is my baggage tag.', zh: '不好意思我的託運行李沒出現，這是行李條。' },
      { speaker: 'local', roleLabel: '行李專員', en: 'Oh, it looks like it is still in Amsterdam. Let us open a PIR report.', zh: '喔看起來它還在阿姆斯特丹。我們開一份延誤報告。' },
      { speaker: 'me', roleLabel: '我', en: 'Could you deliver it to my hotel once it arrives? And what is my reference number?', zh: '抵達後可以送到飯店嗎？我的追蹤編號是多少？' },
      { speaker: 'local', roleLabel: '行李專員', en: 'Here is your printout with the tracking link—keep receipts for basic toiletries.', zh: '這張單子上有追蹤網址，購買基本盥洗品的收據請留著。' },
    ],
    roleplay: {
      partnerRole: '機場行李遺失櫃檯人員',
      context: '等完最後一件行李卻沒看到自己的箱子，辦理 PIR 報告並確認飯店寄送。',
      openingEn: 'Hi, is your bag missing from the Taipei flight? Can I see your baggage sticker?',
      openingZh: '嗨，台北班機的行李沒出來嗎？方便看您的行李條碼貼紙嗎？',
      goalZh: '描述行李外觀特徵、留下飯店地址並拿到 PIR 追蹤編號。',
    },
  },
  {
    id: 'w17-d3', order: 83, month: 4, week: 17, dayInWeek: 3,
    title: '行李箱被摔壞現場理賠', subtitle: '離開機場前一定要先通報', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w17-d3-p1', en: 'My suitcase wheel was broken off during the flight.', zh: '我的行李箱輪子在飛行途中被摔斷了。', linkingNote: '多數航空公司規定一旦離開機場就很難申請破損理賠。', variants: ['cracked shell', 'bent handle'] },
      { id: 'w17-d3-p2', en: 'I need a damage report for both the airline and my travel insurance.', zh: '我需要一份破損報告給航空公司和旅遊保險。', linkingNote: '拍照存證＋拿書面證明，雙重保障。', variants: ['repair or replace', 'written confirmation'] },
      { id: 'w17-d3-p3', en: 'Could you confirm the brand and approximate value on the form?', zh: '可以幫我在單子上確認品牌和大概價值嗎？', linkingNote: '填寫清楚有助於後續理賠金額核定。', variants: ['copy of this report', 'claim email'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, I just picked up my bag and one wheel is completely broken off.', zh: '不好意思我剛領到行李，發現一顆輪子整個斷掉了。' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Let me take a look and snap a photo for the damage report.', zh: '我檢查一下並拍張照做成破損報告。' },
      { speaker: 'me', roleLabel: '我', en: 'Could I get a copy of the report for my insurance too?', zh: '可以也給我一份報告副本申請保險用嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Of course, I will print one and email you the claim instructions.', zh: '當然，我印一份給你並寄信說明後續理賠。' },
    ],
    roleplay: {
      partnerRole: '航司行李理賠員',
      context: '領行李發現輪子斷裂或外殼破裂，當場申報破損並索取保險證明。',
      openingEn: 'Hi, how can I help you at the baggage service desk?',
      openingZh: '嗨，行李服務櫃檯請問有什麼需要？',
      goalZh: '指出損壞部位、提出需要書面破損報告並確認後續理賠方式。',
    },
  },
  {
    id: 'w17-d4', order: 84, month: 4, week: 17, dayInWeek: 4,
    title: '旅程中藥局買成藥', subtitle: '清楚說出症狀與藥物過敏', category: 'emergency', accent: 'UK',
    phrases: [
      { id: 'w17-d4-p1', en: 'I have a sore throat, mild fever, and body aches.', zh: '我喉嚨痛、輕微發燒而且全身痠痛。', linkingNote: '英國稱藥局 chemist / pharmacy，先講症狀藥師最能精準配藥。', variants: ['upset stomach', 'motion sickness'] },
      { id: 'w17-d4-p2', en: 'Is there a non-drowsy option so I can still sightsee?', zh: '請問有不嗜睡的藥嗎？這樣我還能繼續走行程。', linkingNote: 'non-drowsy 是「不嗜睡」的關鍵字，感冒過敏藥超需要！', variants: ['gentle on the stomach', 'without aspirin'] },
      { id: 'w17-d4-p3', en: 'How many tablets should I take, and should it be after food?', zh: '請問一次要吃幾顆？需要飯後吃嗎？', linkingNote: '確認劑量與頻率（every six hours / twice daily）。', variants: ['maximum per day', 'for five days'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I have a runny nose and a mild headache. Could you recommend something?', zh: '嗨我流鼻水跟輕微頭痛，可以推薦成藥嗎？' },
      { speaker: 'local', roleLabel: '藥師', en: 'Are you allergic to any medications or taking prescriptions right now?', zh: '請問有藥物過敏或目前在吃處方藥嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'No allergies. Do you have a non-drowsy option?', zh: '沒有過敏。有不嗜睡的選擇嗎？' },
      { speaker: 'local', roleLabel: '藥師', en: 'Yes, take one tablet after breakfast and lunch—stay hydrated!', zh: '有的，早午餐後各一顆，多喝水喔！' },
    ],
    roleplay: {
      partnerRole: '親切的當地藥師',
      context: '旅途中輕微感冒或腸胃不適，到藥局說明症狀、無過敏史並詢問不嗜睡款與用法。',
      openingEn: 'Hello! What symptoms are bothering you today?',
      openingZh: '你好！今天有什麼不舒服的症狀嗎？',
      goalZh: '描述症狀、確認有無過敏並問清楚劑量與飯前飯後。',
    },
  },
  {
    id: 'w17-d5', order: 85, month: 4, week: 17, dayInWeek: 5,
    title: '診所就醫與英文收據', subtitle: '保留診斷證明方便回台理賠', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w17-d5-p1', en: 'Do you accept walk-in patients, or do I need an appointment?', zh: '請問接受現場掛號嗎？還是需要預約？', linkingNote: '國外一般小病常去 urgent care / walk-in clinic，不必跑大醫院急診。', variants: ['urgent care clinic', 'English-speaking doctor'] },
      { id: 'w17-d5-p2', en: 'The pain started last night and gets worse when I move.', zh: '這個疼痛昨晚開始，動的時候會更明顯。', linkingNote: '清楚描述發作時間與變化，醫師判斷最準。', variants: ['sharp pain', 'dull ache'] },
      { id: 'w17-d5-p3', en: 'Could I get an itemized receipt and a brief medical note for insurance?', zh: '可以給我明細收據跟簡短診斷證明申請保險嗎？', linkingNote: '回台申請健保核退與旅平險必備：明細收據＋診斷書！', variants: ['signed by the doctor', 'travel insurance claim'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Hi, I twisted my ankle while walking. Do you take walk-in patients?', zh: '嗨我走路扭到腳踝，可以現場看診嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Yes, fill out this form—the doctor can see you in about twenty minutes.', zh: '可以喔，請填這張表，醫師約二十分鐘後幫你看。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you. Afterwards, can I get an itemized receipt for my travel insurance?', zh: '謝謝。看完可以拿明細收據申請旅遊保險嗎？' },
      { speaker: 'local', roleLabel: '櫃檯', en: 'Definitely, just remind the receptionist when you check out.', zh: '絕對可以，結帳時提醒櫃檯人員就好。' },
    ],
    roleplay: {
      partnerRole: '診所醫護人員',
      context: '旅途中腳踝扭傷或發燒持續兩天，說明症狀起點並確認保險所需收據與診斷書。',
      openingEn: 'Hi there, how are you feeling? When did this issue start?',
      openingZh: '你好，感覺怎麼樣？這個狀況什麼時候開始的？',
      goalZh: '描述症狀與開始時間、告知過敏史，並索取診斷書與明細收據。',
    },
  },

  // Week 18: 遺失護照、卡片被盜與報警求援
  {
    id: 'w18-d1', order: 86, month: 4, week: 18, dayInWeek: 1,
    title: '信用卡遺失與緊急停卡', subtitle: '冷靜回報最後一筆消費', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w18-d1-p1', en: 'I would like to immediately freeze or cancel my lost credit card.', zh: '我想要立刻凍結或掛失我的信用卡。', linkingNote: '發現不見先開銀行 App 鎖卡，再撥電話確認。', variants: ['unauthorized charge', 'compromised card'] },
      { id: 'w18-d1-p2', en: 'The last purchase I made myself was at the train station around noon.', zh: '我自己最後一筆消費是中午左右在火車站。', linkingNote: '這能幫助銀行迅速核對後續有無盜刷。', variants: ['about twenty euros', 'did not authorize'] },
      { id: 'w18-d1-p3', en: 'Could you confirm the card is blocked and email me a reference?', zh: '可以確認卡片已停用並寄給我受理編號嗎？', linkingNote: '保留通話紀錄或信件以利爭議款處理。', variants: ['emergency replacement', 'dispute that charge'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '銀行客服', en: 'Thank you for calling card security. How can I help?', zh: '感謝致電信用卡安全中心，請問有什麼需要？' },
      { speaker: 'me', roleLabel: '我', en: 'I lost my card while traveling—please freeze it immediately.', zh: '我旅遊時弄丟了卡片，請立刻幫我停卡。' },
      { speaker: 'local', roleLabel: '銀行客服', en: 'Done. Was a 120-euro charge at a clothing store yours?', zh: '已處理。剛才一筆 120 歐元的服飾店消費是您的嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'No, I did not authorize that! My last purchase was lunch at the station.', zh: '不是，我沒有授權那筆！我最後一筆是車站午餐。' },
    ],
    roleplay: {
      partnerRole: '銀行安全中心專員',
      context: '發現卡片不見且有可疑交易，要求即刻凍結並澄清最後一筆本人消費。',
      openingEn: 'Let me lock your card right away. Can you verify your last legitimate transaction?',
      openingZh: '我立刻幫您鎖卡，可以核對最後一筆您本人刷的交易嗎？',
      goalZh: '明確說明哪筆交易非本人授權並確認收到停卡編號。',
    },
  },
  {
    id: 'w18-d2', order: 87, month: 4, week: 18, dayInWeek: 2,
    title: '去警局報案拿保險證明', subtitle: '清楚陳述時間、地點與失竊物品', category: 'emergency', accent: 'UK',
    phrases: [
      { id: 'w18-d2-p1', en: 'I would like to report a stolen bag and get an official police report.', zh: '我要報案包包被偷了，並需要正式報案證明。', linkingNote: '明確說是 missing（遺失）還是 stolen（失竊），影響保險理賠分類。', variants: ['pickpocketed', 'on the metro'] },
      { id: 'w18-d2-p2', en: 'It happened around 4:30 PM near the main fountain.', zh: '事情發生在下午四點半左右，主要噴水池附近。', linkingNote: '提供具體時間地點與物品清單。', variants: ['contains my passport', 'camera and wallet'] },
      { id: 'w18-d2-p3', en: 'Could I have a stamped copy with the case number for my insurer?', zh: '可以給我一份蓋章並含案件編號的副本給保險公司嗎？', linkingNote: '務必核對上面護照拼音是否正確。', variants: ['English summary', 'crime reference number'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '警察', en: 'I am sorry to hear that. Where and when did you notice it missing?', zh: '很遺憾聽到這件事。您是在何時何地發現不見的？' },
      { speaker: 'me', roleLabel: '我', en: 'Around 4:30 PM on the subway near Central Square.', zh: '下午四點半左右，中央廣場附近的地鐵上。' },
      { speaker: 'local', roleLabel: '警察', en: 'What items were inside the bag?', zh: '包包裡面有哪些東西？' },
      { speaker: 'me', roleLabel: '我', en: 'My wallet, sunglasses, and passport. Could I get a stamped report for insurance?', zh: '我的錢包、墨鏡和護照。可以給我蓋章的報案證明申請保險嗎？' },
    ],
    roleplay: {
      partnerRole: '歐洲觀光區警察',
      context: '包包在廣場被扒手偷走，保持冷靜完整陳述時間地點與物品，並取得案件編號。',
      openingEn: 'Good evening, please take a seat. Tell me calmly what happened.',
      openingZh: '晚安請坐，冷靜告訴我發生了什麼事。',
      goalZh: '清楚說明時間、地點、遺失清單並要求附案件編號的正式報案證明。',
    },
  },
  {
    id: 'w18-d3', order: 88, month: 4, week: 18, dayInWeek: 3,
    title: '聯繫台灣駐外代表處', subtitle: '護照遺失補發緊急入國證明', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w18-d3-p1', en: 'I need the address and emergency hotline for the Taipei Representative Office.', zh: '我需要台灣駐外代表處的地址和緊急聯絡專線。', linkingNote: '可請飯店櫃檯協助查詢並協助通話。', variants: ['Taiwan citizen', 'lost my passport'] },
      { id: 'w18-d3-p2', en: 'Could you help me print my passport copy and flight booking?', zh: '可以幫我列印護照影本和機票證明嗎？', linkingNote: '行前把護照影本與兩張大頭照存雲端與分開放置，關鍵時刻超救命。', variants: ['ID photos', 'police report copy'] },
      { id: 'w18-d3-p3', en: 'Thank you for letting me use the hotel phone.', zh: '謝謝您借我使用飯店電話。', linkingNote: '有網路時也可用網路電話聯繫外交部急難救助專線。', variants: ['local SIM card', 'urgent assistance'] },
    ],
    dialogue: [
      { speaker: 'me', roleLabel: '我', en: 'Excuse me, I lost my passport. Could you help me find the Taipei Representative Office?', zh: '不好意思我弄丟護照了，可以幫我查台灣駐外代表處嗎？' },
      { speaker: 'local', roleLabel: '飯店櫃檯', en: 'Of course, let me look up the address and print directions right away.', zh: '當然，我馬上幫您查地址並印路線出來。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you so much. Could I also print my passport copy from this email?', zh: '太感謝了！也可以幫我印信箱裡的護照影本嗎？' },
      { speaker: 'local', roleLabel: '飯店櫃檯', en: 'No problem at all—forward it to our front desk email.', zh: '完全沒問題，轉寄到櫃檯信箱就好。' },
    ],
    roleplay: {
      partnerRole: '熱心幫忙的飯店經理',
      context: '發現護照遺失非常緊張，請飯店櫃檯協助查代表處位置並借用印表機。',
      openingEn: 'Take a deep breath, we will help you sort this out. What do you need first?',
      openingZh: '深呼吸，我們會幫你處理好的。首先你需要什麼協助？',
      goalZh: '說明遺失護照，請對方協助查詢代表處地址與列印必要影本。',
    },
  },
  {
    id: 'w18-d4', order: 89, month: 4, week: 18, dayInWeek: 4,
    title: '街頭遇推銷與安全婉拒', subtitle: '堅定禮貌說 No, thank you', category: 'emergency', accent: 'UK',
    phrases: [
      { id: 'w18-d4-p1', en: 'No thank you, I am not interested—have a nice day.', zh: '不用謝謝，我沒興趣，祝你有美好的一天。', linkingNote: '眼神堅定但不挑釁，邊說邊繼續往前走不逗留。', variants: ['all set, thanks', 'in a bit of a hurry'] },
      { id: 'w18-d4-p2', en: 'Please step back—I prefer to keep my space.', zh: '請退後一點，我想保持個人距離。', linkingNote: '歐洲觀光區遇手環推銷或問卷黨時保護自己與包包。', variants: ['do not touch my bag', 'I am walking away'] },
      { id: 'w18-d4-p3', en: 'Excuse me, could I walk inside your shop for a minute?', zh: '不好意思，我可以進你們店裡待一下嗎？', linkingNote: '若感到被尾隨，立即走進明亮有店員的商店求助。', variants: ['call security', 'wait until they leave'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '街頭推銷員', en: 'Hey friend! Free bracelet for you, just sign this petition!', zh: '嗨朋友！免費送你幸運手環，幫我簽個連署就好！' },
      { speaker: 'me', roleLabel: '我', en: 'No thank you, I am not interested.', zh: '不用謝謝，我沒興趣。' },
      { speaker: 'local', roleLabel: '街頭推銷員', en: 'Come on, just two seconds!', zh: '拜託啦兩秒鐘就好！' },
      { speaker: 'me', roleLabel: '我', en: 'All set, thanks. Please step back.', zh: '不用了謝謝，請往後退一點。' },
    ],
    roleplay: {
      partnerRole: '纏人的觀光區推銷員',
      context: '練習語氣堅定、禮貌而簡短地婉拒，不要停下來聊天或讓對方綁手環。',
      openingEn: 'Hello my friend! Special gift from Africa, completely free—give me your wrist!',
      openingZh: '哈囉朋友！特別送你免費禮物，手伸過來！',
      goalZh: '堅定說 No thank you 並保持距離迅速脫身。',
    },
  },
  {
    id: 'w18-d5', order: 90, month: 4, week: 18, dayInWeek: 5,
    title: '第四個月交通與急救總複習', subtitle: '從爆胎到藥局都不慌張', category: 'emergency', accent: 'US',
    phrases: [
      { id: 'w18-d5-p1', en: 'Our train was canceled—what is the quickest alternative with this ticket?', zh: '我們的火車取消了，拿這張票最快的替代方案是什麼？', linkingNote: '關鍵時刻先問結論：next train + platform + valid。', variants: ['rebook my flight', 'lost baggage desk'] },
      { id: 'w18-d5-p2', en: 'I have a fever and no drug allergies—do you have something non-drowsy?', zh: '我發燒沒有藥物過敏，請問有不嗜睡的藥嗎？', linkingNote: '把症狀、過敏史與需求一句講清楚。', variants: ['itemized receipt', 'official police report'] },
      { id: 'w18-d5-p3', en: 'Thank you for helping me stay calm and sort this out.', zh: '謝謝您幫我保持冷靜並處理好這一切。', linkingNote: '進入最後第 5 個月總複習前，你已經具備超強應變力！', variants: ['really appreciate your patience', 'lifesaver'] },
    ],
    dialogue: [
      { speaker: 'local', roleLabel: '旅客協助員', en: 'You look a bit stressed—everything okay?', zh: '你看起來有點緊張，一切還好嗎？' },
      { speaker: 'me', roleLabel: '我', en: 'My train was canceled and I am also getting a sore throat.', zh: '我的火車取消了，而且我還開始喉嚨痛。' },
      { speaker: 'local', roleLabel: '旅客協助員', en: 'Take it easy! The next train is on Platform 4, and the chemist is right beside it.', zh: '別急！下一班在第四月台，藥局就在旁邊。' },
      { speaker: 'me', roleLabel: '我', en: 'Thank you—you are a lifesaver!', zh: '謝謝您，簡直救星！' },
    ],
    roleplay: {
      partnerRole: '萬能車站服務台經理',
      context: '同時遇到班次取消又身體微恙，清楚表達兩件事並禮貌請求指引。',
      openingEn: 'Hi there, how can I help you get back on track today?',
      openingZh: '嗨，今天有什麼能幫您順利回到行程上？',
      goalZh: '問清下一班替代交通工具、最近的藥局以及表達感謝。',
    },
  },
];

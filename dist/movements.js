export const SOURCES = [
 {id:'cdc',name:'CDC｜30 個月發展里程碑',url:'https://www.cdc.gov/act-early/milestones/30-months.html',note:'雙腳離地跳與模仿遊戲的發展背景；不表示所有 2 歲孩子都已具備同樣能力。'},
 {id:'vcu',name:'VCU 兒童醫院｜出生至 5 歲粗大動作發展',url:'https://www.chrichmond.org/services/therapy-services/developmental-milestones/gross-motor-skills-birth-to-5-years/',note:'參考雙腳跳、平衡與單腳跳的發展順序；不是本遊戲難度的驗證。'},
 {id:'rady',name:'Rady 兒童醫院｜學齡前粗大動作里程碑',url:'https://www.rchsd.org/programs-services/physical-therapy/developmental-milestones/gross-motor-skill-milestones-for-preschoolers/',note:'步行、短暫單腳平衡與踮腳等動作的年齡背景。'},
 {id:'animal',name:'NHS 兒童治療服務｜動物走路',url:'https://plr.cht.nhs.uk/download/782/Animal%20Walks%20%20%20%20A4',note:'動物模仿活動的靈感；遊戲改成小範圍移動，未沿用原圖或處方。'},
 {id:'yoga',name:'NHS Derbyshire｜5～10 歲居家活動與兒童瑜伽',url:'https://derbyshirefamilyhealthservice.nhs.uk/our-services/5-10-years/exercise-5-10-years',note:'樹式、下犬式、眼鏡蛇式、嬰兒式與快樂嬰兒式等活動靈感；來源對象為 5～10 歲，較年幼組的簡化姿勢是本遊戲另行設計。'}
];
// Each entry has its own instructions and counting rule. These are game adaptations,
// not a developmental checklist or an exercise prescription.
const m=(id,level,name,pose,instruction,rule,{floor=false,yoga=false,side=false,source='vcu',family=pose}={})=>({id,level,name,pose,instruction,rule,floor,yoga,side,source,family});
export const MOVEMENTS=[
 m('e01','easy','小士兵踏步','march','手臂輕輕擺，左右腳輪流抬起、放下。','一隻腳抬起再放下，算一下。'),
 m('e02','easy','雙手摘星星','reach','兩隻手一起往上伸，再放回身體兩旁。','雙手伸高再放下，算一下。'),
 m('e03','easy','頭上拍拍手','clap','雙手舉到頭上，輕輕拍手。','拍到一次手，算一下。'),
 m('e04','easy','小鳥拍拍翅膀','bird','雙手向兩邊張開，像小鳥一樣上下拍動。','雙手抬起再放下，算一下。', {source:'animal'}),
 m('e05','easy','肩膀轉圈圈','shoulders','手放肩膀，手肘慢慢畫小圈。','手肘繞一圈，算一下。'),
 m('e06','easy','風吹小樹','sway','雙腳站穩，雙手伸高，身體輕輕向兩邊擺。','向一邊擺，再回到中間，算一下。'),
 m('e07','easy','左右轉身跳','turn','雙腳一起原地跳起，轉身面向左邊，再跳起面向右邊。','跳起轉向一邊並輕輕落地，算一下。'),
 m('e08','easy','蹲下撿蘋果','squat','雙腳分開，膝蓋彎一點，假裝撿起地上的蘋果再站好。','蹲下再站起來，算一下。'),
 m('e09','easy','長高高','tiptoe','雙腳站穩，腳跟慢慢抬起，再輕輕放下。','踮起腳再放下，算一下。',{source:'rady'}),
 m('e10','easy','雙腳輪流向前踢高高','frontkick','站穩後，左右腳輪流向前抬高踢出，再輕輕放下。','一隻腳向前踢出再放下，算一下。'),
 m('e11','easy','雙腳輪流平舉側踢','sidekick','站穩後，左右腳輪流向側邊平舉踢出，再輕輕放下。','一隻腳向側邊踢出再放下，算一下。'),
 m('e12','easy','小螃蟹橫著走','sidestep','雙腳朝前，向旁邊跨一步，另一腳再靠過來。','跨一步再併腳，算一下。'),
 m('e13','easy','大象踩踩腳','stamp','像大象一樣輪流抬腳，輕輕踩回原地。','一隻腳抬起再踩下，算一下。',{source:'animal'}),
 m('e14','easy','小兔雙腳跳','jump','雙腳一起跳起一點點，膝蓋彎彎、輕輕落地。','跳起並落地，算一下；還不會跳可改踮腳。',{source:'cdc'}),
 m('e15','easy','小星星開合步','stepstar','一腳向旁跨、雙手張開，再把腳收回、雙手放下。','張開再收回，算一下，左右輪流。'),
 m('e16','easy','抬膝拍拍手','kneepat','輪流抬起膝蓋，用同一邊的手輕拍膝蓋。','拍到一邊的膝蓋再放下，算一下。'),
 m('e17','easy','小烏龜爬爬','crawl','雙手和膝蓋放地上，慢慢往前爬一小段。','一隻手往前、腳跟上，算一下。',{floor:true,source:'animal'}),
 m('e18','easy','坐著踢踢腳','sitkick','坐在墊子上，雙手放身旁，輪流把膝蓋伸直再彎回。','一隻腳伸直再收回，算一下。',{floor:true}),
 m('e19','easy','大熊撐地板（犬式）','dog','雙手雙腳撐在墊上，屁股往上抬高，身體像倒過來的 V 字。','膝蓋可以微彎，腳跟不用貼地，保持自然呼吸。',{floor:true,yoga:true,source:'yoga'}),
 m('e20','easy','大星星站姿','star','雙腳分開、雙手向兩旁打開，像一顆大星星。','肩膀放鬆，雙腳踩穩。',{yoga:true,source:'yoga'}),
 m('e21','easy','小蝴蝶坐姿','butterfly','坐在墊子上，腳底輕輕相對，膝蓋自然向外打開。','背部舒服伸長，不用壓膝蓋。',{floor:true,yoga:true,source:'yoga'}),
 m('e22','easy','小種子休息','child','跪坐在墊子上，身體往前靠，雙手放前面，像小種子休息。','額頭靠近軟墊即可，不勉強貼地。',{floor:true,yoga:true,source:'yoga'}),
 m('e23','easy','快樂小寶寶','happybaby','躺在墊子上，膝蓋靠近肚子，雙手輕扶小腿。','不拉扯雙腳，頭和背留在墊上。',{floor:true,yoga:true,source:'yoga'}),
 m('e24','easy','小桌子四足跪','table','手掌和膝蓋放在墊上，背部像平平的小桌面。','手在肩膀下方，膝蓋在臀部下方，自然呼吸。',{floor:true,yoga:true,source:'yoga'}),
 m('h01','hard','單腳小跳跳','hop','用{side}腳站好，原地小小跳起，再用同一腳輕輕落地。','同一腳跳起並落地，算一下；不穩可扶大人的手。',{side:true}),
 m('h02','hard','開合跳','jack','雙腳跳開時雙手舉高，雙腳跳回時雙手放下。','跳開再跳回，才算一下。'),
 m('h03','hard','左右小跳跳','sidejump','雙腳併攏，向左或向右跳一小步，輕輕落地。','往一邊跳並落地，算一下，左右輪流。'),
 m('h04','hard','前後跳','frontjump','雙腳一起向前跳一點，再往後跳回來。','往前或往後跳一次，各算一下。'),
 m('h05','hard','剪刀交換跳','scissor','一腳在前、一腳在後，原地輕輕跳起，交換前後腳再落地。','跳起換腳並輕輕落地，算一下。'),
 m('h06','hard','蹲下再摘星','squatreach','先淺淺蹲下，再站起來，雙手伸高摘星星。','蹲下、站起、伸高手，整套算一下。'),
 m('h07','hard','對手碰膝蓋','crosshand','抬起一邊膝蓋，用另一邊的手輕拍，再換邊。','手碰到對側膝蓋再放下，算一下。'),
 m('h08','hard','手肘找膝蓋','crosselbow','抬起膝蓋，讓另一邊手肘往膝蓋靠近，再換邊。','靠近一邊再放下，算一下，不一定要碰到。'),
 m('h09','hard','走小小直線','linewalk','想像地上有一條線，腳跟接近另一腳腳尖，慢慢往前走。','往前走一步，算一下；空間不夠就停下。',{source:'rady'}),
 m('h10','hard','踮腳小步走','tipmarch','踮起腳跟，在原地輪流抬腳走小步。','一隻腳抬起再放下，算一下。',{source:'rady'}),
 m('h11','hard','腳跟找屁股','heelkick','站穩後輪流彎膝，讓腳跟往屁股靠近。','一邊腳跟抬起再放下，算一下，不用碰到。'),
 m('h12','hard','滑冰大跨步','skater','向一邊跨一步，另一腳在後方輕點地，再換邊。','跨向一邊、後腳點地，算一下。'),
 m('h13','hard','小熊慢慢走','bear','雙手雙腳撐地，膝蓋離地一點點，慢慢向前移動。','一隻手往前、腳跟上，算一下；累了就跪下。',{floor:true,source:'animal'}),
 m('h14','hard','小螃蟹抬屁股','crab','坐著屈膝、雙手撐在身後，輕輕抬起屁股再放下。','抬起屁股再放下，算一下；手腕不舒服就換動作。',{floor:true,source:'animal'}),
 m('h15','hard','貓咪拱拱背','cat','四足跪姿，背部輕輕拱起，再回到平平的位置。','拱背再回到平背，算一下，不往下壓腰。',{floor:true,source:'yoga'}),
 m('h16','hard','小橋升起來','bridge','躺著彎膝、腳踩穩，輕輕抬起屁股，再慢慢放下。','抬起再放下，算一下；頭肩留在墊子上。',{floor:true}),
 m('h17','hard','雙手抓腳踝鴨子走路','duckwalk','身體蹲低，雙手各抓同側腳踝，左右腳輪流小步往前走。','一隻腳往前走一步，算一下。'),
 m('h18','hard','坐姿雨刷腳','wipers','坐在墊上，雙手撐身旁，腳跟貼地，雙腳一起向一邊移再回中間。','雙腳移向一邊再回中間，算一下，左右輪流。',{floor:true}),
 m('h19','hard','小樹平衡','tree','用{side}腳站穩，另一腳腳尖點地、腳跟靠腳踝，雙手合在胸前。','不把腳壓在膝蓋上；不穩可扶大人的手。',{yoga:true,side:true,source:'yoga'}),
 m('h20','hard','下犬式小山洞','dog','雙手雙腳撐地，屁股往上，變成小山洞，膝蓋可以彎。','腳跟不用貼地，不要憋氣。',{floor:true,yoga:true,source:'yoga'}),
 m('h21','hard','勇士站姿','warrior','{side}腳在前、膝蓋微彎，另一腳往後踩穩，雙手向兩邊張開。','前膝朝腳尖方向，只彎到舒服的位置。',{yoga:true,side:true,source:'yoga'}),
 m('h22','hard','小椅子站姿','chair','雙腳自然分開，膝蓋微彎、屁股稍往後，雙手向前伸。','像坐一張高椅子，不用蹲很低。',{yoga:true,source:'yoga'}),
 m('h23','hard','小眼鏡蛇','cobra','趴在墊子上，手放肩旁，手肘彎著，胸口只抬高一點點。','骨盆留在墊上，不用手用力把腰撐高。',{floor:true,yoga:true,source:'yoga'}),
 m('h24','hard','小海星休息','rest','躺在墊子上，雙手雙腳舒服地打開，慢慢吸氣、吐氣。','身體放鬆，保持自然呼吸。',{floor:true,yoga:true,source:'yoga'})
];
export function randomInt(min,max,rng=Math.random){return min+Math.floor(rng()*(max-min+1));}
export function poolFor(settings,excluded=[]){return MOVEMENTS.filter(m=>m.level===settings.level&&!excluded.includes(m.id)&&(!settings.standing||!m.floor)&&(settings.type==='all'||m.yoga===(settings.type==='yoga')));}
export function makeRound(settings,excluded=[],previousId=null,rng=Math.random){
 let pool=poolFor(settings,excluded);if(!pool.length)return null;
 if(pool.length>1)pool=pool.filter(m=>m.id!==previousId);
 const movement=pool[randomInt(0,pool.length-1,rng)];
 const dice=!movement.yoga&&settings.mode==='dice'?Array.from({length:settings.dice},()=>randomInt(1,6,rng)):[];
 const quantity=movement.yoga?randomInt(10,30,rng):dice.length?dice.reduce((a,b)=>a+b,0):randomInt(settings.min,settings.max,rng);
 return {movement,quantity,dice,side:movement.side?(rng()<.5?'左':'右'):null};
}

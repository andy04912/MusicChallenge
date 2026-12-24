// Japanese and Taiwanese write many of the same characters differently, and
// Taiwanese keyboards rarely produce kana. Fold both sides of a comparison so
// 戀／恋, 殘響／残響 and カタカナ／ひらがな are found whichever way they are typed.
// Character pairs: OpenCC JPShinjitaiCharacters, plus common song-title forms.
const pairs =
  "万萬与與両兩並竝乗乘乱亂亀龜予豫争爭亘亙亜亞仏佛仮假会會伝傳体體余餘併倂価價倹儉偽僞児兒党黨円圓写寫凜凛処處剣劍剤劑剰剩" +
  "励勵労勞効效勅敕勧勸勲勳区區医醫単單即卽厳嚴参參双雙収收叙敍台臺号號唖啞営營嘱囑噛嚙団團囲圍図圖国國圏圈圧壓堕墮塁壘塩鹽" +
  "増增壊壞壌壤壮壯声聲壱壹売賣変變奥奧奨奬嬢孃学學宝寶実實寛寬寝寢対對寿壽専專将將尭堯尽盡届屆属屬岳嶽峡峽巌巖巣巢巻卷帯帶" +
  "帰歸庁廳広廣廃廢弁辨弐貳弥彌弯彎弾彈当當径徑従從徳德徴徵応應恋戀恒恆恵惠悩惱悪惡惨慘慎愼懐懷戦戰戯戲戻戾払拂抜拔択擇担擔" +
  "拝拜拠據拡擴挙擧挟挾挿插捜搜掲揭掻搔揺搖摂攝撃擊撹攪数數斉齊斎齋断斷旧舊昼晝晃晄晩晚暁曉暦曆曽曾条條来來枢樞栄榮桜櫻桝枡" +
  "桟棧桧檜検檢楼樓楽樂概槪様樣槙槇権權横橫欠缺欧歐歓歡歩步歯齒歳歲歴歷残殘殴毆殻殼毎每気氣沢澤沪濾浄淨浅淺浜濱涙淚渇渴済濟" +
  "渉涉渋澁渓溪温溫湾灣湿濕満滿滝瀧滞滯潜潛瀬瀨灯燈炉爐点點為爲焼燒犠犧状狀独獨狭狹猟獵献獻獣獸瓶甁画畫畳疊痩瘦痴癡発發盗盜" +
  "県縣真眞研硏砕碎礼禮祢禰祷禱禄祿禅禪秘祕称稱稲稻穂穗穏穩穣穰窃竊竜龍粋粹粛肅糸絲経經絵繪継繼続續総總緑綠緒緖縁緣縄繩縦縱" +
  "繊纖繍繡缶罐翻飜聴聽胆膽脚腳脱脫脳腦臓臟艶艷芦蘆芸藝茎莖荘莊萌萠蒋蔣蔵藏薫薰薬藥虚虛虫蟲蚕蠶蛍螢蛮蠻蝋蠟衛衞装裝褒襃覇霸" +
  "覚覺覧覽観觀触觸訳譯証證誉譽説說読讀謡謠譲讓豊豐賛贊践踐転轉軽輕辞辭辺邊逓遞遅遲遥遙郎郞郷鄕酔醉醤醬醸釀釈釋鉄鐵鉱鑛銭錢" +
  "鋳鑄錬鍊録錄鎮鎭関關閲閱闘鬭陥陷険險随隨隠隱雑雜霊靈静靜頴穎頼賴顔顏顕顯餅餠駅驛駆驅騒騷験驗髄髓髪髮鴎鷗鶏鷄鹸鹼麦麥麹麴" +
  "麺麵黄黃黒黑黙默齢齡内內戸戶呉吳税稅鋭銳産產清淸衆眾裏裡値值";
const characters = new Map();
for (let i = 0, list = [...pairs]; i < list.length; i += 2)
  characters.set(list[i], list[i + 1]);

export function foldText(value) {
  let result = "";
  for (const character of value) {
    const code = character.codePointAt(0);
    if (character === "ー") continue;
    result +=
      code >= 0x30a1 && code <= 0x30f6
        ? String.fromCodePoint(code - 0x60)
        : (characters.get(character) ?? character);
  }
  return result;
}

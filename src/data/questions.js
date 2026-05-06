const questions = [
  {
    id: 1,
    text: "刺さるのはどっち？",
    answers: [
      { label: "雰囲気・言葉・空気で動く", scores: { I: 1 } },
      { label: "状況・展開・刺激で動く", scores: { E: 1 } }
    ]
  },
  {
    id: 2,
    text: "しっくりくる関係は？",
    answers: [
      { label: "自然に引き出される／引き出す", scores: { T: 1 } },
      { label: "流れに委ねる／委ねさせる", scores: { U: 1 } }
    ]
  },
  {
    id: 3,
    text: "重視するのは？",
    answers: [
      { label: "流れ・関係性・積み重ね", scores: { S: 1 } },
      { label: "今この瞬間の強さ", scores: { M: 1 } }
    ]
  },
  {
    id: 4,
    text: "心が動くのは？",
    answers: [
      { label: "安心・信頼", scores: { C: 1 } },
      { label: "緊張・ギャップ・背徳", scores: { D: 1 } }
    ]
  },
  {
    id: 5,
    text: "深まるときの感覚は？",
    answers: [
      { label: "気づいたら深くなっている", scores: { I: 1 } },
      { label: "一気に持っていかれる", scores: { E: 1 } }
    ]
  },
  {
    id: 6,
    text: "求めるものは？",
    answers: [
      { label: "理解・共感", scores: { T: 1 } },
      { label: "刺激・変化", scores: { U: 1 } }
    ]
  },
  {
    id: 7,
    text: "理想の展開は？",
    answers: [
      { label: "徐々に距離が縮まる", scores: { S: 1 } },
      { label: "スイッチが入って一気に進む", scores: { M: 1 } }
    ]
  },
  {
    id: 8,
    text: "苦手なのは？",
    answers: [
      { label: "強引さ・急展開", scores: { C: 1 } },
      { label: "変化がない状態", scores: { D: 1 } }
    ]
  },
  {
    id: 9,
    text: "自分の関わり方は？",
    answers: [
      { label: "受け止める／受け止めさせる", scores: { I: 1 } },
      { label: "動かす／動かされる", scores: { E: 1 } }
    ]
  },
  {
    id: 10,
    text: "どっちが近い？",
    answers: [
      { label: "空気や感覚で感じる", scores: { I: 0.5, T: 0.5, S: 0.5, C: 0.5 } },
      { label: "刺激や変化で感じる", scores: { E: 0.5, U: 0.5, M: 0.5, D: 0.5 } }
    ]
  }
];

window.DIAGNOSIS_QUESTIONS = questions;

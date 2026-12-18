// ニュース追加時更新
const newsList = [
    {
    date: "2026/12/18",
    title: "山本凪人と宮﨑莉緒が若手講演奨励賞を受賞しました。",
    content: "",
    url: "./update/award/2026/zairyoutokankyoutouronkai-2026-12-16/"  // ← ある場合だけリンク
  },
  {
    date: "2026/12/18",
    title: "2026年度メンバーの写真追加しました。",
    content: "",
    url: "./update/member/2026/"  // ← ある場合だけリンク
  },
  {
    date: "2026/11/03",
    title: "銀山温泉への出張の写真追加しました。",
    content: "",
    url: "./update/event/2026/20261012ginzan/"  // ← ある場合だけリンク
  },
  {
    date: "2026/09/18",
    title: "夏のオープンキャンパスの写真追加しました。",
    content: "",
    url: "./update/event/2026/20260808summer_oc/"  // ← ある場合だけリンク
  },
  {
    date: "2026/09/08",
    title: "出口青空が、年次論文奨励賞を受賞しました。",
    content: "",
    url: "./update/award/2026/jci-nenzironbunAward-2026-09-08-deguchi/"  // ← ある場合だけリンク
  },
  {
    date: "2026/07/15",
    title: "宮﨑莉緒が、若手技術者優秀発表賞を受賞しました。",
    content: "",
    url: "./update/award/2026/boushokuAward-2026-07-03-miyazaki/"  // ← ある場合だけリンク
  },
  {
    date: "2026/07/08",
    title: "研究手法ブログはじめました。",
    content: "",
    url: "./update/research/", // ← ある場合だけリンク
  },
  {
    date: "2026/06/17",
    title: "出口青空が、吉田研究奨励賞を受賞しました。",
    content: "",
    url: "./update/award/2026/YoshidaAward-2026-06-17-deguchi/", // ← ある場合だけリンク
  }
  ,
  {
    date: "2026/04/30",
    title: "春のオープンキャンパスの写真追加しました。",
    content: "",
    url: "./update/event/2026/20260419spring_oc/", // ← ある場合だけリンク
  }
  // ↓2025年度=================================================================================================================================
  ,
  {
    date: "2026/01/13",
    title: "出口青空が、2025年度JCI研究助成に採択されました。",
    content: "",
    url: "./update/award/2026/jci-kenkyu-josei-2026-01-13-deguchi/", // ← ある場合だけリンク
  },
  {
    date: "2025/10/30",
    title: "出口青空が若手講演奨励賞を受賞しました。",
    content: "",
    url: "./update/award/2025/zairyo-kankyo-toronkai-competition-2025-11-14-deguchi/"  // ← ある場合だけリンク
  },
  {
    date: "2025/09/05",
    title: "山口雄也が優秀論文発表者賞を受賞しました。",
    content: "",
    url: "./update/award/2025/jiban-kogaku-kenkyu-happyokai-2025-09-05-yamaguchi/"
  },




];

// 歴代メンバー写真追加したとき更新(member/index.html視点)
const membersList = [
  {
    year: "2025",
    url: "./2025/"  // ← ある場合だけリンク
  },
  {
    year: "2026",
    url: "./2026/"  // ← ある場合だけリンク
  },

];

// イベント写真追加したときに更新(event.html視点)
const eventList = [
  {
    date: "2026/11/03",
    title: "銀山温泉への出張",
    content: "2026年10月10日～16日に銀山温泉へ出張した際の写真を追加しました。",
    url: "./2026/20261012ginzan/"  // ← ある場合だけリンク
  },
  {
    date: "2026/09/18",
    title: "夏のオープンキャンパス",
    content: "2026/08/08に開催した夏のオープンキャンパスの写真を追加しました。",
    url: "./2026/20260808summer_oc/"  // ← ある場合だけリンク
  },
  {
    date: "2026/04/30",
    title: "春のオープンキャンパス",
    content: "2026/04/19に開催した春のオープンキャンパスの写真を追加しました。",
    url: "./2026/20260419spring_oc/"
  }

]


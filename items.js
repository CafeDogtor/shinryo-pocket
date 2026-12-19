// ここに1件ずつ足すと、ポータルに表示されます。
// type: "tool"（計算ツールなど） / "manual"（マニュアル） / "link"（外部サイト）
// file: このフォルダ内のファイル（.html / .pdf）、または https:// で始まるURL
// id は一度決めたら変えないでください（お気に入りの記録に使います）。
// ファイルを足す・直すたびに VERSION を変えると、オフライン用の保存も入れ替わります。
self.VERSION = "2026-12-19-22";
self.ITEMS = [
  { id: "vent", type: "tool", cat: "呼吸", title: "人工呼吸器 初期設定ナビ",
    desc: "身長と性別から初期設定、血液ガスとSpO₂から次の調整案",
    words: "ventilator ベンチレーター 一回換気量 PEEP FiO2 VC 血ガス こきゅうき", file: "tools/vent.html", updated: "2026-12-19" },
  { id: "enteral", type: "tool", cat: "栄養", title: "経腸栄養サポート",
    desc: "目標カロリー・タンパクと、Day別の投与スケジュール",
    words: "経管栄養 カロリー 蛋白 EN nutrition けいちょうえいよう", file: "tools/enteral.html", updated: "2026-12-19" },
  { id: "abx-dose", type: "tool", cat: "感染", title: "抗菌薬 腎機能別投与量",
    desc: "年齢・体重・Crと透析の有無から、薬ごとの投与量",
    words: "抗生剤 抗生物質 抗真菌薬 抗ウイルス薬 腎不全 eGFR CCr HD CHDF PD 内服 こうきんやく", file: "tools/abx-dose.html", updated: "2026-12-19" },
  { id: "weaning", type: "manual", cat: "呼吸", title: "人工呼吸器 離脱と抜管",
    desc: "SAT・SBT・カフリークテスト、抜管前チェック、抜管後の酸素療法",
    words: "ventilator weaning extubation ウィーニング SAT SBT CLT 自発覚醒 自発呼吸 喉頭浮腫 HFNC NIV NPPV WEANS NOW りだつ ばっかん", file: "manuals/weaning.html", updated: "2026-12-19" },
  { id: "septic-shock", type: "manual", cat: "循環", title: "敗血症性ショック 初期対応フロー",
    desc: "培養とソースコントロール、輸液、ノルアドレナリンの調整、相談基準",
    words: "sepsis septic shock 敗血症 はいけつしょう 昇圧薬 NAD MAP 乳酸 感染", file: "manuals/septic-shock.html", updated: "2026-12-19" },
  { id: "crrt", type: "manual", cat: "腎", title: "CRRT 導入と設定",
    desc: "導入の基準、CHDの初期設定と調整、フサンの使い方",
    words: "CHD CHDF KRT RRT 持続透析 血液浄化 急性腎障害 AKI 高カリウム アシドーシス 溢水 ナファモスタット ACT 抗凝固 とうせき", file: "manuals/crrt.html", updated: "2026-12-19" }
];

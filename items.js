// ここに1件ずつ足すと、ポータルに表示されます。
// type: "tool"（計算ツールなど） / "manual"（マニュアル） / "link"（外部サイト）
// file: このフォルダ内のファイル（.html / .pdf）、または https:// で始まるURL
// id は一度決めたら変えないでください（お気に入りの記録に使います）。
// ファイルを足す・直すたびに VERSION を変えると、オフライン用の保存も入れ替わります。
self.VERSION = "2026-12-24-50";
self.ITEMS = [
  { id: "vent", type: "tool", cat: "呼吸", title: "人工呼吸器 初期設定ナビ",
    desc: "身長と性別から初期設定、血液ガスとSpO₂から次の調整案",
    words: "ventilator ベンチレーター 一回換気量 PEEP FiO2 VC 血ガス こきゅうき", file: "tools/vent.html", updated: "2026-12-19" },
  { id: "hfnc-nppv", type: "tool", cat: "呼吸", title: "HFNC・NPPV 導入と失敗の判断",
    desc: "使い分け、初期設定と調整、ROX index・HACOR scoreの計算",
    words: "痰 喀痰 痰詰まり 無気肺 HFNO NIV CPAP BiPAP ハイフロー ネーザルハイフロー 高流量 非侵襲的陽圧換気 マスク換気 ROX HACOR IPAP EPAP COPD 心不全 肺水腫 肺炎 酸素療法 呼吸不全 こきゅうふぜん", file: "tools/hfnc-nppv.html", updated: "2026-12-24" },
  { id: "enteral", type: "tool", cat: "栄養", title: "経腸栄養サポート",
    desc: "目標カロリー・タンパクと、Day別の投与スケジュール",
    words: "経管栄養 カロリー 蛋白 EN nutrition けいちょうえいよう", file: "tools/enteral.html", updated: "2026-12-19" },
  { id: "abx-dose", type: "tool", cat: "感染", title: "抗菌薬 腎機能別投与量",
    desc: "年齢・体重・Crと透析の有無から、薬ごとの投与量",
    words: "抗生剤 抗生物質 抗真菌薬 抗ウイルス薬 腎不全 eGFR CCr HD CHDF PD 内服 こうきんやく", file: "tools/abx-dose.html", updated: "2026-12-19" },
  { id: "dka", type: "tool", cat: "代謝", title: "DKAサポート",
    desc: "輸液・K補正・持続インスリンの開始量と、1時間ごとの流量調整",
    words: "糖尿病性ケトアシドーシス 糖尿病 高血糖 血糖 インスリン ヒューマリン カリウム ケトン アシドーシス スライディング ソルデム とうにょうびょう", file: "tools/dka.html", updated: "2026-12-19" },
  { id: "intubation", type: "manual", cat: "呼吸", title: "気管挿管チェックリスト",
    desc: "困難気道の評価、準備、薬の量、挿管できないときのアルゴリズム、図の資料",
    words: "intubation RSI DSI 胃エコー 気道確保 困難気道 LEMON MOANS HOP 喉頭鏡 ケタミン ケタラール フェンタニル プロポフォール ミダゾラム ロクロニウム エスラックス 筋弛緩 意識下挿管 リドカイン キシロカイン スガマデクス ブリディオン MACOCHA BURP 輪状甲状間膜切開 食道挿管 カプノ そうかん", file: "manuals/intubation.html", updated: "2026-12-20" },
  { id: "weaning", type: "manual", cat: "呼吸", title: "人工呼吸器 離脱と抜管",
    desc: "SAT・SBT・カフリークテスト、抜管前チェック、抜管後の酸素療法",
    words: "ventilator weaning extubation ウィーニング SAT SBT CLT 自発覚醒 自発呼吸 喉頭浮腫 HFNC NIV NPPV WEANS NOW りだつ ばっかん", file: "manuals/weaning.html", updated: "2026-12-24" },
  { id: "septic-shock", type: "manual", cat: "循環", title: "敗血症性ショック 初期対応フロー",
    desc: "培養とソースコントロール、輸液、ノルアドレナリンの調整、相談基準",
    words: "sepsis septic shock 敗血症 はいけつしょう 昇圧薬 NAD MAP 乳酸 感染", file: "manuals/septic-shock.html", updated: "2026-12-19" },
  { id: "crrt", type: "manual", cat: "腎", title: "CRRT 導入と設定",
    desc: "導入の基準、CHDの初期設定と調整、フサンの使い方",
    words: "CHD CHDF KRT RRT 持続透析 血液浄化 急性腎障害 AKI 高カリウム アシドーシス 溢水 ナファモスタット ACT 抗凝固 とうせき", file: "manuals/crrt.html", updated: "2026-12-19" },
  { id: "icu-routine", type: "manual", cat: "全身管理", title: "ICUルーチンチェックリスト",
    desc: "毎日の回診で、神経から離床・家族まで臓器別に漏れを確認",
    words: "FAST HUG FASTHUG BID ABCDEF バンドル by system 回診 ラウンド 鎮痛 鎮静 せん妄 胸部X線 レントゲン チューブ 位置 カテーテル 抜去 排便 血糖 離床 口腔ケア 歯科 内服薬 常用薬 持参薬 輸液 利尿 かいしん", file: "manuals/icu-routine.html", updated: "2026-12-20" },
  { id: "vte", type: "manual", cat: "予防", title: "VTE予防",
    desc: "ヘパリン皮下注・IPC・離床の選び方と、毎日のチェックリスト",
    words: "DVT PE 深部静脈血栓症 肺血栓塞栓症 静脈血栓塞栓症 肺塞栓 ヘパリンカルシウム 間欠的空気圧迫 フットポンプ HIT 抗凝固 けっせんよぼう", file: "manuals/vte.html", updated: "2026-12-19" },
  { id: "sup", type: "manual", cat: "予防", title: "ストレス潰瘍予防",
    desc: "リスク因子のチェックで適応を判定、薬の選び方と中止の目安",
    words: "SUP stress ulcer 消化管出血 胃潰瘍 PPI H2RA H2ブロッカー ランソプラゾール エソメプラゾール ファモチジン 胃薬 かいよう", file: "manuals/sup.html", updated: "2026-12-19" }
];

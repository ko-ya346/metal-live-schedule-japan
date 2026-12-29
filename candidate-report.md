## Codex verification (2026-12-29)

### Open-weight model output

The scheduled run generated two new review candidates and the independent Qwen QA marked both supported. The REZET candidate omitted BAFOMET and recorded the advance price as 0 yen. The UNDYING WORDS candidate used the building name as its venue and the venue page as its ticket URL. The model found only the January 9 date from the tour.

### Codex verification and corrections

- eplus confirms the TRUE THRASH FEST warm-up show on 2027-02-12 at 新大久保EARTHDOM, all four acts (REZET, ICE WAR, Antagonizor, BAFOMET), doors at 18:00 / start at 18:30, and 3,900 yen advance. The candidate is corrected.
- The SHINJUKU ANTIKNOCK page, ASTERISM's official schedule, and LivePocket confirm the January 9 UNDYING WORDS show, venue 新宿ANTIKNOCK, four acts, times, and ticket prices. Its venue and ticket fields are corrected.
- The UNDYING WORDS official tour page lists February 11 at アメリカ村DROP, March 28 at 札幌KLUB COUNTER ACTION, and April 23 at 六本木unravel tokyo. TIGET confirms the March 28 lineup, times, and ticket details. Three additional review candidates were added; unannounced details remain blank.
- All five candidates added by this PR remain `review_needed`. `src/data/events.ts` is unchanged.

The original open-weight report follows unchanged as an audit record. Its generated fields and QA decisions are not the corrected candidate data.

---

# 候補自動生成レポート (2026-12-29)

候補データと公開イベントデータへの変更を含む提案です。公開サイトへの反映は人間がPRをマージした後です。

- 対象ソース数: 77
- 取得リンク数: 385
- モデルから受け取った候補数: 48
- 必須情報不足で除外した件数: 0
- 既知の重複で除外した件数: 38
- 既存候補と一致して再検出: 25
- 公開済みイベントと一致して再検出: 13
- 同一実行内の重複: 0
- 日付・出典・対象範囲などで除外した件数: 8
- 独立レビューに渡した件数: 2
- 独立レビューで除外した件数: 0
- 要約対象ページ数: 47
- 要約ページ取得失敗数: 1

## ページ取得失敗

- 筋肉少女帯 official: https://king-show.net/%E5%8F%97%E4%BB%98URL — HTTP 404 after 3 attempts
- リンク候補ゼロのソース数: 9
- リンク収集失敗ソース数: 4
- プロンプトモード: compact
- 候補生成モデル: metals-review:8b
- 独立QAモデル: qwen3:8b
- QA対象候補数: 2
- QA入力概算: 約2,619 tokens
- QA結果: supported 2 / Codex確認 0 / reject 0
- モデル入力バッチ数: 44
- バッチ実行・完了数: 44 / 44
- 失敗バッチ: なし
- バッチごとのページ数: 1回目 1ページ / 2回目 1ページ / 3回目 1ページ / 4回目 1ページ / 5回目 1ページ / 6回目 1ページ / 7回目 1ページ / 8回目 1ページ / 9回目 2ページ / 10回目 2ページ / 11回目 1ページ / 12回目 2ページ / 13回目 1ページ / 14回目 1ページ / 15回目 2ページ / 16回目 1ページ / 17回目 1ページ / 18回目 2ページ / 19回目 1ページ / 20回目 1ページ / 21回目 1ページ / 22回目 1ページ / 23回目 1ページ / 24回目 1ページ / 25回目 1ページ / 26回目 1ページ / 27回目 1ページ / 28回目 3ページ / 29回目 4ページ / 30回目 1ページ / 31回目 1ページ / 32回目 1ページ / 33回目 1ページ / 34回目 1ページ / 35回目 1ページ / 36回目 1ページ / 37回目 1ページ / 38回目 1ページ / 39回目 1ページ / 40回目 1ページ / 41回目 1ページ / 42回目 1ページ / 43回目 1ページ / 44回目 1ページ
- 1バッチ最大プロンプト概算: 4,000 tokens（予算 4,000）
- プロンプト合計概算: 673,700 chars / 約168,425 tokens
- 追加候補数: 2
- 自動採用（既知の国内アーティスト・一次ソースで4項目確認）: 0
- 人間確認待ち: 2
- 登録済み対象: アーティスト 155 / 会場 199 / チケットサイト 19
- 国内公式アーティスト日程枠: 4ページ / 選定 4ページ
- 登録済み対象ページ枠: 8ページ / 選定 8ページ
- 確認待ち国内候補アーティスト枠: 8ページ / 選定 8ページ
- 来日告知優先枠: 最大 4ページ / 選定 1ページ
- 重複/不正で除外: 46

## 既知重複の例（最大12件）

- zeke-deux-2027-02-10-336a98e6-cd4daab8 [artists=Zeke Deux; date=2027-02-10; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA]
- zeke-deux-2027-02-10-f9896304-ef0ac457 [artists=Zeke Deux; date=2027-02-10; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]
- zeke-deux-2027-02-24-f9896304-bc71176c [artists=Zeke Deux; date=2027-02-24; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]
- earthshaker-2027-01-09-044fcba7-e34f950b [artists=EARTHSHAKER; date=2027-01-09; source=eplus metal / hardcore（国内広域確認）; model_source=イープラス]
- gastunk-2027-03-22-abc895cd-cf888c84 [artists=GASTUNK / DOOM; date=2027-03-22; source=eplus metal / hardcore page 3（国内広域確認）; model_source=eplus]
- satan-2027-01-22-b94b2c25-a83e8207 [artists=SATAN; date=2027-01-22; source=CHROSH Bookings official ticket shop（国内広域確認）; model_source=CHROSH Bookings official ticket shop（国内広域確認）]
- dir-en-grey-2027-06-20-26893fdd-7de70b47 [artists=DIR EN GREY; date=2027-06-20; source=GIP schedule（国内広域確認）; model_source=GIP schedule（国内広域確認）]
- dir-en-grey-2027-06-25-26893fdd-5fe544f2 [artists=DIR EN GREY; date=2027-06-25; source=GIP schedule（国内広域確認）; model_source=GIP schedule（国内広域確認）]
- saiseiga-2027-01-11-13694d7d-d771ff65 [artists=SAISEIGA / HELL FREEZES OVER / MELT4; date=2027-01-11; source=SAISEIGA official live; model_source=SAISEIGA official live]
- saiseiga-2027-01-16-13694d7d-fc759587 [artists=SAISEIGA / DOLL PARTS; date=2027-01-16; source=SAISEIGA official live; model_source=SAISEIGA official live]
- saiseiga-2027-01-24-13694d7d-891d941c [artists=SAISEIGA / FATHOMLESS SKYWALKER / LOILO / NABLA9; date=2027-01-24; source=SAISEIGA official live; model_source=SAISEIGA official live]
- saiseiga-2027-02-07-13694d7d-7875d67f [artists=SAISEIGA / Sheglapes / 兀突骨; date=2027-02-07; source=SAISEIGA official live; model_source=SAISEIGA official live]

発見用ソースは候補探索の入口です。公演情報が具体的でも範囲が曖昧な候補は低確信度・要確認として表示します。

## 来日公演告知の優先選定

- 2026.12.06 公演情報 4/8,9【HAREM SCAREM】来日公演決定！ — https://clubcitta.co.jp/information/447

## Open-weight QA reviewer

- rezet-2027-02-12-eef9a52a-06b39308 — supported: 出典が日付・会場・都道府県を明記し、メタル/ハードロック系の根拠あり。出演者も出典に明記され、完全一致している。
- undying-words-2027-01-09-6b2110cf-045ac45f — supported: 都道府県・会場・出演者が一致し、ジャンルがHeavy Metal

## ソース別結果

| ソース | リンク | 要約成功 | 要約失敗 | 未選定 | 候補 | 状態 |
|---|---:|---:|---:|---:|---:|---|
| Creativeman | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| Creativeman artists | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SMASH | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| Evoken / EVP | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| eplus metal / hardcore（国内広域確認） | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 2（国内広域確認） | 8 | 2 | 0 | 6 | 1 | 取得・判定 |
| eplus metal / hardcore page 3（国内広域確認） | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| amass live news | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| チケットぴあ メタル | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| ローソンチケット メタル | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| 楽天チケット メタル | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| TicketDive metal | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| LivePocket メタル | 5 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| SWD Japan | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Ward Records | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| CHROSH Bookings official tour dates（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| CHROSH Bookings official ticket shop（国内広域確認） | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| 東京音協 | 2 | 1 | 0 | 1 | 0 | 取得後、候補なし |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| 人間椅子 official schedule | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| SAISEIGA official live | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| 兀突骨 eplus | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| SEX MACHINEGUNS official | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| アイリフドーパ eplus | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| 打首獄門同好会 official schedule | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| 筋肉少女帯 official | 8 | 0 | 1 | 7 | 0 | 要約ページ取得失敗 |
| GALNERYUS official live | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| BABYMETAL official tour | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| ANTHEM official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| LOUDNESS official live | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| LOVEBITES official tour dates | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| 陰陽座 official live | 3 | 0 | 0 | 3 | 0 | 要約ページ未選定 |
| RYUJIN / GYZE official | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| Aldious official live | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Phantom Excaliver official | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| NEMOPHILA official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| HANABIE. official live | 5 | 8 | 0 | 4 | 0 | 取得後、候補なし |
| AINSEL official live | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| BRIDEAR official live | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| DIR EN GREY official schedule | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| HAGANE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| DEXCORE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ASTERISM official news / live | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| HIKAGE official | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Creativeman Productions | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO Artists | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| Club Citta NEWS | 9 | 2 | 0 | 7 | 0 | 取得後、候補なし |
| SHINJUKU ANTIKNOCK | 4 | 1 | 0 | 3 | 1 | 取得・判定 |
| Zirco Tokyo | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| 大塚Deepa | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| eplus 東京都 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| GREENS schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| eplus 大阪府 メタル・ハードコア | 10 | 0 | 0 | 10 | 0 | 要約ページ未選定 |
| eplus 京都府 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| eplus 兵庫県 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| SOCORE FACTORY | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| 心斎橋CLAPPER | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| BIGCAT | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| SUNDAY FOLK PROMOTION（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| eplus 愛知県 メタル・ハードコア | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| CLUB 3STAR IMAIKE（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Mount Alive schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| GIP schedule（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| YUMEBANCHI（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| BEA schedule（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | 2 | 1 | 0 | 1 | 0 | 取得後、候補なし |
| LIVEHOUSE Queblick（国内広域確認） | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| 仙台MACANA（国内広域確認） | 5 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| ROCKATERIA Sendai（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| 広島SECOND CRUTCH（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| 松山SALONKITTY（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| 鹿児島SR HALL（国内広域確認） | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| ROCKATERIA 2026.12（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.01（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.02（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.03（国内広域確認） | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |

## 登録済みアーティスト・会場・チケットサイトの巡回

国内監視バンドの公式日程、公開済み公演の対象、開催前の国内確認待ち候補アーティストを別々の優先枠で巡回します。各枠は8時間ごとに開始位置をローテーションし、1ソース1ページずつ選びます。全対象URLを毎回取得する方式ではなく、監視先を順番に巡回します。新しい監視先の開拓はCodexが担当します。

### 今回、国内監視アーティストの公式日程からモデル入力したページ

- SAISEIGA official live: SAISEIGA official live official schedule — https://www.saiseiga.com/live/
- SEX MACHINEGUNS official: 2026年10月31日 27/02/13 HEAVY METAL COMMANDER 2027 SEX MACHINEGUNS LIVE IN E.L.L. — http://sexmachineguns.smg-fire.com/?p=4135
- 筋肉少女帯 official: 受付URL — https://king-show.net/%E5%8F%97%E4%BB%98URL
- GALNERYUS official live: Live — https://www.galneryus.jp/live

### 今回、登録済み対象の優先枠でモデル入力したページ

- eplus metal / hardcore（国内広域確認）: 2027/ 1/13(水) 2027/ 1/14(木) 先着 【2日通し券】Archspire - Bring Back The Danger - Japan Tour 2027 SPACE ODD… — https://eplus.jp/sf/detail/4592600001-P0030001P021001
- eplus metal / hardcore page 2（国内広域確認）: 2027/ 2/19(金) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 UNIT(代官山)（東京都） 開演：19:00～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4644340001-P0030001P021001
- eplus metal / hardcore page 3（国内広域確認）: 2027/ 4/8(木) 抽選 HAREM SCAREM JAPAN TOUR 2027 CLUB CITTA’（神奈川県） 開演：19:00～（開場：18:00～） 受付前 — https://eplus.jp/sf/detail/1012130001-P0030004P021001
- チケットぴあ メタル: 「行きたい！公演アラート」を登録 — https://t.pia.jp/info/info-alertmail.jsp
- TicketDive metal: 1/5 東京御笑博覧会 — https://ticketdive.com/event/270105tokyoowaraihakurankai
- LivePocket メタル: https://livepocket.jp/ — https://livepocket.jp/
- CHROSH Bookings official tour dates（国内広域確認）: NEWS KEEP IT TRUE JAPAN 【Ticket Info】 *How by Ticket =To all Headbangers in Overseas who are willin… — https://chrosh.com/2026/11/10/keep-it-true-japan-%e3%80%90ticket-info%e3%80%91/
- 東京音協: 「おかあさんといっしょ」 ファンターネ！がやってきた 八王子公演 2027/1/24(日)13：00／15：30 Ｊ:ＣＯＭホール八王子 — https://www.t-onkyo.co.jp/ticket/okaasan_hachioji2027

| ソース | 登録済み対象リンク | 優先枠 | 通常枠 | 未選定理由 |
|---|---:|---|---|---|
| UDO | 3 | なし | なし | 全体ページ上限: 3 |
| SMASH | 1 | なし | なし | 全体ページ上限: 1 |
| eplus metal / hardcore（国内広域確認） | 8 | 2027/ 1/13(水) 2027/ 1/14(木) 先着 【2日通し券】Archspire - Bring Back The Danger - Japan Tour 2027 SPACE ODD… — https://eplus.jp/sf/detail/4592600001-P0030001P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 2（国内広域確認） | 8 | 2027/ 2/19(金) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 UNIT(代官山)（東京都） 開演：19:00～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4644340001-P0030001P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 3（国内広域確認） | 8 | 2027/ 4/8(木) 抽選 HAREM SCAREM JAPAN TOUR 2027 CLUB CITTA’（神奈川県） 開演：19:00～（開場：18:00～） 受付前 — https://eplus.jp/sf/detail/1012130001-P0030004P021001 | なし | 全体ページ上限: 6 |
| チケットぴあ メタル | 1 | 「行きたい！公演アラート」を登録 — https://t.pia.jp/info/info-alertmail.jsp | なし | なし |
| TicketDive metal | 5 | 1/5 東京御笑博覧会 — https://ticketdive.com/event/270105tokyoowaraihakurankai | なし | 全体ページ上限: 4 |
| LivePocket メタル | 5 | https://livepocket.jp/ — https://livepocket.jp/ | なし | 全体ページ上限: 3 |
| CHROSH Bookings official tour dates（国内広域確認） | 2 | NEWS KEEP IT TRUE JAPAN 【Ticket Info】 *How by Ticket =To all Headbangers in Overseas who are willin… — https://chrosh.com/2026/11/10/keep-it-true-japan-%e3%80%90ticket-info%e3%80%91/ | なし | 全体ページ上限: 1 |
| 東京音協 | 2 | 「おかあさんといっしょ」 ファンターネ！がやってきた 八王子公演 2027/1/24(日)13：00／15：30 Ｊ:ＣＯＭホール八王子 — https://www.t-onkyo.co.jp/ticket/okaasan_hachioji2027 | なし | 全体ページ上限: 1 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 6 | なし | なし | 全体ページ上限: 6 |
| 人間椅子 official schedule | 1 | なし | なし | 全体ページ上限: 1 |
| SAISEIGA official live | 2 | なし | なし | 全体ページ上限: 1 |
| SEX MACHINEGUNS official | 6 | なし | なし | 全体ページ上限: 4 |
| 筋肉少女帯 official | 2 | なし | なし | 全体ページ上限: 1 |
| GALNERYUS official live | 2 | なし | なし | なし |
| ANTHEM official | 2 | なし | なし | 全体ページ上限: 2 |
| LOUDNESS official live | 2 | なし | なし | 全体ページ上限: 1 |
| LOVEBITES official tour dates | 1 | なし | なし | 全体ページ上限: 1 |
| 陰陽座 official live | 1 | なし | なし | 全体ページ上限: 1 |
| RYUJIN / GYZE official | 2 | なし | なし | 全体ページ上限: 2 |
| Aldious official live | 4 | なし | なし | 全体ページ上限: 4 |
| NEMOPHILA official live | 5 | なし | なし | 全体ページ上限: 5 |
| HANABIE. official live | 1 | なし | なし | なし |
| AINSEL official live | 3 | なし | なし | 全体ページ上限: 2 |
| HAGANE official schedule | 5 | なし | なし | 全体ページ上限: 5 |
| UDO Artists | 4 | なし | なし | 全体ページ上限: 4 |
| Club Citta NEWS | 8 | なし | なし | 全体ページ上限: 6 |
| SHINJUKU ANTIKNOCK | 3 | なし | なし | 全体ページ上限: 2 |
| eplus 東京都 メタル・ハードコア | 5 | なし | なし | 全体ページ上限: 5 |
| eplus 大阪府 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| eplus 京都府 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| eplus 兵庫県 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 5 |
| SOCORE FACTORY | 4 | なし | なし | 全体ページ上限: 3 |
| 心斎橋CLAPPER | 1 | なし | なし | 全体ページ上限: 1 |
| BIGCAT | 3 | なし | なし | 全体ページ上限: 3 |
| 仙台MACANA（国内広域確認） | 2 | なし | なし | なし |
| ROCKATERIA Sendai（国内広域確認） | 5 | なし | なし | 全体ページ上限: 4 |
| ROCKATERIA 2026.12（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.01（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.02（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.03（国内広域確認） | 4 | なし | なし | 全体ページ上限: 3 |

### 今回、確認待ち国内候補アーティストの優先枠でモデル入力したページ

- LOUDNESS official live: LIVE & EVENT — https://loudnessjp.com/liveevent/
- HANABIE. official live: HANABIE. official live official schedule — https://hanabie.jp/live/
- AINSEL official live: AINSEL official live schedule — https://ainseljapan.ryzm.jp/live
- Club Citta NEWS: 2026.11.27 公演情報 2/23【KNOSIS】公演決定！ — https://clubcitta.co.jp/information/456
- SHINJUKU ANTIKNOCK: NIGHT 01/ 09 SAT UNDYING WORDS pre. 【1st Full Album「NOT WHAT I WAS」Release Tour 2027】 UNDYING WORDS… — https://www.antiknock.net/schedule/20270109/
- eplus 兵庫県 メタル・ハードコア: 2027/ 1/23(土) 先着 THE NUMBER ZERO3連続シングルリリースレコ発ツアーGIVE ME A WORD TOUR KINGSX(兵庫県) 開演：17:30～（開場：17:00… — https://eplus.jp/sf/detail/4628290001-P0030001P021001
- SOCORE FACTORY: Ragga Channel Act: ■Live U-Key ＆ Mighty Wavers Erika Crymson Yugo Taguchi IT革命クルー feat.なめこママ Z蔵 Jod… — https://socorefactory.com/schedule/2026/12/27/ragga-channel/
- SMASH: eastern youth 新アルバム発売・東名阪限定公演決定！ — https://smash-jpn.com/new/detail/?id=7133&status=0

## 地方ソースのページ選定

地方ソースは未来90日以内の月別予定、次に開催予定一覧、次に個別公演ページを各ソース1ページまで先行選定します。残りは通常スコア順です。

| ソース | 地方優先枠で選定 | 通常スコアで選定 | 未選定理由 |
|---|---|---|---|
| eplus metal / hardcore（国内広域確認） | 2027/ 1/9(土) 先着 EARTHSHAKER 浅草花劇場（東京都） 開演：16:30～（開場：15:30～） 予定枚数終了 — https://eplus.jp/sf/detail/0007500001-P0030092P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 2（国内広域確認） | 2027/ 2/12(金) 先着 TRUE THRASH FEST 2027-Warm up party 新大久保EARTHDOM（東京都） 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4645330001-P0030001P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 3（国内広域確認） | 2027/ 3/22(月・祝) 先着 RETALIATORY ATTACK A DAY OF … THE DESPERADOS 報復攻撃 ならず者達の日 名古屋HUCK FINN（愛知県） 開演：1… — https://eplus.jp/sf/detail/4630340001-P0030001P021001 | なし | 全体ページ上限: 6 |
| CHROSH Bookings official tour dates（国内広域確認） | なし | なし | 全体ページ上限: 7 |
| CHROSH Bookings official ticket shop（国内広域確認） | SATAN来日公演2日通し券 ¥15,000 SOLD OUT *This item is 2-days ticket for SATAN show in Japan. ★送料無料対象商品★ こちら… — https://chrosh.theshop.jp/items/133737080 | なし | 全体ページ上限: 4 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | Live Nation H.I.P. 会員 — https://fan.pia.jp/lnhip/ | なし | 全体ページ上限: 6 |
| GREENS schedule（国内広域確認） | MEMBERS — https://www.greens-corp.co.jp/schedule/cal/ | なし | 全体ページ上限: 6 |
| SUNDAY FOLK PROMOTION（国内広域確認） | ���������~�X�ɘa �v���싅�g�[�N�V���[2027 2027/01/17(��)�@���É�������w�����t�H�[���� ��z�[�� — https://www.sundayfolk.com/liveinfo/7dsbloi | なし | 全体ページ上限: 7 |
| CLUB 3STAR IMAIKE（国内広域確認） | なし | なし | なし |
| Mount Alive schedule（国内広域確認） | NEXT > — https://www.mountalive.com/schedule/index.php?y=2027&m=1 | なし | 全体ページ上限: 6 |
| GIP schedule（国内広域確認） | 公演スケジュール — https://www.gip-web.co.jp/schedule/ | なし | 全体ページ上限: 7 |
| YUMEBANCHI（国内広域確認） | なし | なし | なし |
| BEA schedule（国内広域確認） | 公演日カレンダー — https://www.bea-net.com/nittei.html | なし | 全体ページ上限: 7 |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | DETAIL — https://klubcounteraction.com/schedule/ | なし | 全体ページ上限: 1 |
| LIVEHOUSE Queblick（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| 仙台MACANA（国内広域確認） | LIVE SCHEDULE — https://macana.net/schedule/ | なし | 全体ページ上限: 3 |
| ROCKATERIA Sendai（国内広域確認） | LIVE SCHEDULE — https://rockateria.net/schedule/ | なし | 全体ページ上限: 5 |
| 広島SECOND CRUTCH（国内広域確認） | 2026/12 — https://www.secondcrutch.com/events/date/2026/12 | なし | 全体ページ上限: 5 |
| 松山SALONKITTY（国内広域確認） | LIVE SCHEDULE — https://salonkitty.co.jp/schedule/ | なし | 全体ページ上限: 5 |
| 鹿児島SR HALL（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| ROCKATERIA 2026.12（国内広域確認） | ROCKATERIA 2026.12 official monthly schedule — https://rockateria.net/schedule/?y=2026&month=12 | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.01（国内広域確認） | ROCKATERIA 2027.01 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=01 | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.02（国内広域確認） | ROCKATERIA 2027.02 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=02 | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.03（国内広域確認） | ROCKATERIA 2027.03 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=03 | なし | 全体ページ上限: 4 |

## 地方4会場のページ確認

以下の4会場について、リンク収集、ページ要約の選定、取得結果、モデル入力に含まれた抽出根拠を分けて記録します。

### 仙台MACANA（国内広域確認）

- リンク収集: 5件
- ページ要約: 1件成功 / 0件失敗
- 公演候補: 0件

#### ページごとの状態

- LIVE SCHEDULE — 取得成功・モデル入力済み（地方優先枠）
  https://macana.net/schedule/
- INFORMATION — 未選定: 全体ページ上限
  https://macana.net/information/
- LIVE SCHEDULE — 取得成功・モデル入力済み（地方優先枠）
  https://macana.net/schedule/
- INFORMATION — 未選定: 全体ページ上限
  https://macana.net/information/
- ACCESS — 未選定: 全体ページ上限
  https://macana.net/

#### モデル入力に含まれたページ根拠

- ページ: LIVE SCHEDULE
  URL: https://macana.net/schedule/
  HTML title: SCHEDULE - MACANA
  description: SCHEDULE - MACANA
  見出し: ライブスケジュール SCHEDULE / HAWAIIAN6 presents SUNNY MAN vs RAIN MAN / yutori 2MAN TOUR 2026「対 vol.2」 振替公演 / LIVING FOUR KICKS 2026 &#8220;LOVING FOUR YOU TOUR” / XANVALA TOUR 2026 &#8220;CRITICAL&#8221; / 26 NiJYUROCK presents PANiC×PANiC TOUR 2026
  抽出本文（モデル入力）: SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年5月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 2026年5月 2026年4月 2026年3月 2026年2月 2026年1月 2025年12月 2025年11月 2025年10 SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年5月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年5月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 2026年5月 2026年4月 2026年3月 2026年2月 2026年1月 2025年12月 2025年11月 2025年10月 2025年9月 2025年8月 2025年7月 2025年6月 2025年5月 2025年4月 2025年3 2022年2月 2022年1月 2021年12月 2012年7月 0年0月 2026. 12 12/3 Thu THANK YOU SOLD OUT!! HAWAIIAN6 presents SUNNY MAN vs RAIN MAN ACT HAWAIIAN6 / locofrank / GUMX イベント詳細 12/4 Fri yutori 2MAN TOUR 2026「対 vol.2」 振替公演 ACT yutori GUEST：プッシュプルポット イベント詳細 12/5 Sat LIVING FOUR KICKS 2026 &#8220;LOVING FOUR YOU TOUR” ACT THE COLLECTORS イベント詳細 12/6 Sun XANVALA TOUR 2026 &#8220;C 023年4月 2023年3月 2023年2月…

### 広島SECOND CRUTCH（国内広域確認）

- リンク収集: 6件
- ページ要約: 1件成功 / 0件失敗
- 公演候補: 0件

#### ページごとの状態

- INFORMATION — 未選定: 全体ページ上限
  https://www.secondcrutch.com/information
- RENTAL — 未選定: 全体ページ上限
  https://www.secondcrutch.com/rental
- 2026/12 — 取得成功・モデル入力済み（地方優先枠）
  https://www.secondcrutch.com/events/date/2026/12
- 2027/01 — 未選定: 全体ページ上限
  https://www.secondcrutch.com/events/date/2027/01
- 2027/02 — 未選定: 全体ページ上限
  https://www.secondcrutch.com/events/date/2027/02
- 2027/03 — 未選定: 全体ページ上限
  https://www.secondcrutch.com/events/date/2027/03

#### モデル入力に含まれたページ根拠

- ページ: 2026/12
  URL: https://www.secondcrutch.com/events/date/2026/12
  HTML title: 12月 | 2026 | SECOND CRUTCH
  見出し: SCHEDULE / 2026/12
  抽出本文（モデル入力）: INFORMATION ACCESS EQUIPMENT RENTAL FAQ TEL: 082-249-7363 info@ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOW SS EQUIPMENT RENTAL FAQ TEL: 082-249-7363 info@ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regula MENT RENTAL FAQ TEL: 082-249-7363 info@ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2 TAL FAQ TEL: 082-249-7363 info@ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2026 『Dec TEL: 082-249-7363 info@ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2026 『December』 ～ -249-7363 info@ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2026 『December』 ～さぁ、クリスマス

### 松山SALONKITTY（国内広域確認）

- リンク収集: 6件
- ページ要約: 1件成功 / 0件失敗
- 公演候補: 0件

#### ページごとの状態

- LIVE SCHEDULE — 取得成功・モデル入力済み（地方優先枠）
  https://salonkitty.co.jp/schedule/
- INFORMATION — 未選定: 全体ページ上限
  https://salonkitty.co.jp/info/
- TICKETS — 未選定: 全体ページ上限
  https://salonkitty.co.jp/tickets/
- MAD MAGAZINE KNIGHT — 未選定: 全体ページ上限
  https://salonkitty.co.jp/mc-events/mad-magazine-knight-2/
- 12/24(木)GLIM9クリスマス2026ーメリークリスマス＆大忘年会ー — 未選定: 全体ページ上限
  https://salonkitty.co.jp/2026/12/01/6488/
- Read More — 未選定: 全体ページ上限
  https://salonkitty.co.jp/2026/12/01/6488/

#### モデル入力に含まれたページ根拠

- ページ: LIVE SCHEDULE
  URL: https://salonkitty.co.jp/schedule/
  HTML title: LIVE SCHEDULE - 松山サロンキティ&キティホール
  description: ◆ 入場時にドリンク代￥600を別途いただきます。
  見出し: LIVE SCHEDULE / 2026年12月 のイベント / 開場14:00: ニジゲンフリークスver 66.0 / 開場18:00: Watson "Soul Quake 3" Tour / 開場18:00: GLIM9 定期公演 -Faint Light-vol.76 / 開場19:30: “Depressing Night” 冨江ルリ / 或いは。/ vivi / Anamnesis(fr.Aporath)
  抽出本文（モデル入力）: TOP LIVE SCHEDULE INFORMATION ACCESS EQUIPMENTS TICKETS FAQ 本日のイベント 17:00 &ndash; 17:30 , 2026/12/29 – MAD MAGAZINE KNIGHT Home LIVE SCHEDULE LIVE SCHEDULE 2026年12月 のイベント グリッド 表示 リ 3 2024 2025 2026 2027 先月のスケジュール 本日 来月のスケジュール 日 日曜日 月 月曜日 火 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/1 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Wats 曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quak 曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 1/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 2026/12/5 &#

### 鹿児島SR HALL（国内広域確認）

- リンク収集: 6件
- ページ要約: 0件成功 / 0件失敗
- 公演候補: 0件

#### ページごとの状態

- Archive — 未選定: 全体ページ上限
  https://www.kagoshima-sr.jp/schedule/archive/
- 2024年 — 未選定: 全体ページ上限
  https://www.kagoshima-sr.jp/schedule/2024%E5%B9%B4/
- 4月 — 未選定: 全体ページ上限
  https://www.kagoshima-sr.jp/schedule/2024%E5%B9%B4/4%E6%9C%88/
- 5月 — 未選定: 全体ページ上限
  https://www.kagoshima-sr.jp/schedule/2024%E5%B9%B4/5%E6%9C%88/
- 6月 — 未選定: 全体ページ上限
  https://www.kagoshima-sr.jp/schedule/2024%E5%B9%B4/6%E6%9C%88/
- 7月 — 未選定: 全体ページ上限
  https://www.kagoshima-sr.jp/schedule/2024%E5%B9%B4/7%E6%9C%88/

#### モデル入力に含まれたページ根拠

- モデルに渡したページはありません。

- 候補生成スキップ理由: zeke-deux-2027-02-13-f9896304-acb710fb [artists=Zeke Deux; date=2027-02-13; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-03-22-6b7b352e-e54a61b0 [artists=アイリフドーパ; date=2027-03-22; source=ROCKATERIA 2027.03（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; x-a-2027-01-17-c0375ec7-44216edd [artists=�X�ɘa / �␣�m�I / �X�쏫�F / ������ / ��茛���Y / ���c����; date=2027-01-17; source=SUNDAY FOLK PROMOTION（国内広域確認）; model_source=SUNDAY FOLK PROMOTION（国内広域確認）]: 根拠ページの文字化けにより出演者・会場を確認できない; the-frank-vox-2027-01-17-c82439d8-6b604163 [artists=THE FRANK VOX / Crazy Monkey; date=2027-01-17; source=Mount Alive schedule（国内広域確認）; model_source=Mount Alive schedule（国内広域確認）]: 根拠ページに候補の日付が確認できない; xanvala-2026-12-06-20b384b4-d159a76e [artists=XANVALA; date=2026-12-06; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-06）; tc-2027-01-05-bef001dd-8f54a5a3 [artists=TCクラクション / そいつどいつ / ストレッチーズ / ファイヤーサンダー / 小松海佑 / フランツ / 十九人 / タワー / 少女仮面 / 兄弟 / 無尽蔵 / ドラマ☆麺 / オッパショ石; date=2027-01-05; source=TicketDive metal; model_source=TicketDive]: 根拠ページがスポーツ・芸能イベントを示し、音楽公演の根拠がない; knosis-2026-11-23-f5f4cd8f-bd0f8dab [artists=KNOSIS; date=2026-11-23; source=Club Citta NEWS; model_source=CLUB CITTA']: 過去の公演日（2026-11-23）; u-key-2026-12-27-f8ee42a0-3c19e05c [artists=U-Key / Mighty Wavers / Erika Crymson / Yugo Taguchi / Jody Bigfoot / Sister Sheez / BunBun the MC / Tel改めtel; date=2026-12-27; source=SOCORE FACTORY; model_source=SOCORE FACTORY]: 過去の公演日（2026-12-27）

## Open-weight candidate generator — 候補と確認先

### 人間確認待ち（/admin/candidates）

- rezet-2027-02-12-eef9a52a-06b39308
  - REZET / ICE WAR / Antagonizor
  - 2027-02-12 / 東京都 / 新大久保EARTHDOM
  - high / イープラス
  - https://eplus.jp/sf/detail/4645330001-P0030001P021001
  - 確認メモ: Open-weight QA（qwen3:8b）で根拠と対象範囲を確認。通常の候補レビューを行ってください。 TRUE THRASH FEST 2027-Warm up party は金属系フェスの暖場。
- undying-words-2027-01-09-6b2110cf-045ac45f
  - UNDYING WORDS / DOLL PARTS / ASTERISM / MANATY
  - 2027-01-09 / 東京都 / レイフラットビルB1F
  - low / SHINJUKU ANTIKNOCK
  - https://www.antiknock.net/schedule/20270109/
  - 確認メモ: Codex確認要（Open-weight QA）: 根拠ページから日本国内の開催地・都道府県を明確に判断できない。公式ページで確認してください。 Open-weight生成メモ（未検証）: 国内メタルバンドの出演が確認済み。
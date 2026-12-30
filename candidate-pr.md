## What

Ubuntuのopen-weightモデルが定期収集した候補と、自動採用条件を満たした公開イベントの提案です。公開サイトへの反映はこのPRを人間がマージした後です。

## Open-weight candidate generator

# 候補自動生成レポート (2026-12-30)

候補データと公開イベントデータへの変更を含む提案です。公開サイトへの反映は人間がPRをマージした後です。

- 対象ソース数: 77
- 取得リンク数: 391
- モデルから受け取った候補数: 50
- 必須情報不足で除外した件数: 0
- 既知の重複で除外した件数: 29
- 既存候補と一致して再検出: 11
- 公開済みイベントと一致して再検出: 18
- 同一実行内の重複: 0
- 日付・出典・対象範囲などで除外した件数: 19
- 独立レビューに渡した件数: 2
- 独立レビューで除外した件数: 0
- 要約対象ページ数: 40
- 要約ページ取得失敗数: 0
- リンク候補ゼロのソース数: 9
- リンク収集失敗ソース数: 3
- プロンプトモード: compact
- 候補生成モデル: metals-review:8b
- 独立QAモデル: qwen3:8b
- QA対象候補数: 2
- QA入力概算: 約1,253 tokens
- QA結果: supported 1 / Codex確認 1 / reject 0
- モデル入力バッチ数: 38
- バッチ実行・完了数: 38 / 38
- 失敗バッチ: なし
- バッチごとのページ数: 1回目 1ページ / 2回目 1ページ / 3回目 1ページ / 4回目 1ページ / 5回目 1ページ / 6回目 1ページ / 7回目 1ページ / 8回目 1ページ / 9回目 2ページ / 10回目 1ページ / 11回目 1ページ / 12回目 1ページ / 13回目 2ページ / 14回目 1ページ / 15回目 1ページ / 16回目 1ページ / 17回目 1ページ / 18回目 1ページ / 19回目 1ページ / 20回目 1ページ / 21回目 1ページ / 22回目 1ページ / 23回目 1ページ / 24回目 1ページ / 25回目 1ページ / 26回目 1ページ / 27回目 1ページ / 28回目 1ページ / 29回目 1ページ / 30回目 1ページ / 31回目 1ページ / 32回目 1ページ / 33回目 1ページ / 34回目 1ページ / 35回目 1ページ / 36回目 1ページ / 37回目 1ページ / 38回目 1ページ
- 1バッチ最大プロンプト概算: 4,000 tokens（予算 4,000）
- プロンプト合計概算: 596,266 chars / 約149,067 tokens
- 追加候補数: 2
- 自動採用（既知の国内アーティスト・一次ソースで4項目確認）: 0
- 人間確認待ち: 2
- 登録済み対象: アーティスト 149 / 会場 198 / チケットサイト 18
- 国内公式アーティスト日程枠: 4ページ / 選定 4ページ
- 登録済み対象ページ枠: 8ページ / 選定 8ページ
- 確認待ち国内候補アーティスト枠: 8ページ / 選定 8ページ
- 来日告知優先枠: 最大 4ページ / 選定 1ページ
- 重複/不正で除外: 48

## 既知重複の例（最大12件）

- graupel-2027-01-17-336a98e6-7c68ca51 [artists=Graupel; date=2027-01-17; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA 2027.01 official monthly schedule]
- zeke-deux-2027-02-10-f9896304-e46da644 [artists=Zeke Deux / ROSE KINGDOM / DUAL CREED / CHAOSS; date=2027-02-10; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA 2027.02 official monthly schedule]
- zeke-deux-2027-02-24-f9896304-a5a13289 [artists=Zeke Deux / MeltyCΛlt / ALBEDO / GERTENA; date=2027-02-24; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA 2027.02 official monthly schedule]
- earthshaker-2027-01-09-044fcba7-e34f950b [artists=EARTHSHAKER; date=2027-01-09; source=eplus metal / hardcore（国内広域確認）; model_source=イープラス]
- asterism-2027-02-13-e91df725-62402d96 [artists=ASTERISM; date=2027-02-13; source=eplus metal / hardcore page 2（国内広域確認）; model_source=eplus]
- alhambra-2027-03-28-c35b7de4-dda8760d [artists=ALHAMBRA; date=2027-03-28; source=eplus metal / hardcore page 3（国内広域確認）; model_source=eplus]
- satan-2027-01-22-b94b2c25-a83e8207 [artists=SATAN; date=2027-01-22; source=CHROSH Bookings official ticket shop（国内広域確認）; model_source=CHROSH Bookings official ticket shop（国内広域確認）]
- dir-en-grey-2027-06-25-26893fdd-be06e93b [artists=DIR EN GREY; date=2027-06-25; source=GIP schedule（国内広域確認）; model_source=GIP schedule（国内広域確認）]
- loudness-2026-05-03-49a6e9de-9eb249c3 [artists=LOUDNESS; date=2026-05-03; source=LOUDNESS official live; model_source=LOUDNESS official live]
- loudness-2026-05-06-49a6e9de-00a96494 [artists=LOUDNESS; date=2026-05-06; source=LOUDNESS official live; model_source=LOUDNESS official live]
- loudness-2026-05-08-49a6e9de-3ef13728 [artists=LOUDNESS; date=2026-05-08; source=LOUDNESS official live; model_source=LOUDNESS official live]
- loudness-2026-05-10-49a6e9de-bd813e27 [artists=LOUDNESS; date=2026-05-10; source=LOUDNESS official live; model_source=LOUDNESS official live]

発見用ソースは候補探索の入口です。公演情報が具体的でも範囲が曖昧な候補は低確信度・要確認として表示します。

## 来日公演告知の優先選定

- 2026.11.28 公演情報 4/14,15【TX2】初来日公演決定！ — https://clubcitta.co.jp/information/450

## Open-weight QA reviewer

- w-o-d-2027-06-20-26893fdd-617b838c — codex_review: 出典にイベントの詳細情報が不足している
- souljapan-2027-01-02-a020fe20-b12d08a1 — supported: 出典が東京都の会場を明記し、メタル/ハードロック系アーティストが出演している

## ソース別結果

| ソース | リンク | 要約成功 | 要約失敗 | 未選定 | 候補 | 状態 |
|---|---:|---:|---:|---:|---:|---|
| Creativeman | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| Creativeman artists | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SMASH | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Evoken / EVP | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| eplus metal / hardcore（国内広域確認） | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 2（国内広域確認） | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 3（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| amass live news | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| チケットぴあ メタル | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ローソンチケット メタル | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| 楽天チケット メタル | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| TicketDive metal | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| LivePocket メタル | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SWD Japan | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Ward Records | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| CHROSH Bookings official tour dates（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| CHROSH Bookings official ticket shop（国内広域確認） | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| 東京音協 | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| 人間椅子 official schedule | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| SAISEIGA official live | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| 兀突骨 eplus | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| SEX MACHINEGUNS official | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| アイリフドーパ eplus | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| 打首獄門同好会 official schedule | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| 筋肉少女帯 official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| GALNERYUS official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| BABYMETAL official tour | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| ANTHEM official | 8 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| LOUDNESS official live | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| LOVEBITES official tour dates | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| 陰陽座 official live | 3 | 1 | 0 | 2 | 0 | 取得後、候補なし |
| RYUJIN / GYZE official | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| Aldious official live | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Phantom Excaliver official | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| NEMOPHILA official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| HANABIE. official live | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| AINSEL official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| BRIDEAR official live | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| DIR EN GREY official schedule | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| HAGANE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| DEXCORE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ASTERISM official news / live | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| HIKAGE official | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Creativeman Productions | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO Artists | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| Club Citta NEWS | 9 | 2 | 0 | 7 | 0 | 取得後、候補なし |
| SHINJUKU ANTIKNOCK | 4 | 2 | 0 | 2 | 1 | 取得・判定 |
| Zirco Tokyo | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| 大塚Deepa | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| eplus 東京都 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| GREENS schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| eplus 大阪府 メタル・ハードコア | 10 | 1 | 0 | 9 | 0 | 取得後、候補なし |
| eplus 京都府 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| eplus 兵庫県 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| SOCORE FACTORY | 4 | 2 | 0 | 2 | 0 | 取得後、候補なし |
| 心斎橋CLAPPER | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| BIGCAT | 3 | 0 | 0 | 3 | 0 | 要約ページ未選定 |
| SUNDAY FOLK PROMOTION（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| eplus 愛知県 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| CLUB 3STAR IMAIKE（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Mount Alive schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| GIP schedule（国内広域確認） | 8 | 1 | 0 | 7 | 1 | 取得・判定 |
| YUMEBANCHI（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| BEA schedule（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | 2 | 1 | 0 | 1 | 0 | 取得後、候補なし |
| LIVEHOUSE Queblick（国内広域確認） | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| 仙台MACANA（国内広域確認） | 6 | 1 | 0 | 4 | 0 | 取得後、候補なし |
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

- ANTHEM official: LIVE&EVENT — http://www.heavymetalanthem.com/
- LOUDNESS official live: LIVE DATES — https://loudnessjp.com/live/
- LOVEBITES official tour dates: Tourdates and Tourposters — https://lovebites-music.com/tourdates/
- 陰陽座 official live: 陰陽座 official live official schedule — https://www.onmyo-za.net/live/

### 今回、登録済み対象の優先枠でモデル入力したページ

- UDO Artists: SEAL — https://www.udo.jp/shows/Seal27
- Club Citta NEWS: 2026.12.06 公演情報 4/8,9【HAREM SCAREM】来日公演決定！ — https://clubcitta.co.jp/information/447
- SHINJUKU ANTIKNOCK: NIGHT 01/ 17 SUN DAIGOFEST制作委員会 & ANTIKNOCK pre. 【RAGING PIT】 アイリフドーパ / View From The Soyuz / Azami… — https://www.antiknock.net/schedule/20270117/
- eplus 東京都 メタル・ハードコア: 2027/ 1/13(水) 先着 EUROPE THE FINAL COUNTDOWN 40TH ANNIVERSARY TOUR NHKホール(東京都) 開演：19:00～（開場：18:00～）… — https://eplus.jp/sf/detail/0108070001-P0030021P021001
- eplus 大阪府 メタル・ハードコア: 2027/ 2/21(日) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 アメリカ村 DROP(大阪府) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4643990001-P0030001P021001
- eplus 京都府 メタル・ハードコア: 2027/ 2/22(月) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 KYOTO MUSE(京都府) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4643200001-P0030001P021001
- eplus 兵庫県 メタル・ハードコア: 2027/ 1/23(土) 先着 THE NUMBER ZERO3連続シングルリリースレコ発ツアーGIVE ME A WORD TOUR KINGSX(兵庫県) 開演：17:30～（開場：17:00… — https://eplus.jp/sf/detail/4628290001-P0030001P021001
- SOCORE FACTORY: STOCKROOM 1st Act: ■LIVE PsysEx Hideo Nakasako Buncho kafuka ■DJ haruho Metome ■VJ Ikeguchi Takayos… — https://socorefactory.com/schedule/2026/12/26/stockroom-1st/

| ソース | 登録済み対象リンク | 優先枠 | 通常枠 | 未選定理由 |
|---|---:|---|---|---|
| UDO | 3 | なし | なし | 全体ページ上限: 3 |
| SMASH | 1 | なし | なし | 全体ページ上限: 1 |
| eplus metal / hardcore（国内広域確認） | 8 | なし | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 2（国内広域確認） | 8 | なし | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 3（国内広域確認） | 8 | なし | なし | 全体ページ上限: 7 |
| チケットぴあ メタル | 1 | なし | なし | 全体ページ上限: 1 |
| TicketDive metal | 5 | なし | なし | 全体ページ上限: 5 |
| LivePocket メタル | 5 | なし | なし | 全体ページ上限: 5 |
| CHROSH Bookings official tour dates（国内広域確認） | 2 | なし | なし | 全体ページ上限: 1 |
| 東京音協 | 2 | なし | なし | 全体ページ上限: 2 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 6 | なし | なし | 全体ページ上限: 6 |
| 人間椅子 official schedule | 1 | なし | なし | 全体ページ上限: 1 |
| SAISEIGA official live | 2 | なし | なし | 全体ページ上限: 1 |
| SEX MACHINEGUNS official | 6 | なし | なし | 全体ページ上限: 4 |
| 筋肉少女帯 official | 2 | なし | なし | 全体ページ上限: 2 |
| GALNERYUS official live | 2 | なし | なし | 全体ページ上限: 2 |
| ANTHEM official | 2 | なし | なし | 全体ページ上限: 1 |
| LOUDNESS official live | 2 | なし | なし | 全体ページ上限: 1 |
| LOVEBITES official tour dates | 1 | なし | なし | なし |
| 陰陽座 official live | 1 | なし | なし | なし |
| RYUJIN / GYZE official | 2 | なし | なし | 全体ページ上限: 2 |
| Aldious official live | 4 | なし | なし | 全体ページ上限: 4 |
| NEMOPHILA official live | 5 | なし | なし | 全体ページ上限: 5 |
| HANABIE. official live | 1 | なし | なし | 全体ページ上限: 1 |
| AINSEL official live | 3 | なし | なし | 全体ページ上限: 3 |
| HAGANE official schedule | 6 | なし | なし | 全体ページ上限: 6 |
| UDO Artists | 4 | SEAL — https://www.udo.jp/shows/Seal27 | なし | 全体ページ上限: 3 |
| Club Citta NEWS | 8 | 2026.12.06 公演情報 4/8,9【HAREM SCAREM】来日公演決定！ — https://clubcitta.co.jp/information/447 | なし | 全体ページ上限: 6 |
| SHINJUKU ANTIKNOCK | 3 | NIGHT 01/ 17 SUN DAIGOFEST制作委員会 & ANTIKNOCK pre. 【RAGING PIT】 アイリフドーパ / View From The Soyuz / Azami… — https://www.antiknock.net/schedule/20270117/ | なし | 全体ページ上限: 2 |
| eplus 東京都 メタル・ハードコア | 5 | 2027/ 1/13(水) 先着 EUROPE THE FINAL COUNTDOWN 40TH ANNIVERSARY TOUR NHKホール(東京都) 開演：19:00～（開場：18:00～）… — https://eplus.jp/sf/detail/0108070001-P0030021P021001 | なし | 全体ページ上限: 4 |
| eplus 大阪府 メタル・ハードコア | 6 | 2027/ 2/21(日) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 アメリカ村 DROP(大阪府) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4643990001-P0030001P021001 | なし | 全体ページ上限: 5 |
| eplus 京都府 メタル・ハードコア | 6 | 2027/ 2/22(月) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 KYOTO MUSE(京都府) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4643200001-P0030001P021001 | なし | 全体ページ上限: 5 |
| eplus 兵庫県 メタル・ハードコア | 6 | 2027/ 1/23(土) 先着 THE NUMBER ZERO3連続シングルリリースレコ発ツアーGIVE ME A WORD TOUR KINGSX(兵庫県) 開演：17:30～（開場：17:00… — https://eplus.jp/sf/detail/4628290001-P0030001P021001 | なし | 全体ページ上限: 5 |
| SOCORE FACTORY | 4 | STOCKROOM 1st Act: ■LIVE PsysEx Hideo Nakasako Buncho kafuka ■DJ haruho Metome ■VJ Ikeguchi Takayos… — https://socorefactory.com/schedule/2026/12/26/stockroom-1st/ | なし | 全体ページ上限: 2 |
| 心斎橋CLAPPER | 1 | なし | なし | 全体ページ上限: 1 |
| BIGCAT | 3 | なし | なし | 全体ページ上限: 3 |
| eplus 愛知県 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| 仙台MACANA（国内広域確認） | 3 | なし | なし | 全体ページ上限: 1 |
| ROCKATERIA Sendai（国内広域確認） | 5 | なし | なし | 全体ページ上限: 4 |
| ROCKATERIA 2026.12（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.01（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.02（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.03（国内広域確認） | 4 | なし | なし | 全体ページ上限: 3 |

### 今回、確認待ち国内候補アーティストの優先枠でモデル入力したページ

- SHINJUKU ANTIKNOCK: NIGHT 01/ 02 SAT SOULJAPAN & ANTIKNOCK pre. 【日本男児 vol.68】 SOULJAPAN / View From The Soyuz / C-GATE… — https://www.antiknock.net/schedule/20270102/
- SOCORE FACTORY: Ragga Channel Act: ■Live U-Key ＆ Mighty Wavers Erika Crymson Yugo Taguchi IT革命クルー feat.なめこママ Z蔵 Jod… — https://socorefactory.com/schedule/2026/12/27/ragga-channel/
- eplus metal / hardcore（国内広域確認）: 2027/ 1/10(日) 先着 KINGDOM NEW YEAR HARD ROCK PARTY 2027 Day1 CEO HIRAI Birthday celebration live 岡山C… — https://eplus.jp/sf/detail/4608130001-P0030001P021001
- eplus metal / hardcore page 2（国内広域確認）: 2027/ 2/20(土) 先着 ASTERISM Live House ANIMA（大阪府） 開演：17:00～（開場：16:30～） 受付中 — https://eplus.jp/sf/detail/3190160001-P0030021P021001
- CHROSH Bookings official tour dates（国内広域確認）: NEWS KEEP IT TRUE JAPAN 【Ticket Info】 *How by Ticket =To all Headbangers in Overseas who are willin… — https://chrosh.com/2026/11/10/keep-it-true-japan-%e3%80%90ticket-info%e3%80%91/
- SAISEIGA official live: SAISEIGA official live official schedule — https://www.saiseiga.com/live/
- SEX MACHINEGUNS official: 2026年10月31日 27/02/13 HEAVY METAL COMMANDER 2027 SEX MACHINEGUNS LIVE IN E.L.L. — http://sexmachineguns.smg-fire.com/?p=4135
- アイリフドーパ eplus: ライブ・コンサート — https://eplus.jp/sf/live

## 地方ソースのページ選定

地方ソースは未来90日以内の月別予定、次に開催予定一覧、次に個別公演ページを各ソース1ページまで先行選定します。残りは通常スコア順です。

| ソース | 地方優先枠で選定 | 通常スコアで選定 | 未選定理由 |
|---|---|---|---|
| eplus metal / hardcore（国内広域確認） | 2027/ 1/9(土) 先着 EARTHSHAKER 浅草花劇場（東京都） 開演：16:30～（開場：15:30～） 予定枚数終了 — https://eplus.jp/sf/detail/0007500001-P0030092P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 2（国内広域確認） | 2027/ 2/13(土) 先着 ASTERISM INSA（福岡県） 開演：17:00～（開場：16:30～） 受付中 — https://eplus.jp/sf/detail/3190160001-P0030018P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 3（国内広域確認） | 2027/ 3/28(日) 先着 ALHAMBRA LIVE 2027 「INFINITE DIMENSION 」 心斎橋soma（大阪府） 開演：17:00～（開場：16:30～） 受付中 — https://eplus.jp/sf/detail/4635680001-P0030001P021001 | なし | 全体ページ上限: 7 |
| CHROSH Bookings official tour dates（国内広域確認） | なし | なし | 全体ページ上限: 7 |
| CHROSH Bookings official ticket shop（国内広域確認） | SATAN来日公演2日通し券 ¥15,000 SOLD OUT *This item is 2-days ticket for SATAN show in Japan. ★送料無料対象商品★ こちら… — https://chrosh.theshop.jp/items/133737080 | なし | 全体ページ上限: 4 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | Live Nation H.I.P. 会員 — https://fan.pia.jp/lnhip/ | なし | 全体ページ上限: 6 |
| GREENS schedule（国内広域確認） | MEMBERS — https://www.greens-corp.co.jp/schedule/cal/ | なし | 全体ページ上限: 6 |
| SUNDAY FOLK PROMOTION（国内広域確認） | ���������~�X�ɘa �v���싅�g�[�N�V���[2027 2027/01/17(��)�＠���É�������w�����t�H�[���� ��z�[�� — https://www.sundayfolk.com/liveinfo/7dsbloi | なし | 全体ページ上限: 7 |
| CLUB 3STAR IMAIKE（国内広域確認） | なし | なし | なし |
| Mount Alive schedule（国内広域確認） | NEXT > — https://www.mountalive.com/schedule/index.php?y=2027&m=1 | なし | 全体ページ上限: 6 |
| GIP schedule（国内広域確認） | 公演スケジュール — https://www.gip-web.co.jp/schedule/ | なし | 全体ページ上限: 7 |
| YUMEBANCHI（国内広域確認） | なし | なし | なし |
| BEA schedule（国内広域確認） | 公演日カレンダー — https://www.bea-net.com/nittei.html | なし | 全体ページ上限: 7 |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | DETAIL — https://klubcounteraction.com/schedule/ | なし | 全体ページ上限: 1 |
| LIVEHOUSE Queblick（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| 仙台MACANA（国内広域確認） | LIVE SCHEDULE — https://macana.net/schedule/ | なし | 全体ページ上限: 4 |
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

- リンク収集: 6件
- ページ要約: 1件成功 / 0件失敗
- 公演候補: 0件

#### ページごとの状態

- LIVE SCHEDULE — 取得成功・モデル入力済み（地方優先枠）
  https://macana.net/schedule/
- INFORMATION — 未選定: 全体ページ上限
  https://macana.net/information/
- イベント詳細 — 未選定: 全体ページ上限
  https://macana.net/2026/10/rock-will-never-die/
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
  抽出本文（モデル入力）: INFORMATION ACCESS EQUIPMENT RENTAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOW SS EQUIPMENT RENTAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regula MENT RENTAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2 TAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2026 『Dec TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2026 『December』 ～ -249-7363 info＠ento-ebisu.com SCHEDULE 2026/12 SCHEDULE 2026/12 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2026/12 1 Tue KADOWAKI MIYUNA regular Live 2026 『December』 ～さぁ、クリスマス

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
- 12/24(木)GLIM9クリスマス2026ーメリークリスマス＆大忘年会ー — 未選定: 全体ページ上限
  https://salonkitty.co.jp/2026/12/01/6488/
- Read More — 未選定: 全体ページ上限
  https://salonkitty.co.jp/2026/12/01/6488/
- 3/7(日)“苣木追悼” — 未選定: 全体ページ上限
  https://salonkitty.co.jp/2026/11/26/6484/

#### モデル入力に含まれたページ根拠

- ページ: LIVE SCHEDULE
  URL: https://salonkitty.co.jp/schedule/
  HTML title: LIVE SCHEDULE - 松山サロンキティ&キティホール
  description: ◆ 入場時にドリンク代￥600を別途いただきます。
  見出し: LIVE SCHEDULE / 2026年12月 のイベント / 開場14:00: ニジゲンフリークスver 66.0 / 開場18:00: Watson "Soul Quake 3" Tour / 開場18:00: GLIM9 定期公演 -Faint Light-vol.76 / 開場19:30: “Depressing Night” 冨江ルリ / 或いは。/ vivi / Anamnesis(fr.Aporath)
  抽出本文（モデル入力）: 3 2024 2025 2026 2027 先月のスケジュール 本日 来月のスケジュール 日 日曜日 月 月曜日 火 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/1 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Wats 曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quak 曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 1/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 2026/12/5 &# (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 2026/12/5 &#9679;&#9679;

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

- 候補生成スキップ理由: candidate-2027-02-17-rockateria-e7cb7bba [artists=臥待月 / SATIs / 帝国 / MISAKI / o.a カイ; date=2027-02-17; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA 2026.12]: 根拠ページに候補の日付が確認できない; candidate-2027-03-22-6b7b352e-8f5270a6 [artists=アイリフドーパ; date=2027-03-22; source=ROCKATERIA 2027.03（国内広域確認）; model_source=ROCKATERIA 2027.03 official monthly schedule]: 根拠ページに候補の日付が確認できない; vow-wow-2027-01-17-c0375ec7-f8a57cdd [artists=VOW WOW; date=2027-01-17; source=SUNDAY FOLK PROMOTION（国内広域確認）; model_source=SUNDAY FOLK PROMOTION]: 根拠ページの文字化けにより出演者・会場を確認できない; xanvala-2026-12-06-20b384b4-d159a76e [artists=XANVALA; date=2026-12-06; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-06）; kadowaki-miyuna-2026-12-01-4ed5b0d4-d1094855 [artists=KADOWAKI MIYUNA; date=2026-12-01; source=広島SECOND CRUTCH（国内広域確認）; model_source=広島SECOND CRUTCH]: 過去の公演日（2026-12-01）; candidate-2026-11-29-b032c772-19e63572 [artists=ニジゲンフリークス; date=2026-11-29; source=松山SALONKITTY（国内広域確認）; model_source=松山サロンキティ]: 過去の公演日（2026-11-29）; watson-2026-12-04-b032c772-a00d7070 [artists=Watson; date=2026-12-04; source=松山SALONKITTY（国内広域確認）; model_source=松山サロンキティ]: 過去の公演日（2026-12-04）; candidate-2026-12-04-b032c772-d6958b93 [artists=富江ルリ / 或いは。 / vivi / Anamnesis(fr.Aporath); date=2026-12-04; source=松山SALONKITTY（国内広域確認）; model_source=松山サロンキティ]: 過去の公演日（2026-12-04）; anthem-2026-09-05-dfbab8bf-b3edddbc [artists=ANTHEM; date=2026-09-05; source=ANTHEM official; model_source=ANTHEM official]: 過去の公演日（2026-09-05）; anthem-2026-08-29-dfbab8bf-f5eded18 [artists=ANTHEM; date=2026-08-29; source=ANTHEM official; model_source=ANTHEM official]: 過去の公演日（2026-08-29）; loudness-2025-12-23-49a6e9de-3965c8f6 [artists=LOUDNESS; date=2025-12-23; source=LOUDNESS official live; model_source=LOUDNESS official live]: 過去の公演日（2025-12-23）; loudness-2025-12-24-49a6e9de-f871e1ee [artists=LOUDNESS; date=2025-12-24; source=LOUDNESS official live; model_source=LOUDNESS official live]: 過去の公演日（2025-12-24）; loudness-2025-12-28-49a6e9de-e1bfe334 [artists=LOUDNESS; date=2025-12-28; source=LOUDNESS official live; model_source=LOUDNESS official live]: 過去の公演日（2025-12-28）; candidate-2026-12-25-fabeaa0a-8b61e2d8 [artists=陰陽座; date=2026-12-25; source=陰陽座 official live; model_source=陰陽座 official live]: 過去の公演日（2026-12-25）; bloodaxe-2027-02-21-e3eccf00-77813213 [artists=BLOODAXE; date=2027-02-21; source=eplus 大阪府 メタル・ハードコア; model_source=eplus]: 根拠ページがスポーツ・芸能イベントを示し、音楽公演の根拠がない; psysex-2026-12-26-1c46b308-0f58d6b7 [artists=PsysEx / Hideo Nakasako / Buncho kafuka / haruho Metome / Ikeguchi Takayoshi / Mou risa; date=2026-12-26; source=SOCORE FACTORY; model_source=SOCORE FACTORY]: 過去の公演日（2026-12-26）; u-key-2026-12-27-f8ee42a0-8c14c69e [artists=U-Key / Mighty Wavers / Erika Crymson / Yugo Taguchi / Jody Bigfoot / Sister Sheez / BunBun the MC / ぽーぺにゃんず Ho / Tel改めt; date=2026-12-27; source=SOCORE FACTORY; model_source=SOCORE FACTORY]: 過去の公演日（2026-12-27）; tx2-2027-04-14-f24d7e93-24984af7 [artists=TX2; date=2027-04-14; source=Club Citta NEWS; model_source=Club Citta NEWS]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; tx2-2027-04-15-f24d7e93-4c2f49e1 [artists=TX2; date=2027-04-15; source=Club Citta NEWS; model_source=Club Citta NEWS]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない

## Open-weight candidate generator — 候補と確認先

### 人間確認待ち（/admin/candidates）

- w-o-d-2027-06-20-26893fdd-617b838c
  - w.o.d.
  - 2027-06-20 / 青森県 / リンクモア平安閣市民ホール(青森市民ホール)
  - low / GIP schedule（国内広域確認）
  - https://www.gip-web.co.jp/schedule/
  - 確認メモ: Codex確認要（Open-weight QA）: 出典にイベントの詳細情報が不足している。公式ページで確認してください。 Open-weight生成メモ（未検証）: イベント詳細未確認。
- souljapan-2027-01-02-a020fe20-b12d08a1
  - SOULJAPAN / View From The Soyuz / C-GATE / GUNGIRE / THE LA...
  - 2027-01-02 / 東京都 / SHINJUKU ANTIKNOCK
  - medium / SHINJUKU ANTIKNOCK
  - https://www.antiknock.net/schedule/20270102/
  - 確認メモ: Open-weight QA（qwen3:8b）で根拠と対象範囲を確認。通常の候補レビューを行ってください。 日本男児 vol.68 に含まれるアーティストが含まれるが、金属/重音の範囲確認が必要
## Codex review requested

独立Open-weight QAが情報の不一致や対象範囲の不確実さを検出しました。Codexが該当候補の根拠ページを確認し、修正・対象外・候補維持をPRで判断してください。このラベルはレビュー待ちの目印です。

## Human review

### 人間が確認する内容

- review_needed の候補: Ubuntuの /admin/candidates?queue=new&status=review_needed で採用・修正・対象外を判断してください。確認結果はこのPRへ自動保存されます。
- 自動採用提案: Open-weight outputの採用件数と src/data/events.ts の差分を確認してください。根拠不足や誤りがあれば、PR上で修正してからマージしてください。
- マージ後に公開サイトへ反映されます。

## Validation

- npm run data:validate
- npm run copy:check
- npm run build

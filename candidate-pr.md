## What

Ubuntuのopen-weightモデルが定期収集した候補と、自動採用条件を満たした公開イベントの提案です。公開サイトへの反映はこのPRを人間がマージした後です。

## Open-weight candidate generator

# 候補自動生成レポート (2027-01-01)

候補データと公開イベントデータへの変更を含む提案です。公開サイトへの反映は人間がPRをマージした後です。

- 対象ソース数: 77
- 取得リンク数: 415
- モデルから受け取った候補数: 51
- 必須情報不足で除外した件数: 0
- 既知の重複で除外した件数: 25
- 既存候補と一致して再検出: 5
- 公開済みイベントと一致して再検出: 20
- 同一実行内の重複: 0
- 日付・出典・対象範囲などで除外した件数: 25
- 独立レビューに渡した件数: 1
- 独立レビューで除外した件数: 0
- 要約対象ページ数: 40
- 要約ページ取得失敗数: 0
- リンク候補ゼロのソース数: 6
- リンク収集失敗ソース数: 4
- プロンプトモード: compact
- 候補生成モデル: metals-review:8b
- 独立QAモデル: qwen3:8b
- QA対象候補数: 1
- QA入力概算: 約1,300 tokens
- QA結果: supported 0 / Codex確認 1 / reject 0
- モデル入力バッチ数: 34
- バッチ実行・完了数: 34 / 34
- 失敗バッチ: なし
- バッチごとのページ数: 1回目 1ページ / 2回目 1ページ / 3回目 2ページ / 4回目 1ページ / 5回目 1ページ / 6回目 2ページ / 7回目 2ページ / 8回目 2ページ / 9回目 2ページ / 10回目 1ページ / 11回目 2ページ / 12回目 1ページ / 13回目 1ページ / 14回目 1ページ / 15回目 1ページ / 16回目 1ページ / 17回目 1ページ / 18回目 1ページ / 19回目 1ページ / 20回目 1ページ / 21回目 1ページ / 22回目 1ページ / 23回目 1ページ / 24回目 1ページ / 25回目 1ページ / 26回目 1ページ / 27回目 1ページ / 28回目 1ページ / 29回目 1ページ / 30回目 1ページ / 31回目 1ページ / 32回目 1ページ / 33回目 1ページ / 34回目 1ページ
- 1バッチ最大プロンプト概算: 4,000 tokens（予算 4,000）
- プロンプト合計概算: 526,927 chars / 約131,732 tokens
- 追加候補数: 1
- 自動採用（既知の国内アーティスト・一次ソースで4項目確認）: 0
- 人間確認待ち: 1
- 登録済み対象: アーティスト 322 / 会場 283 / チケットサイト 25
- 国内公式アーティスト日程枠: 4ページ / 選定 4ページ
- 登録済み対象ページ枠: 8ページ / 選定 8ページ
- 確認待ち国内候補アーティスト枠: 8ページ / 選定 1ページ
- 来日告知優先枠: 最大 4ページ / 選定 4ページ
- 重複/不正で除外: 50

## 既知重複の例（最大12件）

- candidate-2027-02-10-f9896304-8090d79c [artists=点染テンセイ少女。; date=2027-02-10; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]
- gastunk-2027-03-07-6b7b352e-9547b9a7 [artists=GASTUNK / DOOM; date=2027-03-07; source=ROCKATERIA 2027.03（国内広域確認）; model_source=ROCKATERIA]
- earthshaker-2027-01-09-044fcba7-e34f950b [artists=EARTHSHAKER; date=2027-01-09; source=eplus metal / hardcore（国内広域確認）; model_source=イープラス]
- alhambra-2027-03-28-c35b7de4-dda8760d [artists=ALHAMBRA; date=2027-03-28; source=eplus metal / hardcore page 3（国内広域確認）; model_source=eplus]
- satan-2027-01-22-b94b2c25-a83e8207 [artists=SATAN; date=2027-01-22; source=CHROSH Bookings official ticket shop（国内広域確認）; model_source=CHROSH Bookings official ticket shop（国内広域確認）]
- dir-en-grey-2027-06-25-26893fdd-5fe544f2 [artists=DIR EN GREY; date=2027-06-25; source=GIP schedule（国内広域確認）; model_source=GIP]
- w-o-d-2027-06-20-26893fdd-7c70ed45 [artists=w.o.d.; date=2027-06-20; source=GIP schedule（国内広域確認）; model_source=GIP]
- hagane-2027-01-10-7c594755-e5fdf45c [artists=HAGANE; date=2027-01-10; source=HAGANE official schedule; model_source=HAGANE official schedule]
- saiseiga-2027-01-11-13694d7d-d4746adc [artists=SAISEIGA / HELL FREEZES OVER / 兀突骨 / MELT4; date=2027-01-11; source=SAISEIGA official live; model_source=SAISEIGA official live]
- saiseiga-2027-01-16-13694d7d-fc759587 [artists=SAISEIGA / DOLL PARTS; date=2027-01-16; source=SAISEIGA official live; model_source=SAISEIGA official live]
- saiseiga-2027-01-24-13694d7d-891d941c [artists=SAISEIGA / FATHOMLESS SKYWALKER / LOILO / NABLA9; date=2027-01-24; source=SAISEIGA official live; model_source=SAISEIGA official live]
- saiseiga-2027-02-07-13694d7d-7875d67f [artists=SAISEIGA / Sheglapes / 兀突骨; date=2027-02-07; source=SAISEIGA official live; model_source=SAISEIGA official live]

発見用ソースは候補探索の入口です。公演情報が具体的でも範囲が曖昧な候補は低確信度・要確認として表示します。

## 来日公演告知の優先選定

- 2027/ 4/8(木) 抽選 HAREM SCAREM JAPAN TOUR 2027 CLUB CITTA’（神奈川県） 開演：19:00～（開場：18:00～） 受付前 — https://eplus.jp/sf/detail/1012130001-P0030004P021001
- 2027/ 4/9(金) 抽選 HAREM SCAREM JAPAN TOUR 2027 CLUB CITTA’（神奈川県） 開演：19:00～（開場：18:00～） 受付前 — https://eplus.jp/sf/detail/1012130001-P0030004P021002
- 2027/ 1/15(金) 先着 Archspire - Bring Back The Danger - Japan Tour 2027 今池 CLUB 3STAR(愛知県) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4592580001-P0030001P021001
- Ron Carter 来日公演決定！ — https://smash-jpn.com/new/detail/?id=7141&status=0

## Open-weight QA reviewer

- maroon-5-2027-01-30-a887afa7-01f7e114 — codex_review: ジャンル未確認

## ソース別結果

| ソース | リンク | 要約成功 | 要約失敗 | 未選定 | 候補 | 状態 |
|---|---:|---:|---:|---:|---:|---|
| Creativeman | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| Creativeman artists | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| UDO | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SMASH | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| Evoken / EVP | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| eplus metal / hardcore（国内広域確認） | 8 | 3 | 0 | 5 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 2（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| eplus metal / hardcore page 3（国内広域確認） | 8 | 3 | 0 | 5 | 0 | 取得後、候補なし |
| amass live news | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| チケットぴあ メタル | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ローソンチケット メタル | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| 楽天チケット メタル | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| TicketDive metal | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| LivePocket メタル | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SWD Japan | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Ward Records | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| CHROSH Bookings official tour dates（国内広域確認） | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| CHROSH Bookings official ticket shop（国内広域確認） | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| 東京音協 | 3 | 0 | 0 | 3 | 0 | 要約ページ未選定 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 8 | 4 | 0 | 3 | 1 | 取得・判定 |
| 人間椅子 official schedule | 2 | 1 | 0 | 1 | 0 | 取得後、候補なし |
| SAISEIGA official live | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| 兀突骨 eplus | 7 | 0 | 0 | 7 | 0 | 要約ページ未選定 |
| SEX MACHINEGUNS official | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| アイリフドーパ eplus | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| 打首獄門同好会 official schedule | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| 筋肉少女帯 official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| GALNERYUS official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| BABYMETAL official tour | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| ANTHEM official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| LOUDNESS official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| LOVEBITES official tour dates | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| 陰陽座 official live | 3 | 0 | 0 | 3 | 0 | 要約ページ未選定 |
| RYUJIN / GYZE official | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| Aldious official live | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Phantom Excaliver official | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| NEMOPHILA official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| HANABIE. official live | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| AINSEL official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| BRIDEAR official live | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| DIR EN GREY official schedule | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| HAGANE official schedule | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| DEXCORE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ASTERISM official news / live | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| HIKAGE official | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Creativeman Productions | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| UDO Artists | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| Club Citta NEWS | 24 | 1 | 0 | 23 | 0 | 取得後、候補なし |
| SHINJUKU ANTIKNOCK | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| Zirco Tokyo | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| 大塚Deepa | 3 | 0 | 0 | 3 | 0 | 要約ページ未選定 |
| eplus 東京都 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| GREENS schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| eplus 大阪府 メタル・ハードコア | 10 | 1 | 0 | 9 | 0 | 取得後、候補なし |
| eplus 京都府 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| eplus 兵庫県 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| SOCORE FACTORY | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| 心斎橋CLAPPER | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| BIGCAT | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| SUNDAY FOLK PROMOTION（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| eplus 愛知県 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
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
| ROCKATERIA 2027.01（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.02（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.03（国内広域確認） | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.04（国内広域確認） | 1 | 1 | 0 | 0 | 0 | 取得後、候補なし |

## 登録済みアーティスト・会場・チケットサイトの巡回

国内監視バンドの公式日程、公開済み公演の対象、開催前の国内確認待ち候補アーティストを別々の優先枠で巡回します。各枠は8時間ごとに開始位置をローテーションし、1ソース1ページずつ選びます。全対象URLを毎回取得する方式ではなく、監視先を順番に巡回します。新しい監視先の開拓はCodexが担当します。

### 今回、国内監視アーティストの公式日程からモデル入力したページ

- HAGANE official schedule: 2027.01.10 ONEMAN ＜ライブツアー＞1月10日(日)熊本 B.9 V2 _HAGANE Full Album Release Tour「Through the Night」※9/4更新 — https://www.hagane-official.com/contents/1105509
- 人間椅子 official schedule: 人間椅子 official schedule official schedule — https://ningen-isu.com/live_information/schedule/list/
- SAISEIGA official live: SAISEIGA official live official schedule — https://www.saiseiga.com/live/
- SEX MACHINEGUNS official: 27/02/13 HEAVY METAL COMMANDER 2027 SEX MACHINEGUNS LIVE IN E.L.L. — http://sexmachineguns.smg-fire.com/?p=4135

### 今回、登録済み対象の優先枠でモデル入力したページ

- UDO Artists: SEAL — https://www.udo.jp/shows/Seal27
- Club Citta NEWS: 2026.12.22 公演情報 3/27【SPYAIR JAPAN TOUR 2026-2027 - EP.02 -】公演決定！ — https://clubcitta.co.jp/information/467
- eplus 東京都 メタル・ハードコア: 2027/ 1/13(水) 先着 EUROPE THE FINAL COUNTDOWN 40TH ANNIVERSARY TOUR NHKホール(東京都) 開演：19:00～（開場：18:00～）… — https://eplus.jp/sf/detail/0108070001-P0030021P021001
- eplus 大阪府 メタル・ハードコア: ライブ・コンサート — https://eplus.jp/sf/live
- eplus 京都府 メタル・ハードコア: 2027/ 2/22(月) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 KYOTO MUSE(京都府) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4643200001-P0030001P021001
- eplus 兵庫県 メタル・ハードコア: 2027/ 1/23(土) 先着 THE NUMBER ZERO3連続シングルリリースレコ発ツアーGIVE ME A WORD TOUR KINGSX(兵庫県) 開演：17:30～（開場：17:00… — https://eplus.jp/sf/detail/4628290001-P0030001P021001
- SOCORE FACTORY: STOCKROOM 1st Act: ■LIVE PsysEx Hideo Nakasako Buncho kafuka ■DJ haruho Metome ■VJ Ikeguchi Takayos… — https://socorefactory.com/schedule/2026/12/26/stockroom-1st/
- 心斎橋CLAPPER: https://ticketdive.com/event/zenryoku_osaka?td_inapp_from=x.1798682804 — https://ticketdive.com/event/zenryoku_osaka?td_inapp_from=x.1798682804

| ソース | 登録済み対象リンク | 優先枠 | 通常枠 | 未選定理由 |
|---|---:|---|---|---|
| Creativeman | 2 | なし | なし | 全体ページ上限: 2 |
| Creativeman artists | 2 | なし | なし | 全体ページ上限: 2 |
| UDO | 3 | なし | なし | 全体ページ上限: 3 |
| SMASH | 2 | なし | なし | 全体ページ上限: 2 |
| eplus metal / hardcore（国内広域確認） | 8 | なし | 2027/ 1/13(水) 2027/ 1/14(木) 先着 【2日通し券】Archspire - Bring Back The Danger - Japan Tour 2027 SPACE ODD… — https://eplus.jp/sf/detail/4592600001-P0030001P021001<br>2027/ 1/9(土) 先着 Graupel 神戸 太陽と虎（兵庫県） 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4571850001-P0030002P021001 | ソース別ページ上限: 5 |
| eplus metal / hardcore page 3（国内広域確認） | 8 | なし | なし | 全体ページ上限: 5 |
| チケットぴあ メタル | 1 | なし | なし | 全体ページ上限: 1 |
| TicketDive metal | 5 | なし | なし | 全体ページ上限: 5 |
| LivePocket メタル | 5 | なし | なし | 全体ページ上限: 5 |
| CHROSH Bookings official tour dates（国内広域確認） | 6 | なし | なし | 全体ページ上限: 6 |
| 東京音協 | 3 | なし | なし | 全体ページ上限: 3 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 6 | なし | Maroon 5 Maroon 5 Asia 2027 詳細を見る — https://www.livenationhip.co.jp/all-events/maroon-5-tickets-ae618<br>KATSEYE THE WILDWORLD TOUR 詳細を見る — https://www.livenationhip.co.jp/all-events/katseye-tickets-ae1609340<br>Bruno Mars The Romantic Tour in Japan 詳細を見る — https://www.livenationhip.co.jp/all-events/bruno-mars-tickets-ae147754 | 全体ページ上限: 3 |
| 人間椅子 official schedule | 1 | なし | なし | なし |
| SAISEIGA official live | 2 | なし | なし | なし |
| SEX MACHINEGUNS official | 6 | なし | なし | 全体ページ上限: 5 |
| 筋肉少女帯 official | 2 | なし | なし | 全体ページ上限: 2 |
| GALNERYUS official live | 2 | なし | なし | 全体ページ上限: 2 |
| ANTHEM official | 2 | なし | なし | 全体ページ上限: 2 |
| LOUDNESS official live | 2 | なし | なし | 全体ページ上限: 2 |
| LOVEBITES official tour dates | 1 | なし | なし | 全体ページ上限: 1 |
| 陰陽座 official live | 1 | なし | なし | 全体ページ上限: 1 |
| RYUJIN / GYZE official | 2 | なし | なし | 全体ページ上限: 2 |
| Aldious official live | 4 | なし | なし | 全体ページ上限: 4 |
| NEMOPHILA official live | 5 | なし | なし | 全体ページ上限: 5 |
| HANABIE. official live | 1 | なし | なし | 全体ページ上限: 1 |
| AINSEL official live | 3 | なし | なし | 全体ページ上限: 3 |
| HAGANE official schedule | 6 | なし | なし | 全体ページ上限: 5 |
| Creativeman Productions | 6 | なし | なし | 全体ページ上限: 6 |
| UDO Artists | 4 | SEAL — https://www.udo.jp/shows/Seal27 | なし | 全体ページ上限: 3 |
| Club Citta NEWS | 15 | 2026.12.22 公演情報 3/27【SPYAIR JAPAN TOUR 2026-2027 - EP.02 -】公演決定！ — https://clubcitta.co.jp/information/467 | なし | スコア対象外: 2 / 全体ページ上限: 12 |
| SHINJUKU ANTIKNOCK | 1 | なし | なし | スコア対象外: 1 |
| eplus 東京都 メタル・ハードコア | 5 | 2027/ 1/13(水) 先着 EUROPE THE FINAL COUNTDOWN 40TH ANNIVERSARY TOUR NHKホール(東京都) 開演：19:00～（開場：18:00～）… — https://eplus.jp/sf/detail/0108070001-P0030021P021001 | なし | 全体ページ上限: 4 |
| eplus 大阪府 メタル・ハードコア | 1 | ライブ・コンサート — https://eplus.jp/sf/live | なし | なし |
| eplus 京都府 メタル・ハードコア | 6 | 2027/ 2/22(月) 先着 BLOODAXE TOUR COUNTERPARTS JAPAN TOUR 2027 KYOTO MUSE(京都府) 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4643200001-P0030001P021001 | なし | 全体ページ上限: 5 |
| eplus 兵庫県 メタル・ハードコア | 6 | 2027/ 1/23(土) 先着 THE NUMBER ZERO3連続シングルリリースレコ発ツアーGIVE ME A WORD TOUR KINGSX(兵庫県) 開演：17:30～（開場：17:00… — https://eplus.jp/sf/detail/4628290001-P0030001P021001 | なし | 全体ページ上限: 5 |
| SOCORE FACTORY | 4 | STOCKROOM 1st Act: ■LIVE PsysEx Hideo Nakasako Buncho kafuka ■DJ haruho Metome ■VJ Ikeguchi Takayos… — https://socorefactory.com/schedule/2026/12/26/stockroom-1st/ | なし | 全体ページ上限: 3 |
| 心斎橋CLAPPER | 1 | https://ticketdive.com/event/zenryoku_osaka?td_inapp_from=x.1798682804 — https://ticketdive.com/event/zenryoku_osaka?td_inapp_from=x.1798682804 | なし | なし |
| BIGCAT | 4 | なし | なし | 全体ページ上限: 4 |
| eplus 愛知県 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 5 |
| 仙台MACANA（国内広域確認） | 2 | なし | なし | なし |
| ROCKATERIA Sendai（国内広域確認） | 5 | なし | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.01（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.02（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.03（国内広域確認） | 4 | なし | なし | 全体ページ上限: 3 |
| ROCKATERIA 2027.04（国内広域確認） | 1 | なし | なし | なし |

### 今回、確認待ち国内候補アーティストの優先枠でモデル入力したページ

- SAISEIGA official live: Live footages from the past — https://www.saiseiga.com/live/live-footages-from-the-past/

## 地方ソースのページ選定

地方ソースは未来90日以内の月別予定、次に開催予定一覧、次に個別公演ページを各ソース1ページまで先行選定します。残りは通常スコア順です。

| ソース | 地方優先枠で選定 | 通常スコアで選定 | 未選定理由 |
|---|---|---|---|
| eplus metal / hardcore（国内広域確認） | 2027/ 1/9(土) 先着 EARTHSHAKER 浅草花劇場（東京都） 開演：16:30～（開場：15:30～） 予定枚数終了 — https://eplus.jp/sf/detail/0007500001-P0030092P021001 | 2027/ 1/13(水) 2027/ 1/14(木) 先着 【2日通し券】Archspire - Bring Back The Danger - Japan Tour 2027 SPACE ODD… — https://eplus.jp/sf/detail/4592600001-P0030001P021001<br>2027/ 1/9(土) 先着 Graupel 神戸 太陽と虎（兵庫県） 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4571850001-P0030002P021001 | ソース別ページ上限: 5 |
| eplus metal / hardcore page 2（国内広域確認） | なし | なし | なし |
| eplus metal / hardcore page 3（国内広域確認） | 2027/ 3/28(日) 先着 ALHAMBRA LIVE 2027 「INFINITE DIMENSION 」 心斎橋soma（大阪府） 開演：17:00～（開場：16:30～） 受付中 — https://eplus.jp/sf/detail/4635680001-P0030001P021001 | なし | 全体ページ上限: 5 |
| CHROSH Bookings official tour dates（国内広域確認） | なし | なし | 全体ページ上限: 8 |
| CHROSH Bookings official ticket shop（国内広域確認） | SATAN来日公演2日通し券 ¥15,000 SOLD OUT *This item is 2-days ticket for SATAN show in Japan. ★送料無料対象商品★ こちら… — https://chrosh.theshop.jp/items/133737080 | なし | 全体ページ上限: 4 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | Live Nation H.I.P. 会員 — https://fan.pia.jp/lnhip/ | Maroon 5 Maroon 5 Asia 2027 詳細を見る — https://www.livenationhip.co.jp/all-events/maroon-5-tickets-ae618<br>KATSEYE THE WILDWORLD TOUR 詳細を見る — https://www.livenationhip.co.jp/all-events/katseye-tickets-ae1609340<br>Bruno Mars The Romantic Tour in Japan 詳細を見る — https://www.livenationhip.co.jp/all-events/bruno-mars-tickets-ae147754 | 全体ページ上限: 3 |
| GREENS schedule（国内広域確認） | MEMBERS — https://www.greens-corp.co.jp/schedule/cal/ | なし | 全体ページ上限: 6 |
| SUNDAY FOLK PROMOTION（国内広域確認） | �g�c��Y�b2027�N�S���c�A�[�J�Ì��� �g&#12133;��Y �X�y�V����LIVE ���C�ł� 4Nights 2027 — http://www.sundayfolk.com/liveinfo/52ltthe/ | なし | 全体ページ上限: 7 |
| CLUB 3STAR IMAIKE（国内広域確認） | なし | なし | なし |
| Mount Alive schedule（国内広域確認） | NEXT > — https://www.mountalive.com/schedule/index.php?y=2027&m=2 | なし | 全体ページ上限: 6 |
| GIP schedule（国内広域確認） | 公演スケジュール — https://www.gip-web.co.jp/schedule/ | なし | 全体ページ上限: 7 |
| YUMEBANCHI（国内広域確認） | なし | なし | なし |
| BEA schedule（国内広域確認） | 公演日カレンダー — https://www.bea-net.com/nittei.html | なし | 全体ページ上限: 7 |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | DETAIL — https://klubcounteraction.com/schedule/ | なし | 全体ページ上限: 1 |
| LIVEHOUSE Queblick（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| 仙台MACANA（国内広域確認） | LIVE SCHEDULE — https://macana.net/schedule/ | なし | 全体ページ上限: 3 |
| ROCKATERIA Sendai（国内広域確認） | LIVE SCHEDULE — https://rockateria.net/schedule/ | なし | 全体ページ上限: 5 |
| 広島SECOND CRUTCH（国内広域確認） | 2027/01 — https://www.secondcrutch.com/events/date/2027/01 | なし | 全体ページ上限: 5 |
| 松山SALONKITTY（国内広域確認） | LIVE SCHEDULE — https://salonkitty.co.jp/schedule/ | なし | 全体ページ上限: 5 |
| 鹿児島SR HALL（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| ROCKATERIA 2027.01（国内広域確認） | ROCKATERIA 2027.01 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=01 | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.02（国内広域確認） | ROCKATERIA 2027.02 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=02 | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.03（国内広域確認） | ROCKATERIA 2027.03 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=03 | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.04（国内広域確認） | ROCKATERIA 2027.04 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=04 | なし | なし |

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
  見出し: ライブスケジュール SCHEDULE / 仙台アイドル新年会 in MCN!! / BIRTH IN BLUE TOUR 2027 / AMABAN CIRCUIT FESTIVAL vol.4 / 〜ステギャンの ドーンといってみようツアー〜 REVENGE 宮城編 / 新春音酔 vol.02
  抽出本文（モデル入力）: SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年5月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 2026年5月 2026年4月 2026年3月 2026年2月 2026年1月 2025年12月 2025年11月 2025年10 SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年5月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年5月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 2026年5月 2026年4月 2026年3月 2026年2月 2026年1月 2025年12月 2025年11月 2025年10月 2025年9月 2025年8月 2025年7月 2025年6月 2025年5月 2025年4月 2025年3 新年会 in MCN!! ACT POEM / (仮)期間限定 / chairmans / にゃあめろ / ずんだ茜 めんこいな東北 / マジカルバルルーンYes / Tan.San.Sui. / さくらんぼんBom / ∞Knot / ドリームフェアリー(1部) / MPF☆B / けっぱって東北 イベント詳細 1/9 Sat BIRTH IN BLUE TOUR 2027 ACT Daoko イベント詳細 1/10 Sun AMABAN CIRCUIT FESTIVAL vol.4 ACT サラジレ / ナナショックリリー / ensemble of euphoria / ディサイド/ 杜の音 / Revelation / Bright Speakers！ イベント詳細 1/11 Mon 〜ステギャンの ド

### 広島SECOND CRUTCH（国内広域確認）

- リンク収集: 6件
- ページ要約: 1件成功 / 0件失敗
- 公演候補: 0件

#### ページごとの状態

- INFORMATION — 未選定: 全体ページ上限
  https://www.secondcrutch.com/information
- RENTAL — 未選定: 全体ページ上限
  https://www.secondcrutch.com/rental
- 2027/01 — 取得成功・モデル入力済み（地方優先枠）
  https://www.secondcrutch.com/events/date/2027/01
- 2027/02 — 未選定: 全体ページ上限
  https://www.secondcrutch.com/events/date/2027/02
- 2027/03 — 未選定: 全体ページ上限
  https://www.secondcrutch.com/events/date/2027/03
- 2027/04 — 未選定: 全体ページ上限
  https://www.secondcrutch.com/events/date/2027/04

#### モデル入力に含まれたページ根拠

- ページ: 2027/01
  URL: https://www.secondcrutch.com/events/date/2027/01
  HTML title: 1月 | 2027 | SECOND CRUTCH
  見出し: SCHEDULE / 2027/01
  抽出本文（モデル入力）: INFORMATION ACCESS EQUIPMENT RENTAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2027/01 SCHEDULE 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2027/01 2 Sat 【昼公演】KADOWAKI SS EQUIPMENT RENTAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2027/01 SCHEDULE 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2027/01 2 Sat 【昼公演】KADOWAKI MIYUNA regular L MENT RENTAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2027/01 SCHEDULE 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2027/01 2 Sat 【昼公演】KADOWAKI MIYUNA regular Live 2027 TAL FAQ TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2027/01 SCHEDULE 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2027/01 2 Sat 【昼公演】KADOWAKI MIYUNA regular Live 2027 「WATASH TEL: 082-249-7363 info＠ento-ebisu.com SCHEDULE 2027/01 SCHEDULE 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2027/01 2 Sat 【昼公演】KADOWAKI MIYUNA regular Live 2027 「WATASHI」〜未だ見ぬ私 -249-7363 info＠ento-ebisu.com SCHEDULE 2027/01 SCHEDULE 2027/01 2027/02 2027/03 2027/04 2027/05 2027/06 2027/01 2 Sat 【昼公演】KADOWAKI MIYUNA regular Live 2027 「WATASHI」〜未だ見ぬ私へ〜 門脇実優菜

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
  見出し: LIVE SCHEDULE / 2027年1月 のイベント / 開場18:00: “LOST GENERATION” SO-CHO PISTONS / BIG HAND FAMILY / MONGOLIAN BARBECU… / 開場17:30: “THE YELLOW MONKEY メカラウロコ 30th Anniversary Live Viewing” / 開場17:00: MAD MAGAZINE KNIGHT / 開場19:00: GLIM9『新春!!推しごとハジめだよ!全員集合2027』
  抽出本文（モデル入力）: 3 2024 2025 2026 2027 先月のスケジュール 本日 来月のスケジュール 日 日曜日 月 月曜日 火 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 27 2026/12/27 &#9679; (1件のイベント) 開場18:00: “LOST GENERATION” SO-CHO PISTONS / BIG HAND FAMILY / NERATION” SO-CHO PISTONS / BIG HAND FAMILY / MONGOLIAN BARBECUES / TOUGHMOUTH / ANACON 28 2026/12/28 &#9679; (1件のイベント) 開場17:30: “THE YELLOW MONKEY メカラウロコ 30th Anniversary Live View 28 &#9679; (1件のイベント) 開場17:30: “THE YELLOW MONKEY メカラウロコ 30th Anniversary Live Viewing” 29 2026/12/29 &#9679; (1件のイベント) 開場17:00: MAD MAGAZINE KNIGHT 30 2026/12/30 31 2026/12/31 1 20 Anniversary Live Viewing” 29 2026/12/29 &#9679; (1件のイベント) 開場17:00: MAD MAGAZINE KNIGHT 30 2026/12/30 31 2026/12/31 1 2027/1/1 2 2027/1/2 3 2027/1/3 4 2027/1/4 &#9679; (1件のイベント) 開場1 ve Viewing” 29 2026/12/29 &#9679; (1件のイベント) 開場17:00: MAD MAGAZINE KNIGHT 30 2026/12/30 31 2026/12/31 1 2027/1/1 2 2027/1/2 3 2027/1/3 4 2027/1/4 &#9679; (1件のイベント) 開場19:00: GLIM9『新春 9 2026/12/29 &#9679; (1件のイベント) 開場17:00: MAD MAGAZINE KNIGHT 30 2026/12/30 31 2026/12/31 1 2027/1/1 2 2027/1/2 3 2027/1/3 4 2027/1/4 &#9679; (1件のイベント) 開場19:00: GLIM9『新春!!推しごとハジめだよ!全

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

- 候補生成スキップ理由: candidate-2027-01-13-336a98e6-e2bcf6e7 [artists=マキナ; date=2027-01-13; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; broken-my-toybox-2027-01-16-336a98e6-0d8c40c5 [artists=Broken my toybox; date=2027-01-16; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; graupel-2027-01-17-336a98e6-fd6cda29 [artists=Graupel; date=2027-01-17; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; zeke-deux-2027-02-13-f9896304-cf819b52 [artists=Zeke Deux / ROSE KINGDOM / DUAL CREED / CHAOSS; date=2027-02-13; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; candidate-2027-02-14-f9896304-b8d720b6 [artists=ビレッジマンズストア; date=2027-02-14; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; hz-2027-02-19-f9896304-dd79f5fc [artists=零[Hz]; date=2027-02-19; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; nil-2027-02-20-f9896304-f236c140 [artists=nil / ザ・ビートモーターズ / a Long Call; date=2027-02-20; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; saki-2027-02-21-f9896304-5bc10c35 [artists=saki / kira: / 藺月みか / moco / sEina / 嘉澤涼平 / 和香 / ラッシー; date=2027-02-21; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; candidate-2027-02-23-f9896304-1477b965 [artists=蛾と蝶; date=2027-02-23; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-24-f9896304-11074d36 [artists=ルルノネ / ナキリ / ROSE KINGDOM / tHe遊ノ命; date=2027-02-24; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-25-f9896304-81def385 [artists=ルルノネ; date=2027-02-25; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-27-f9896304-c79d1aa8 [artists=遠藤理子; date=2027-02-27; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; candidate-2027-03-22-6b7b352e-162b9dcc [artists=アイリフドーパ; date=2027-03-22; source=ROCKATERIA 2027.03（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; spyair-2027-03-27-7fd69671-f76472b0 [artists=SPYAIR; date=2027-03-27; source=Club Citta NEWS; model_source=Club Citta NEWS]: 根拠ページに候補の日付が確認できない; candidate-2027-01-24-2daa350e-d650fb20 [artists=いつだって青い春。; date=2027-01-24; source=心斎橋CLAPPER; model_source=TicketDive]: 既知の対象アーティストも、ページ本文のメタル／ヘヴィ系根拠も確認できない; saiseiga-2026-11-08-78931e3b-83d03214 [artists=SAISEIGA; date=2026-11-08; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-11-08）; saiseiga-2026-10-31-78931e3b-64489eb5 [artists=SAISEIGA / ARESZ; date=2026-10-31; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-10-31）; saiseiga-2026-09-21-78931e3b-a3eee70a [artists=SAISEIGA / UNDYING WORDS; date=2026-09-21; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-09-21）; saiseiga-2026-09-06-78931e3b-51507c44 [artists=SAISEIGA / THUNDER SNAKE; date=2026-09-06; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-09-06）; saiseiga-2026-08-07-78931e3b-b1e32e86 [artists=SAISEIGA / Mana Diagram; date=2026-08-07; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-08-07）; saiseiga-2026-07-25-78931e3b-dbb6ef3a [artists=SAISEIGA; date=2026-07-25; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-07-25）; saiseiga-2026-07-18-78931e3b-270771df [artists=SAISEIGA; date=2026-07-18; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-07-18）; saiseiga-2026-06-21-78931e3b-7b691f95 [artists=SAISEIGA; date=2026-06-21; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-06-21）; saiseiga-2026-06-07-78931e3b-e42fba11 [artists=SAISEIGA; date=2026-06-07; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-06-07）; katseye-2027-01-27-0eaeca87-ddafa461 [artists=KATSEYE; date=2027-01-27; source=LIVE NATION H.I.P. tour schedule（国内広域確認）; model_source=LIVE NATION H.I.P. tour schedule（国内広域確認）]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない

## Open-weight candidate generator — 候補と確認先

### 人間確認待ち（/admin/candidates）

- maroon-5-2027-01-30-a887afa7-01f7e114
  - Maroon 5
  - 2027-01-30 / 東京都 / 東京ドーム
  - low / LIVE NATION H.I.P. tour schedule（国内広域確認）
  - https://www.livenationhip.co.jp/all-events/maroon-5-tickets-ae618
  - 確認メモ: Codex確認要（Open-weight QA）: 根拠ページから日本国内の開催地・都道府県を明確に判断できない / ジャンル未確認。公式ページで確認してください。 Open-weight生成メモ（未検証）: 海外アーティストの日本公演で、金属/重音楽の範囲に該当しない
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

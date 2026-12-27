## What

Ubuntuのopen-weightモデルが定期収集した候補と、自動採用条件を満たした公開イベントの提案です。公開サイトへの反映はこのPRを人間がマージした後です。

## Open-weight candidate generator

# 候補自動生成レポート (2026-12-25)

候補データと公開イベントデータへの変更を含む提案です。公開サイトへの反映は人間がPRをマージした後です。

- 対象ソース数: 77
- 取得リンク数: 380
- モデルから受け取った候補数: 73
- 必須情報不足で除外した件数: 0
- 既知の重複で除外した件数: 38
- 日付・出典・対象範囲などで除外した件数: 33
- 独立レビューに渡した件数: 2
- 独立レビューで除外した件数: 0
- 要約対象ページ数: 47
- 要約ページ取得失敗数: 1

## ページ取得失敗

- 筋肉少女帯 official: https://king-show.net/%E5%8F%97%E4%BB%98URL — HTTP 404 after 3 attempts
- リンク候補ゼロのソース数: 10
- リンク収集失敗ソース数: 4
- プロンプトモード: compact
- 候補生成モデル: metals-review:8b
- 独立QAモデル: qwen3:8b
- QA対象候補数: 2
- QA入力概算: 約1,217 tokens
- QA結果: supported 1 / Codex確認 1 / reject 0
- モデル入力バッチ数: 44
- バッチ実行・完了数: 44 / 44
- 失敗バッチ: なし
- バッチごとのページ数: 1回目 1ページ / 2回目 1ページ / 3回目 1ページ / 4回目 1ページ / 5回目 1ページ / 6回目 1ページ / 7回目 1ページ / 8回目 1ページ / 9回目 2ページ / 10回目 2ページ / 11回目 2ページ / 12回目 1ページ / 13回目 1ページ / 14回目 1ページ / 15回目 2ページ / 16回目 1ページ / 17回目 1ページ / 18回目 1ページ / 19回目 1ページ / 20回目 1ページ / 21回目 1ページ / 22回目 1ページ / 23回目 1ページ / 24回目 1ページ / 25回目 1ページ / 26回目 1ページ / 27回目 1ページ / 28回目 1ページ / 29回目 1ページ / 30回目 1ページ / 31回目 1ページ / 32回目 1ページ / 33回目 1ページ / 34回目 1ページ / 35回目 1ページ / 36回目 1ページ / 37回目 1ページ / 38回目 2ページ / 39回目 1ページ / 40回目 3ページ / 41回目 4ページ / 42回目 1ページ / 43回目 1ページ / 44回目 1ページ
- 1バッチ最大プロンプト概算: 4,000 tokens（予算 4,000）
- プロンプト合計概算: 664,031 chars / 約166,008 tokens
- 追加候補数: 2
- 自動採用（既知の国内アーティスト・一次ソースで4項目確認）: 1
- 人間確認待ち: 1
- 登録済み対象: アーティスト 164 / 会場 187 / チケットサイト 17
- 国内公式アーティスト日程枠: 4ページ / 選定 4ページ
- 登録済み対象ページ枠: 8ページ / 選定 8ページ
- 確認待ち国内候補アーティスト枠: 8ページ / 選定 8ページ
- 来日告知優先枠: 最大 4ページ / 選定 1ページ
- 重複/不正で除外: 71

## 既知重複の例（最大12件）

- graupel-2027-01-17-336a98e6-7c68ca51 [artists=Graupel; date=2027-01-17; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA 2027.01]
- show-ya-2026-12-26-4789bedc-f7b38d34 [artists=SHOW-YA; date=2026-12-26; source=eplus metal / hardcore（国内広域確認）; model_source=イープラス]
- earthists-2027-01-24-daa813a5-6ba10aac [artists=Earthists. / CRYSTAL LAKE / NOISEMAKER / ROTTENGRAFFTY; date=2027-01-24; source=eplus metal / hardcore page 2（国内広域確認）; model_source=eplus]
- disembodied-2027-03-18-a1d67123-97fcede2 [artists=DISEMBODIED / XIBALBA / PALM; date=2027-03-18; source=eplus metal / hardcore page 3（国内広域確認）; model_source=eplus]
- satan-2027-01-22-b94b2c25-a83e8207 [artists=SATAN; date=2027-01-22; source=CHROSH Bookings official ticket shop（国内広域確認）; model_source=CHROSH Bookings official ticket shop（国内広域確認）]
- mardelas-2027-03-20-20b384b4-da495292 [artists=Mardelas; date=2027-03-20; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]
- ainsel-2026-12-29-second-crutch-cave-be-reed-8e5699f2 [artists=AINSEL / build a bond / FUNNYAGE / コトリア / Ugly Guys / Dred Naught / No title / Okara* / BEE HiVE Ⅵ / 速度超過134km/h / P.O.I; date=2026-12-29; source=AINSEL official live; model_source=AINSEL official live]
- ainsel-2027-01-22-drop-25354b0e [artists=AINSEL / The Number Zero / ixSCREAM CORPSE / DIVIBE / ANYDOUBT; date=2027-01-22; source=AINSEL official live; model_source=AINSEL official live]
- ainsel-2027-01-23-kingsx-3bcd99b5 [artists=AINSEL / The Number Zero / Anny / AILLNESS / ノーサイド・アウトサイダー; date=2027-01-23; source=AINSEL official live; model_source=AINSEL official live]
- ainsel-2027-02-13-0b99e0f2-ff86e72c [artists=AINSEL / ミズニ ウキクサ / LETITOUT-lelia- / UN RêVE / パステライド / Gimmicry; date=2027-02-13; source=AINSEL official live; model_source=AINSEL official live]
- ainsel-2027-02-14-0b99e0f2-0960b02e [artists=AINSEL / ミズニ ウキクサ / LETITOUT-lelia- / SETARIA / Gimmicry; date=2027-02-14; source=AINSEL official live; model_source=AINSEL official live]
- ainsel-2027-02-19-0b99e0f2-2947e62a [artists=AINSEL / The Number Zero / MELT4 / GUNGIRE / MANATY; date=2027-02-19; source=AINSEL official live; model_source=AINSEL official live]

発見用ソースは候補探索の入口です。公演情報が具体的でも範囲が曖昧な候補は低確信度・要確認として表示します。

## 来日公演告知の優先選定

- 2026.12.06 公演情報 4/8,9【HAREM SCAREM】来日公演決定！ — https://clubcitta.co.jp/information/447

## Open-weight QA reviewer

- dir-en-grey-2027-06-20-26893fdd-7de70b47 — codex_review: 出典から開催地の都道府県が確認できない
- dir-en-grey-2027-06-25-26893fdd-5fe544f2 — supported: 都道府県・会場・日付が一致し、ジャンルがHeavy Metal

## ソース別結果

| ソース | リンク | 要約成功 | 要約失敗 | 未選定 | 候補 | 状態 |
|---|---:|---:|---:|---:|---:|---|
| Creativeman | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Creativeman artists | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SMASH | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Evoken / EVP | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| eplus metal / hardcore（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 2（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 3（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| amass live news | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| チケットぴあ メタル | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ローソンチケット メタル | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| 楽天チケット メタル | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| TicketDive metal | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| LivePocket メタル | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SWD Japan | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Ward Records | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| CHROSH Bookings official tour dates（国内広域確認） | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| CHROSH Bookings official ticket shop（国内広域確認） | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| 東京音協 | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| 人間椅子 official schedule | 2 | 1 | 0 | 1 | 0 | 取得後、候補なし |
| SAISEIGA official live | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| 兀突骨 eplus | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| SEX MACHINEGUNS official | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| アイリフドーパ eplus | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| 打首獄門同好会 official schedule | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| 筋肉少女帯 official | 8 | 0 | 1 | 7 | 0 | 要約ページ取得失敗 |
| GALNERYUS official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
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
| AINSEL official live | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| BRIDEAR official live | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| DIR EN GREY official schedule | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| HAGANE official schedule | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| DEXCORE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ASTERISM official news / live | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| HIKAGE official | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Creativeman Productions | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO Artists | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| Club Citta NEWS | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| SHINJUKU ANTIKNOCK | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| Zirco Tokyo | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| 大塚Deepa | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| eplus 東京都 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| GREENS schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| eplus 大阪府 メタル・ハードコア | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| eplus 京都府 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| eplus 兵庫県 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| SOCORE FACTORY | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| 心斎橋CLAPPER | 3 | 1 | 0 | 2 | 0 | 取得後、候補なし |
| BIGCAT | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| SUNDAY FOLK PROMOTION（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| eplus 愛知県 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| CLUB 3STAR IMAIKE（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| Mount Alive schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| GIP schedule（国内広域確認） | 8 | 1 | 0 | 7 | 2 | 取得・判定 |
| YUMEBANCHI（国内広域確認） | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| BEA schedule（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | 2 | 1 | 0 | 1 | 0 | 取得後、候補なし |
| LIVEHOUSE Queblick（国内広域確認） | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| 仙台MACANA（国内広域確認） | 5 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| ROCKATERIA Sendai（国内広域確認） | 6 | 2 | 0 | 4 | 0 | 取得後、候補なし |
| 広島SECOND CRUTCH（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| 松山SALONKITTY（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| 鹿児島SR HALL（国内広域確認） | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| ROCKATERIA 2026.12（国内広域確認） | 6 | 2 | 0 | 4 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.01（国内広域確認） | 6 | 2 | 0 | 4 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.02（国内広域確認） | 6 | 2 | 0 | 4 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.03（国内広域確認） | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |

## 登録済みアーティスト・会場・チケットサイトの巡回

国内監視バンドの公式日程、公開済み公演の対象、開催前の国内確認待ち候補アーティストを別々の優先枠で巡回します。各枠は8時間ごとに開始位置をローテーションし、1ソース1ページずつ選びます。全対象URLを毎回取得する方式ではなく、監視先を順番に巡回します。新しい監視先の開拓はCodexが担当します。

### 今回、国内監視アーティストの公式日程からモデル入力したページ

- AINSEL official live: AINSEL official live schedule — https://ainseljapan.ryzm.jp/live
- HAGANE official schedule: 2027.01.10 ONEMAN ＜ライブツアー＞1月10日(日)熊本 B.9 V2 _HAGANE Full Album Release Tour「Through the Night」※9/4更新 — https://www.hagane-official.com/contents/1105509
- 人間椅子 official schedule: 人間椅子 official schedule official schedule — https://ningen-isu.com/live_information/schedule/list/
- SAISEIGA official live: SAISEIGA official live official schedule — https://www.saiseiga.com/live/

### 今回、登録済み対象の優先枠でモデル入力したページ

- SOCORE FACTORY: STOCKROOM 1st Act: ■LIVE PsysEx Hideo Nakasako Buncho kafuka ■DJ haruho Metome ■VJ Ikeguchi Takayos… — https://socorefactory.com/schedule/2026/12/26/stockroom-1st/
- 心斎橋CLAPPER: TicketDive — https://t-dv.com/cryzxmas26
- BIGCAT: 2011年以前 — https://bigcat-live.com/schedule_archive/
- eplus 愛知県 メタル・ハードコア: 2027/ 1/15(金) 先着 Archspire - Bring Back The Danger - Japan Tour 2027 今池 CLUB 3STAR(愛知県) 開演：18:30～（開… — https://eplus.jp/sf/detail/4592580001-P0030001P021001
- ROCKATERIA Sendai（国内広域確認）: イベント詳細 — https://rockateria.net/2026/10/sezko-mukougawa-tour-2026/
- ROCKATERIA 2026.12（国内広域確認）: イベント詳細 — https://rockateria.net/2026/10/6197/
- ROCKATERIA 2027.01（国内広域確認）: イベント詳細 — https://rockateria.net/2026/10/6136/
- ROCKATERIA 2027.02（国内広域確認）: イベント詳細 — https://rockateria.net/2026/12/6361/

| ソース | 登録済み対象リンク | 優先枠 | 通常枠 | 未選定理由 |
|---|---:|---|---|---|
| UDO | 3 | なし | なし | 全体ページ上限: 3 |
| SMASH | 1 | なし | なし | 全体ページ上限: 1 |
| eplus metal / hardcore（国内広域確認） | 8 | なし | なし | 全体ページ上限: 7 |
| eplus metal / hardcore page 2（国内広域確認） | 8 | なし | なし | 全体ページ上限: 7 |
| eplus metal / hardcore page 3（国内広域確認） | 8 | なし | なし | 全体ページ上限: 7 |
| チケットぴあ メタル | 1 | なし | なし | 全体ページ上限: 1 |
| TicketDive metal | 5 | なし | なし | 全体ページ上限: 5 |
| LivePocket メタル | 5 | なし | なし | 全体ページ上限: 5 |
| CHROSH Bookings official tour dates（国内広域確認） | 2 | なし | なし | 全体ページ上限: 2 |
| 東京音協 | 1 | なし | なし | 全体ページ上限: 1 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 6 | なし | なし | 全体ページ上限: 6 |
| 人間椅子 official schedule | 1 | なし | なし | なし |
| SAISEIGA official live | 2 | なし | なし | なし |
| SEX MACHINEGUNS official | 6 | なし | なし | 全体ページ上限: 4 |
| 筋肉少女帯 official | 2 | なし | なし | 全体ページ上限: 1 |
| GALNERYUS official live | 2 | なし | なし | 全体ページ上限: 2 |
| ANTHEM official | 2 | なし | なし | 全体ページ上限: 2 |
| LOUDNESS official live | 2 | なし | なし | 全体ページ上限: 1 |
| LOVEBITES official tour dates | 1 | なし | なし | 全体ページ上限: 1 |
| 陰陽座 official live | 1 | なし | なし | 全体ページ上限: 1 |
| RYUJIN / GYZE official | 2 | なし | なし | 全体ページ上限: 2 |
| Aldious official live | 4 | なし | なし | 全体ページ上限: 4 |
| NEMOPHILA official live | 5 | なし | なし | 全体ページ上限: 5 |
| HANABIE. official live | 1 | なし | なし | なし |
| AINSEL official live | 3 | なし | なし | 全体ページ上限: 1 |
| HAGANE official schedule | 4 | なし | なし | 全体ページ上限: 3 |
| UDO Artists | 4 | なし | なし | 全体ページ上限: 4 |
| Club Citta NEWS | 7 | なし | なし | 全体ページ上限: 6 |
| SHINJUKU ANTIKNOCK | 2 | なし | なし | 全体ページ上限: 2 |
| eplus 東京都 メタル・ハードコア | 5 | なし | なし | 全体ページ上限: 5 |
| eplus 京都府 メタル・ハードコア | 2 | なし | なし | 全体ページ上限: 2 |
| eplus 兵庫県 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| SOCORE FACTORY | 4 | STOCKROOM 1st Act: ■LIVE PsysEx Hideo Nakasako Buncho kafuka ■DJ haruho Metome ■VJ Ikeguchi Takayos… — https://socorefactory.com/schedule/2026/12/26/stockroom-1st/ | なし | 全体ページ上限: 3 |
| 心斎橋CLAPPER | 2 | TicketDive — https://t-dv.com/cryzxmas26 | なし | 全体ページ上限: 1 |
| BIGCAT | 4 | 2011年以前 — https://bigcat-live.com/schedule_archive/ | なし | 全体ページ上限: 3 |
| eplus 愛知県 メタル・ハードコア | 6 | 2027/ 1/15(金) 先着 Archspire - Bring Back The Danger - Japan Tour 2027 今池 CLUB 3STAR(愛知県) 開演：18:30～（開… — https://eplus.jp/sf/detail/4592580001-P0030001P021001 | なし | 全体ページ上限: 5 |
| 仙台MACANA（国内広域確認） | 2 | なし | なし | なし |
| ROCKATERIA Sendai（国内広域確認） | 5 | イベント詳細 — https://rockateria.net/2026/10/sezko-mukougawa-tour-2026/ | なし | 全体ページ上限: 3 |
| ROCKATERIA 2026.12（国内広域確認） | 6 | イベント詳細 — https://rockateria.net/2026/10/6197/ | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.01（国内広域確認） | 6 | イベント詳細 — https://rockateria.net/2026/10/6136/ | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.02（国内広域確認） | 6 | イベント詳細 — https://rockateria.net/2026/12/6361/ | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.03（国内広域確認） | 3 | なし | なし | 全体ページ上限: 2 |

### 今回、確認待ち国内候補アーティストの優先枠でモデル入力したページ

- SAISEIGA official live: Live footages from the past — https://www.saiseiga.com/live/live-footages-from-the-past/
- 兀突骨 eplus: チケット予約・購入・販売のイープラス — https://eplus.jp/
- SEX MACHINEGUNS official: 2026年10月31日 27/02/13 HEAVY METAL COMMANDER 2027 SEX MACHINEGUNS LIVE IN E.L.L. — http://sexmachineguns.smg-fire.com/?p=4135
- アイリフドーパ eplus: ライブ・コンサート — https://eplus.jp/sf/live
- 筋肉少女帯 official: 受付URL — https://king-show.net/%E5%8F%97%E4%BB%98URL
- LOUDNESS official live: LIVE & EVENT — https://loudnessjp.com/liveevent/
- HANABIE. official live: HANABIE. official live official schedule — https://hanabie.jp/live/
- AINSEL official live: LIVE — https://ainseljapan.ryzm.jp/live?category_id=8437

## 地方ソースのページ選定

地方ソースは未来90日以内の月別予定、次に開催予定一覧、次に個別公演ページを各ソース1ページまで先行選定します。残りは通常スコア順です。

| ソース | 地方優先枠で選定 | 通常スコアで選定 | 未選定理由 |
|---|---|---|---|
| eplus metal / hardcore（国内広域確認） | 2026/ 12/26(土) 先着 SHOW-YA 100LIVE AGAIN 【VIPアップグレードチケット】 西永福JAM（東京都） 開演：17:00～（開場：16:15～） 予定枚数終了 — https://eplus.jp/sf/detail/4633380001-P0030001P021001 | なし | 全体ページ上限: 7 |
| eplus metal / hardcore page 2（国内広域確認） | 2027/ 1/24(日) 抽選 浜松音球祭2027 Live House浜松 窓枠（静岡県） 開演：16:00～（開場：15:00～） 受付中 — https://eplus.jp/sf/detail/4377750001-P0030002P021002 | なし | 全体ページ上限: 7 |
| eplus metal / hardcore page 3（国内広域確認） | 2027/ 3/18(木) 先着 【DISEMBODIED / XIBALBA / PALM JAPAN TOUR 2027】 -BLOODAXE TOUR- 新宿ANTIKNOCK（東京都） ST… — https://eplus.jp/sf/detail/4635700001-P0030001P021001 | なし | 全体ページ上限: 7 |
| CHROSH Bookings official tour dates（国内広域確認） | なし | なし | 全体ページ上限: 8 |
| CHROSH Bookings official ticket shop（国内広域確認） | SATAN来日公演2日通し券 ¥15,000 SOLD OUT *This item is 2-days ticket for SATAN show in Japan. ★送料無料対象商品★ こちら… — https://chrosh.theshop.jp/items/133737080 | なし | 全体ページ上限: 4 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | Live Nation H.I.P. 会員 — https://fan.pia.jp/lnhip/ | なし | 全体ページ上限: 6 |
| GREENS schedule（国内広域確認） | MEMBERS — https://www.greens-corp.co.jp/schedule/cal/ | なし | 全体ページ上限: 6 |
| SUNDAY FOLK PROMOTION（国内広域確認） | �{�{�_�� TOUR 2026�`2027 I AM HERO 2027/1/5(��)�E6(��)�＠�N���R����z�[�� (���{�K�C�V�z�[��) — https://www.sundayfolk.com/liveinfo/52qy5aa | なし | 全体ページ上限: 7 |
| CLUB 3STAR IMAIKE（国内広域確認） | なし | なし | なし |
| Mount Alive schedule（国内広域確認） | NEXT > — https://www.mountalive.com/schedule/index.php?y=2027&m=1 | なし | 全体ページ上限: 6 |
| GIP schedule（国内広域確認） | 公演スケジュール — https://www.gip-web.co.jp/schedule/ | なし | 全体ページ上限: 7 |
| YUMEBANCHI（国内広域確認） | なし | なし | なし |
| BEA schedule（国内広域確認） | 公演日カレンダー — https://www.bea-net.com/nittei.html | なし | 全体ページ上限: 7 |
| KLUB COUNTER ACTION Sapporo（国内広域確認） | DETAIL — https://klubcounteraction.com/schedule/ | なし | 全体ページ上限: 1 |
| LIVEHOUSE Queblick（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| 仙台MACANA（国内広域確認） | LIVE SCHEDULE — https://macana.net/schedule/ | なし | 全体ページ上限: 3 |
| ROCKATERIA Sendai（国内広域確認） | LIVE SCHEDULE — https://rockateria.net/schedule/ | なし | 全体ページ上限: 4 |
| 広島SECOND CRUTCH（国内広域確認） | 2026/12 — https://www.secondcrutch.com/events/date/2026/12 | なし | 全体ページ上限: 5 |
| 松山SALONKITTY（国内広域確認） | LIVE SCHEDULE — https://salonkitty.co.jp/schedule/ | なし | 全体ページ上限: 5 |
| 鹿児島SR HALL（国内広域確認） | なし | なし | 全体ページ上限: 6 |
| ROCKATERIA 2026.12（国内広域確認） | ROCKATERIA 2026.12 official monthly schedule — https://rockateria.net/schedule/?y=2026&month=12 | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.01（国内広域確認） | ROCKATERIA 2027.01 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=01 | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.02（国内広域確認） | ROCKATERIA 2027.02 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=02 | なし | 全体ページ上限: 4 |
| ROCKATERIA 2027.03（国内広域確認） | ROCKATERIA 2027.03 official monthly schedule — https://rockateria.net/schedule/?y=2027&month=03 | なし | 全体ページ上限: 3 |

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
  抽出本文（モデル入力）: SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 2026年5月 2026年4月 2026年3月 2026年2月 2026年1月 2025年12月 2025年11月 2025年10月 2025年9 SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 SCHEDULE - MACANA HOME LIVE SCHEDULE INFORMATION ACCESS お問合せフォーム 022-262-5454 ライブスケジュール SCHEDULE 2027年8月 2027年7月 2027年6月 2027年3月 2027年2月 2027年1月 2026年12月 2026年11月 2026年10月 2026年9月 2026年8月 2026年7月 2026年6月 2026年5月 2026年4月 2026年3月 2026年2月 2026年1月 2025年12月 2025年11月 2025年10月 2025年9月 2025年8月 2025年7月 2025年6月 2025年5月 2025年4月 2025年3 2022年2月 2022年1月 2021年12月 2012年7月 0年0月 2026. 12 12/3 Thu THANK YOU SOLD OUT!! HAWAIIAN6 presents SUNNY MAN vs RAIN MAN ACT HAWAIIAN6 / locofrank / GUMX イベント詳細 12/4 Fri yutori 2MAN TOUR 2026「対 vol.2」 振替公演 ACT yutori GUEST：プッシュプルポット イベント詳細 12/5 Sat LIVING FOUR KICKS 2026 &#8220;LOVING FOUR YOU TOUR” ACT THE COLLECTORS イベント詳細 12/6 Sun XANVALA TOUR 2026 &#8220;C 023年4月 2023年3月 2023年2月 2023年1月…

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

- 候補生成スキップ理由: sezko-2026-12-04-28c32191-652a4684 [artists=Sezko / SpecialThanks / MIGHTY HOPE / STATE OF LOVE AND TRUST; date=2026-12-04; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-04）; babykingdom-2026-12-05-28c32191-d44921ba [artists=BabyKingdom; date=2026-12-05; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-05）; candidate-2026-12-06-28c32191-6640ec3a [artists=ベロティカ / セクト / マーキュロ; date=2026-12-06; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-06）; candidate-2026-12-07-28c32191-76b44c5d [artists=メイメイ; date=2026-12-07; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-07）; candidate-2026-12-12-28c32191-22f95b6c [artists=クレイジーウォウウォ!!; date=2026-12-12; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-12）; demonstrations-lynch-gt-ba-dr-syuto-2026-12-13-28c32191-f4a3a8e6 [artists=有村竜太朗 ［DEMONSTRATIONs］ 悠介(lynch./健康)(Gt) / 鳥石遼太(Ba) / 高垣良介(Dr) / SYUTO; date=2026-12-13; source=ROCKATERIA 2026.12（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-13）; zeke-deux-2027-02-10-f9896304-1abb1dc8 [artists=Zeke Deux / ROSE KINGDOM / DUAL CREED / CHAOSS; date=2027-02-10; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-13-f9896304-afa1325f [artists=ビレッジマンズストア / プッシュプルポット; date=2027-02-13; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; hz-2027-02-19-f9896304-dd79f5fc [artists=零[Hz]; date=2027-02-19; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; nil-2027-02-20-f9896304-f236c140 [artists=nil / ザ・ビートモーターズ / a Long Call; date=2027-02-20; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; saki-2027-02-21-f9896304-5bc10c35 [artists=saki / kira: / 藺月みか / moco / sEina / 嘉澤涼平 / 和香 / ラッシー; date=2027-02-21; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; candidate-2027-02-23-f9896304-1477b965 [artists=蛾と蝶; date=2027-02-23; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-24-f9896304-11074d36 [artists=ルルノネ / ナキリ / ROSE KINGDOM / tHe遊ノ命; date=2027-02-24; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-25-f9896304-81def385 [artists=ルルノネ; date=2027-02-25; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; candidate-2027-02-27-f9896304-c79d1aa8 [artists=遠藤理子; date=2027-02-27; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; xanvala-2026-12-06-20b384b4-70a0be00 [artists=XANVALA; date=2026-12-06; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-06）; the-collectors-2026-12-05-20b384b4-04bfffb4 [artists=THE COLLECTORS; date=2026-12-05; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-05）; yutori-2026-12-04-20b384b4-38774c92 [artists=yutori; date=2026-12-04; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-04）; hawaiian6-2026-12-03-20b384b4-a5738aab [artists=HAWAIIAN6 / locofrank / GUMX; date=2026-12-03; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-03）; kadowaki-2027-01-01-4ed5b0d4-5bcf7547 [artists=KADOWAKI / MIYUNA; date=2027-01-01; source=広島SECOND CRUTCH（国内広域確認）; model_source=広島SECOND CRUTCH（国内広域確認）]: 根拠ページに候補の日付が確認できない; candidate-2026-12-04-b032c772-d6958b93 [artists=富江ルリ / 或いは。 / vivi / Anamnesis(fr.Aporath); date=2026-12-04; source=松山SALONKITTY（国内広域確認）; model_source=松山SALONKITTY（国内広域確認）]: 過去の公演日（2026-12-04）; cryz-2026-12-26-058b843b-44e9839a [artists=CRYZ; date=2026-12-26; source=心斎橋CLAPPER; model_source=心斎橋CLAPPER]: 既知の対象アーティストも、ページ本文のメタル／ヘヴィ系根拠も確認できない; sezko-2026-12-04-46767a68-aa53a866 [artists=Sezko / SpecialThanks / MIGHTY HOPE / STATE OF LOVE AND TRUST; date=2026-12-04; source=ROCKATERIA Sendai（国内広域確認）; model_source=ROCKATERIA]: 過去の公演日（2026-12-04）; dogadoga-2027-01-04-049c0790-9c0cb677 [artists=DOGADOGA; date=2027-01-04; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA 2027.01（国内広域確認）]: 根拠ページに候補の日付が確認できない; candidate-2027-02-07-c2460b97-95ac7900 [artists=点染テンセイ少女。; date=2027-02-07; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 根拠ページに候補の日付が確認できない; saiseiga-2026-10-31-78931e3b-515d0457 [artists=SAISEIGA / ARESZ / UNDYING WORDS / THUNDER SNAKE / Octaviagrace; date=2026-10-31; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-10-31）; saiseiga-2026-09-21-78931e3b-a3eee70a [artists=SAISEIGA / UNDYING WORDS; date=2026-09-21; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-09-21）; saiseiga-2026-09-06-78931e3b-51507c44 [artists=SAISEIGA / THUNDER SNAKE; date=2026-09-06; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-09-06）; saiseiga-2026-08-07-78931e3b-b1e32e86 [artists=SAISEIGA / Mana Diagram; date=2026-08-07; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-08-07）; saiseiga-2026-07-25-78931e3b-890f4482 [artists=SAISEIGA / Rock酒場dio; date=2026-07-25; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-07-25）; saiseiga-2026-07-18-78931e3b-21fb0b06 [artists=SAISEIGA / NABLA9; date=2026-07-18; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-07-18）; saiseiga-2026-06-21-78931e3b-7b691f95 [artists=SAISEIGA; date=2026-06-21; source=SAISEIGA official live; model_source=SAISEIGA official live]: 過去の公演日（2026-06-21）; loudness-2026-12-04-bb86c8a0-a9ad4b19 [artists=LOUDNESS; date=2026-12-04; source=LOUDNESS official live; model_source=LOUDNESS official live]: 過去の公演日（2026-12-04）

## Open-weight candidate generator — 候補と確認先

### 自動採用提案（公開サイトへの反映はPRマージ後）

- [自動採用提案] dir-en-grey-2027-06-25-26893fdd-5fe544f2
  - DIR EN GREY
  - 2027-06-25 / 宮城県 / 仙台銀行ホール イズミティ21 大ホール
  - 根拠: GIP schedule（国内広域確認） — https://www.gip-web.co.jp/schedule/

### 人間確認待ち（/admin/candidates）

- dir-en-grey-2027-06-20-26893fdd-7de70b47
  - DIR EN GREY
  - 2027-06-20 / 青森県 / リンクモア平安閣市民ホール(青森市民ホール)
  - low / GIP schedule（国内広域確認）
  - https://www.gip-web.co.jp/schedule/
  - 確認メモ: Codex確認要（Open-weight QA）: 根拠ページから日本国内の開催地・都道府県を明確に判断できない / 出典から開催地の都道府県が確認できない。公式ページで確認してください。 Open-weight生成メモ（未検証）: DIR EN GREY が出演するが、ジャンルが明示されていないため対象範囲要確認: 公式情報で重音系の活動が確認されるまで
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

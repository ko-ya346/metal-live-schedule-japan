## What

Ubuntuのopen-weightモデルが定期収集した候補と、自動採用条件を満たした公開イベントの提案です。公開サイトへの反映はこのPRを人間がマージした後です。

## Codex verification after human review (2026-12-29)

- Open-weight model output: SAISEIGA / MELT4 / Broken By The Scream / BRIDEAR, 2027-02-20, venue 横浜BuzzFront; the model incorrectly set 東京都.
- Codex verification: SAISEIGA official schedule and LivePocket confirm 神奈川県, the four billed acts, 17:00 doors / 17:30 start, and the ticket page.
- The same show already existed in main as `saiseiga-2027-02-20-13694d7d-fab9c67c` with venue pending. Updated that record instead of keeping the duplicate model-generated ID.
- The entry remains `review_needed`; no public event was created or changed.

## Open-weight candidate generator

# 候補自動生成レポート (2026-12-28)

候補データと公開イベントデータへの変更を含む提案です。公開サイトへの反映は人間がPRをマージした後です。

- 対象ソース数: 77
- 取得リンク数: 391
- モデルから受け取った候補数: 68
- 必須情報不足で除外した件数: 0
- 既知の重複で除外した件数: 41
- 既存候補と一致して再検出: 24
- 公開済みイベントと一致して再検出: 17
- 同一実行内の重複: 0
- 日付・出典・対象範囲などで除外した件数: 26
- 独立レビューに渡した件数: 1
- 独立レビューで除外した件数: 0
- 要約対象ページ数: 47
- 要約ページ取得失敗数: 0
- リンク候補ゼロのソース数: 9
- リンク収集失敗ソース数: 3
- プロンプトモード: compact
- 候補生成モデル: metals-review:8b
- 独立QAモデル: qwen3:8b
- QA対象候補数: 1
- QA入力概算: 約1,295 tokens
- QA結果: supported 0 / Codex確認 1 / reject 0
- モデル入力バッチ数: 45
- バッチ実行・完了数: 45 / 45
- 失敗バッチ: なし
- バッチごとのページ数: 1回目 1ページ / 2回目 1ページ / 3回目 1ページ / 4回目 1ページ / 5回目 1ページ / 6回目 1ページ / 7回目 1ページ / 8回目 1ページ / 9回目 2ページ / 10回目 2ページ / 11回目 1ページ / 12回目 2ページ / 13回目 1ページ / 14回目 1ページ / 15回目 2ページ / 16回目 1ページ / 17回目 3ページ / 18回目 4ページ / 19回目 1ページ / 20回目 1ページ / 21回目 1ページ / 22回目 1ページ / 23回目 1ページ / 24回目 1ページ / 25回目 1ページ / 26回目 1ページ / 27回目 1ページ / 28回目 1ページ / 29回目 1ページ / 30回目 1ページ / 31回目 1ページ / 32回目 1ページ / 33回目 1ページ / 34回目 1ページ / 35回目 1ページ / 36回目 1ページ / 37回目 1ページ / 38回目 1ページ / 39回目 1ページ / 40回目 1ページ / 41回目 1ページ / 42回目 1ページ / 43回目 1ページ / 44回目 1ページ / 45回目 1ページ
- 1バッチ最大プロンプト概算: 4,000 tokens（予算 4,000）
- プロンプト合計概算: 691,339 chars / 約172,835 tokens
- 追加候補数: 1
- 自動採用（既知の国内アーティスト・一次ソースで4項目確認）: 0
- 人間確認待ち: 1
- 登録済み対象: アーティスト 160 / 会場 200 / チケットサイト 19
- 国内公式アーティスト日程枠: 4ページ / 選定 4ページ
- 登録済み対象ページ枠: 8ページ / 選定 8ページ
- 確認待ち国内候補アーティスト枠: 8ページ / 選定 8ページ
- 来日告知優先枠: 最大 4ページ / 選定 1ページ
- 重複/不正で除外: 67

## 既知重複の例（最大12件）

- zeke-deux-2027-02-10-336a98e6-cd4daab8 [artists=Zeke Deux; date=2027-02-10; source=ROCKATERIA 2027.01（国内広域確認）; model_source=ROCKATERIA]
- zeke-deux-2027-02-10-f9896304-ef0ac457 [artists=Zeke Deux; date=2027-02-10; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]
- zeke-deux-2027-02-24-f9896304-bc71176c [artists=Zeke Deux; date=2027-02-24; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]
- loudness-2026-12-29-2efe07d3-5bf5c4e8 [artists=LOUDNESS; date=2026-12-29; source=eplus metal / hardcore（国内広域確認）; model_source=eplus]
- graupel-2027-01-30-ed167100-80ee7b33 [artists=Graupel / Prompts / Earthists.; date=2027-01-30; source=eplus metal / hardcore page 2（国内広域確認）; model_source=eplus]
- gastunk-2027-03-21-97d0f48b-f3115c66 [artists=GASTUNK / DOOM; date=2027-03-21; source=eplus metal / hardcore page 3（国内広域確認）; model_source=eplus]
- satan-2027-01-22-b94b2c25-a83e8207 [artists=SATAN; date=2027-01-22; source=CHROSH Bookings official ticket shop（国内広域確認）; model_source=CHROSH Bookings official ticket shop（国内広域確認）]
- dir-en-grey-2027-06-20-26893fdd-7de70b47 [artists=DIR EN GREY; date=2027-06-20; source=GIP schedule（国内広域確認）; model_source=GIP schedule（国内広域確認）]
- dir-en-grey-2027-06-25-26893fdd-5fe544f2 [artists=DIR EN GREY; date=2027-06-25; source=GIP schedule（国内広域確認）; model_source=GIP schedule（国内広域確認）]
- nemophila-2026-06-28-ad8ea3da-d99cf0b4 [artists=NEMOPHILA; date=2026-06-28; source=NEMOPHILA official live; model_source=NEMOPHILA official live]
- candidate-2026-12-29-4b4f4759-2f734ee9 [artists=花冷え。; date=2026-12-29; source=HANABIE. official live; model_source=HANABIE. official live]
- candidate-2027-01-23-e5c260b9-35694786 [artists=花冷え。; date=2027-01-23; source=HANABIE. official live; model_source=HANABIE. official live]

発見用ソースは候補探索の入口です。公演情報が具体的でも範囲が曖昧な候補は低確信度・要確認として表示します。

## 来日公演告知の優先選定

- 2026.11.28 公演情報 4/14,15【TX2】初来日公演決定！ — https://clubcitta.co.jp/information/450

## Open-weight QA reviewer

- saiseiga-2027-02-20-13694d7d-fab9c67c — codex_review: 出典に記載の会場が「横浜BuzzFront」であり、都道府県は「神奈川県」であるが、候補の都道府県は「東京都」であり矛盾している

## ソース別結果

| ソース | リンク | 要約成功 | 要約失敗 | 未選定 | 候補 | 状態 |
|---|---:|---:|---:|---:|---:|---|
| Creativeman | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| Creativeman artists | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| SMASH | 5 | 1 | 0 | 4 | 0 | 取得後、候補なし |
| Evoken / EVP | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| eplus metal / hardcore（国内広域確認） | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 2（国内広域確認） | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| eplus metal / hardcore page 3（国内広域確認） | 8 | 1 | 0 | 7 | 0 | 取得後、候補なし |
| amass live news | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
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
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 8 | 2 | 0 | 5 | 0 | 取得後、候補なし |
| 人間椅子 official schedule | 2 | 0 | 0 | 2 | 0 | 要約ページ未選定 |
| SAISEIGA official live | 8 | 1 | 0 | 7 | 1 | 取得・判定 |
| 兀突骨 eplus | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| SEX MACHINEGUNS official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| アイリフドーパ eplus | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| 打首獄門同好会 official schedule | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| 筋肉少女帯 official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| GALNERYUS official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| BABYMETAL official tour | 0 | 0 | 0 | 0 | 0 | リンク収集失敗 |
| ANTHEM official | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| LOUDNESS official live | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| LOVEBITES official tour dates | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| 陰陽座 official live | 3 | 0 | 0 | 3 | 0 | 要約ページ未選定 |
| RYUJIN / GYZE official | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| Aldious official live | 5 | 1 | 0 | 0 | 0 | 取得後、候補なし |
| Phantom Excaliver official | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| NEMOPHILA official live | 8 | 2 | 0 | 5 | 0 | 取得後、候補なし |
| HANABIE. official live | 5 | 8 | 0 | 4 | 0 | 取得後、候補なし |
| AINSEL official live | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| BRIDEAR official live | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| DIR EN GREY official schedule | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| HAGANE official schedule | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| DEXCORE official schedule | 8 | 0 | 0 | 8 | 0 | 要約ページ未選定 |
| ASTERISM official news / live | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| HIKAGE official | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
| Creativeman Productions | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| UDO Artists | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| Club Citta NEWS | 8 | 2 | 0 | 6 | 0 | 取得後、候補なし |
| SHINJUKU ANTIKNOCK | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| Zirco Tokyo | 4 | 0 | 0 | 4 | 0 | 要約ページ未選定 |
| 大塚Deepa | 0 | 0 | 0 | 0 | 0 | リンク候補なし |
| eplus 東京都 メタル・ハードコア | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| GREENS schedule（国内広域確認） | 8 | 1 | 0 | 6 | 0 | 取得後、候補なし |
| eplus 大阪府 メタル・ハードコア | 10 | 0 | 0 | 10 | 0 | 要約ページ未選定 |
| eplus 京都府 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| eplus 兵庫県 メタル・ハードコア | 6 | 0 | 0 | 6 | 0 | 要約ページ未選定 |
| SOCORE FACTORY | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |
| 心斎橋CLAPPER | 1 | 0 | 0 | 1 | 0 | 要約ページ未選定 |
| BIGCAT | 5 | 0 | 0 | 5 | 0 | 要約ページ未選定 |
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
| ROCKATERIA 2026.12（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.01（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.02（国内広域確認） | 6 | 1 | 0 | 5 | 0 | 取得後、候補なし |
| ROCKATERIA 2027.03（国内広域確認） | 4 | 1 | 0 | 3 | 0 | 取得後、候補なし |

## 登録済みアーティスト・会場・チケットサイトの巡回

国内監視バンドの公式日程、公開済み公演の対象、開催前の国内確認待ち候補アーティストを別々の優先枠で巡回します。各枠は8時間ごとに開始位置をローテーションし、1ソース1ページずつ選びます。全対象URLを毎回取得する方式ではなく、監視先を順番に巡回します。新しい監視先の開拓はCodexが担当します。

### 今回、国内監視アーティストの公式日程からモデル入力したページ

- NEMOPHILA official live: Live — https://nemophila.tokyo/en/live/
- HANABIE. official live: HANABIE. official live official schedule — https://hanabie.jp/live/
- AINSEL official live: AINSEL official live schedule — https://ainseljapan.ryzm.jp/live
- HAGANE official schedule: 2027.01.10 ONEMAN ＜ライブツアー＞1月10日(日)熊本 B.9 V2 _HAGANE Full Album Release Tour「Through the Night」※9/4更新 — https://www.hagane-official.com/contents/1105509

### 今回、登録済み対象の優先枠でモデル入力したページ

- Aldious official live: 閉じる — https://columbia.jp/artist-info/aldious/live/
- NEMOPHILA official live: 日本語 — https://nemophila.tokyo/ja/live/
- AINSEL official live: LIVE — https://ainseljapan.ryzm.jp/live?category_id=8437
- HAGANE official schedule: 2027.01.11 ONEMAN ＜ライブツアー＞1月11日(月祝)福岡 DRUM Be-1_HAGANE Full Album Release Tour「Through the Night」※9… — https://www.hagane-official.com/contents/1105511
- UDO Artists: SEAL — https://www.udo.jp/shows/Seal27
- Club Citta NEWS: 2026.12.06 公演情報 4/8,9【HAREM SCAREM】来日公演決定！ — https://clubcitta.co.jp/information/447
- SHINJUKU ANTIKNOCK: NIGHT 01/ 09 SAT UNDYING WORDS pre. 【1st Full Album「NOT WHAT I WAS」Release Tour 2027】 UNDYING WORDS… — https://www.antiknock.net/schedule/20270109/
- eplus 東京都 メタル・ハードコア: 2027/ 1/13(水) 2027/ 1/14(木) 先着 【2日通し券】Archspire - Bring Back The Danger - Japan Tour 2027 SPACE ODD… — https://eplus.jp/sf/detail/4592600001-P0030001P021001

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
| LIVE NATION H.I.P. tour schedule（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| 人間椅子 official schedule | 1 | なし | なし | 全体ページ上限: 1 |
| SAISEIGA official live | 2 | なし | なし | 全体ページ上限: 1 |
| SEX MACHINEGUNS official | 6 | なし | なし | 全体ページ上限: 6 |
| 筋肉少女帯 official | 2 | なし | なし | 全体ページ上限: 2 |
| GALNERYUS official live | 2 | なし | なし | 全体ページ上限: 2 |
| ANTHEM official | 2 | なし | なし | 全体ページ上限: 2 |
| LOUDNESS official live | 2 | なし | なし | 全体ページ上限: 2 |
| LOVEBITES official tour dates | 1 | なし | なし | 全体ページ上限: 1 |
| 陰陽座 official live | 1 | なし | なし | 全体ページ上限: 1 |
| RYUJIN / GYZE official | 2 | なし | なし | 全体ページ上限: 2 |
| Aldious official live | 4 | 閉じる — https://columbia.jp/artist-info/aldious/live/ | なし | なし |
| NEMOPHILA official live | 5 | 日本語 — https://nemophila.tokyo/ja/live/ | なし | 全体ページ上限: 2 |
| HANABIE. official live | 1 | なし | なし | なし |
| AINSEL official live | 3 | LIVE — https://ainseljapan.ryzm.jp/live?category_id=8437 | なし | 全体ページ上限: 1 |
| HAGANE official schedule | 5 | 2027.01.11 ONEMAN ＜ライブツアー＞1月11日(月祝)福岡 DRUM Be-1_HAGANE Full Album Release Tour「Through the Night」※9… — https://www.hagane-official.com/contents/1105511 | なし | 全体ページ上限: 3 |
| UDO Artists | 4 | SEAL — https://www.udo.jp/shows/Seal27 | なし | 全体ページ上限: 3 |
| Club Citta NEWS | 7 | 2026.12.06 公演情報 4/8,9【HAREM SCAREM】来日公演決定！ — https://clubcitta.co.jp/information/447 | なし | 全体ページ上限: 5 |
| SHINJUKU ANTIKNOCK | 2 | NIGHT 01/ 09 SAT UNDYING WORDS pre. 【1st Full Album「NOT WHAT I WAS」Release Tour 2027】 UNDYING WORDS… — https://www.antiknock.net/schedule/20270109/ | なし | 全体ページ上限: 1 |
| eplus 東京都 メタル・ハードコア | 5 | 2027/ 1/13(水) 2027/ 1/14(木) 先着 【2日通し券】Archspire - Bring Back The Danger - Japan Tour 2027 SPACE ODD… — https://eplus.jp/sf/detail/4592600001-P0030001P021001 | なし | 全体ページ上限: 4 |
| eplus 大阪府 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| eplus 京都府 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| eplus 兵庫県 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 6 |
| SOCORE FACTORY | 4 | なし | なし | 全体ページ上限: 3 |
| 心斎橋CLAPPER | 1 | なし | なし | 全体ページ上限: 1 |
| BIGCAT | 4 | なし | なし | 全体ページ上限: 4 |
| eplus 愛知県 メタル・ハードコア | 6 | なし | なし | 全体ページ上限: 5 |
| 仙台MACANA（国内広域確認） | 2 | なし | なし | なし |
| ROCKATERIA Sendai（国内広域確認） | 5 | なし | なし | 全体ページ上限: 4 |
| ROCKATERIA 2026.12（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.01（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.02（国内広域確認） | 6 | なし | なし | 全体ページ上限: 5 |
| ROCKATERIA 2027.03（国内広域確認） | 3 | なし | なし | 全体ページ上限: 2 |

### 今回、確認待ち国内候補アーティストの優先枠でモデル入力したページ

- SOCORE FACTORY: Ragga Channel Act: ■Live U-Key ＆ Mighty Wavers Erika Crymson Yugo Taguchi IT革命クルー feat.なめこママ Z蔵 Jod… — https://socorefactory.com/schedule/2026/12/27/ragga-channel/
- eplus 愛知県 メタル・ハードコア: 2027/ 2/21(日) 先着 ASTERISM ell.FITS ALL(愛知県) 開演：17:00～（開場：16:30～） 予定枚数終了 — https://eplus.jp/sf/detail/3190160001-P0030020P021001
- SMASH: eastern youth 新アルバム発売・東名阪限定公演決定！ — https://smash-jpn.com/new/detail/?id=7133&status=0
- eplus metal / hardcore（国内広域確認）: 2027/ 1/10(日) 先着 KINGDOM NEW YEAR HARD ROCK PARTY 2027 Day1 CEO HIRAI Birthday celebration live 岡山C… — https://eplus.jp/sf/detail/4608130001-P0030001P021001
- eplus metal / hardcore page 2（国内広域確認）: 2027/ 2/13(土) 先着 ASTERISM INSA（福岡県） 開演：17:00～（開場：16:30～） 受付中 — https://eplus.jp/sf/detail/3190160001-P0030018P021001
- CHROSH Bookings official tour dates（国内広域確認）: NEWS KEEP IT TRUE JAPAN 【Ticket Info】 *How by Ticket =To all Headbangers in Overseas who are willin… — https://chrosh.com/2026/11/10/keep-it-true-japan-%e3%80%90ticket-info%e3%80%91/
- LIVE NATION H.I.P. tour schedule（国内広域確認）: Bruno Mars The Romantic Tour in Japan 詳細を見る — https://www.livenationhip.co.jp/all-events/bruno-mars-tickets-ae147754
- SAISEIGA official live: SAISEIGA official live official schedule — https://www.saiseiga.com/live/

## 地方ソースのページ選定

地方ソースは未来90日以内の月別予定、次に開催予定一覧、次に個別公演ページを各ソース1ページまで先行選定します。残りは通常スコア順です。

| ソース | 地方優先枠で選定 | 通常スコアで選定 | 未選定理由 |
|---|---|---|---|
| eplus metal / hardcore（国内広域確認） | 2026/ 12/29(火) 先着 LOUDNESS EX THEATER ROPPONGI（東京都） 開演：19:00～（開場：18:00～） 予定枚数終了 — https://eplus.jp/sf/detail/0010960001-P0030292P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 2（国内広域確認） | 2027/ 1/30(土) 先着 Graupel RAD NINE（愛知県） 開演：18:30～（開場：18:00～） 受付中 — https://eplus.jp/sf/detail/4571850001-P0030005P021001 | なし | 全体ページ上限: 6 |
| eplus metal / hardcore page 3（国内広域確認） | 2027/ 3/21(日・祝) 先着 RETALIATORY ATTACK A DAY OF … THE DESPERADOS 報復攻撃 ならず者達の日 アメリカ村 DROP（大阪府） 開演：19:… — https://eplus.jp/sf/detail/4631320001-P0030001P021001 | なし | 全体ページ上限: 7 |
| CHROSH Bookings official tour dates（国内広域確認） | なし | なし | 全体ページ上限: 7 |
| CHROSH Bookings official ticket shop（国内広域確認） | SATAN来日公演2日通し券 ¥15,000 SOLD OUT *This item is 2-days ticket for SATAN show in Japan. ★送料無料対象商品★ こちら… — https://chrosh.theshop.jp/items/133737080 | なし | 全体ページ上限: 4 |
| LIVE NATION H.I.P. tour schedule（国内広域確認） | Live Nation H.I.P. 会員 — https://fan.pia.jp/lnhip/ | なし | 全体ページ上限: 5 |
| GREENS schedule（国内広域確認） | MEMBERS — https://www.greens-corp.co.jp/schedule/cal/ | なし | 全体ページ上限: 6 |
| SUNDAY FOLK PROMOTION（国内広域確認） | ���������~�X�ɘa �v���싅�g�[�N�V���[2027 2027/01/17(��)�＠���É�������w�����t�H�[���� ��z�[�� — https://www.sundayfolk.com/liveinfo/7dsbloi | なし | 全体ページ上限: 7 |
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
- “THE YELLOW MONKEY メカラウロコ 30th Anniversary Live Viewing” — 未選定: 全体ページ上限
  https://salonkitty.co.jp/mc-events/6451/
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
  抽出本文（モデル入力）: 松山サロンキティ&キティホール TOP LIVE SCHEDULE INFORMATION ACCESS EQUIPMENTS TICKETS FAQ 本日のイベント ---, 2026/12/28 – “THE YELLOW MONKEY メカラウロコ 30th Anniversary Live Viewing” Home LIVE SCHEDULE L 3 2024 2025 2026 2027 先月のスケジュール 本日 来月のスケジュール 日 日曜日 月 月曜日 火 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/1 火曜日 水 水曜日 木 木曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Wats 曜日 金 金曜日 土 土曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quak 曜日 29 2026/11/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 1/29 &#9679; (1件のイベント) 開場14:00: ニジゲンフリークスver 66.0 30 2026/11/30 1 2026/12/1 2 2026/12/2 3 2026/12/3 4 2026/12/4 &#9679; (1件のイベント) 開場18:00: Watson "Soul Quake 3" Tour 5 2026/12/5 &#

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

- 候補生成スキップ理由: zeke-deux-2027-02-13-f9896304-acb710fb [artists=Zeke Deux; date=2027-02-13; source=ROCKATERIA 2027.02（国内広域確認）; model_source=ROCKATERIA]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; x-a-2027-01-17-c0375ec7-44216edd [artists=�X�ɘa / �␣�m�I / �X�쏫�F / ������ / ��茛���Y / ���c����; date=2027-01-17; source=SUNDAY FOLK PROMOTION（国内広域確認）; model_source=SUNDAY FOLK PROMOTION（国内広域確認）]: 根拠ページの文字化けにより出演者・会場を確認できない; the-frank-vox-2027-01-01-c82439d8-a39f3891 [artists=THE FRANK VOX / Crazy Monkey; date=2027-01-01; source=Mount Alive schedule（国内広域確認）; model_source=Mount Alive schedule（国内広域確認）]: 根拠ページに候補の日付が確認できない; xanvala-2026-12-06-20b384b4-d159a76e [artists=XANVALA; date=2026-12-06; source=仙台MACANA（国内広域確認）; model_source=仙台MACANA（国内広域確認）]: 過去の公演日（2026-12-06）; nemophila-2026-08-01-ad8ea3da-8f1ba2b6 [artists=NEMOPHILA; date=2026-08-01; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: 過去の公演日（2026-08-01）; nemophila-2026-05-29-ad8ea3da-f34273f9 [artists=NEMOPHILA; date=2026-05-29; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: 過去の公演日（2026-05-29）; nemophila-undated-ad8ea3da-6646ec2e [artists=NEMOPHILA; date=unknown; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: no specific event details (date, venue, or event name); nemophila-2026-04-11-ad8ea3da-63a7c38d [artists=NEMOPHILA; date=2026-04-11; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: 過去の公演日（2026-04-11）; aldious-2025-08-01-ffd47551-b7b7df7f [artists=ALDIOUS; date=2025-08-01; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-08-01）; aldious-2025-08-08-ffd47551-5bf820a5 [artists=ALDIOUS; date=2025-08-08; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-08-08）; aldious-2025-08-13-ffd47551-c080fcf9 [artists=ALDIOUS; date=2025-08-13; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-08-13）; aldious-2025-12-02-ffd47551-4f5a0208 [artists=ALDIOUS; date=2025-12-02; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-02）; aldious-2025-12-03-ffd47551-2d97ae03 [artists=ALDIOUS; date=2025-12-03; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-03）; aldious-2025-12-04-ffd47551-c64f4a8d [artists=ALDIOUS; date=2025-12-04; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-04）; aldious-2025-12-05-ffd47551-b22ea63b [artists=ALDIOUS; date=2025-12-05; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-05）; aldious-2025-12-06-ffd47551-0bb190ae [artists=ALDIOUS; date=2025-12-06; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-06）; aldious-2025-12-07-ffd47551-5fed5792 [artists=ALDIOUS; date=2025-12-07; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-07）; aldious-2025-12-08-ffd47551-c7794a38 [artists=ALDIOUS; date=2025-12-08; source=Aldious official live; model_source=Aldious official live]: 過去の公演日（2025-12-08）; jiluka-2026-06-07-147be8be-6bc8013a [artists=JILUKA; date=2026-06-07; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: 過去の公演日（2026-06-07）; nemophila-2026-05-29-147be8be-c3706bc4 [artists=NEMOPHILA; date=2026-05-29; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: 過去の公演日（2026-05-29）; nemophila-2026-05-12-north-america-tour-b203edc5 [artists=NEMOPHILA; date=2026-05-12; source=NEMOPHILA official live; model_source=NEMOPHILA official live]: 過去の公演日（2026-05-12）; seal-2027-01-25-6db6a1b5-e9d29b10 [artists=SEAL; date=2027-01-25; source=UDO Artists; model_source=UDO Artists]: 候補のジャンルがPop等の明示的な非ヘヴィ系; undying-words-2027-01-09-6b2110cf-cbfb43f5 [artists=UNDYING WORDS / DOLL PARTS / ASTERISM / MANATY; date=2027-01-09; source=SHINJUKU ANTIKNOCK; model_source=SHINJUKU ANTIKNOCK]: 根拠ページに候補の日付が確認できない; u-key-2026-12-27-socore-factory-5ba0ea37 [artists=U-Key / Mighty Wavers / Erika Crymson / Yugo Taguchi / IT革命クルー / なめこママ / Z蔵 / Jody Bigfoot / Sister Sheez / Irie / Tell ; date=2026-12-27; source=SOCORE FACTORY; model_source=SOCORE FACTORY]: 過去の公演日（2026-12-27）; tx2-2027-04-14-f24d7e93-24984af7 [artists=TX2; date=2027-04-14; source=Club Citta NEWS; model_source=Club Citta NEWS]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない; tx2-2027-04-15-f24d7e93-4c2f49e1 [artists=TX2; date=2027-04-15; source=Club Citta NEWS; model_source=Club Citta NEWS]: 公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない

## Open-weight candidate generator — 候補と確認先

### 人間確認待ち（/admin/candidates）

- saiseiga-2027-02-20-13694d7d-fab9c67c
  - SAISEIGA / MELT4 / Broken By The Scream / BRIDEAR
  - 2027-02-20 / 神奈川県 / 横浜BuzzFront
  - low / SAISEIGA official live
  - https://www.saiseiga.com/live/
  - 確認メモ: Codex確認要（Open-weight QA）: 出典に記載の会場が「横浜BuzzFront」であり、都道府県は「神奈川県」であるが、候補の都道府県は「東京都」であり矛盾している。公式ページで確認してください。 Open-weight生成メモ（未検証）: SAISEIGA is on the preferred watch list. Confirmed metal/heavy scope via event title and lineup.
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

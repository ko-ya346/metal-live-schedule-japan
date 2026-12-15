# GA4・Search Console の定期レポート

`npm run analytics:snapshot` で、UTCの3日前までの28日間を両サービスで揃えて集計する。`~/.local/share/metals-calendar/analytics/<終了日>/` に結果を保存する。片方が失敗してももう片方の取得を試み、実行全体は失敗として記録する。

認証は既存スクリプトと同じ環境変数またはチェックアウト内の `.env.local` を使う。GA4 プロパティと Search Console サイトへの読み取り権限を確認する。レポートと認証情報は運用ホスト内で管理する。

Ubuntu では `~/.local/share/metals-calendar/control` を更新し、`ops/ubuntu/metals-analytics-snapshot.{service,timer}` をユーザーの systemd ユニットとして配置する。手動実行の結果を確認してから `systemctl --user enable --now metals-analytics-snapshot.timer` で有効化する。最近の実行は `journalctl --user -u metals-analytics-snapshot.service` で確認できる。

GA4 のチケット遷移レポートは販売元、掲載面、都道府県で集計する。掲載面には `source_surface`、都道府県には `prefecture` を GA4 のイベントスコープのカスタムディメンションとして登録する。API で項目を取得できない場合も、取得できた指標は保存する。

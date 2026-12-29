# TOEIC 990 マスタリー

TOEIC L&R 990点を狙うための設計図（採点の仕組み・現在地の診断・パート別の阻害要因・Reading の時間配分・12ヶ月計画）と、上級文法・Part 6・Part 7複数文書の弱点特化ドリル（30問・自作）。

公開URL：https://authentic2409-dotcom.github.io/TOEIC/

## 構成
| ファイル | 役割 |
|---|---|
| `index.html` | 画面（ホーム／ドリル／戦略／計画／記録・同期） |
| `styles.css` | デザイン（ライト・ダーク両対応、角丸12/16/22px・ピル） |
| `app.js` | ドリル・記録・端末間同期 |
| `data.js` | 問題データ（`window.TOEIC_DATA`、30問・2文書セット） |
| `sw.js` | オフライン用 Service Worker（アプリ本体はネットワーク優先） |
| `supabase/toeic_device_progress.sql` | 同期用テーブル（DLS と同じ Supabase プロジェクトに1回だけ実行） |

## ドリルの仕様
- 選択肢は毎回並べ替え（元データは正解の2/3が A に偏っていたため）。
- おすすめ10問：誤答 → 未着手 → 未消化 → 消し込み済み の順に優先。
- 消し込み：各問の直近2回が連続正解。
- Part 5 型は20秒の目安タイマー。キーボード 1〜4 で選択、Enter で次へ。

## 同期
- 記録は端末の localStorage（`toeic990_v1`）に保存。
- ログインすると Supabase の `toeic_device_progress` に端末ごと1行で保存し、全端末の解答を合算して表示。リセットは全端末に伝わる。
- DLS と同じ github.io オリジン・同じ Supabase プロジェクトなので、DLS でログイン済みならそのまま同期される。

## 問題の追加
`data.js` の `items` に `{id, cat, topic, q, opts[4], answer(0-3), exp, passageId?}` を追加。`cat` は `subj / tense / inv / prep / agr / p6 / p7`。

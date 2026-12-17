# A.R.C.S. UNIVERSAL EDITION v2.0.1

**Advanced Random Control System**

任意の候補から、日常の選択、イベント、配信などで楽しみながら選定する汎用ブラウザ用抽選システム。

## v2.0.1 — OPERATOR HUD

- SYSTEM欄の上部にオペレーター画像、名前を表示。残りのスペースはスクロール可能なログです。
- SETTINGS → OPERATOR IMAGE → SELECT IMAGE でJPG・PNG（20MB以下）を選び、SAVEで設定を確定します。画像は長辺512ピクセル以下に縮小して保存されます（PNGの透過は維持）。
- REMOVE IMAGE → SAVEで画像を削除。CLOSEで未保存の変更をキャンセルできます。
- 画像はブラウザのローカルストレージのみに保存され、外部へアップロードされません。登録画像はリロード時にも保持されます。

## v2.0.0 — メジャーアップデート

2026年12月17日

- **RESERVE CHALLENGE / RECHALLENGE**：通常候補のトーナメント優勝後、ストックしたWILD CARDで任意に挑戦・再戦できる。
- **WILD CARD**：ウルフグレー／シルバーを採用。通常トーナメントで優勝した場合は、候補選定またはJUSTICE / QUEENへの移行を選べる。
- **TOURNAMENT ARCHIVE**：完了したトーナメントをモード移行後も確認可能。PNG保存、準々決勝・準決勝・決勝出場候補への抽選範囲の絞り込みに対応。

PROJECT SHIZ v5.0.0 の抽選機能を継承し、UNIVERSAL EDITION v1.0.1 の操作性・専用データを維持したメジャーアップデートです。

## 使い方

1. `index.html` をブラウザで開きます。
2. オペレーター名を入力して INITIALIZE SYSTEM を押し、モードを選択します。名前は次回起動時に自動入力され、SETTINGSでも変更できます。
3. DATABASEに候補のタイトルを登録します。テキストファイル（1行につき1候補）をドラッグ＆ドロップして一括登録することもできます。
4. STARTで抽選を開始します。
5. RESETで次の抽選に備えます。登録済みの候補は保持されます。

ENTRY CONTROLでは候補の一覧確認・チェック・検索ができます。追加・削除はEDITモードで操作し、QUEENでは重みを直接調整できます。

## 3つの選定モード

| モード | 概要 |
| --- | --- |
| JUSTICE MODE | 対象候補を等確率で抽選 |
| QUEEN MODE | 1〜10の重みに応じた確率で抽選 |
| DOMINION MODE | トーナメントで勝者を選定。MANUAL / AUTO / FAST FORWARDに対応 |

## DOMINION MODE — WILD CARDとRESERVE

- 通常トーナメントで対戦相手が不足する場合、WILD CARDが出現します。WILD CARD同士は統合され、最大×3まで保持します。通常戦では×1 / ×2 / ×3の勝率は50% / 60% / 70%です（通常候補との対戦時）。
- 通常のWILD CARDが優勝した場合、選定権は最大2件です。JUSTICE / QUEENへの移行を選んだ場合、WILD CARDの数をRESERVE STACKに加算します。
- RESERVE STACKの保有上限は3。WILD CARD優勝による一律リセットはありません。未使用の選定権は上限の範囲でスタックに繰り越せます。
- 通常候補の優勝後、RESERVE STACKを1または2消費して特別戦に挑戦できます。各戦は独立した50%の抽選です。勝利すると、その試合の消費数分の選定権を獲得します。
- 敗北しても残存スタックがあれば再戦できます。勝利・スタック0・KEEP CHAMPIONの選択で特別戦を終了します。消費済みスタックは敗北しても戻りません。
- トーナメント途中の任意割り込みはありません。スタックはブラウザに保存され、必要に応じて＋／−で残高を調整できます。

## TOURNAMENT ARCHIVE

- DATABASEのTOURNAMENT ARCHIVEから、直前の完了トーナメント表を閲覧・PNG保存できます。
- JUSTICE / QUEENでは、準々決勝（最大8件）・準決勝（最大4件）・決勝（最大2件）の出場候補に抽選範囲を絞れます。WILD CARDは対象外です。
- 登録候補と重みは維持されます。CLEAR FILTERで全候補に戻り、DOMINIONに入ると絞り込みを解除します。
- アーカイブはページ内で保持されます。次のトーナメントが完了すると更新され、ページを再読み込みすると消去されます。

## 保存について

候補・設定・RESERVE STACKはブラウザのローカルストレージに保存されます。PROJECT SHIZとは別の保存キーを使用し、v1.0.1の候補とオペレーター名を引き継ぎます。ブラウザデータを削除すると失われることがあります。

PNG保存には外部のhtml2canvas CDNへの接続が必要です。

Developed by NodeTWC

---

## 変更履歴
- v1.0.0：UNIVERSAL EDITION公開。
- v1.0.1：オペレーター登録後のモードエンブレム初期化・起動フローを修正。
- v2.0.0：RESERVE CHALLENGE／RECHALLENGE、WILD CARD TRANSFER、TOURNAMENT ARCHIVEを追加。
- v2.0.1：OPERATOR HUDとローカル画像登録機能を追加。

# お姉様 — AI音声会話ティーサロン

iPhone の Safari（「ホーム画面に追加」の PWA 表示）で快適に使える、Live2D風の表情切り替え・口パク演出・シチュエーション切替を備えた AI キャラクター「お姉様」との音声会話 Web アプリです。静的サイト（HTML / CSS / JavaScript）として GitHub Pages でそのまま動作します。

## 使い方

1. 公開 URL を iPhone の Safari で開きます。
2. 共有ボタン → **「ホーム画面に追加」** をタップすると、アプリのように全画面で起動できます。
3. 右上の **設定（歯車）** ボタンから以下を入力して保存します（お使いのブラウザの `localStorage` にのみ保存されます）。
   - **Gemini API Key**
   - **Voice ID**（初期値: `voice_zft2wce1b7en`）
   - **テキスト生成モデル名**（初期値: `gemini-3.5-flash-lite`・速度優先）
   - **TTSモデル名**（初期値: `gemini-3.8-flash-tts`）

## シチュエーション（背景）切替

ヘッダー左上の場所ボタンから以下の 3 種類を切り替えられ、お姉様の会話内容にもリアルタイムで反映されます。リポジトリ直下に同名の画像を配置すると、CSS グラデーションから自動で背景写真へ切り替わります。

- `bg_salon.jpg` — ティーサロン（洋館のお部屋）
- `bg_cafe.jpg` — 午後のテラスカフェ
- `bg_night.jpg` — 夜の書斎・暖炉

## 立ち絵ファイル構成

スマホ回線でも高速に表示できるよう、5種類の透過立ち絵を最適化済みの WebP（主表示）と小文字 PNG（フォールバック／アイコン用）で配置しています。

- `normal.webp` / `normal.png`（通常）
- `happy.webp` / `happy.png`（嬉しい）
- `shy.webp` / `shy.png`（照れ）
- `surprised.webp` / `surprised.png`（驚き）
- `talk.webp` / `talk.png`（`normal` 時の口パク演出用）

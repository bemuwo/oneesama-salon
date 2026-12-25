# お姉様 — AI音声会話ティーサロン

iPhone の Safari（「ホーム画面に追加」の PWA 表示）で快適に使える、AIキャラクター「お姉様」との音声会話 Web アプリです。静的サイト（HTML / CSS / JavaScript）として GitHub Pages でそのまま動作します。

## 使い方

1. 公開 URL を iPhone の Safari で開きます。
2. 共有ボタン → **「ホーム画面に追加」** をタップすると、アプリのように全画面で起動できます。
3. 右上の **設定（歯車）** ボタンから以下を入力して保存します（お使いのブラウザの `localStorage` にのみ保存されます）。
   - **Gemini API Key**
   - **Voice ID**（初期値: `voice_zft2wce1b7en`）
   - **テキスト生成モデル名**（初期値: `gemini-3.8-flash`）
   - **TTSモデル名**（初期値: `gemini-3.8-flash-tts`）

## キャラクター画像（`oneesama.gif`）の差し替え

リポジトリ直下の `oneesama.gif` をお好みのキャラクター画像に置き換えてコミット＆プッシュするだけで反映されます。

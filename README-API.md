# Discord API連携ガイド

## 概要
JuppiサーバーHPで実際のDiscordサーバー情報を表示するためのAPI連携機能です。

## 必要なもの
1. **Discord Bot Token** - Discord Developer Portalから取得
2. **サーバーID** - DiscordサーバーのID

## 設定手順

### 1. Discord Botの作成
1. [Discord Developer Portal](https://discord.com/developers/applications)にアクセス
2. 「New Application」をクリックしてアプリケーションを作成
3. 「Bot」セクションで「Add Bot」をクリック
4. Bot Tokenをコピーして保存

### 2. Bot権限の設定
Botには以下の権限が必要です：
- **View Server Insights**
- **View Channels**
- **Read Messages/View Channels**
- **Read Message Histories**

### 3. サーバーIDの取得
1. Discordで設定を開く
2. 「詳細設定」で「開発者モード」をオン
3. サーバー名を右クリックして「サーバーIDをコピー」

### 4. HPでの設定
1. HPにアクセスして「サーバー」セクションへ
2. Bot TokenとサーバーIDを入力
3. 「Discordに接続」をクリック

## 機能
- リアルタイムのサーバー情報表示
- オンラインメンバー一覧
- メンバー統計
- 30秒ごとの自動更新
- アクティビティ表示

## セキュリティについて
- Bot Tokenはローカルに保存され、サーバーには送信されません
- Tokenは入力フィールドで保護されています
- 必要な権限のみを要求します

## トラブルシューティング

### 接続エラー
- **401エラー**: Bot Tokenが無効です
- **403エラー**: 権限が不足しています
- **404エラー**: サーバーIDが正しくありません

### 情報が表示されない
- Botがサーバーに参加しているか確認
- 必要な権限が付与されているか確認
- ネットワーク接続を確認

## 注意事項
- Bot Tokenは絶対に共有しないでください
- 定期的にTokenを更新することをお勧めします
- 複数の人が同じTokenを使用しないでください

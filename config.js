// Discord API Configuration
const DISCORD_CONFIG = {
    // ここにDiscord Bot Tokenを設定
    BOT_TOKEN: 'YOUR_BOT_TOKEN_HERE',
    
    // サーバーID
    GUILD_ID: 'YOUR_GUILD_ID_HERE',
    
    // APIエンドポイント
    API_BASE: 'https://discord.com/api/v10',
    
    // 更新間隔（ミリ秒）
    UPDATE_INTERVAL: 30000 // 30秒
};

// 設定をエクスポート
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DISCORD_CONFIG;
} else {
    window.DISCORD_CONFIG = DISCORD_CONFIG;
}

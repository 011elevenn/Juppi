// Discord API integration for Juppi Server Website

class DiscordAPI {
    constructor() {
        this.token = null;
        this.guildId = null;
        this.cache = new Map();
        this.lastUpdate = 0;
    }

    // 設定を初期化
    init(token, guildId) {
        this.token = token;
        this.guildId = guildId;
    }

    // APIリクエストを送信
    async request(endpoint, options = {}) {
        if (!this.token) {
            throw new Error('Discord Bot Tokenが設定されていません');
        }

        const url = `https://discord.com/api/v10${endpoint}`;
        const headers = {
            'Authorization': `Bot ${this.token}`,
            'Content-Type': 'application/json',
            ...options.headers
        };

        try {
            const response = await fetch(url, {
                ...options,
                headers
            });

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('無効なBot Tokenです');
                } else if (response.status === 403) {
                    throw new Error('権限が不足しています');
                } else if (response.status === 404) {
                    throw new Error('サーバーが見つかりません');
                } else {
                    throw new Error(`APIエラー: ${response.status}`);
                }
            }

            return await response.json();
        } catch (error) {
            console.error('Discord APIエラー:', error);
            throw error;
        }
    }

    // サーバー情報を取得
    async getGuildInfo() {
        const cacheKey = `guild_${this.guildId}`;
        const now = Date.now();
        
        // キャッシュが有効な場合はキャッシュを返す
        if (this.cache.has(cacheKey) && (now - this.lastUpdate) < 30000) {
            return this.cache.get(cacheKey);
        }

        try {
            const guild = await this.request(`/guilds/${this.guildId}?with_counts=true`);
            const members = await this.request(`/guilds/${this.guildId}/members?limit=1000`);
            
            // オンラインメンバーをフィルタリング
            const onlineMembers = members.filter(member => 
                member.presence && member.presence.status !== 'offline'
            );

            const guildInfo = {
                name: guild.name,
                id: guild.id,
                icon: guild.icon,
                owner: guild.owner_id,
                createdAt: new Date(guild.id / 4194304 + 1420070400000).toLocaleDateString('ja-JP'),
                memberCount: guild.approximate_member_count,
                onlineCount: guild.approximate_presence_count,
                boostLevel: guild.premium_tier,
                features: guild.features,
                onlineMembers: onlineMembers.map(member => ({
                    id: member.user.id,
                    username: member.user.username,
                    displayName: member.nick || member.user.username,
                    avatar: member.user.avatar,
                    status: member.presence?.status || 'offline',
                    activities: member.presence?.activities || [],
                    bot: member.user.bot
                }))
            };

            // キャッシュを更新
            this.cache.set(cacheKey, guildInfo);
            this.lastUpdate = now;

            return guildInfo;
        } catch (error) {
            console.error('サーバー情報の取得に失敗:', error);
            throw error;
        }
    }

    // メンバーのアクティビティを整形
    formatActivity(activity) {
        switch (activity.type) {
            case 0: return `🎮 ${activity.name}をプレイ中`;
            case 1: return `🎵 ${activity.details || 'Spotifyで音楽を聴いてる'}`;
            case 2: return `📺 ${activity.name}を視聴中`;
            case 3: return `🎵 ${activity.details || '音楽を聴いてる'}`;
            case 4: return `👤 ${activity.name}`;
            case 5: return `🏆 ${activity.name}で挑戦中`;
            default: return activity.name || 'アクティビティ中';
        }
    }

    // ステータスを日本語に変換
    getStatusText(status) {
        switch (status) {
            case 'online': return 'オンライン';
            case 'idle': return 'アイドル';
            case 'dnd': return '取り込み中';
            case 'offline': return 'オフライン';
            default: return '不明';
        }
    }

    // ステータス色を取得
    getStatusColor(status) {
        switch (status) {
            case 'online': return 'bg-green-500';
            case 'idle': return 'bg-yellow-500';
            case 'dnd': return 'bg-red-500';
            case 'offline': return 'bg-gray-500';
            default: return 'bg-gray-500';
        }
    }
}

// グローバルインスタンスを作成
window.discordAPI = new DiscordAPI();

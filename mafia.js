/*<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>لعبة المافيا - متعدد اللاعبين</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, sans-serif; }
        body { background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); min-height: 100vh; color: white; display: flex; justify-content: center; align-items: center; }
        .container { max-width: 500px; width: 100%; padding: 20px; text-align: center; }
        h1 { font-size: 2em; margin-bottom: 20px; color: #ff4757; text-shadow: 0 0 20px rgba(255,0,0,0.5); }
        h2 { font-size: 1.5em; margin-bottom: 15px; color: #f39c12; }
        .screen { display: none; animation: fadeIn 0.5s ease; }
        .screen.active { display: block; }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .box { background: rgba(255,255,255,0.1); padding: 25px; border-radius: 20px; margin-bottom: 20px; backdrop-filter: blur(10px); }
        input { width: 100%; padding: 15px; border: none; border-radius: 12px; font-size: 1.2em; background: rgba(255,255,255,0.2); color: white; text-align: center; margin-bottom: 15px; }
        input::placeholder { color: rgba(255,255,255,0.6); }
        .btn { background: linear-gradient(135deg, #ff4757, #ff6b81); color: white; border: none; padding: 15px 30px; font-size: 1.1em; border-radius: 50px; cursor: pointer; display: inline-block; margin: 8px; min-width: 150px; transition: transform 0.3s, box-shadow 0.3s; }
        .btn:hover { transform: scale(1.05); box-shadow: 0 10px 30px rgba(255,71,87,0.4); }
        .btn-secondary { background: linear-gradient(135deg, #3742fa, #5352ed); }
        .btn-success { background: linear-gradient(135deg, #2ed573, #7bed9f); }
        .room-code { font-size: 3em; font-weight: bold; color: #f39c12; letter-spacing: 10px; margin: 20px 0; background: rgba(0,0,0,0.3); padding: 20px; border-radius: 15px; font-family: monospace; }
        .players-list { text-align: right; margin: 15px 0; }
        .player-item { background: rgba(255,255,255,0.1); padding: 12px 20px; border-radius: 10px; margin: 8px 0; display: flex; justify-content: space-between; align-items: center; }
        .player-item.you { border: 2px solid #2ed573; }
        .player-name { font-weight: bold; }
        .player-status { font-size: 0.9em; opacity: 0.7; }
        .card-container { perspective: 1000px; margin: 30px auto; width: 220px; height: 320px; }
        .card { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.8s; cursor: pointer; }
        .card.flipped { transform: rotateY(180deg); }
        .card-face { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; box-shadow: 0 20px 50px rgba(0,0,0,0.4); }
        .card-back { background: linear-gradient(135deg, #2c3e50, #34495e); border: 4px solid #f39c12; }
        .card-back::before { content: "🎭"; font-size: 5em; }
        .card-back::after { content: "اضغط للكشف"; font-size: 1em; margin-top: 15px; opacity: 0.7; }
        .card-front { transform: rotateY(180deg); padding: 20px; text-align: center; }
        .card-front.mafia { background: linear-gradient(135deg, #c0392b, #e74c3c); border: 4px solid #ff0000; }
        .card-front.police { background: linear-gradient(135deg, #2980b9, #3498db); border: 4px solid #00d9ff; }
        .card-front.citizen { background: linear-gradient(135deg, #27ae60, #2ecc71); border: 4px solid #fff; }
        .card-icon { font-size: 4em; margin-bottom: 15px; }
        .card-role { font-size: 1.8em; font-weight: bold; }
.card-desc { font-size: 1em; opacity: 0.9; margin-top: 10px; }
        .timer { font-size: 4em; color: #ff4757; margin: 20px 0; }
        .phase-badge { background: linear-gradient(135deg, #f39c12, #e67e22); padding: 10px 25px; border-radius: 30px; display: inline-block; margin: 10px 0; font-size: 1.2em; }
        .night-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: #000; display: none; justify-content: center; align-items: center; flex-direction: column; z-index: 1000; }
        .night-overlay.active { display: flex; }
        .night-overlay h2 { color: #ff4757; margin-bottom: 20px; }
        .mafia-partner { background: rgba(255,71,87,0.2); padding: 20px; border-radius: 15px; border: 2px solid #ff4757; margin: 15px; }
        .mafia-partner h3 { color: #ff4757; margin-bottom: 10px; }
        .partner-name { font-size: 1.8em; color: #fff; }
        .waiting-msg { opacity: 0.7; font-size: 1.1em; margin: 20px 0; }
        .copy-btn { background: rgba(255,255,255,0.2); border: none; padding: 10px 20px; border-radius: 10px; color: white; cursor: pointer; margin-top: 10px; }
        .copy-btn:hover { background: rgba(255,255,255,0.3); }
        .instructions { background: rgba(255,255,255,0.05); padding: 15px; border-radius: 12px; margin: 15px 0; text-align: right; line-height: 1.8; font-size: 0.95em; }
        .share-section { margin: 20px 0; padding: 15px; background: rgba(0,0,0,0.2); border-radius: 12px; }
        .share-link { word-break: break-all; background: rgba(255,255,255,0.1); padding: 10px; border-radius: 8px; margin: 10px 0; font-size: 0.85em; }
        .action-panel { background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; margin: 15px 0; }
        .target-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; margin: 15px 0; }
        .target-card { background: rgba(255,255,255,0.1); padding: 15px 10px; border-radius: 12px; cursor: pointer; transition: all 0.3s; border: 3px solid transparent; }
        .target-card:hover { background: rgba(255,255,255,0.2); transform: translateY(-3px); }
        .target-card.selected { border-color: #ff4757; background: rgba(255,71,87,0.3); }
        .target-card .icon { font-size: 2em; margin-bottom: 5px; }
        .target-card .name { font-size: 0.9em; }
        .result-box { padding: 30px; text-align: center; }
        .result-icon { font-size: 5em; margin-bottom: 15px; }
        .result-title { font-size: 2em; margin-bottom: 10px; }
        .result-mafia { color: #ff4757; }
        .result-citizens { color: #2ed573; }
        .qr-container { background: white; padding: 20px; border-radius: 15px; display: inline-block; margin: 15px 0; }
        #qr-code { width: 200px; height: 200px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎭 المافيا</h1>
        
        <!-- الشاشة الرئيسية -->
        <div id="home-screen" class="screen active">
            <div class="box">
                <h2>مرحباً باللعبة!</h2>
                <p style="margin-bottom:20px;opacity:0.8;">العب مع أصدقائك على أجهزتهم</p>
                <button class="btn" onclick="showScreen('create-screen')">🎮 إنشاء غرفة جديدة</button>
                <button class="btn btn-secondary" onclick="showScreen('join-screen')">🚪 الانضمام لغرفة</button>
            </div>
            <div class="instructions">
                <strong>📋 كيف تلعب:</strong><br>
                1. لاعب واحد ينشئ الغرفة<br>
                2. يشارك الرابط مع الأصدقاء<br>
                3. كل لاعب يرى ورقته على جهازه!
            </div>
        </div>

        <!-- إنشاء غرفة -->
        <div id="create-screen" class="screen">
            <div class="box">
                <h2>🎮 إنشاء غرفة</h2>
                <input type="text" id="host-name" placeholder="اسمك" maxlength="15">
<input type="number" id="player-count" placeholder="عدد اللاعبين (5-12)" min="5" max="12" value="6">
                <button class="btn btn-success" onclick="createRoom()">✨ إنشاء الغرفة</button>
                <button class="btn btn-secondary" onclick="showScreen('home-screen')">⬅️ رجوع</button>
            </div>
        </div>

        <!-- الانضمام لغرفة -->
        <div id="join-screen" class="screen">
            <div class="box">
                <h2>🚪 الانضمام لغرفة</h2>
                <input type="text" id="room-code-input" placeholder="رمز الغرفة" maxlength="6" style="text-transform:uppercase;letter-spacing:5px;font-size:1.5em;">
                <input type="text" id="player-name" placeholder="اسمك" maxlength="15">
                <button class="btn btn-success" onclick="joinRoom()">🎯 انضمام</button>
                <button class="btn btn-secondary" onclick="showScreen('home-screen')">⬅️ رجوع</button>
            </div>
        </div>

        <!-- غرفة الانتظار (المضيف) -->
        <div id="lobby-host-screen" class="screen">
            <div class="box">
                <h2>🏠 غرفتك</h2>
                <div class="room-code" id="display-room-code">ABC123</div>
                
                <div class="share-section">
                    <p>📤 شارك هذا الرابط مع الأصدقاء:</p>
                    <div class="share-link" id="share-link"></div>
                    <button class="copy-btn" onclick="copyLink()">📋 نسخ الرابط</button>
                </div>
                
                <div class="qr-container">
                    <canvas id="qr-code"></canvas>
                </div>
                
                <h3 style="margin:15px 0;">اللاعبون (<span id="player-count-display">1</span>/<span id="max-players">6</span>)</h3>
                <div class="players-list" id="players-list"></div>
                
                <button class="btn" id="start-game-btn" onclick="hostStartGame()" disabled>🎲 ابدأ اللعبة</button>
            </div>
        </div>

        <!-- غرفة الانتظار (اللاعب) -->
        <div id="lobby-player-screen" class="screen">
            <div class="box">
                <h2>🏠 غرفة اللعب</h2>
                <div class="room-code" id="display-room-code-player"></div>
                
                <h3 style="margin:15px 0;">اللاعبون</h3>
                <div class="players-list" id="players-list-player"></div>
                
                <p class="waiting-msg">⏳ في انتظار المضيف لبدء اللعبة...</p>
            </div>
        </div>

        <!-- كشف الورقة -->
        <div id="card-screen" class="screen">
            <div class="box">
                <h2>🃏 ورقتك السرية</h2>
                <p style="opacity:0.7;margin-bottom:10px;">اضغط على الورقة لكشف دورك</p>
                
                <div class="card-container" onclick="flipMyCard()">
                    <div class="card" id="my-card">
                        <div class="card-face card-back"></div>
                        <div class="card-face card-front" id="my-card-front">
                            <div class="card-icon" id="my-card-icon">🔴</div>
                            <div class="card-role" id="my-card-role">مافيا</div>
                            <div class="card-desc" id="my-card-desc"></div>
                        </div>
                    </div>
                </div>
                
                <div id="mafia-info" style="display:none;">
                    <div class="mafia-partner">
                        <h3>🤝 شريكك في المافيا:</h3>
                        <div class="partner-name" id="partner-name"></div>
                    </div>
                </div>
                
                <button class="btn" id="ready-btn" style="display:none;" onclick="playerReady()">✅ جاهز</button>
            </div>
        </div>
<!-- مرحلة النهار -->
        <div id="day-screen" class="screen">
            <div class="box">
                <div class="phase-badge">☀️ النهار - الجولة <span id="round-num">1</span></div>
                <h2>💬 وقت النقاش</h2>
                <div class="timer" id="discussion-timer">02:00</div>
                <p>ناقشوا واكتشفوا من هي المافيا!</p>
                
                <div id="host-day-controls" style="display:none;margin-top:20px;">
                    <button class="btn" onclick="startVoting()">🗳️ بدء التصويت</button>
                </div>
            </div>
        </div>

        <!-- مرحلة التصويت -->
        <div id="vote-screen" class="screen">
            <div class="box">
                <div class="phase-badge">🗳️ التصويت</div>
                <h2>اختر المشتبه به</h2>
                <div class="target-grid" id="vote-targets"></div>
                <button class="btn" id="confirm-vote-btn" onclick="submitVote()" disabled>✅ تأكيد التصويت</button>
            </div>
        </div>

        <!-- مرحلة الليل -->
        <div id="night-screen" class="screen">
            <div class="box" style="background:rgba(0,0,0,0.5);">
                <div class="phase-badge" style="background:linear-gradient(135deg,#2c3e50,#34495e);">🌙 الليل</div>
                <h2 id="night-title">الجميع نائمون...</h2>
                <p id="night-desc" class="waiting-msg"></p>
                
                <div id="mafia-action" style="display:none;">
                    <h3 style="color:#ff4757;margin:15px 0;">🔪 اختر ضحيتك</h3>
                    <div class="target-grid" id="mafia-targets"></div>
                    <button class="btn btn-danger" id="confirm-kill-btn" onclick="submitKill()" disabled>🔪 تأكيد</button>
                </div>
                
                <div id="police-action" style="display:none;">
                    <h3 style="color:#3498db;margin:15px 0;">🛡️ اختر من تحمي</h3>
                    <div class="target-grid" id="police-targets"></div>
                    <button class="btn btn-success" id="confirm-protect-btn" onclick="submitProtect()" disabled>🛡️ حماية</button>
                </div>
            </div>
        </div>

        <!-- نتيجة الصباح -->
        <div id="morning-screen" class="screen">
            <div class="box">
                <div class="phase-badge">🌅 الصباح</div>
                <div class="result-box">
                    <div class="result-icon" id="morning-icon">💀</div>
                    <div id="morning-message"></div>
                </div>
                <div id="host-morning-controls" style="display:none;">
                    <button class="btn" onclick="continueGame()">➡️ متابعة</button>
                </div>
            </div>
        </div>

        <!-- نهاية اللعبة -->
        <div id="gameover-screen" class="screen">
            <div class="box">
                <div class="result-box">
                    <div class="result-icon" id="final-icon">🏆</div>
                    <div class="result-title" id="final-title"></div>
                    <p id="final-desc"></p>
                </div>
                <div id="roles-reveal" style="text-align:right;margin:20px 0;"></div>
                <button class="btn" onclick="location.reload()">🔄 لعبة جديدة</button>
            </div>
        </div>
    </div>

    <div class="night-overlay" id="night-overlay">
        <h2>🌙 الليل حلّ...</h2>
        <div class="timer" id="night-timer">5</div>
    </div>

    <script>
        // ========== إعدادات اللعبة ==========
        const STORAGE_KEY = 'mafia_game_';
        let gameData = null;
        let myPlayerId = null;
        let isHost = false;
        let pollInterval = null;

        const ROLES = {
            mafia: { name: 'مافيا', icon: '🔴', color: 'mafia', desc: 'اقتل المواطنين دون أن يكتشفوك' },
            police: { name: 'شرطي', icon: '🔵', color: 'police', desc: 'احمِ لاعباً واحداً كل ليلة' },
            citizen: { name: 'مواطن صالح', icon: '🟢', color: 'citizen', desc: 'اكتشف المافيا وصوّت ضدهم' }
        };
// ========== وظائف مساعدة ==========
        function generateRoomCode() {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
            let code = '';
            for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
            return code;
        }

        function generatePlayerId() {
            return 'p_' + Math.random().toString(36).substr(2, 9);
        }

        function showScreen(screenId) {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.getElementById(screenId).classList.add('active');
        }

        function saveGame() {
            if (gameData && gameData.roomCode) {
                localStorage.setItem(STORAGE_KEY + gameData.roomCode, JSON.stringify(gameData));
            }
        }

        function loadGame(roomCode) {
            const data = localStorage.getItem(STORAGE_KEY + roomCode);
            return data ? JSON.parse(data) : null;
        }

        function shuffle(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        // ========== إنشاء غرفة ==========
        function createRoom() {
            const hostName = document.getElementById('host-name').value.trim() || 'المضيف';
            const playerCount = parseInt(document.getElementById('player-count').value) || 6;
            
            if (playerCount < 5 || playerCount > 12) {
                document.getElementById('player-count').style.border = '2px solid #ff4757';
                return;
            }

            const roomCode = generateRoomCode();
            myPlayerId = generatePlayerId();
            isHost = true;

            gameData = {
                roomCode: roomCode,
                hostId: myPlayerId,
                maxPlayers: playerCount,
                players: [{
                    id: myPlayerId,
                    name: hostName,
                    role: null,
                    alive: true,
                    ready: false,
                    isHost: true
                }],
                phase: 'lobby',
                round: 1,
                votes: {},
                mafiaTarget: null,
                policeProtection: null,
                lastUpdate: Date.now()
            };

            saveGame();
            showLobbyHost();
        }

        function showLobbyHost() {
            document.getElementById('display-room-code').textContent = gameData.roomCode;
            document.getElementById('max-players').textContent = gameData.maxPlayers;
            
            const shareUrl = window.location.origin + window.location.pathname + '?room=' + gameData.roomCode;
            document.getElementById('share-link').textContent = shareUrl;
            
            // QR Code (simple implementation)
            generateQR(shareUrl);
            
            updatePlayersListHost();
            showScreen('lobby-host-screen');
            
            // بدء الاستماع للتحديثات
            startPolling();
        }

        function generateQR(url) {
            const canvas = document.getElementById('qr-code');
            const ctx = canvas.getContext('2d');
            canvas.width = 200;
            canvas.height = 200;
            
            // رسم QR بسيط (في التطبيق الحقيقي استخدم مكتبة QR)
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, 200, 200);
            ctx.fillStyle = '#000';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('امسح الكود أو', 100, 80);
            ctx.fillText('انسخ الرابط', 100, 100);
            ctx.font = '20px Arial';
            ctx.fillText(gameData.roomCode, 100, 140);
        }
function copyLink() {
            const shareUrl = window.location.origin + window.location.pathname + '?room=' + gameData.roomCode;
            navigator.clipboard.writeText(shareUrl).then(() => {
                const btn = document.querySelector('.copy-btn');
                btn.textContent = '✅ تم النسخ!';
                setTimeout(() => btn.textContent = '📋 نسخ الرابط', 2000);
            });
        }

        function updatePlayersListHost() {
            const list = document.getElementById('players-list');
            list.innerHTML = gameData.players.map(p => 
                '<div class="player-item' + (p.id === myPlayerId ? ' you' : '') + '">' +
                '<span class="player-name">' + (p.isHost ? '👑 ' : '👤 ') + p.name + '</span>' +
                '<span class="player-status">' + (p.id === myPlayerId ? '(أنت)' : '') + '</span>' +
                '</div>'
            ).join('');
            
            document.getElementById('player-count-display').textContent = gameData.players.length;
            
            const canStart = gameData.players.length >= 5 && gameData.players.length <= gameData.maxPlayers;
            document.getElementById('start-game-btn').disabled = !canStart;
        }

        // ========== الانضمام لغرفة ==========
        function joinRoom() {
            const roomCode = document.getElementById('room-code-input').value.trim().toUpperCase();
            const playerName = document.getElementById('player-name').value.trim() || 'لاعب';
            
            if (roomCode.length !== 6) {
                document.getElementById('room-code-input').style.border = '2px solid #ff4757';
                return;
            }

            gameData = loadGame(roomCode);
            
            if (!gameData) {
                document.getElementById('room-code-input').style.border = '2px solid #ff4757';
                return;
            }

            if (gameData.players.length >= gameData.maxPlayers) {
                document.getElementById('room-code-input').placeholder = 'الغرفة ممتلئة!';
                return;
            }

            if (gameData.phase !== 'lobby') {
                document.getElementById('room-code-input').placeholder = 'اللعبة بدأت!';
                return;
            }

            myPlayerId = generatePlayerId();
            isHost = false;

            gameData.players.push({
                id: myPlayerId,
                name: playerName,
                role: null,
                alive: true,
                ready: false,
                isHost: false
            });

            gameData.lastUpdate = Date.now();
            saveGame();
            showLobbyPlayer();
        }

        function showLobbyPlayer() {
            document.getElementById('display-room-code-player').textContent = gameData.roomCode;
            updatePlayersListPlayer();
            showScreen('lobby-player-screen');
            startPolling();
        }

        function updatePlayersListPlayer() {
            const list = document.getElementById('players-list-player');
            list.innerHTML = gameData.players.map(p => 
                '<div class="player-item' + (p.id === myPlayerId ? ' you' : '') + '">' +
                '<span class="player-name">' + (p.isHost ? '👑 ' : '👤 ') + p.name + '</span>' +
                '<span class="player-status">' + (p.id === myPlayerId ? '(أنت)' : '') + '</span>' +
                '</div>'
            ).join('');
        }

        // ========== بدء اللعبة ==========
        function hostStartGame() {
            if (!isHost || gameData.players.length < 5) return;

            // توزيع الأدوار
            const roles = ['mafia', 'mafia', 'police'];
            while (roles.length < gameData.players.length) roles.push('citizen');
            shuffle(roles);
            
            gameData.players.forEach((p, i) => { p.role = roles[i]; });
            gameData.phase = 'card-reveal';
            gameData.lastUpdate = Date.now();
            saveGame();
            
            showCardScreen();
        }


----------------------------------------------------------------



<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>لعبة المافيا - متعدد اللاعبين</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, sans-serif; }
        body { background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460); min-height: 100vh; color: white; display: flex; justify-content: center; align-items: center; }
        .container { max-width: 500px; width: 100%; padding: 20px; text-align: center; }
        h1 { font-size: 2em; margin-bottom: 20px; color: #ff4757; text-shadow: 0 0 20px rgba(255,0,0,0.5); }
        h2 { font-size: 1.5em; margin-bottom: 15px; color: #f39c12; }
        .screen { display: none; animation: fadeIn 0.5s ease; }
        .screen.active { display: block; }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .box { background: rgba(255,255,255,0.1); padding: 25px; border-radius: 20px; margin-bottom: 20px; backdrop-filter: blur(10px); }
        input { width: 100%; padding: 15px; border: none; border-radius: 12px; font-size: 1.2em; background: rgba(255,255,255,0.2); color: white; text-align: center; margin-bottom: 15px; }
        input::placeholder { color: rgba(255,255,255,0.6); }
        .btn { background: linear-gradient(135deg, #ff4757, #ff6b81); color: white; border: none; padding: 15px 30px; font-size: 1.1em; border-radius: 50px; cursor: pointer; display: inline-block; margin: 8px; min-width: 150px; transition: transform 0.3s, box-shadow 0.3s; }
        .btn:hover { transform: scale(1.05); box-shadow: 0 10px 30px rgba(255,71,87,0.4); }
        .btn-secondary { background: linear-gradient(135deg, #3742fa, #5352ed); }
        .btn-success { background: linear-gradient(135deg, #2ed573, #7bed9f); }
        .room-code { font-size: 3em; font-weight: bold; color: #f39c12; letter-spacing: 10px; margin: 20px 0; background: rgba(0,0,0,0.3); padding: 20px; border-radius: 15px; font-family: monospace; }
        .players-list { text-align: right; margin: 15px 0; }
        .player-item { background: rgba(255,255,255,0.1); padding: 12px 20px; border-radius: 10px; margin: 8px 0; display: flex; justify-content: space-between; align-items: center; }
        .player-item.you { border: 2px solid #2ed573; }
        .player-name { font-weight: bold; }
        .player-status { font-size: 0.9em; opacity: 0.7; }
        .card-container { perspective: 1000px; margin: 30px auto; width: 220px; height: 320px; }
        .card { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 0.8s; cursor: pointer; }
        .card.flipped { transform: rotateY(180deg); }
        .card-face { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; box-shadow: 0 20px 50px rgba(0,0,0,0.4); }
        .card-back { background: linear-gradient(135deg, #2c3e50, #34495e); border: 4px solid #f39c12; }
        .card-back::before { content: "🎭"; font-size: 5em; }
        .card-back::after { content: "اضغط للكشف"; font-size: 1em; margin-top: 15px; opacity: 0.7; }
        .card-front { transform: rotateY(180deg); padding: 20px; text-align: center; }
        .card-front.mafia { background: linear-gradient(135deg, #c0392b, #e74c3c); border: 4px solid #ff0000; }
        .card-front.police { background: linear-gradient(135deg, #2980b9, #3498db); border: 4px solid #00d9ff; }
        .card-front.citizen { background: linear-gradient(135deg, #27ae60, #2ecc71); border: 4px solid #fff; }
        .card-icon { font-size: 4em; margin-bottom: 15px; }
        .card-role { font-size: 1.8em; font-weight: bold; }
.card-desc { font-size: 1em; opacity: 0.9; margin-top: 10px; }
        .timer { font-size: 4em; color: #ff4757; margin: 20px 0; }
        .phase-badge { background: linear-gradient(135deg, #f39c12, #e67e22); padding: 10px 25px; border-radius: 30px; display: inline-block; margin: 10px 0; font-size: 1.2em; }
        .night-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: #000; display: none; justify-content: center; align-items: center; flex-direction: column; z-index: 1000; }
        .night-overlay.active { display: flex; }
        .night-overlay h2 { color: #ff4757; margin-bottom: 20px; }
        .mafia-partner { background: rgba(255,71,87,0.2); padding: 20px; border-radius: 15px; border: 2px solid #ff4757; margin: 15px; }
        .mafia-partner h3 { color: #ff4757; margin-bottom: 10px; }
        .partner-name { font-size: 1.8em; color: #fff; }
        .waiting-msg { opacity: 0.7; font-size: 1.1em; margin: 20px 0; }
        .copy-btn { background: rgba(255,255,255,0.2); border: none; padding: 10px 20px; border-radius: 10px; color: white; cursor: pointer; margin-top: 10px; }
        .copy-btn:hover { background: rgba(255,255,255,0.3); }
        .instructions { background: rgba(255,255,255,0.05); padding: 15px; border-radius: 12px; margin: 15px 0; text-align: right; line-height: 1.8; font-size: 0.95em; }
        .share-section { margin: 20px 0; padding: 15px; background: rgba(0,0,0,0.2); border-radius: 12px; }
        .share-link { word-break: break-all; background: rgba(255,255,255,0.1); padding: 10px; border-radius: 8px; margin: 10px 0; font-size: 0.85em; }
        .action-panel { background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; margin: 15px 0; }
        .target-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; margin: 15px 0; }
        .target-card { background: rgba(255,255,255,0.1); padding: 15px 10px; border-radius: 12px; cursor: pointer; transition: all 0.3s; border: 3px solid transparent; }
        .target-card:hover { background: rgba(255,255,255,0.2); transform: translateY(-3px); }
        .target-card.selected { border-color: #ff4757; background: rgba(255,71,87,0.3); }
        .target-card .icon { font-size: 2em; margin-bottom: 5px; }
        .target-card .name { font-size: 0.9em; }
        .result-box { padding: 30px; text-align: center; }
        .result-icon { font-size: 5em; margin-bottom: 15px; }
        .result-title { font-size: 2em; margin-bottom: 10px; }
        .result-mafia { color: #ff4757; }
        .result-citizens { color: #2ed573; }
        .qr-container { background: white; padding: 20px; border-radius: 15px; display: inline-block; margin: 15px 0; }
        #qr-code { width: 200px; height: 200px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎭 المافيا</h1>
        
        <!-- الشاشة الرئيسية -->
        <div id="home-screen" class="screen active">
            <div class="box">
                <h2>مرحباً باللعبة!</h2>
                <p style="margin-bottom:20px;opacity:0.8;">العب مع أصدقائك على أجهزتهم</p>
                <button class="btn" onclick="showScreen('create-screen')">🎮 إنشاء غرفة جديدة</button>
                <button class="btn btn-secondary" onclick="showScreen('join-screen')">🚪 الانضمام لغرفة</button>
            </div>
            <div class="instructions">
                <strong>📋 كيف تلعب:</strong><br>
                1. لاعب واحد ينشئ الغرفة<br>
                2. يشارك الرابط مع الأصدقاء<br>
                3. كل لاعب يرى ورقته على جهازه!
            </div>
        </div>

        <!-- إنشاء غرفة -->
        <div id="create-screen" class="screen">
            <div class="box">
                <h2>🎮 إنشاء غرفة</h2>
                <input type="text" id="host-name" placeholder="اسمك" maxlength="15">
<input type="number" id="player-count" placeholder="عدد اللاعبين (5-12)" min="5" max="12" value="6">
                <button class="btn btn-success" onclick="createRoom()">✨ إنشاء الغرفة</button>
                <button class="btn btn-secondary" onclick="showScreen('home-screen')">⬅️ رجوع</button>
            </div>
        </div>

        <!-- الانضمام لغرفة -->
        <div id="join-screen" class="screen">
            <div class="box">
                <h2>🚪 الانضمام لغرفة</h2>
                <input type="text" id="room-code-input" placeholder="رمز الغرفة" maxlength="6" style="text-transform:uppercase;letter-spacing:5px;font-size:1.5em;">
                <input type="text" id="player-name" placeholder="اسمك" maxlength="15">
                <button class="btn btn-success" onclick="joinRoom()">🎯 انضمام</button>
                <button class="btn btn-secondary" onclick="showScreen('home-screen')">⬅️ رجوع</button>
            </div>
        </div>

        <!-- غرفة الانتظار (المضيف) -->
        <div id="lobby-host-screen" class="screen">
            <div class="box">
                <h2>🏠 غرفتك</h2>
                <div class="room-code" id="display-room-code">ABC123</div>
                
                <div class="share-section">
                    <p>📤 شارك هذا الرابط مع الأصدقاء:</p>
                    <div class="share-link" id="share-link"></div>
                    <button class="copy-btn" onclick="copyLink()">📋 نسخ الرابط</button>
                </div>
                
                <div class="qr-container">
                    <canvas id="qr-code"></canvas>
                </div>
                
                <h3 style="margin:15px 0;">اللاعبون (<span id="player-count-display">1</span>/<span id="max-players">6</span>)</h3>
                <div class="players-list" id="players-list"></div>
                
                <button class="btn" id="start-game-btn" onclick="hostStartGame()" disabled>🎲 ابدأ اللعبة</button>
            </div>
        </div>

        <!-- غرفة الانتظار (اللاعب) -->
        <div id="lobby-player-screen" class="screen">
            <div class="box">
                <h2>🏠 غرفة اللعب</h2>
                <div class="room-code" id="display-room-code-player"></div>
                
                <h3 style="margin:15px 0;">اللاعبون</h3>
                <div class="players-list" id="players-list-player"></div>
                
                <p class="waiting-msg">⏳ في انتظار المضيف لبدء اللعبة...</p>
            </div>
        </div>

        <!-- كشف الورقة -->
        <div id="card-screen" class="screen">
            <div class="box">
                <h2>🃏 ورقتك السرية</h2>
                <p style="opacity:0.7;margin-bottom:10px;">اضغط على الورقة لكشف دورك</p>
                
                <div class="card-container" onclick="flipMyCard()">
                    <div class="card" id="my-card">
                        <div class="card-face card-back"></div>
                        <div class="card-face card-front" id="my-card-front">
                            <div class="card-icon" id="my-card-icon">🔴</div>
                            <div class="card-role" id="my-card-role">مافيا</div>
                            <div class="card-desc" id="my-card-desc"></div>
                        </div>
                    </div>
                </div>
                
                <div id="mafia-info" style="display:none;">
                    <div class="mafia-partner">
                        <h3>🤝 شريكك في المافيا:</h3>
                        <div class="partner-name" id="partner-name"></div>
                    </div>
                </div>
                
                <button class="btn" id="ready-btn" style="display:none;" onclick="playerReady()">✅ جاهز</button>
            </div>
        </div>
<!-- مرحلة النهار -->
        <div id="day-screen" class="screen">
            <div class="box">
                <div class="phase-badge">☀️ النهار - الجولة <span id="round-num">1</span></div>
                <h2>💬 وقت النقاش</h2>
                <div class="timer" id="discussion-timer">02:00</div>
                <p>ناقشوا واكتشفوا من هي المافيا!</p>
                
                <div id="host-day-controls" style="display:none;margin-top:20px;">
                    <button class="btn" onclick="startVoting()">🗳️ بدء التصويت</button>
                </div>
            </div>
        </div>

        <!-- مرحلة التصويت -->
        <div id="vote-screen" class="screen">
            <div class="box">
                <div class="phase-badge">🗳️ التصويت</div>
                <h2>اختر المشتبه به</h2>
                <div class="target-grid" id="vote-targets"></div>
                <button class="btn" id="confirm-vote-btn" onclick="submitVote()" disabled>✅ تأكيد التصويت</button>
            </div>
        </div>

        <!-- مرحلة الليل -->
        <div id="night-screen" class="screen">
            <div class="box" style="background:rgba(0,0,0,0.5);">
                <div class="phase-badge" style="background:linear-gradient(135deg,#2c3e50,#34495e);">🌙 الليل</div>
                <h2 id="night-title">الجميع نائمون...</h2>
                <p id="night-desc" class="waiting-msg"></p>
                
                <div id="mafia-action" style="display:none;">
                    <h3 style="color:#ff4757;margin:15px 0;">🔪 اختر ضحيتك</h3>
                    <div class="target-grid" id="mafia-targets"></div>
                    <button class="btn btn-danger" id="confirm-kill-btn" onclick="submitKill()" disabled>🔪 تأكيد</button>
                </div>
                
                <div id="police-action" style="display:none;">
                    <h3 style="color:#3498db;margin:15px 0;">🛡️ اختر من تحمي</h3>
                    <div class="target-grid" id="police-targets"></div>
                    <button class="btn btn-success" id="confirm-protect-btn" onclick="submitProtect()" disabled>🛡️ حماية</button>
                </div>
            </div>
        </div>

        <!-- نتيجة الصباح -->
        <div id="morning-screen" class="screen">
            <div class="box">
                <div class="phase-badge">🌅 الصباح</div>
                <div class="result-box">
                    <div class="result-icon" id="morning-icon">💀</div>
                    <div id="morning-message"></div>
                </div>
                <div id="host-morning-controls" style="display:none;">
                    <button class="btn" onclick="continueGame()">➡️ متابعة</button>
                </div>
            </div>
        </div>

        <!-- نهاية اللعبة -->
        <div id="gameover-screen" class="screen">
            <div class="box">
                <div class="result-box">
                    <div class="result-icon" id="final-icon">🏆</div>
                    <div class="result-title" id="final-title"></div>
                    <p id="final-desc"></p>
                </div>
                <div id="roles-reveal" style="text-align:right;margin:20px 0;"></div>
                <button class="btn" onclick="location.reload()">🔄 لعبة جديدة</button>
            </div>
        </div>
    </div>

    <div class="night-overlay" id="night-overlay">
        <h2>🌙 الليل حلّ...</h2>
        <div class="timer" id="night-timer">5</div>
    </div>

    <script>
        // ========== إعدادات اللعبة ==========
        const STORAGE_KEY = 'mafia_game_';
        let gameData = null;
        let myPlayerId = null;
        let isHost = false;
        let pollInterval = null;

        const ROLES = {
            mafia: { name: 'مافيا', icon: '🔴', color: 'mafia', desc: 'اقتل المواطنين دون أن يكتشفوك' },
            police: { name: 'شرطي', icon: '🔵', color: 'police', desc: 'احمِ لاعباً واحداً كل ليلة' },
            citizen: { name: 'مواطن صالح', icon: '🟢', color: 'citizen', desc: 'اكتشف المافيا وصوّت ضدهم' }
        };
// ========== وظائف مساعدة ==========
        function generateRoomCode() {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
            let code = '';
            for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
            return code;
        }

        function generatePlayerId() {
            return 'p_' + Math.random().toString(36).substr(2, 9);
        }

        function showScreen(screenId) {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.getElementById(screenId).classList.add('active');
        }

        function saveGame() {
            if (gameData && gameData.roomCode) {
                localStorage.setItem(STORAGE_KEY + gameData.roomCode, JSON.stringify(gameData));
            }
        }

        function loadGame(roomCode) {
            const data = localStorage.getItem(STORAGE_KEY + roomCode);
            return data ? JSON.parse(data) : null;
        }

        function shuffle(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        // ========== إنشاء غرفة ==========
        function createRoom() {
            const hostName = document.getElementById('host-name').value.trim() || 'المضيف';
            const playerCount = parseInt(document.getElementById('player-count').value) || 6;
            
            if (playerCount < 5 || playerCount > 12) {
                document.getElementById('player-count').style.border = '2px solid #ff4757';
                return;
            }

            const roomCode = generateRoomCode();
            myPlayerId = generatePlayerId();
            isHost = true;

            gameData = {
                roomCode: roomCode,
                hostId: myPlayerId,
                maxPlayers: playerCount,
                players: [{
                    id: myPlayerId,
                    name: hostName,
                    role: null,
                    alive: true,
                    ready: false,
                    isHost: true
                }],
                phase: 'lobby',
                round: 1,
                votes: {},
                mafiaTarget: null,
                policeProtection: null,
                lastUpdate: Date.now()
            };

            saveGame();
            showLobbyHost();
        }

        function showLobbyHost() {
            document.getElementById('display-room-code').textContent = gameData.roomCode;
            document.getElementById('max-players').textContent = gameData.maxPlayers;
            
            const shareUrl = window.location.origin + window.location.pathname + '?room=' + gameData.roomCode;
            document.getElementById('share-link').textContent = shareUrl;
            
            // QR Code (simple implementation)
            generateQR(shareUrl);
            
            updatePlayersListHost();
            showScreen('lobby-host-screen');
            
            // بدء الاستماع للتحديثات
            startPolling();
        }

        function generateQR(url) {
            const canvas = document.getElementById('qr-code');
            const ctx = canvas.getContext('2d');
            canvas.width = 200;
            canvas.height = 200;
            
            // رسم QR بسيط (في التطبيق الحقيقي استخدم مكتبة QR)
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, 200, 200);
            ctx.fillStyle = '#000';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('امسح الكود أو', 100, 80);
            ctx.fillText('انسخ الرابط', 100, 100);
            ctx.font = '20px Arial';
            ctx.fillText(gameData.roomCode, 100, 140);
        }
function copyLink() {
            const shareUrl = window.location.origin + window.location.pathname + '?room=' + gameData.roomCode;
            navigator.clipboard.writeText(shareUrl).then(() => {
                const btn = document.querySelector('.copy-btn');
                btn.textContent = '✅ تم النسخ!';
                setTimeout(() => btn.textContent = '📋 نسخ الرابط', 2000);
            });
        }

        function updatePlayersListHost() {
            const list = document.getElementById('players-list');
            list.innerHTML = gameData.players.map(p => 
                '<div class="player-item' + (p.id === myPlayerId ? ' you' : '') + '">' +
                '<span class="player-name">' + (p.isHost ? '👑 ' : '👤 ') + p.name + '</span>' +
                '<span class="player-status">' + (p.id === myPlayerId ? '(أنت)' : '') + '</span>' +
                '</div>'
            ).join('');
            
            document.getElementById('player-count-display').textContent = gameData.players.length;
            
            const canStart = gameData.players.length >= 5 && gameData.players.length <= gameData.maxPlayers;
            document.getElementById('start-game-btn').disabled = !canStart;
        }

        // ========== الانضمام لغرفة ==========
        function joinRoom() {
            const roomCode = document.getElementById('room-code-input').value.trim().toUpperCase();
            const playerName = document.getElementById('player-name').value.trim() || 'لاعب';
            
            if (roomCode.length !== 6) {
                document.getElementById('room-code-input').style.border = '2px solid #ff4757';
                return;
            }

            gameData = loadGame(roomCode);
            
            if (!gameData) {
                document.getElementById('room-code-input').style.border = '2px solid #ff4757';
                return;
            }

            if (gameData.players.length >= gameData.maxPlayers) {
                document.getElementById('room-code-input').placeholder = 'الغرفة ممتلئة!';
                return;
            }

            if (gameData.phase !== 'lobby') {
                document.getElementById('room-code-input').placeholder = 'اللعبة بدأت!';
                return;
            }

            myPlayerId = generatePlayerId();
            isHost = false;

            gameData.players.push({
                id: myPlayerId,
                name: playerName,
                role: null,
                alive: true,
                ready: false,
                isHost: false
            });

            gameData.lastUpdate = Date.now();
            saveGame();
            showLobbyPlayer();
        }

        function showLobbyPlayer() {
            document.getElementById('display-room-code-player').textContent = gameData.roomCode;
            updatePlayersListPlayer();
            showScreen('lobby-player-screen');
            startPolling();
        }

        function updatePlayersListPlayer() {
            const list = document.getElementById('players-list-player');
            list.innerHTML = gameData.players.map(p => 
                '<div class="player-item' + (p.id === myPlayerId ? ' you' : '') + '">' +
                '<span class="player-name">' + (p.isHost ? '👑 ' : '👤 ') + p.name + '</span>' +
                '<span class="player-status">' + (p.id === myPlayerId ? '(أنت)' : '') + '</span>' +
                '</div>'
            ).join('');
        }

        // ========== بدء اللعبة ==========
        function hostStartGame() {
            if (!isHost || gameData.players.length < 5) return;

            // توزيع الأدوار
            const roles = ['mafia', 'mafia', 'police'];
            while (roles.length < gameData.players.length) roles.push('citizen');
            shuffle(roles);
            
            gameData.players.forEach((p, i) => { p.role = roles[i]; });
            gameData.phase = 'card-reveal';
            gameData.lastUpdate = Date.now();
            saveGame();
            
            showCardScreen();
        }

 */
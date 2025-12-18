// بيانات اللاعبين (سيتم إضافة كل لاعب كعنصر في المصفوفة)
let players = [];
const TOTAL_PLAYERS = 7;
const MAFIA_COUNT = 2;
let gameStage = 0; // 0: تهيئة، 1: توزيع، 2: تعارف، 3: حديث، 4: تصويت، 5: اغتيال

// اللاعب الحالي الذي يشاهد الشاشة (لتجربة اللعبة على جهاز واحد)
const CURRENT_PLAYER_ID = 1; // نفترض أننا نشاهد من منظور اللاعب رقم 1

// *المراحل 1 و 2: خلط وتوزيع الأدوار*
function initializeGame() {
    const roles = Array(MAFIA_COUNT).fill('مافيا').concat(Array(TOTAL_PLAYERS - MAFIA_COUNT).fill('مواطن صالح'));

    // خلط الأدوار
    roles.sort(() => Math.random() - 0.5);

    // توزيع الأدوار على اللاعبين
    players = Array.from({ length: TOTAL_PLAYERS }, (_, i) => ({
        id: i + 1,
        name: لاعب ${i + 1},
        role: roles[i],
        isAlive: true
    }));

    document.getElementById('status-display').innerHTML = 'الورق جاهز للتوزيع. اضغط للمتابعة.';
    gameStage = 1; // جاهز للمرحلة 3 (الكشف)
    document.getElementById('next-stage-btn').innerText = 'المرحلة 3: الكشف عن الدور';
}

// *وظيفة للتحكم في تسلسل المراحل*
function nextStage() {
    gameStage++;
    switch (gameStage) {
        case 2:
            // *المرحلة 3: فتح الكرت والتعرف على الدور*
            displayPlayerCard();
            document.getElementById('status-display').innerHTML = 'لقد عرف كل لاعب دوره. استعدوا للتعارف السري.';
            document.getElementById('next-stage-btn').innerText = 'المرحلة 4: ليلة تعارف المافيا';
            break;
        case 3:
            // *المرحلة 4: تعارف المافيا (الليل)*
            startNightPhase('تعارف');
            document.getElementById('next-stage-btn').innerText = 'المرحلة 5: جولة الحديث (النهار)';
            break;
        case 4:
            // *المرحلة 5: جولة الحديث*
            startDayPhase();
            document.getElementById('status-display').innerHTML = 'النهار! جولة الحديث وتبادل الشكوك.';
            document.getElementById('next-stage-btn').innerText = 'المرحلة 6: بدء التصويت';
            break;
        case 5:
             // *المرحلة 6: التصويت (يتطلب واجهة تفاعلية)*
            startVotingPhase();
            document.getElementById('status-display').innerHTML = 'التصويت! اختاروا من تشكون أنه مافيا.';
            document.getElementById('next-stage-btn').innerText = 'انتهاء جولة التصويت';
            break;
        case 6:
            // *نهاية التصويت وعملية الإقصاء*
            handleVotingResult();
            document.getElementById('next-stage-btn').innerText = 'المرحلة 7: ليلة الاغتيال';
            break;
        case 7:
            // *المرحلة 7: ليلة الاغتيال (الليل)*
            startNightPhase('اغتيال');
            document.getElementById('next-stage-btn').innerText = 'المرحلة 8: تكرار المراحل';
            // يتم إعادة تعيين gameStage بعد هذه النقطة لتبدأ دورة جديدة (5, 6, 7...)
            break;
        // المزيد من المنطق للتحقق من الفوز والتكرار (المرحلة 8)...
    }
}

// *تنفيذ المرحلة 3*
function displayPlayerCard() {
    const player = players.find(p => p.id === CURRENT_PLAYER_ID);
    const cardEl = document.getElementById('player-card');
    const roleNameEl = document.getElementById('role-name');
    
    roleNameEl.innerText = player.role;
    cardEl.classList.remove('hidden');

    if (player.role === 'مافيا') {
        cardEl.classList.add('mafia-role');
    } else {
        cardEl.classList.remove('mafia-role');
    }
}

// *تنفيذ المرحلتين 4 و 7 (الليل)*
function startNightPhase(type) {
    const nightScreen = document.getElementById('night-screen');
    const player = players.find(p => p.id === CURRENT_PLAYER_ID);
    const partnersEl = document.getElementById('mafia-partners');

    // تظهر الشاشة السوداء للجميع لمدة 5 ثواني
    nightScreen.classList.remove('hidden');
    document.getElementById('game-container').classList.add('hidden');
    
    setTimeout(() => {
        nightScreen.classList.add('hidden');
        document.getElementById('game-container').classList.remove('hidden');
        
        // *منطق تعارف المافيا (خاص بالمرحلة 4)*
        if (type === 'تعارف' && player.role === 'مافيا') {
            const partners = players.filter(p => p.role === 'مافيا' && p.id !== CURRENT_PLAYER_ID);
            partnersEl.innerHTML = '<h4>شركاء المافيا:</h4>' + partners.map(p => p.name).join(', ');
        } else {
             partnersEl.innerHTML = '';
        }
        
        // *منطق اغتيال المافيا (خاص بالمرحلة 7)*
        if (type === 'اغتيال' && player.role === 'مافيا') {
            // هنا يجب أن يظهر للاعب المافيا قائمة باللاعبين الأحياء لاختيار هدف للاغتيال
        }

    }, 5000); // 5 ثواني كمدة الليل
}

// وظائف مساعدة (StartDayPhase, StartVotingPhase, handleVotingResult, CheckWinCondition) ...

initializeGame(); // تبدأ اللعبة تلقائياً
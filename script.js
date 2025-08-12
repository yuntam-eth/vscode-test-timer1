// 30秒タイマーのJavaScript
// グローバル変数の定義
let countdownTimer; // setIntervalのIDを保存する変数
let timeRemaining = 30; // 残り時間（秒）
let isRunning = false; // タイマーが動作中かどうかのフラグ

// DOM要素を取得
const countdownDisplay = document.getElementById('countdown'); // カウントダウン表示エリア
const startBtn = document.getElementById('startBtn'); // スタートボタン
const stopBtn = document.getElementById('stopBtn'); // ストップボタン

/**
 * タイマーを開始する関数
 */
function startTimer() {
    // 既にタイマーが動作している場合は何もしない
    if (isRunning) return;
    
    // タイマー開始時の状態に変更
    isRunning = true;
    startBtn.disabled = true; // スタートボタンを無効化
    stopBtn.disabled = false; // ストップボタンを有効化
    
    // 1秒ごとにカウントダウンを実行
    countdownTimer = setInterval(function() {
        // 残り時間を1秒減らす
        timeRemaining--;
        
        // 表示を更新
        updateDisplay();
        
        // 残り時間が0になった場合の処理
        if (timeRemaining <= 0) {
            finishTimer();
        }
    }, 1000);
}

/**
 * タイマーを停止する関数
 */
function stopTimer() {
    // タイマーが動作していない場合は何もしない
    if (!isRunning) return;
    
    // setIntervalを停止
    clearInterval(countdownTimer);
    
    // タイマーを初期状態にリセット
    resetTimer();
}

/**
 * タイマーを初期状態にリセットする関数
 */
function resetTimer() {
    isRunning = false;
    timeRemaining = 30;
    
    // ボタンの状態を初期化
    startBtn.disabled = false;
    stopBtn.disabled = true;
    
    // 表示を更新
    updateDisplay();
    
    // 警告表示のクラスを削除
    countdownDisplay.classList.remove('warning');
}

/**
 * タイマーが完了した時の処理
 */
function finishTimer() {
    // setIntervalを停止
    clearInterval(countdownTimer);
    
    // ボタンの状態をリセット
    isRunning = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    
    // 完了アラートを表示
    alert('時間です！30秒が経過しました。');
    
    // タイマーをリセット
    resetTimer();
}

/**
 * カウントダウン表示を更新する関数
 */
function updateDisplay() {
    // 残り時間を表示に反映
    countdownDisplay.textContent = timeRemaining;
    
    // 残り時間が10秒以下になったら警告表示を追加
    if (timeRemaining <= 10 && timeRemaining > 0) {
        countdownDisplay.classList.add('warning');
    } else {
        countdownDisplay.classList.remove('warning');
    }
}

// イベントリスナーの設定
/**
 * スタートボタンがクリックされた時の処理
 */
startBtn.addEventListener('click', startTimer);

/**
 * ストップボタンがクリックされた時の処理
 */
stopBtn.addEventListener('click', stopTimer);

// ページ読み込み完了時の初期化処理
document.addEventListener('DOMContentLoaded', function() {
    // 初期表示を設定
    updateDisplay();
    
    console.log('30秒タイマーが初期化されました');
});
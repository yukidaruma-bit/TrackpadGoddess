/**
 * Trackpad goddess Scripts
 * Ver 3.6 (#166) • Scroll-driven Multi-Room Gesture Exhibition
 */

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initExhibitionRooms();
});

// ----------------------------------------------------------------------------
// 国際化 (i18n): 英語 ⇄ 日本語 切り替え
// ----------------------------------------------------------------------------
const I18N = {
  en: {
    title: 'Trackpad goddess — Effortless Trackpad Gestures',
    langLabel: '日本語',
    navDownload: 'Download',
    headline: 'Trackpad gestures,<br>effortless.',
    leadPhrase: 'A simple, easy trackpad gesture app for Mac.',
    room01Title: 'Minimize Window',
    room01Desc: 'Swipe down with three fingers to minimize.',
    room02Title: 'Switch Apps',
    room02Desc: 'Swipe horizontally with three fingers to switch apps.',
    room03Title: 'Close Window',
    room03Desc: 'Press down with three fingers on the title bar to close.',
    room04Title: 'Enhanced Browsing',
    room04Desc: 'Rest your finger to switch tabs effortlessly.',
    acquireTitle: 'Bring effortless control to your Mac.',
    acquireBtn: 'Download Trackpad goddess',
    acquireDonation: 'This app is free to use. If you like it, <a href="https://ko-fi.com/yukidaruma_bit" target="_blank" rel="noopener noreferrer">buy the developer a coffee</a> (not yet available).',
    acquireMeta: 'Ver 5.06 • macOS 13.0+ • Mac with M1 or later',
    acquireNet: 'To check for a new version, the app connects to GitHub when it starts and once a day.',
    acquireNews: 'Update news is on <a href="https://bsky.app/profile/yukidaruma-byte.bsky.social" target="_blank" rel="noopener noreferrer">Bluesky</a>.',
    newHeading: 'Recent updates (5.06)',
    new1: 'Move the cursor to the top-right corner to hide all windows. Go there again to bring them back. Turn it on in Settings: "Top-Right Corner to Minimize / Restore All".',
    new2: 'Pointer speed now goes up to 6.0.',
    new3: 'The Settings window and the welcome guide are easier to read.',
    acquireTested: 'Tested with the built-in MacBook trackpad. Not yet tested with Magic Trackpad or Magic Mouse.',
    installHeading: 'Quick Setup',
    installStep1: 'Open the downloaded <code>TrackpadGoddess-5.06.pkg</code>.',
    installStep2: 'Click "Continue" and "Install", then enter your Mac password. The app goes into your Applications folder automatically.',
    installStep3: 'Enable Accessibility permissions in System Settings and you are ready.',
    faqHeading: 'Questions & Answers',
    feedbackBtn: 'Feedback',
    faq1Q: 'Does it cost anything?',
    faq1A: 'No, it is free to use.<br>You don\'t need to sign up or pay.<br>Feel free to give it a try.',
    faq2Q: 'Which Macs does it work on?',
    faq2A: 'It works on Macs with M1 or later, running macOS 13 or later.<br>It is tested with the built-in MacBook trackpad.<br>Please check your Mac before you download.',
    faq3Q: 'Does it work with Magic Trackpad or Magic Mouse?',
    faq3A: 'Sorry, we haven\'t tested them yet.<br>So far, it is tested with the MacBook trackpad.<br>We\'re sorry for any inconvenience.',
    faq4Q: 'What if gestures don\'t respond?',
    faq4A: 'Sorry about that. First, open System Settings on your Mac.<br>Check that Trackpad goddess is allowed under Accessibility.<br>If it is off, please turn it on.',
    faq5Q: 'A three-finger double tap opens the dictionary.',
    faq5A: 'That can be surprising. It happens because of the Mac\'s Look up setting.<br>Open System Settings, then Trackpad, then Point & Click.<br>Change "Look up & data detectors" to another option to fix it.',
    faq6Q: 'Can I change which gesture does what?',
    faq6A: 'Not at the moment.<br>We keep the app simple and easy to remember.<br>We hope you enjoy using it.',
    faq7Q: 'Gestures trigger by mistake while gaming.',
    faq7A: 'That can be frustrating at an important moment.<br>Add the game under "Excluded Apps Settings" in the app settings.<br>Gestures pause automatically while you use an excluded app.',
    faq8Q: 'What if it conflicts with Mac gestures?',
    faq8A: 'It clashes when your Mac also uses a three-finger left or right swipe.<br>Open System Settings, then Trackpad, then More Gestures.<br>Set Swipe between pages to two fingers, and Swipe between spaces to four.',
    faq9Q: 'How do I start it automatically with my Mac?',
    faq9A: 'There is a setting for that in the app.<br>Turn on "Launch Automatically at Login".<br>It will start by itself the next time you start your Mac.',
    faq10Q: 'Can I share it?',
    faq10A: 'We\'d be really happy if you did!<br>Please tell your friends, or anyone with the same trouble.<br>It will stay free.',
    faq11Q: 'Why is this app free?',
    faq11A: 'This is my first app.<br>I wanted to share it with everyone for free.',
    hudLabels: ['Finder', 'Mail', 'Messages', 'Settings', 'Safari', 'Notes']
  },
  ja: {
    title: 'トラックパッド操作を楽に。',
    langLabel: 'English',
    navDownload: 'ダウンロード',
    headline: 'トラックパッド操作を<br>楽に。',
    leadPhrase: 'シンプルで迷わない、Macのトラックパッド・ジェスチャーアプリです',
    room01Title: 'ウインドウの最小化',
    room01Desc: '3本指で下へスワイプ、ウインドウを最小化',
    room02Title: 'アプリの切り替え',
    room02Desc: '3本指で左右へスワイプしてアプリの切り替え。',
    room03Title: 'ウインドウを閉じる',
    room03Desc: 'ウィンドウ上部を3本指で押し込む。瞬時に閉じます。',
    room04Title: 'ブラウジング強化',
    room04Desc: '指を添えてタブの切り替えも。',
    acquireTitle: 'あなたのMacに、心地よい操作を。',
    acquireBtn: 'Trackpad goddess をダウンロード',
    acquireDonation: 'このアプリはフリーアプリです。もし気に入ったら開発者に<a href="https://ko-fi.com/yukidaruma_bit" target="_blank" rel="noopener noreferrer">コーヒーを奢ろう</a>（未実装）。',
    acquireMeta: 'Ver 5.06 • macOS 13.0+ • M1以降のMac',
    acquireNet: '新しい版があるか確かめるため、アプリは起動した時と1日に1回、GitHubにつなぎます。',
    acquireNews: '更新情報は<a href="https://bsky.app/profile/yukidaruma-byte.bsky.social" target="_blank" rel="noopener noreferrer">Bluesky</a>でお知らせします。',
    newHeading: '最近の更新（5.06）',
    new1: 'カーソルを画面の右上の角に置くと、ウィンドウが全部しまえます。もう一度置くと戻ります。設定の「右上で全てを最小化／復元」でオンにします。',
    new2: 'ポインタの速さを、6.0まで上げられるようになりました。',
    new3: '設定画面とウェルカムボードを、見やすくしました。',
    acquireTested: 'MacBookのトラックパッドで動作を確認しています。Magic TrackpadとMagic Mouseでは未確認です。',
    installHeading: '設定・導入の流れ',
    installStep1: 'ダウンロードした <code>TrackpadGoddess-5.06.pkg</code> を開きます。',
    installStep2: '案内の画面で「続ける」「インストール」を押し、Macのパスワードを入れます。アプリは自動で「アプリケーション」フォルダに入ります。',
    installStep3: 'システム設定の「アクセシビリティ」でアプリを許可して完了です。',
    faqHeading: 'よくある質問',
    feedbackBtn: '感想',
    faq1Q: 'お金はかかりますか？',
    faq1A: 'いいえ、無料でお使いいただけます。<br>登録やお支払いは必要ありません。<br>気軽に試してみてくださいね。',
    faq2Q: 'どの Mac で使えますか？',
    faq2A: 'macOS 13 以上の、M1 以降の Mac でお使いいただけます。<br>MacBook のトラックパッドで動作を確認しています。<br>ダウンロードの前に、お使いの Mac を確かめてみてくださいね。',
    faq3Q: 'Magic Trackpad や Magic Mouse でも使えますか？',
    faq3A: 'ごめんなさい、まだ確認できていません。<br>今は MacBook のトラックパッドで確認しています。<br>ご不便をおかけするかもしれません。',
    faq4Q: 'ジェスチャーが反応しないときは？',
    faq4A: 'お困りですよね。まず Mac の「システム設定」を開いてみてください。<br>「アクセシビリティ」で、Trackpad goddess が許可されているか確かめます。<br>オフになっていたら、オンにしてみてくださいね。',
    faq5Q: '3本指でダブルタップすると、辞書が開いてしまいます。',
    faq5A: 'びっくりしますよね。Mac の「言葉を調べる」設定が働いているためです。<br>「システム設定」→「トラックパッド」→「ポイントとクリック」を開きます。<br>「調べる&amp;データ検出」を、ほかの方法に変えると直りますよ。',
    faq6Q: 'ジェスチャーの操作は変えられますか？',
    faq6A: '今のところ、操作の割り当ては変えられません。<br>覚えやすく、シンプルに使えるアプリにしています。<br>お使いいただけたらうれしいです。',
    faq7Q: 'ゲーム中にジェスチャーが誤って動きます。',
    faq7A: '大事な場面で動くと困りますよね。<br>アプリの設定にある「ジェスチャー例外アプリ設定」に、ゲームを登録してください。<br>登録したアプリを使っている間は、ジェスチャーが自動で止まります。',
    faq8Q: 'Mac の操作と競合するときは？',
    faq8A: 'Mac の設定で3本指の左右スワイプを使っていると、ぶつかってしまいます。<br>「システム設定」→「トラックパッド」→「その他のジェスチャ」を開きます。<br>「ページ間をスワイプ」は2本指、「操作スペース間をスワイプ」は4本指にしてみてくださいね。',
    faq9Q: 'Mac を起動したときに、自動で使い始めるには？',
    faq9A: 'アプリの設定に項目がありますよ。<br>「OSスタート時に自動起動（ログイン項目）」をオンにしてください。<br>次に Mac を起動したときから、自動で使えるようになります。',
    faq10Q: 'シェアしてもいいですか？',
    faq10A: 'めっちゃシェアしてくれるとうれしいです！<br>お友だちや、同じことで困っている方に教えてあげてくださいね。<br>これからも無料です。',
    faq11Q: 'どうして無料なのですか？',
    faq11A: 'はじめて作ったアプリです。<br>たくさんの人に使ってもらいたくて、無料にしました。',
    hudLabels: ['Finder', 'メール', 'メッセージ', '設定', 'サファリ', 'メモ']
  }
};

let currentLang = 'ja';

function setLanguage(lang) {
  const dict = I18N[lang];
  if (!dict) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  const report = document.getElementById('navReport');
  if (report) report.href = lang === 'ja'
    ? 'https://docs.google.com/forms/d/e/1FAIpQLSfjSvT-MoJjLY3ZGEuXfvG64FKaGY9os_X-TmvBK-EFHAhxjA/viewform'
    : 'https://docs.google.com/forms/d/e/1FAIpQLScuCWp4behC310cAhiDFyUWlkw3QwjK-G6fVxT27IW7WJD1Wg/viewform';
  document.title = dict.title;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  const hudLabelEls = document.querySelectorAll('#stageHud .hud-label');
  hudLabelEls.forEach((el, idx) => {
    if (dict.hudLabels && dict.hudLabels[idx]) {
      el.textContent = dict.hudLabels[idx];
    }
  });

  try {
    localStorage.setItem('flick_lang', lang);
  } catch (e) {}
}

function initI18n() {
  const btn = document.getElementById('langSwitchBtn');
  const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  const defaultLang = browserLang.toLowerCase().startsWith('ja') ? 'ja' : 'en';
  let saved = defaultLang;
  try {
    saved = localStorage.getItem('flick_lang') || defaultLang;
  } catch (e) {}

  setLanguage(saved);

  if (btn) {
    btn.addEventListener('click', () => {
      const nextLang = currentLang === 'ja' ? 'en' : 'ja';
      setLanguage(nextLang);
    });
  }
}

function initExhibitionRooms() {
  // 指のヘルパー
  function setFinger(f, x, y, visible = true) {
    if (!f) return;
    f.style.left = `${x}%`;
    f.style.top = `${y}%`;
    if (visible) {
      f.classList.add('visible');
    } else {
      f.classList.remove('visible', 'tap-pulse');
    }
  }

  function hideFingers(...fingers) {
    fingers.forEach(f => {
      if (f) f.classList.remove('visible', 'tap-pulse');
    });
  }

  // --------------------------------------------------------------------------
  // Room 01: 最小化 (Minimize)
  // --------------------------------------------------------------------------
  const minWindow = document.getElementById('minWindow');
  const minCursor = document.getElementById('minCursor');
  const minTrackFinger = document.getElementById('minTrackFinger');
  const minF1 = document.getElementById('minF1');
  const minF2 = document.getElementById('minF2');
  const minF3 = document.getElementById('minF3');
  let minTimer = null;

  // トラックパッドの位置（％）を、画面の座標に直してカーソルを動かす
  function cursorAt(xPct, yPct) {
    const stage = minCursor.parentElement;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    return `translate(${(xPct / 100) * w}px, ${(yPct / 100) * h}px)`;
  }

  function runMinLoop() {
    if (!minWindow || !minCursor) return;

    // 0. 初期状態（ウィンドウもカーソルも初めから出たまま）
    minWindow.style.transition = 'none';
    minWindow.style.transform = 'translateY(0) scale(1)';
    minWindow.style.opacity = '1';

    // カーソルも初めから右下やや左上に常駐表示
    minCursor.style.transition = 'none';
    minCursor.style.transform = cursorAt(70, 70);
    minCursor.style.opacity = '1';

    // トラックパッドの灰色の小さなサークルもカーソル初期位置に対応して右下に常駐
    if (minTrackFinger) {
      minTrackFinger.style.transition = 'none';
      setFinger(minTrackFinger, 70, 70, false);
      minTrackFinger.classList.add('visible');
    }

    hideFingers(minF1, minF2, minF3);

    // 指の初期位置（上部中央）
    setFinger(minF1, 40, 30, false);
    setFinger(minF2, 50, 26, false);
    setFinger(minF3, 60, 30, false);

    // ウィンドウが出たら間髪入れず（20ms）すぐにスッと動き出す
    minTimer = setTimeout(() => {
      // ステップ1: カーソルがウインドウ上やや左にスムーズに上がる（0.72s）
      minCursor.style.transition = 'transform 0.72s cubic-bezier(0.2, 0.9, 0.3, 1)';
      minCursor.style.transform = cursorAt(40, 42);

      // トラックパッドの灰色のサークルもカーソルと同期して一番左の指の位置へ移動！
      if (minTrackFinger) {
        minTrackFinger.style.transition = 'left 0.72s cubic-bezier(0.2, 0.9, 0.3, 1), top 0.72s cubic-bezier(0.2, 0.9, 0.3, 1)';
        setFinger(minTrackFinger, 40, 42, true);
      }

      // ステップ2: ウインドウ上やや左で前の落ち着いたタメ（800ms）
      minTimer = setTimeout(() => {
        // 灰色のサークルはスッとフェードアウト
        if (minTrackFinger) {
          minTrackFinger.style.transition = 'opacity 0.22s ease';
          minTrackFinger.classList.remove('visible');
        }

        // トラックパッドに3本指が現れる
        [minF1, minF2, minF3].forEach(f => {
          f.style.transition = 'opacity 0.25s ease';
          f.classList.add('visible');
        });

        // ステップ3: そこから最小化（前の心地よいタメ 500ms を置いてからスワイプ）
        minTimer = setTimeout(() => {
          [minF1, minF2, minF3].forEach(f => {
            f.style.transition = 'top 0.45s cubic-bezier(0.45, 0, 0.25, 1)';
          });
          setFinger(minF1, 40, 82, true);
          setFinger(minF2, 50, 78, true);
          setFinger(minF3, 60, 82, true);

          // ウィンドウ最小化（動き・イージングはそのまま）
          minWindow.style.transition = 'transform 0.45s cubic-bezier(0.45, 0, 0.25, 1), opacity 0.45s cubic-bezier(0.45, 0, 0.25, 1)';
          minWindow.style.transform = 'translateY(90px) scale(0.65)';
          minWindow.style.opacity = '0';

          // カーソルも一緒にフェードアウト
          minCursor.style.transition = 'opacity 0.45s cubic-bezier(0.45, 0, 0.25, 1), transform 0.45s cubic-bezier(0.45, 0, 0.25, 1)';
          minCursor.style.transform = cursorAt(40, 50);
          minCursor.style.opacity = '0';

          // ステップ4: 指が消える
          minTimer = setTimeout(() => {
            hideFingers(minF1, minF2, minF3);

            // ステップ5: ウィンドウとカーソルが画面に再登場して次のループへ
            minTimer = setTimeout(() => {
              minWindow.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease';
              minWindow.style.transform = 'translateY(0) scale(1)';
              minWindow.style.opacity = '1';

              // カーソルも右下やや左上で一緒に再登場
              minCursor.style.transition = 'none';
              minCursor.style.transform = cursorAt(70, 70);
              minCursor.style.opacity = '1';

              // 灰色のサークルもトラックパッド右下で同期して再登場
              if (minTrackFinger) {
                minTrackFinger.style.transition = 'none';
                setFinger(minTrackFinger, 70, 70, false);
                minTrackFinger.classList.add('visible');
              }

              // ウィンドウが再登場してから次が始まるまで＋0.6秒あける（1000msの心地よい余韻）
              minTimer = setTimeout(runMinLoop, 600);
            }, 250);
          }, 450);
        }, 500); // 指が出てからの前のタメ（500ms）
      }, 350); // カーソルが止まった瞬間（移動 0.72s）に、3本指のサークルを出す
    }, 20); // ウィンドウが出たら間髪入れずすぐ動き出す
  }

  // --------------------------------------------------------------------------
  // Room 02: アプリ切替 (Switcher)
  // --------------------------------------------------------------------------
  const stageHud = document.getElementById('stageHud');
  const hudItems = document.querySelectorAll('#stageHud .hud-item');
  const swF1 = document.getElementById('swF1');
  const swF2 = document.getElementById('swF2');
  const swF3 = document.getElementById('swF3');
  let swTimer = null;

  function runSwitcherLoop() {
    function setHudActive(idx) {
      hudItems.forEach(item => {
        item.classList.toggle('active', parseInt(item.dataset.idx, 10) === idx);
      });
    }

    // 初期状態: HUD非表示、指も非表示
    if (stageHud) stageHud.classList.remove('visible');
    setHudActive(1);
    hideFingers(swF1, swF2, swF3);

    // 左寄りに3本横並び初期配置
    setFinger(swF1, 24, 48, false);
    setFinger(swF2, 40, 44, false);
    setFinger(swF3, 56, 48, false);

    // 操作開始！指がトラックパッドに現れる
    swTimer = setTimeout(() => {
      [swF1, swF2, swF3].forEach(f => f.classList.add('visible'));

      // 指接地に合わせて中央のHUDがフワッと出現！
      swTimer = setTimeout(() => {
        if (stageHud) stageHud.classList.add('visible');

        // 1ステップ右へスワイプ ➔ メッセージ (2)
        swTimer = setTimeout(() => {
          [swF1, swF2, swF3].forEach(f => {
            f.style.transition = 'left 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
          });
          setFinger(swF1, 34, 48, true);
          setFinger(swF2, 50, 44, true);
          setFinger(swF3, 66, 48, true);
          setHudActive(2);

          // 2ステップ右へスワイプ ➔ 設定 (3)
          swTimer = setTimeout(() => {
            setFinger(swF1, 46, 48, true);
            setFinger(swF2, 62, 44, true);
            setFinger(swF3, 78, 48, true);
            setHudActive(3);

            // 3ステップ右へスワイプ ➔ サファリ (4)
            swTimer = setTimeout(() => {
              setFinger(swF1, 56, 48, true);
              setFinger(swF2, 72, 44, true);
              setFinger(swF3, 88, 48, true);
              setHudActive(4);

              // 左へ折り返しスワイプ ➔ メッセージ (2)
              swTimer = setTimeout(() => {
                setFinger(swF1, 34, 48, true);
                setFinger(swF2, 50, 44, true);
                setFinger(swF3, 66, 48, true);
                setHudActive(2);

                // さらに左へ ➔ メール (1)
                swTimer = setTimeout(() => {
                  setFinger(swF1, 24, 48, true);
                  setFinger(swF2, 40, 44, true);
                  setFinger(swF3, 56, 48, true);
                  setHudActive(1);

                  // 操作終了！指が離れ、HUDがフワッと閉じる
                  swTimer = setTimeout(() => {
                    hideFingers(swF1, swF2, swF3);
                    if (stageHud) stageHud.classList.remove('visible');

                    // 落ち着いた余韻ののち次のサイクルへ
                    swTimer = setTimeout(runSwitcherLoop, 1400);
                  }, 600);
                }, 450);
              }, 650);
            }, 450);
          }, 450);
        }, 500);
      }, 150);
    }, 450);
  }

  // --------------------------------------------------------------------------
  // Room 03: 閉じる (Close)
  // --------------------------------------------------------------------------
  const closeWindow = document.getElementById('closeWindow');
  const closeBadge = document.getElementById('closeBadge');
  const closeCursor = document.getElementById('closeCursor');
  const closeLightDot = document.getElementById('closeLightDot');
  const clF1 = document.getElementById('clF1');
  const clF2 = document.getElementById('clF2');
  const clF3 = document.getElementById('clF3');
  let clTimer = null;

  function runCloseLoop() {
    if (!closeWindow) return;

    // リセット
    closeWindow.style.transition = 'none';
    closeWindow.style.transform = 'scale(1)';
    closeWindow.style.opacity = '1';
    if (closeBadge) closeBadge.classList.remove('show');
    if (closeLightDot) closeLightDot.classList.remove('active-pulse');

    if (closeCursor) {
      closeCursor.style.transition = 'none';
      closeCursor.style.transform = 'translate(380px, 195px)';
      closeCursor.style.opacity = '0.75';
    }
    hideFingers(clF1, clF2, clF3);

    // トラックパッド中央に3本横並び
    setFinger(clF1, 38, 50, false);
    setFinger(clF2, 50, 46, false);
    setFinger(clF3, 62, 50, false);

    clTimer = setTimeout(() => {
      // 1. カーソルが右下からウィンドウタイトルバー（Browserの少し左）へ移動
      if (closeCursor) {
        closeCursor.style.transition = 'transform 0.72s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease';
        closeCursor.style.transform = 'translate(182px, 72px)';
        closeCursor.style.opacity = '1';
      }

      // 2. カーソル到着後、少しタメを置いてから3本指接地
      clTimer = setTimeout(() => {
        [clF1, clF2, clF3].forEach(f => f && f.classList.add('visible'));

        // 3. 接地後、しっかりタメてからトンとタップ！
        clTimer = setTimeout(() => {
          [clF1, clF2, clF3].forEach(f => f && f.classList.add('tap-pulse'));
          if (closeLightDot) closeLightDot.classList.add('active-pulse');

          // 4. ウィンドウがスッと消滅（閉じる）
          clTimer = setTimeout(() => {
            closeWindow.style.transition = 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
            closeWindow.style.transform = 'scale(0.92)';
            closeWindow.style.opacity = '0';
            if (closeBadge) closeBadge.classList.add('show');
            hideFingers(clF1, clF2, clF3);

            // 5. 少し間を置いてからウィンドウ再登場＆リセット
            clTimer = setTimeout(() => {
              if (closeBadge) closeBadge.classList.remove('show');
              if (closeLightDot) closeLightDot.classList.remove('active-pulse');
              closeWindow.style.transition = 'transform 0.38s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease';
              closeWindow.style.transform = 'scale(1)';
              closeWindow.style.opacity = '1';

              // 余韻を置いてループ
              clTimer = setTimeout(runCloseLoop, 1300);
            }, 850);
          }, 160);
        }, 450);
      }, 720);
    }, 200);
  }

  // --------------------------------------------------------------------------
  // Room 04: タブ切替 (Tabs - 右利き：左下親指アンカー)
  // --------------------------------------------------------------------------
  const tabThumb = document.getElementById('tabThumb');
  const tabF1 = document.getElementById('tabF1');
  const tabF2 = document.getElementById('tabF2');
  const tabF3 = document.getElementById('tabF3');
  const browserTabs = document.querySelectorAll('#roomTabs .browser-tab');
  const tabContents = document.querySelectorAll('#roomTabs .tab-content');
  const chromeOmniboxUrl = document.getElementById('chromeOmniboxUrl');
  const tabUrls = ['google.com', 'youtube.com', 'github.com'];
  let tabTimer = null;

  function runTabsLoop() {
    function setActiveTab(idx) {
      browserTabs.forEach(t => t.classList.toggle('active', parseInt(t.dataset.tab, 10) === idx));
      tabContents.forEach(c => c.classList.toggle('active', parseInt(c.dataset.tab, 10) === idx));
      if (chromeOmniboxUrl && tabUrls[idx]) {
        chromeOmniboxUrl.textContent = tabUrls[idx];
      }
    }

    setActiveTab(0);
    hideFingers(tabThumb, tabF1, tabF2, tabF3);

    // 親指アンカーを左下やや内側に配置（右利き：手の内側）
    setFinger(tabThumb, 34, 76, false);
    // 3本指を右上・中央エリアに配置
    setFinger(tabF1, 42, 34, false);
    setFinger(tabF2, 55, 28, false);
    setFinger(tabF3, 68, 32, false);

    tabTimer = setTimeout(() => {
      // 親指アンカーがまず静かに接地
      if (tabThumb) tabThumb.classList.add('visible');

      tabTimer = setTimeout(() => {
        // 上の3本指が接地
        [tabF1, tabF2, tabF3].forEach(f => f.classList.add('visible'));

        // 右へスワイプ ➔ Designタブ
        tabTimer = setTimeout(() => {
          [tabF1, tabF2, tabF3].forEach(f => {
            f.style.transition = 'left 0.38s cubic-bezier(0.16, 1, 0.3, 1)';
          });
          setFinger(tabF1, 52, 34, true);
          setFinger(tabF2, 65, 28, true);
          setFinger(tabF3, 78, 32, true);
          setActiveTab(1);

          // さらに右 ➔ Analyticsタブ
          tabTimer = setTimeout(() => {
            setFinger(tabF1, 60, 34, true);
            setFinger(tabF2, 73, 28, true);
            setFinger(tabF3, 86, 32, true);
            setActiveTab(2);

            // 左へ戻る ➔ Overviewタブ
            tabTimer = setTimeout(() => {
              setFinger(tabF1, 42, 34, true);
              setFinger(tabF2, 55, 28, true);
              setFinger(tabF3, 68, 32, true);
              setActiveTab(0);

              tabTimer = setTimeout(() => {
                hideFingers(tabThumb, tabF1, tabF2, tabF3);
                tabTimer = setTimeout(runTabsLoop, 1400);
              }, 600);
            }, 600);
          }, 500);
        }, 500);
      }, 350);
    }, 300);
  }

  // --------------------------------------------------------------------------
  // スクロール連動 Observer（画面に入ったらループ開始・出たら休止）
  // --------------------------------------------------------------------------
  const rooms = [
    { el: document.getElementById('roomMinimize'), start: runMinLoop, stop: () => clearTimeout(minTimer) },
    { el: document.getElementById('roomSwitcher'), start: runSwitcherLoop, stop: () => clearTimeout(swTimer) },
    { el: document.getElementById('roomClose'), start: runCloseLoop, stop: () => clearTimeout(clTimer) },
    { el: document.getElementById('roomTabs'), start: runTabsLoop, stop: () => clearTimeout(tabTimer) }
  ];

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const room = rooms.find(r => r.el === entry.target);
        if (!room) return;
        if (entry.isIntersecting) {
          room.start();
        } else {
          room.stop();
        }
      });
    }, { threshold: 0.2 });

    rooms.forEach(r => {
      if (r.el) observer.observe(r.el);
    });
  } else {
    // フォールバック（常時実行）
    rooms.forEach(r => r.start());
  }
}

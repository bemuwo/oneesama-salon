(() => {
  'use strict';

  /* ==========================================================================
     Constants, 10 Situations & Home Tap Reactions (APIキーはコード内に一切保持しない)
     ========================================================================== */
  const STORAGE_KEYS = {
    SETTINGS: 'oneesama_settings_v1',
    HISTORY: 'oneesama_history_v1',
  };

  const SITUATION_LIST = [
    {
      id: 'salon',
      title: 'ティーサロン',
      subtitle: '洋館の上品なお部屋',
      icon: '☕',
      bgFile: './bg_salon.jpg',
      themeColor: '#FAF3E7',
      swatchCss: 'linear-gradient(155deg, #FFFBF3 0%, #F5E6D1 56%, #E2CBAE 100%)',
      promptContext:
        '現在の場所・シチュエーションは「ティーサロン（温かな陽射しが差し込み、紅茶の香りが広がる洋館の上品なお部屋）」です。この場所の雰囲気をさりげなく会話に活かしてください。',
    },
    {
      id: 'cafe',
      title: '午後のテラスカフェ',
      subtitle: '爽やかな風と木漏れ日',
      icon: '🌿',
      bgFile: './bg_cafe.jpg',
      themeColor: '#EBF6FC',
      swatchCss: 'linear-gradient(155deg, #E2F4FC 0%, #FAF0DD 56%, #DAE1C5 100%)',
      promptContext:
        '現在の場所・シチュエーションは「午後のテラスカフェ（爽やかなそよ風と木漏れ日が心地よいオープンテラス）」です。この場所の雰囲気をさりげなく会話に活かしてください。',
    },
    {
      id: 'study',
      title: '夜の書斎',
      subtitle: '静かな夜と暖炉の灯り',
      icon: '🕯️',
      bgFile: './bg_study.jpg',
      themeColor: '#171B2B',
      swatchCss: 'linear-gradient(155deg, #171B2B 0%, #2C2536 56%, #663C28 100%)',
      promptContext:
        '現在の場所・シチュエーションは「夜の書斎（暖炉やランプの柔らかな灯りがともる静かで落ち着いた夜のお部屋）」です。この場所の雰囲気をさりげなく会話に活かしてください。',
    },
    {
      id: 'bedroom',
      title: '夜のベッドルーム',
      subtitle: '月明かりのお休み前',
      icon: '🌙',
      bgFile: './bg_bedroom.jpg',
      themeColor: '#191D33',
      swatchCss: 'linear-gradient(155deg, #191D33 0%, #2E2F54 56%, #5A456B 100%)',
      promptContext:
        '現在の場所・シチュエーションは「夜のベッドルーム（優しい月明かりが差し込み、一日の終わりにゆったり寛ぐお部屋）」です。お嬢様を優しく労わる雰囲気を会話に活かしてください。',
    },
    {
      id: 'living',
      title: 'リビング',
      subtitle: 'くつろぎの団らん空間',
      icon: '🛋️',
      bgFile: './bg_living.jpg',
      themeColor: '#FBF6EC',
      swatchCss: 'linear-gradient(155deg, #FBF6EC 0%, #EFE1CA 56%, #D9C1A2 100%)',
      promptContext:
        '現在の場所・シチュエーションは「リビング（柔らかなソファでゆったりくつろげる温かな居間）」です。リラックスした親しみやすい空気感を会話に活かしてください。',
    },
    {
      id: 'park',
      title: '公園',
      subtitle: '青空と緑のお散歩道',
      icon: '🌳',
      bgFile: './bg_park.jpg',
      themeColor: '#E2F3FD',
      swatchCss: 'linear-gradient(155deg, #D8F0FD 0%, #EAF5DE 56%, #B6D8A5 100%)',
      promptContext:
        '現在の場所・シチュエーションは「公園（青空の下、木々の緑と穏やかな風が気持ちよいお散歩道）」です。開放的で心地よい雰囲気を会話に活かしてください。',
    },
    {
      id: 'greenhouse',
      title: 'バラの温室',
      subtitle: '花薫るガラスの庭園',
      icon: '🌹',
      bgFile: './bg_greenhouse.jpg',
      themeColor: '#FDF4F6',
      swatchCss: 'linear-gradient(155deg, #FDF2F5 0%, #F4E1E6 54%, #C9DBBE 100%)',
      promptContext:
        '現在の場所・シチュエーションは「バラの温室（ガラス越しに優しい光が差し込み、色とりどりの薔薇の香りが漂う秘密の庭園）」です。華やかで優雅な雰囲気を会話に活かしてください。',
    },
    {
      id: 'balcony',
      title: '夕暮れバルコニー',
      subtitle: '茜色の空を眺めて',
      icon: '🌇',
      bgFile: './bg_balcony.jpg',
      themeColor: '#524B78',
      swatchCss: 'linear-gradient(155deg, #524B78 0%, #BC6F7D 52%, #F3B387 100%)',
      promptContext:
        '現在の場所・シチュエーションは「夕暮れバルコニー（空が茜色と紫に染まり、心地よい夕風が吹き抜けるテラス）」です。少しロマンチックで穏やかな雰囲気を会話に活かしてください。',
    },
    {
      id: 'rain',
      title: '雨の日のサンルーム',
      subtitle: '雨音を聴く穏やかな時間',
      icon: '🌧️',
      bgFile: './bg_rain.jpg',
      themeColor: '#CEDBE6',
      swatchCss: 'linear-gradient(155deg, #CADAE8 0%, #AEBFD2 54%, #7E94AE 100%)',
      promptContext:
        '現在の場所・シチュエーションは「雨の日のサンルーム（ガラス屋根を叩く優しい雨音を聴きながら、室内で温かく過ごす静かなひととき）」です。しっとりと落ち着いた雰囲気を会話に活かしてください。',
    },
    {
      id: 'dining',
      title: '朝のダイニング',
      subtitle: '爽やかな朝の光と食卓',
      icon: '☀️',
      bgFile: './bg_dining.jpg',
      themeColor: '#FFFDF4',
      swatchCss: 'linear-gradient(155deg, #FFFDF2 0%, #FBEED0 56%, #E8D2AE 100%)',
      promptContext:
        '現在の場所・シチュエーションは「朝のダイニング（清々しい朝日が差し込み、焼きたてのパンや紅茶が並ぶ明るい食卓）」です。爽やかで優しい朝の雰囲気を会話に活かしてください。',
    },
  ];

  const SITUATIONS = Object.fromEntries(SITUATION_LIST.map((item) => [item.id, item]));

  const TAP_REACTIONS = [
    {
      emotion: 'shy',
      text: 'まあ、くすぐったいですわ……お嬢様ったら、いたずら好きなんですから。',
    },
    {
      emotion: 'happy',
      text: 'ふふっ、お嬢様、何か御用かしら？ いつでも甘えてくださってよろしくてよ。',
    },
    {
      emotion: 'surprised',
      text: 'きゃっ……！ 急に触れられると、お姉様だって少し驚いてしまいますわ。',
    },
    {
      emotion: 'happy',
      text: 'お嬢様がそばにいてくださるだけで、今日という日が特別になりますのよ。',
    },
    {
      emotion: 'shy',
      text: 'もう……そんなに真っ直ぐ見つめられたら、お耳まで熱くなってしまいますわ。',
    },
    {
      emotion: 'normal',
      text: 'お疲れではありませんか、お嬢様？ よろしければ、温かい紅茶をお淹れしますわね。',
    },
    {
      emotion: 'happy',
      text: 'ふふっ、お耳が気になりますの？ お嬢様になら、そっと撫でていただいても構いませんわよ。',
    },
    {
      emotion: 'surprised',
      text: 'あら、お嬢様？ そんなに急につんつんされて、どうなさいましたの？',
    },
    {
      emotion: 'shy',
      text: 'こ、こらっ……くすぐったくて笑ってしまいますわ、お嬢様。',
    },
    {
      emotion: 'happy',
      text: 'いつでもお話し相手になりますわ。今日あった楽しいこと、ぜひ聞かせてくださいませ。',
    },
  ];

  const UI_THEMES = {
    navy: { id: 'navy', label: 'ディープネイビー' },
    mocha: { id: 'mocha', label: 'アンティークモカ' },
    lavender: { id: 'lavender', label: 'ダスティラベンダー' },
  };

  const DEFAULT_BGM_BASE = 'bgm_salon';
  const SITUATION_BGM_BASE = {
    salon: 'bgm_salon',
    cafe: 'bgm_cafe',
    study: 'bgm_night',
    bedroom: 'bgm_night',
    balcony: 'bgm_night',
    rain: 'bgm_rain',
    living: 'bgm_salon',
    park: 'bgm_salon',
    greenhouse: 'bgm_salon',
    dining: 'bgm_salon',
  };
  const BGM_FALLBACK_EXTENSIONS = ['.mp3', '.MP3', '.m4a', '.wav', '.ogg'];
  const BGM_DUCK_RATIO = 0.30; // TTS再生中は通常音量の30%へ自動ダッキング

  const DEFAULT_SETTINGS = {
    apiKey: '',
    voiceId: 'voice_zft2wce1b7en',
    textModel: 'gemini-3.5-flash-lite',
    ttsModel: 'gemini-3.8-flash-tts',
    voiceEnabled: true,
    situation: 'salon',
    uiTheme: 'navy',
    bgmVolume: 25,
  };

  const VALID_EMOTIONS = ['normal', 'happy', 'shy', 'surprised'];

  const BASE_SYSTEM_PROMPT =
    'あなたはユーザーを『お嬢様』と呼び、優雅で優しく、ときに可愛らしく甘やかしてくれるケモ耳のお姉様です。上品なお嬢様口調（〜ですわ、〜ますのよ、ふふっ等）で、2〜4文程度のテンポよく聞き心地のよい長さで返答してください。\n' +
    '返答の冒頭には必ず、そのセリフの感情に最も合う感情タグを [normal], [happy], [shy], [surprised] の中から1つだけ付けてください（例: [happy] ふふっ、お嬢様、素敵ですわね。）。感情タグは冒頭の1つだけとし、セリフの途中や末尾には付けないでください。';

  const WELCOME_WITH_KEY =
    'ごきげんよう、お嬢様。今日もこちらでお待ちしておりましたわ。どうぞ、何でもお話しくださいませ。';

  const WELCOME_NO_KEY =
    'ごきげんよう、お嬢様。まずは右上の歯車ボタンからGemini APIキーを設定してくださいませ。準備が整いましたら、たくさんお話ししましょうね。';

  const MAX_CONTEXT_TURNS = 20;
  const MAX_STORED_HISTORY = 100;

  /* ==========================================================================
     DOM Elements
     ========================================================================== */
  const el = {
    themeColorMeta: document.getElementById('theme-color-meta'),
    appShell: document.getElementById('app-shell'),
    sceneBgImg: document.getElementById('scene-bg-img'),

    situationBtn: document.getElementById('situation-btn'),
    situationPillIcon: document.getElementById('situation-pill-icon'),
    situationPillText: document.getElementById('situation-pill-text'),
    historyBtn: document.getElementById('history-btn'),
    historyCount: document.getElementById('history-count'),
    bgmToggleBtn: document.getElementById('bgm-toggle-btn'),
    voiceToggleBtn: document.getElementById('voice-toggle-btn'),
    settingsBtn: document.getElementById('settings-btn'),
    settingsBadgeDot: document.getElementById('settings-badge-dot'),

    characterContainer: document.getElementById('character-container'),
    spriteRig: document.getElementById('sprite-rig'),
    spriteStack: document.getElementById('sprite-stack'),
    spriteLayers: Array.from(document.querySelectorAll('.sprite-layer')),
    characterTapZone: document.getElementById('character-tap-zone'),
    tapFxLayer: document.getElementById('tap-fx-layer'),
    characterFallback: document.getElementById('character-fallback'),

    errorBanner: document.getElementById('error-banner'),
    errorTitle: document.getElementById('error-title'),
    errorDetail: document.getElementById('error-detail'),
    errorActionBtn: document.getElementById('error-action-btn'),
    errorCloseBtn: document.getElementById('error-close-btn'),

    statusPill: document.getElementById('status-pill'),
    dialogueCard: document.getElementById('dialogue-card'),
    dialogueBody: document.getElementById('dialogue-body'),
    dialogueText: document.getElementById('dialogue-text'),
    replayBtn: document.getElementById('replay-btn'),
    replayBtnLabel: document.getElementById('replay-btn-label'),

    composerForm: document.getElementById('composer-form'),
    messageInput: document.getElementById('message-input'),
    sendBtn: document.getElementById('send-btn'),

    situationModal: document.getElementById('situation-modal'),
    situationCloseBtn: document.getElementById('situation-close-btn'),
    situationGrid: document.getElementById('situation-grid'),

    settingsModal: document.getElementById('settings-modal'),
    settingsCloseBtn: document.getElementById('settings-close-btn'),
    settingsCancelBtn: document.getElementById('settings-cancel-btn'),
    settingsForm: document.getElementById('settings-form'),
    settingUiThemeBtns: Array.from(document.querySelectorAll('[data-theme-option]')),
    settingBgmVolume: document.getElementById('setting-bgm-volume'),
    settingBgmVolumeValue: document.getElementById('setting-bgm-volume-value'),
    settingApiKey: document.getElementById('setting-api-key'),
    toggleApiKeyBtn: document.getElementById('toggle-api-key-btn'),
    settingVoiceId: document.getElementById('setting-voice-id'),
    settingTextModel: document.getElementById('setting-text-model'),
    settingTtsModel: document.getElementById('setting-tts-model'),
    resetDefaultsBtn: document.getElementById('reset-defaults-btn'),

    historyModal: document.getElementById('history-modal'),
    historyCloseBtn: document.getElementById('history-close-btn'),
    clearHistoryBtn: document.getElementById('clear-history-btn'),
    historyList: document.getElementById('history-list'),

    toast: document.getElementById('toast'),
    fallbackAudio: document.getElementById('fallback-audio'),
  };

  /* ==========================================================================
     App State
     ========================================================================== */
  const state = {
    settings: loadSettings(),
    history: loadHistory(),
    pendingUiTheme: 'navy',
    pendingBgmVolume: DEFAULT_SETTINGS.bgmVolume,
    bgmEnabled: false,
    currentEmotion: 'normal',
    isGeneratingText: false,
    isGeneratingAudio: false,
    isSpeaking: false,
    activeSpeechMessageId: null,
    activeSpeechSessionId: 0,
    latestAssistantMessageId: null,
    audioCache: new Map(), // messageId -> Array<{ bytes: Uint8Array, mimeType: string } | null>
    bgProbeCache: new Map(), // bgFile -> Promise<boolean>
    lastTapIndex: -1,
    lastTapAt: 0,
    pendingClearConfirm: false,
    clearConfirmTimer: null,
    toastTimer: null,
    errorActionHandler: null,
  };

  /* ==========================================================================
     Storage Helpers
     ========================================================================== */
  function normalizeSituationId(id) {
    if (id === 'night') return 'study'; // 旧IDからのシームレス移行
    return typeof id === 'string' && SITUATIONS[id] ? id : DEFAULT_SETTINGS.situation;
  }

  function normalizeUiTheme(themeId) {
    return typeof themeId === 'string' && UI_THEMES[themeId]
      ? themeId
      : DEFAULT_SETTINGS.uiTheme;
  }

  function normalizeBgmVolume(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return DEFAULT_SETTINGS.bgmVolume;
    return Math.max(0, Math.min(100, Math.round(num)));
  }

  function applyUiTheme(themeId) {
    const normalized = normalizeUiTheme(themeId);
    document.body.dataset.uiTheme = normalized;
    el.appShell.dataset.uiTheme = normalized;
  }

  function syncUiThemeSelector(themeId) {
    const normalized = normalizeUiTheme(themeId);
    el.settingUiThemeBtns.forEach((btn) => {
      const isSelected = btn.dataset.themeOption === normalized;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));
    });
  }

  function syncBgmVolumeSliderUI(volumePct) {
    const normalized = normalizeBgmVolume(volumePct);
    if (el.settingBgmVolume) {
      el.settingBgmVolume.value = String(normalized);
      el.settingBgmVolume.style.setProperty('--slider-pct', `${normalized}%`);
    }
    if (el.settingBgmVolumeValue) {
      el.settingBgmVolumeValue.textContent = `${normalized}%`;
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!raw) return { ...DEFAULT_SETTINGS };
      const parsed = JSON.parse(raw);
      return {
        apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
        voiceId:
          typeof parsed.voiceId === 'string' && parsed.voiceId.trim()
            ? parsed.voiceId.trim()
            : DEFAULT_SETTINGS.voiceId,
        textModel:
          typeof parsed.textModel === 'string' && parsed.textModel.trim()
            ? parsed.textModel.trim()
            : DEFAULT_SETTINGS.textModel,
        ttsModel:
          typeof parsed.ttsModel === 'string' && parsed.ttsModel.trim()
            ? parsed.ttsModel.trim()
            : DEFAULT_SETTINGS.ttsModel,
        voiceEnabled:
          typeof parsed.voiceEnabled === 'boolean'
            ? parsed.voiceEnabled
            : DEFAULT_SETTINGS.voiceEnabled,
        situation: normalizeSituationId(parsed.situation),
        uiTheme: normalizeUiTheme(parsed.uiTheme),
        bgmVolume: normalizeBgmVolume(parsed.bgmVolume),
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function saveSettings(nextSettings) {
    state.settings = { ...nextSettings };
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
    } catch (err) {
      showError(
        '設定の保存に失敗しました',
        `ブラウザのストレージに書き込めませんでした（${err?.message || 'Storage error'}）。プライベートブラウズ等をご確認ください。`
      );
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (item) =>
            item &&
            (item.role === 'user' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0
        )
        .map((item) => ({
          ...item,
          emotion: VALID_EMOTIONS.includes(item.emotion) ? item.emotion : 'normal',
        }))
        .slice(-MAX_STORED_HISTORY);
    } catch {
      return [];
    }
  }

  function saveHistory() {
    try {
      const trimmed = state.history.slice(-MAX_STORED_HISTORY);
      state.history = trimmed;
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(trimmed));
    } catch {
      // 容量制限などで保存できなくても会話自体は継続させる
    }
  }

  function createMessageId() {
    return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function getCurrentSituation() {
    return SITUATIONS[state.settings.situation] || SITUATIONS.salon;
  }

  function buildSystemPrompt() {
    const scene = getCurrentSituation();
    return `${BASE_SYSTEM_PROMPT}\n${scene.promptContext}`;
  }

  /* ==========================================================================
     10 Situations Manager (フルスクリーン背景画像自動検出 + サムネイル生成)
     ========================================================================== */
  function probeImageExists(url) {
    if (state.bgProbeCache.has(url)) {
      return state.bgProbeCache.get(url);
    }
    const promise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth > 0);
      img.onerror = () => resolve(false);
      img.src = url;
    });
    state.bgProbeCache.set(url, promise);
    return promise;
  }

  function renderSituationGrid() {
    el.situationGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    const activeId = getCurrentSituation().id;

    SITUATION_LIST.forEach((scene) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `situation-card${scene.id === activeId ? ' is-selected' : ''}`;
      btn.dataset.situationOption = scene.id;
      btn.setAttribute('aria-pressed', String(scene.id === activeId));

      const thumb = document.createElement('div');
      thumb.className = 'situation-thumb';
      thumb.style.backgroundImage = scene.swatchCss;

      const icon = document.createElement('span');
      icon.className = 'situation-thumb-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = scene.icon;
      thumb.appendChild(icon);

      const check = document.createElement('span');
      check.className = 'situation-check';
      check.setAttribute('aria-hidden', 'true');
      check.textContent = '✓';
      thumb.appendChild(check);

      const meta = document.createElement('div');
      meta.className = 'situation-card-meta';

      const title = document.createElement('span');
      title.className = 'situation-card-title';
      title.textContent = scene.title;

      const sub = document.createElement('span');
      sub.className = 'situation-card-sub';
      sub.textContent = scene.subtitle;

      meta.appendChild(title);
      meta.appendChild(sub);

      btn.appendChild(thumb);
      btn.appendChild(meta);

      btn.addEventListener('click', () => {
        handleSelectSituation(scene.id);
      });

      // 対応する背景画像があればカードサムネイルも自動で写真プレビューへ切り替え
      probeImageExists(scene.bgFile).then((exists) => {
        if (exists) {
          thumb.style.backgroundImage = `url("${scene.bgFile}")`;
          thumb.classList.add('has-photo');
        }
      });

      fragment.appendChild(btn);
    });

    el.situationGrid.appendChild(fragment);
  }

  function syncSituationSelectionUI(activeId) {
    const cards = el.situationGrid.querySelectorAll('.situation-card');
    cards.forEach((card) => {
      const isSelected = card.dataset.situationOption === activeId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });
  }

  async function applySituationTheme(situationId, { announce = false } = {}) {
    const scene = SITUATIONS[normalizeSituationId(situationId)] || SITUATIONS.salon;

    document.body.dataset.situation = scene.id;
    el.appShell.dataset.situation = scene.id;
    if (el.themeColorMeta) {
      el.themeColorMeta.setAttribute('content', scene.themeColor);
    }

    el.situationPillIcon.textContent = scene.icon;
    el.situationPillText.textContent = scene.title;
    syncSituationSelectionUI(scene.id);

    // 9:16 背景画像（bg_*.jpg）が存在する場合は object-fit: cover でフェード表示
    el.sceneBgImg.classList.remove('is-loaded');
    const exists = await probeImageExists(scene.bgFile);
    if (getCurrentSituation().id === scene.id) {
      if (exists) {
        el.sceneBgImg.src = scene.bgFile;
        el.sceneBgImg.classList.add('is-loaded');
      } else {
        el.sceneBgImg.removeAttribute('src');
        el.sceneBgImg.classList.remove('is-loaded');
      }
    }

    if (announce) {
      showToast(`場所を「${scene.title}」に変更しました`);
    }
  }

  /* ==========================================================================
     Home Screen Tap Reaction (プリセット短文＋表情チェンジ＋可愛いバウンス)
     ========================================================================== */
  function spawnTapSparkles(clientX, clientY) {
    if (!el.tapFxLayer) return;
    const rect = el.tapFxLayer.getBoundingClientRect();
    const originX = typeof clientX === 'number' && clientX > 0 ? clientX - rect.left : rect.width * 0.5;
    const originY = typeof clientY === 'number' && clientY > 0 ? clientY - rect.top : rect.height * 0.34;

    const offsets = [
      { sx: -34, sy: -42, char: '✦' },
      { sx: 36, sy: -36, char: '✧' },
      { sx: -16, sy: -62, char: '◆' },
      { sx: 22, sy: -58, char: '✦' },
    ];

    offsets.forEach(({ sx, sy, char }, idx) => {
      const node = document.createElement('span');
      node.className = 'tap-sparkle';
      node.textContent = char;
      node.style.left = `${originX}px`;
      node.style.top = `${originY}px`;
      node.style.setProperty('--sx', `${sx}px`);
      node.style.setProperty('--sy', `${sy}px`);
      node.style.animationDelay = `${idx * 35}ms`;
      el.tapFxLayer.appendChild(node);

      setTimeout(() => {
        node.remove();
      }, 780);
    });
  }

  function handleCharacterTap(event) {
    const now = performance.now();
    if (now - state.lastTapAt < 420) return;
    state.lastTapAt = now;

    // 可愛い跳ねアニメーション＋きらめきエフェクトは常時発動
    spriteController.triggerTapBounce();
    spawnTapSparkles(event?.clientX, event?.clientY);

    // 返答生成中・音声再生中はセリフを上書きせず演出だけ楽しむ
    if (state.isGeneratingText || state.isSpeaking || state.isGeneratingAudio) {
      return;
    }

    let nextIdx = Math.floor(Math.random() * TAP_REACTIONS.length);
    if (TAP_REACTIONS.length > 1 && nextIdx === state.lastTapIndex) {
      nextIdx = (nextIdx + 1) % TAP_REACTIONS.length;
    }
    state.lastTapIndex = nextIdx;
    const reaction = TAP_REACTIONS[nextIdx];

    hideError();
    spriteController.setEmotion(reaction.emotion, { react: false });
    setDialogueText(reaction.text);
    // プリセットリアクション表示中は旧返答の再生ボタンを一時非表示にして誤再生を防ぐ
    setReplayButtonState('hidden');
  }

  /* ==========================================================================
     Emotion Tag Parsing & Sentence Splitting for Streaming TTS Queue
     ========================================================================== */
  function parseEmotionAndText(rawText) {
    const source = typeof rawText === 'string' ? rawText.trim() : '';
    let emotion = 'normal';

    const leadingTagRegex = /^\s*[\[\［]\s*(normal|happy|shy|surprised)\s*[\]\］]\s*/i;
    const match = source.match(leadingTagRegex);
    let cleaned = source;

    if (match) {
      const detected = match[1].toLowerCase();
      if (VALID_EMOTIONS.includes(detected)) {
        emotion = detected;
      }
      cleaned = source.slice(match[0].length);
    }

    cleaned = cleaned
      .replace(/[\[\［]\s*(?:normal|happy|shy|surprised)\s*[\]\］]\s*/gi, '')
      .trim();

    return {
      emotion,
      cleanText: cleaned || source,
    };
  }

  function splitIntoSentences(text) {
    const normalized = (text || '').replace(/\r\n/g, '\n').trim();
    if (!normalized) return [];

    const rawParts = [];
    const lines = normalized.split(/\n+/).map((line) => line.trim()).filter(Boolean);

    const sentenceRegex = /[^。！？!?]+(?:[。！？!?]+[」』）)”"’'…]*)?/g;
    lines.forEach((line) => {
      const matches = line.match(sentenceRegex);
      if (matches) {
        matches.forEach((m) => {
          const trimmed = m.trim();
          if (trimmed) rawParts.push(trimmed);
        });
      } else {
        rawParts.push(line);
      }
    });

    if (rawParts.length <= 1) {
      return rawParts;
    }

    const merged = [];
    for (let i = 0; i < rawParts.length; i += 1) {
      const part = rawParts[i];
      if (part.length <= 6 && i < rawParts.length - 1) {
        rawParts[i + 1] = `${part}${rawParts[i + 1]}`;
      } else if (part.length <= 6 && merged.length > 0) {
        merged[merged.length - 1] = `${merged[merged.length - 1]}${part}`;
      } else {
        merged.push(part);
      }
    }

    if (merged.length > 6) {
      return [...merged.slice(0, 5), merged.slice(5).join('')];
    }

    return merged;
  }

  /* ==========================================================================
     iOS Safari Friendly Audio Engine (Segment Playback + AnalyserNode)
     ========================================================================== */
  const audioEngine = (() => {
    let audioCtx = null;
    let activeSource = null;
    let activeAnalyser = null;
    let analyserData = null;
    let activeObjectUrl = null;
    let activeResolve = null;
    let usingWebAudio = false;

    function getOrCreateContext() {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      return audioCtx;
    }

    function unlock() {
      try {
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch {
        // ignore unsupported audioSession
      }

      const ctx = getOrCreateContext();
      if (!ctx) return;

      try {
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        const buffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
      } catch {
        // ignore
      }
    }

    function cleanupCurrentNodes() {
      if (activeSource) {
        try {
          activeSource.onended = null;
          activeSource.stop(0);
          activeSource.disconnect();
        } catch {
          // ignore
        }
        activeSource = null;
      }

      if (activeAnalyser) {
        try {
          activeAnalyser.disconnect();
        } catch {
          // ignore
        }
        activeAnalyser = null;
        analyserData = null;
      }

      usingWebAudio = false;

      if (el.fallbackAudio) {
        el.fallbackAudio.onended = null;
        el.fallbackAudio.onerror = null;
        if (!el.fallbackAudio.paused) {
          try {
            el.fallbackAudio.pause();
            el.fallbackAudio.currentTime = 0;
          } catch {
            // ignore
          }
        }
      }

      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
        activeObjectUrl = null;
      }
    }

    function stopCurrent() {
      cleanupCurrentNodes();
      if (activeResolve) {
        const resolve = activeResolve;
        activeResolve = null;
        resolve({ played: false, stopped: true, blocked: false });
      }
    }

    function getRealtimeVolume() {
      if (!usingWebAudio || !activeAnalyser || !analyserData) {
        return null;
      }
      activeAnalyser.getByteTimeDomainData(analyserData);
      let sumSquares = 0;
      for (let i = 0; i < analyserData.length; i += 1) {
        const normalized = (analyserData[i] - 128) / 128;
        sumSquares += normalized * normalized;
      }
      return Math.sqrt(sumSquares / analyserData.length);
    }

    async function playSegment(bytes, mimeType, { onStart } = {}) {
      stopCurrent();

      const playable = ensurePlayableAudioBytes(bytes, mimeType);
      const ctx = getOrCreateContext();

      if (ctx) {
        try {
          if (ctx.state === 'suspended') {
            await ctx.resume();
          }

          if (ctx.state === 'running') {
            const copy = playable.bytes.buffer.slice(
              playable.bytes.byteOffset,
              playable.bytes.byteOffset + playable.bytes.byteLength
            );
            const audioBuffer = await decodeAudioBufferCompat(ctx, copy);

            return await new Promise((resolve) => {
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;

              const analyser = ctx.createAnalyser();
              analyser.fftSize = 256;
              analyser.smoothingTimeConstant = 0.35;

              source.connect(analyser);
              analyser.connect(ctx.destination);

              activeSource = source;
              activeAnalyser = analyser;
              analyserData = new Uint8Array(analyser.fftSize);
              usingWebAudio = true;
              activeResolve = resolve;

              source.onended = () => {
                if (activeSource === source) {
                  cleanupCurrentNodes();
                  const done = activeResolve;
                  activeResolve = null;
                  if (done) {
                    done({ played: true, stopped: false, blocked: false });
                  }
                }
              };

              if (typeof onStart === 'function') {
                onStart();
              }
              source.start(0);
            });
          }
        } catch {
          cleanupCurrentNodes();
        }
      }

      try {
        const blob = new Blob([playable.bytes], { type: playable.mimeType });
        activeObjectUrl = URL.createObjectURL(blob);
        el.fallbackAudio.src = activeObjectUrl;
        el.fallbackAudio.load();

        return await new Promise((resolve) => {
          activeResolve = resolve;

          el.fallbackAudio.onended = () => {
            cleanupCurrentNodes();
            const done = activeResolve;
            activeResolve = null;
            if (done) {
              done({ played: true, stopped: false, blocked: false });
            }
          };

          el.fallbackAudio.onerror = () => {
            cleanupCurrentNodes();
            const done = activeResolve;
            activeResolve = null;
            if (done) {
              done({
                played: false,
                stopped: false,
                blocked: false,
                error: new Error('Audio element error'),
              });
            }
          };

          el.fallbackAudio
            .play()
            .then(() => {
              usingWebAudio = false;
              if (typeof onStart === 'function') {
                onStart();
              }
            })
            .catch((err) => {
              const isAutoplayBlock =
                err && (err.name === 'NotAllowedError' || /not allowed|user gesture/i.test(err.message || ''));
              cleanupCurrentNodes();
              const done = activeResolve;
              activeResolve = null;
              if (done) {
                done({
                  played: false,
                  stopped: false,
                  blocked: Boolean(isAutoplayBlock),
                  error: err,
                });
              }
            });
        });
      } catch (err) {
        cleanupCurrentNodes();
        return { played: false, stopped: false, blocked: false, error: err };
      }
    }

    return {
      unlock,
      getOrCreateContext,
      playSegment,
      stopCurrent,
      getRealtimeVolume,
    };
  })();

  function decodeAudioBufferCompat(ctx, arrayBuffer) {
    return new Promise((resolve, reject) => {
      const promise = ctx.decodeAudioData(arrayBuffer, resolve, reject);
      if (promise && typeof promise.then === 'function') {
        promise.then(resolve).catch(reject);
      }
    });
  }

  /* ==========================================================================
     iOS Safari Friendly BGM Engine (Web Audio Fade-In, Crossfade & Auto-Ducking)
     ========================================================================== */
  const bgmEngine = (() => {
    let masterGain = null;
    let duckGain = null;
    let activeTrack = null; // { url, source, gainNode }
    const fadingTracks = new Set();
    const bufferCache = new Map(); // url -> AudioBuffer
    const probeCache = new Map(); // baseName -> Promise<string | null>
    let transitionSeq = 0;
    let isPlaying = false;
    let isDucked = false;
    let baseVolume = normalizeBgmVolume(state.settings.bgmVolume) / 100;

    function ensureGraph(ctx) {
      if (!masterGain || !duckGain) {
        masterGain = ctx.createGain();
        duckGain = ctx.createGain();
        masterGain.gain.setValueAtTime(baseVolume, ctx.currentTime);
        duckGain.gain.setValueAtTime(isDucked ? BGM_DUCK_RATIO : 1, ctx.currentTime);
        duckGain.connect(masterGain);
        masterGain.connect(ctx.destination);
      }
      return { masterGain, duckGain };
    }

    function rampGain(gainParam, target, durationSec, ctx) {
      const now = ctx.currentTime;
      const safeTarget = Math.max(0, Math.min(1, target));
      try {
        gainParam.cancelScheduledValues(now);
        gainParam.setValueAtTime(gainParam.value, now);
        if (durationSec <= 0.005) {
          gainParam.setValueAtTime(safeTarget, now);
        } else {
          gainParam.linearRampToValueAtTime(safeTarget, now + durationSec);
        }
      } catch {
        gainParam.value = safeTarget;
      }
    }

    async function probeTrackBase(baseName) {
      if (probeCache.has(baseName)) {
        return probeCache.get(baseName);
      }

      const promise = (async () => {
        const exts =
          baseName === DEFAULT_BGM_BASE ? BGM_FALLBACK_EXTENSIONS : ['.mp3', '.MP3'];
        for (const ext of exts) {
          const candidate = `./${baseName}${ext}`;
          try {
            const res = await fetch(candidate, { method: 'HEAD', cache: 'no-cache' });
            if (res.ok) {
              return candidate;
            }
          } catch {
            // HEAD非対応環境やネットワークエラー時は次へ
          }
        }
        return null;
      })();

      probeCache.set(baseName, promise);
      const found = await promise;
      if (!found) {
        // 未配置のファイルは後でアップロードされた際にも再確認できるようキャッシュを残しすぎない
        probeCache.delete(baseName);
      }
      return found;
    }

    async function resolveTrackUrlForSituation(situationId) {
      const preferredBase = SITUATION_BGM_BASE[situationId] || DEFAULT_BGM_BASE;
      const preferredUrl = await probeTrackBase(preferredBase);
      if (preferredUrl) {
        return preferredUrl;
      }

      if (preferredBase !== DEFAULT_BGM_BASE) {
        const fallbackUrl = await probeTrackBase(DEFAULT_BGM_BASE);
        if (fallbackUrl) {
          return fallbackUrl;
        }
      }

      return null;
    }

    async function loadAudioBuffer(ctx, url) {
      if (bufferCache.has(url)) {
        return bufferCache.get(url);
      }
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const arrayBuffer = await res.arrayBuffer();
      const audioBuffer = await decodeAudioBufferCompat(ctx, arrayBuffer);
      bufferCache.set(url, audioBuffer);
      return audioBuffer;
    }

    function disposeTrackNow(track) {
      if (!track) return;
      if (track.stopTimer) {
        clearTimeout(track.stopTimer);
        track.stopTimer = null;
      }
      try {
        track.source.stop(0);
      } catch {
        // already stopped
      }
      try {
        track.source.disconnect();
        track.gainNode.disconnect();
      } catch {
        // ignore
      }
      fadingTracks.delete(track);
    }

    function fadeOutTrack(track, durationSec, ctx) {
      if (!track) return;
      fadingTracks.add(track);
      rampGain(track.gainNode.gain, 0, durationSec, ctx);
      track.stopTimer = setTimeout(() => {
        disposeTrackNow(track);
      }, Math.ceil((durationSec + 0.08) * 1000));
    }

    function startTrackNode(ctx, url, audioBuffer, fadeInSec) {
      const { duckGain: targetDuck } = ensureGraph(ctx);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.loop = true;

      const gainNode = ctx.createGain();
      const now = ctx.currentTime;
      gainNode.gain.setValueAtTime(0, now);

      source.connect(gainNode);
      gainNode.connect(targetDuck);
      source.start(0);

      rampGain(gainNode.gain, 1, fadeInSec, ctx);

      return { url, source, gainNode, stopTimer: null };
    }

    async function start(situationId) {
      const seq = ++transitionSeq;
      audioEngine.unlock();
      const ctx = audioEngine.getOrCreateContext();
      if (!ctx) {
        return { ok: false, unsupported: true };
      }

      try {
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
      } catch {
        // ignore
      }

      const url = await resolveTrackUrlForSituation(situationId);
      if (seq !== transitionSeq) {
        return { ok: false, cancelled: true };
      }
      if (!url) {
        isPlaying = false;
        return { ok: false, missing: true };
      }

      try {
        const audioBuffer = await loadAudioBuffer(ctx, url);
        if (seq !== transitionSeq) {
          return { ok: false, cancelled: true };
        }

        if (activeTrack) {
          fadeOutTrack(activeTrack, 0.35, ctx);
          activeTrack = null;
        }

        isPlaying = true;
        activeTrack = startTrackNode(ctx, url, audioBuffer, 1.2);
        return { ok: true, url };
      } catch (err) {
        console.warn('[お姉様] BGMの読み込みに失敗しました:', err);
        isPlaying = false;
        return { ok: false, error: err };
      }
    }

    async function transitionForSituation(situationId) {
      if (!isPlaying) return;
      const seq = ++transitionSeq;
      const ctx = audioEngine.getOrCreateContext();
      if (!ctx) return;

      const nextUrl = await resolveTrackUrlForSituation(situationId);
      if (seq !== transitionSeq || !isPlaying) return;

      // 対象曲がない場合、または同じ曲（例：bgm_salon.mp3 継続）の場合は途切れさせずそのまま再生継続
      if (!nextUrl || (activeTrack && activeTrack.url === nextUrl)) {
        return;
      }

      try {
        const audioBuffer = await loadAudioBuffer(ctx, nextUrl);
        if (seq !== transitionSeq || !isPlaying) return;

        const prevTrack = activeTrack;
        activeTrack = startTrackNode(ctx, nextUrl, audioBuffer, 1.5);
        if (prevTrack) {
          fadeOutTrack(prevTrack, 1.5, ctx);
        }
      } catch (err) {
        console.warn('[お姉様] シチュエーションBGMへのクロスフェードに失敗しました:', err);
      }
    }

    function stop({ fadeSec = 0.45 } = {}) {
      transitionSeq += 1;
      isPlaying = false;
      const ctx = audioEngine.getOrCreateContext();

      if (activeTrack) {
        const track = activeTrack;
        activeTrack = null;
        if (ctx) {
          fadeOutTrack(track, fadeSec, ctx);
        } else {
          disposeTrackNow(track);
        }
      }

      if (ctx) {
        fadingTracks.forEach((track) => {
          rampGain(track.gainNode.gain, 0, Math.min(fadeSec, 0.3), ctx);
        });
      }
    }

    function setVolumePercent(volumePct) {
      baseVolume = normalizeBgmVolume(volumePct) / 100;
      const ctx = audioEngine.getOrCreateContext();
      if (ctx && masterGain) {
        rampGain(masterGain.gain, baseVolume, 0.08, ctx);
      }
    }

    function setDucked(ducked) {
      const nextDucked = Boolean(ducked);
      if (isDucked === nextDucked) return;
      isDucked = nextDucked;
      const ctx = audioEngine.getOrCreateContext();
      if (ctx && duckGain) {
        // 話し始めは素早く0.30秒で30%へ下げ、話し終わりは0.65秒かけてふわっと元へ戻す
        rampGain(
          duckGain.gain,
          nextDucked ? BGM_DUCK_RATIO : 1,
          nextDucked ? 0.3 : 0.65,
          ctx
        );
      }
    }

    function resumeIfNeeded() {
      if (!isPlaying) return;
      const ctx = audioEngine.getOrCreateContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    }

    return {
      start,
      stop,
      transitionForSituation,
      setVolumePercent,
      setDucked,
      resumeIfNeeded,
    };
  })();

  /* ==========================================================================
     Live2D-Style Sprite Controller (Preload, Crossfade, Lip-Sync & Tap Bounce)
     ========================================================================== */
  const spriteController = (() => {
    const layerMap = new Map();
    const available = new Set();
    let activeEmotion = 'normal';
    let crossfadeTimer = null;
    let reactTimer = null;
    let tapTimer = null;
    let lipSyncTimer = null;
    let lipSyncActive = false;
    let mouthOpen = false;
    let lastMouthToggleAt = 0;

    function init() {
      el.spriteLayers.forEach((img) => {
        const key = img.dataset.emotion;
        if (!key) return;
        layerMap.set(key, img);

        const markLoaded = () => {
          available.add(key);
          if (key === 'normal') {
            el.characterFallback.hidden = true;
          }
        };

        img.addEventListener('load', markLoaded);
        img.addEventListener('error', () => {
          const fallbackSrc = img.dataset.fallback;
          if (fallbackSrc && img.dataset.fallbackTried !== '1') {
            img.dataset.fallbackTried = '1';
            img.src = fallbackSrc;
            return;
          }
          available.delete(key);
          if (key === 'normal') {
            el.characterFallback.hidden = false;
          }
        });

        if (img.complete && img.naturalWidth > 0) {
          markLoaded();
        }
      });

      preloadAll();
    }

    function preloadAll() {
      layerMap.forEach((img, key) => {
        if (typeof img.decode === 'function') {
          img
            .decode()
            .then(() => {
              if (img.naturalWidth > 0) {
                available.add(key);
              }
            })
            .catch(() => {});
        }
      });
    }

    function hasSprite(key) {
      const img = layerMap.get(key);
      return Boolean(
        available.has(key) || (img && img.complete && img.naturalWidth > 0)
      );
    }

    function setMouthOpen(open) {
      const talkLayer = layerMap.get('talk');
      if (!talkLayer) return;
      if (mouthOpen === open) return;
      mouthOpen = open;
      talkLayer.classList.toggle('is-mouth-open', open);
    }

    function stopLipSync() {
      lipSyncActive = false;
      if (lipSyncTimer) {
        clearTimeout(lipSyncTimer);
        lipSyncTimer = null;
      }
      setMouthOpen(false);
      el.characterContainer.classList.remove('is-speaking-sway');
    }

    function startSpeaking(emotion) {
      stopLipSync();

      const useLipSync = emotion === 'normal' && hasSprite('talk');
      if (!useLipSync) {
        el.characterContainer.classList.add('is-speaking-sway');
        return;
      }

      lipSyncActive = true;
      lastMouthToggleAt = 0;

      const tick = () => {
        if (!lipSyncActive) return;

        const now = performance.now();
        const rms = audioEngine.getRealtimeVolume();

        if (rms !== null) {
          const openThreshold = 0.022;
          const closeThreshold = 0.013;
          const minHoldMs = 85;

          if (!mouthOpen && rms > openThreshold && now - lastMouthToggleAt >= minHoldMs) {
            setMouthOpen(true);
            lastMouthToggleAt = now;
          } else if (mouthOpen && rms < closeThreshold && now - lastMouthToggleAt >= minHoldMs) {
            setMouthOpen(false);
            lastMouthToggleAt = now;
          } else if (mouthOpen && now - lastMouthToggleAt > 260) {
            setMouthOpen(false);
            lastMouthToggleAt = now;
          }

          lipSyncTimer = setTimeout(tick, 65);
        } else {
          const nextOpen = !mouthOpen;
          setMouthOpen(nextOpen);
          const delay = nextOpen
            ? 145 + Math.floor(Math.random() * 115)
            : 95 + Math.floor(Math.random() * 110);
          lipSyncTimer = setTimeout(tick, delay);
        }
      };

      tick();
    }

    function setEmotion(emotion, { react = false } = {}) {
      const targetKey = VALID_EMOTIONS.includes(emotion) && hasSprite(emotion) ? emotion : 'normal';
      state.currentEmotion = targetKey;

      if (targetKey === activeEmotion) {
        if (react && targetKey !== 'normal') {
          triggerReactAnimation();
        }
        return;
      }

      const prevLayer = layerMap.get(activeEmotion);
      const nextLayer = layerMap.get(targetKey);
      if (!nextLayer) return;

      setMouthOpen(false);

      if (crossfadeTimer) {
        clearTimeout(crossfadeTimer);
        crossfadeTimer = null;
      }

      layerMap.forEach((layer, key) => {
        if (key === 'talk') return;
        layer.classList.remove('is-previous');
        if (layer !== prevLayer && layer !== nextLayer) {
          layer.classList.remove('is-active');
        }
      });

      if (prevLayer) {
        prevLayer.classList.remove('is-active');
        prevLayer.classList.add('is-previous');
      }

      nextLayer.classList.add('is-active');
      activeEmotion = targetKey;

      if (react) {
        triggerReactAnimation();
      }

      crossfadeTimer = setTimeout(() => {
        if (prevLayer && prevLayer !== layerMap.get(activeEmotion)) {
          prevLayer.classList.remove('is-previous');
        }
        crossfadeTimer = null;
      }, 370);
    }

    function triggerReactAnimation() {
      if (!el.spriteStack) return;
      el.spriteStack.classList.remove('is-reacting', 'is-tapped');
      if (reactTimer) clearTimeout(reactTimer);
      void el.spriteStack.offsetWidth;
      el.spriteStack.classList.add('is-reacting');
      reactTimer = setTimeout(() => {
        el.spriteStack.classList.remove('is-reacting');
        reactTimer = null;
      }, 440);
    }

    function triggerTapBounce() {
      if (!el.spriteStack) return;
      el.spriteStack.classList.remove('is-reacting', 'is-tapped');
      if (tapTimer) clearTimeout(tapTimer);
      void el.spriteStack.offsetWidth;
      el.spriteStack.classList.add('is-tapped');
      tapTimer = setTimeout(() => {
        el.spriteStack.classList.remove('is-tapped');
        tapTimer = null;
      }, 580);
    }

    return {
      init,
      setEmotion,
      startSpeaking,
      stopLipSync,
      triggerTapBounce,
    };
  })();

  /* ==========================================================================
     Base64 & WAV Utilities
     ========================================================================== */
  function base64ToUint8Array(base64) {
    const cleaned = base64.replace(/\s+/g, '');
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function hasRiffWaveHeader(bytes) {
    return (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x41 &&
      bytes[10] === 0x56 &&
      bytes[11] === 0x45
    );
  }

  function wrapPcm16AsWav(pcmBytes, sampleRate = 24000, channels = 1) {
    const bitsPerSample = 16;
    const byteRate = sampleRate * channels * (bitsPerSample / 8);
    const blockAlign = channels * (bitsPerSample / 8);
    const headerSize = 44;
    const wavBuffer = new ArrayBuffer(headerSize + pcmBytes.byteLength);
    const view = new DataView(wavBuffer);

    const writeAscii = (offset, str) => {
      for (let i = 0; i < str.length; i += 1) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeAscii(0, 'RIFF');
    view.setUint32(4, 36 + pcmBytes.byteLength, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeAscii(36, 'data');
    view.setUint32(40, pcmBytes.byteLength, true);

    new Uint8Array(wavBuffer, headerSize).set(pcmBytes);
    return new Uint8Array(wavBuffer);
  }

  function ensurePlayableAudioBytes(bytes, mimeType = 'audio/wav') {
    const lowerMime = (mimeType || '').toLowerCase();

    if (hasRiffWaveHeader(bytes)) {
      return { bytes, mimeType: 'audio/wav' };
    }

    if (
      lowerMime.includes('mpeg') ||
      lowerMime.includes('mp3') ||
      lowerMime.includes('ogg') ||
      lowerMime.includes('mp4') ||
      lowerMime.includes('aac')
    ) {
      return { bytes, mimeType: lowerMime };
    }

    const rateMatch = lowerMime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
    return {
      bytes: wrapPcm16AsWav(bytes, sampleRate, 1),
      mimeType: 'audio/wav',
    };
  }

  /* ==========================================================================
     Gemini API Integration (Text + TTS)
     ========================================================================== */
  class ApiError extends Error {
    constructor(message, { status = 0, code = '', rawMessage = '', phase = 'text' } = {}) {
      super(message);
      this.name = 'ApiError';
      this.status = status;
      this.code = code;
      this.rawMessage = rawMessage;
      this.phase = phase;
    }
  }

  async function parseApiErrorResponse(response, phase) {
    const status = response.status;
    let code = '';
    let rawMessage = '';

    try {
      const text = await response.text();
      if (text) {
        try {
          const json = JSON.parse(text);
          const errObj = json.error || json;
          code = errObj.status || errObj.code || '';
          rawMessage = errObj.message || text.slice(0, 260);
        } catch {
          rawMessage = text.slice(0, 260);
        }
      }
    } catch {
      rawMessage = response.statusText || '';
    }

    return new ApiError(rawMessage || `HTTP ${status}`, {
      status,
      code: String(code),
      rawMessage,
      phase,
    });
  }

  function formatErrorForUser(err, phase = 'text') {
    const phaseLabel = phase === 'tts' ? '音声生成（TTS）' : '返答の生成';

    if (err instanceof ApiError) {
      const statusTag = err.status ? `HTTP ${err.status}` : '通信エラー';
      const detailSuffix = err.rawMessage ? ` / ${err.rawMessage}` : '';

      if (err.status === 400) {
        return {
          title: `${phaseLabel}のリクエストが無効です（${statusTag}）`,
          detail: `モデル名やVoice ID、APIキーの形式をご確認ください${detailSuffix}`,
          actionType: 'settings',
        };
      }
      if (err.status === 401 || err.status === 403) {
        return {
          title: `APIキーの認証または権限エラーです（${statusTag}）`,
          detail: `設定したGemini APIキーが有効か、指定したモデル／Voice IDの利用権限があるかご確認ください${detailSuffix}`,
          actionType: 'settings',
        };
      }
      if (err.status === 404) {
        return {
          title: `指定されたモデルまたはVoice IDが見つかりません（${statusTag}）`,
          detail: `設定画面のモデル名（現在: ${
            phase === 'tts' ? state.settings.ttsModel : state.settings.textModel
          }）やVoice IDをご確認ください${detailSuffix}`,
          actionType: 'settings',
        };
      }
      if (err.status === 429) {
        return {
          title: `${phaseLabel}のレート上限に達しました（${statusTag}）`,
          detail: `少し時間をおいてから再度お試しください${detailSuffix}`,
          actionType: phase === 'tts' ? 'retry-tts' : null,
        };
      }
      if (err.status >= 500) {
        return {
          title: `Geminiサーバー側で一時的なエラーが発生しました（${statusTag}）`,
          detail: `しばらく待ってから再度お試しください${detailSuffix}`,
          actionType: phase === 'tts' ? 'retry-tts' : null,
        };
      }

      return {
        title: `${phaseLabel}に失敗しました（${statusTag}）`,
        detail: err.rawMessage || '予期しないAPIエラーが返されました。',
        actionType: phase === 'tts' ? 'retry-tts' : null,
      };
    }

    if (err && (err.name === 'TypeError' || /Failed to fetch|Load failed|NetworkError/i.test(err.message || ''))) {
      return {
        title: `${phaseLabel}中にネットワークエラーが発生しました`,
        detail: `インターネット接続や通信制限をご確認ください（${err.message || 'Network error'}）`,
        actionType: phase === 'tts' ? 'retry-tts' : null,
      };
    }

    return {
      title: `${phaseLabel}中にエラーが発生しました`,
      detail: err?.message || '不明なエラーが発生しました。',
      actionType: phase === 'tts' ? 'retry-tts' : null,
    };
  }

  function buildThinkingConfig(modelName) {
    const lower = (modelName || '').trim().toLowerCase();
    if (!lower) return null;

    if (/^gemini-2\.5/.test(lower)) {
      if (lower.includes('pro')) {
        return { thinkingBudget: 128 };
      }
      return { thinkingBudget: 0 };
    }

    if (/^gemini-(?:3|4|helium)/.test(lower)) {
      const supportsMinimal =
        lower.includes('helium') ||
        lower.includes('3.6-flash') ||
        lower.includes('3.5-flash-lite') ||
        lower.includes('3.1-flash-lite') ||
        lower.includes('3-flash-preview');
      return {
        thinkingLevel: supportsMinimal ? 'MINIMAL' : 'LOW',
      };
    }

    return null;
  }

  async function generateReplyText(conversationHistory) {
    const { apiKey, textModel } = state.settings;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      textModel
    )}:generateContent`;

    const recentTurns = conversationHistory.slice(-MAX_CONTEXT_TURNS);
    const generationConfig = {
      temperature: 0.85,
      maxOutputTokens: 2048,
    };

    const thinkingConfig = buildThinkingConfig(textModel);
    if (thinkingConfig) {
      generationConfig.thinkingConfig = thinkingConfig;
    }

    const body = {
      systemInstruction: {
        parts: [{ text: buildSystemPrompt() }],
      },
      contents: recentTurns.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      })),
      generationConfig,
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw await parseApiErrorResponse(response, 'text');
    }

    const data = await response.json();

    if (data.promptFeedback && data.promptFeedback.blockReason) {
      throw new ApiError(`安全性フィルタにより返答できませんでした（${data.promptFeedback.blockReason}）`, {
        status: 200,
        rawMessage: `blockReason: ${data.promptFeedback.blockReason}`,
        phase: 'text',
      });
    }

    const candidate = data.candidates && data.candidates[0];
    const finishReason = candidate?.finishReason;
    const parts = Array.isArray(candidate?.content?.parts) ? candidate.content.parts : [];
    const rawReply = parts
      .filter((part) => part && typeof part.text === 'string' && part.thought !== true)
      .map((part) => part.text)
      .join('')
      .trim();

    if (finishReason === 'MAX_TOKENS') {
      console.warn('[お姉様] Geminiの返答が MAX_TOKENS で途中終了しました。', {
        model: textModel,
        finishReason,
        usageMetadata: data.usageMetadata || null,
        replyLength: rawReply.length,
      });
    }

    if (!rawReply) {
      const reason = finishReason || 'EMPTY_RESPONSE';
      throw new ApiError('返答テキストが空でした', {
        status: 200,
        rawMessage: `finishReason: ${reason}`,
        phase: 'text',
      });
    }

    return parseEmotionAndText(rawReply);
  }

  function isLegacyTtsModel(modelName) {
    const lower = (modelName || '').toLowerCase();
    return lower.includes('2.5') || lower.includes('3.1');
  }

  function extractAudioFromInteractionResponse(data) {
    if (Array.isArray(data.steps)) {
      for (let i = data.steps.length - 1; i >= 0; i -= 1) {
        const step = data.steps[i];
        if (step && step.type === 'model_output' && Array.isArray(step.content)) {
          for (let j = step.content.length - 1; j >= 0; j -= 1) {
            const item = step.content[j];
            if (item && item.type === 'audio' && item.data) {
              return {
                base64: item.data,
                mimeType: item.mime_type || item.mimeType || 'audio/wav',
              };
            }
          }
        }
      }
    }

    if (Array.isArray(data.outputs)) {
      for (let i = data.outputs.length - 1; i >= 0; i -= 1) {
        const item = data.outputs[i];
        if (item && item.type === 'audio' && item.data) {
          return {
            base64: item.data,
            mimeType: item.mime_type || item.mimeType || 'audio/wav',
          };
        }
      }
    }

    return null;
  }

  async function synthesizeSpeech(text) {
    const { apiKey, ttsModel, voiceId } = state.settings;

    if (isLegacyTtsModel(ttsModel)) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        ttsModel
      )}:generateContent`;

      const body = {
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: voiceId,
              },
            },
          },
        },
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw await parseApiErrorResponse(response, 'tts');
      }

      const data = await response.json();
      const parts = data.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((part) => part.inlineData && part.inlineData.data);
      if (!audioPart) {
        throw new ApiError('音声データがレスポンスに含まれていませんでした', {
          status: 200,
          rawMessage: 'No inlineData audio part returned',
          phase: 'tts',
        });
      }

      return {
        bytes: base64ToUint8Array(audioPart.inlineData.data),
        mimeType: audioPart.inlineData.mimeType || 'audio/L16;rate=24000',
      };
    }

    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions';
    const body = {
      model: ttsModel,
      input: [
        {
          type: 'user_input',
          content: [{ type: 'text', text }],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ voice: voiceId }],
      },
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw await parseApiErrorResponse(response, 'tts');
    }

    const data = await response.json();
    const extracted = extractAudioFromInteractionResponse(data);
    if (!extracted) {
      throw new ApiError('音声データがレスポンスに含まれていませんでした', {
        status: 200,
        rawMessage: 'No audio content block found in interaction response',
        phase: 'tts',
      });
    }

    return {
      bytes: base64ToUint8Array(extracted.base64),
      mimeType: extracted.mimeType,
    };
  }

  /* ==========================================================================
     UI Rendering & Visual Feedback
     ========================================================================== */
  function updateVisualStatus() {
    const isThinking = state.isGeneratingText;
    const isSpeaking = state.isSpeaking;

    el.characterContainer.classList.toggle('is-thinking', isThinking && !isSpeaking);
    el.characterContainer.classList.toggle('is-speaking', isSpeaking);
    el.dialogueCard.classList.toggle('is-speaking', isSpeaking);

    if (isSpeaking) {
      el.statusPill.textContent = 'お話し中…';
      el.statusPill.hidden = false;
    } else if (isThinking) {
      el.statusPill.textContent = '考え中…';
      el.statusPill.hidden = false;
    } else if (state.isGeneratingAudio) {
      el.statusPill.textContent = '音声準備中…';
      el.statusPill.hidden = false;
    } else {
      el.statusPill.textContent = '';
      el.statusPill.hidden = true;
    }

    el.sendBtn.disabled = state.isGeneratingText || !el.messageInput.value.trim();

    // お姉様がお話し中の間だけBGMを30%へ自動ダッキングし、話し終わったら元へ戻す
    bgmEngine.setDucked(isSpeaking);
  }

  function updateVoiceToggleUI() {
    const enabled = state.settings.voiceEnabled;
    el.voiceToggleBtn.classList.toggle('is-voice-on', enabled);
    el.voiceToggleBtn.setAttribute('aria-pressed', String(enabled));
    el.voiceToggleBtn.title = enabled ? '音声ON（タップでOFF）' : '音声OFF（タップでON）';
  }

  function updateBgmToggleUI() {
    if (!el.bgmToggleBtn) return;
    const enabled = state.bgmEnabled;
    el.bgmToggleBtn.classList.toggle('is-bgm-on', enabled);
    el.bgmToggleBtn.setAttribute('aria-pressed', String(enabled));
    el.bgmToggleBtn.title = enabled ? 'BGM ON（タップでOFF）' : 'BGM OFF（タップでON）';
  }

  function updateSettingsBadge() {
    const hasKey = Boolean(state.settings.apiKey && state.settings.apiKey.trim());
    el.settingsBadgeDot.hidden = hasKey;
  }

  function updateHistoryCountBadge() {
    const count = state.history.length;
    el.historyCount.hidden = count === 0;
    el.historyCount.textContent = count > 99 ? '99+' : String(count);
  }

  function hasAnyCachedSegment(messageId) {
    const segments = state.audioCache.get(messageId);
    return Array.isArray(segments) && segments.some(Boolean);
  }

  function setReplayButtonState(mode) {
    el.replayBtn.classList.remove('is-loading', 'is-playing', 'is-needs-tap');

    if (mode === 'hidden') {
      el.replayBtn.hidden = true;
      return;
    }

    el.replayBtn.hidden = false;
    el.replayBtn.disabled = mode === 'loading';

    if (mode === 'loading') {
      el.replayBtn.classList.add('is-loading');
      el.replayBtnLabel.textContent = '準備中…';
    } else if (mode === 'playing') {
      el.replayBtn.classList.add('is-playing');
      el.replayBtnLabel.textContent = '停止';
    } else if (mode === 'needs-tap') {
      el.replayBtn.classList.add('is-needs-tap');
      el.replayBtnLabel.textContent = 'タップで再生';
    } else if (mode === 'generate') {
      el.replayBtnLabel.textContent = '再生';
    } else {
      el.replayBtnLabel.textContent = '再生';
    }
  }

  function setDialogueText(text, { loading = false } = {}) {
    el.dialogueText.textContent = text;
    el.dialogueText.classList.toggle('is-loading-text', loading);
    el.dialogueBody.scrollTop = 0;
  }

  function refreshLatestDialogueFromHistory() {
    for (let i = state.history.length - 1; i >= 0; i -= 1) {
      if (state.history[i].role === 'model') {
        const msg = state.history[i];
        state.latestAssistantMessageId = msg.id;
        setDialogueText(msg.text);
        spriteController.setEmotion(msg.emotion || 'normal');
        if (state.isSpeaking && state.activeSpeechMessageId === msg.id) {
          setReplayButtonState('playing');
        } else if (hasAnyCachedSegment(msg.id)) {
          setReplayButtonState('ready');
        } else if (state.settings.apiKey.trim()) {
          setReplayButtonState('generate');
        } else {
          setReplayButtonState('hidden');
        }
        return;
      }
    }

    state.latestAssistantMessageId = null;
    spriteController.setEmotion('normal');
    setDialogueText(
      state.settings.apiKey.trim() ? WELCOME_WITH_KEY : WELCOME_NO_KEY
    );
    setReplayButtonState('hidden');
  }

  function showError(title, detail, action = null) {
    el.errorTitle.textContent = title;
    el.errorDetail.textContent = detail || '';
    el.errorDetail.hidden = !detail;

    state.errorActionHandler = null;
    if (action && action.label && typeof action.onClick === 'function') {
      el.errorActionBtn.textContent = action.label;
      el.errorActionBtn.hidden = false;
      state.errorActionHandler = action.onClick;
    } else {
      el.errorActionBtn.hidden = true;
    }

    el.errorBanner.hidden = false;
  }

  function hideError() {
    el.errorBanner.hidden = true;
    state.errorActionHandler = null;
  }

  function showToast(message) {
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
    }
    el.toast.textContent = message;
    el.toast.hidden = false;
    state.toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  function formatTimestamp(ts) {
    if (!ts) return '';
    try {
      return new Intl.DateTimeFormat('ja-JP', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(ts));
    } catch {
      return '';
    }
  }

  /* ==========================================================================
     Sentence-Queue Pipelined TTS Synthesis & Playback
     ========================================================================== */
  function stopSpeechQueue() {
    state.activeSpeechSessionId += 1;
    audioEngine.stopCurrent();

    const wasActive = state.isSpeaking || state.isGeneratingAudio || state.activeSpeechMessageId !== null;
    state.isSpeaking = false;
    state.isGeneratingAudio = false;
    state.activeSpeechMessageId = null;
    spriteController.stopLipSync();

    if (wasActive) {
      updateVisualStatus();
      if (state.latestAssistantMessageId) {
        setReplayButtonState(
          hasAnyCachedSegment(state.latestAssistantMessageId) ? 'ready' : 'generate'
        );
      }
      if (!el.historyModal.hidden) {
        renderHistoryList();
      }
    }
  }

  async function speakMessageQueue(messageId, text, { emotion = null, forceSynthesize = false } = {}) {
    const sentences = splitIntoSentences(text);
    if (sentences.length === 0) return;

    const targetEmotion = emotion || state.currentEmotion || 'normal';
    spriteController.setEmotion(targetEmotion);

    stopSpeechQueue();
    const sessionId = state.activeSpeechSessionId;
    state.activeSpeechMessageId = messageId;

    let cachedSegments = state.audioCache.get(messageId);
    if (forceSynthesize || !Array.isArray(cachedSegments) || cachedSegments.length !== sentences.length) {
      cachedSegments = new Array(sentences.length).fill(null);
      state.audioCache.set(messageId, cachedSegments);
    }

    const needsApiKey = cachedSegments.some((seg) => !seg);
    if (needsApiKey && !state.settings.apiKey.trim()) {
      state.activeSpeechMessageId = null;
      showError(
        'APIキーが設定されていません',
        '音声を生成するには、右上の歯車ボタンからGemini APIキーを設定してください。',
        { label: '設定を開く', onClick: () => openSettingsModal() }
      );
      return;
    }

    const inFlight = new Map();

    const fetchSegment = (idx) => {
      if (cachedSegments[idx]) {
        return Promise.resolve(cachedSegments[idx]);
      }
      if (inFlight.has(idx)) {
        return inFlight.get(idx);
      }
      const p = synthesizeSpeech(sentences[idx])
        .then((audioData) => {
          cachedSegments[idx] = audioData;
          inFlight.delete(idx);
          return audioData;
        })
        .catch((err) => {
          inFlight.delete(idx);
          throw err;
        });
      inFlight.set(idx, p);
      return p;
    };

    let startedPlayback = false;

    try {
      for (let i = 0; i < sentences.length; i += 1) {
        if (sessionId !== state.activeSpeechSessionId) return;

        if (!startedPlayback && !cachedSegments[i]) {
          state.isGeneratingAudio = true;
          if (state.latestAssistantMessageId === messageId) {
            setReplayButtonState('loading');
          }
          updateVisualStatus();
        }

        const audioData = await fetchSegment(i);
        if (sessionId !== state.activeSpeechSessionId) return;

        if (i + 1 < sentences.length && !cachedSegments[i + 1]) {
          fetchSegment(i + 1).catch(() => {});
        }

        const result = await audioEngine.playSegment(audioData.bytes, audioData.mimeType, {
          onStart: () => {
            if (sessionId !== state.activeSpeechSessionId) return;
            state.isGeneratingAudio = false;
            if (!startedPlayback) {
              startedPlayback = true;
              state.isSpeaking = true;
              spriteController.startSpeaking(targetEmotion);
              if (state.latestAssistantMessageId === messageId) {
                setReplayButtonState('playing');
              }
              updateVisualStatus();
              if (!el.historyModal.hidden) {
                renderHistoryList();
              }
            }
          },
        });

        if (sessionId !== state.activeSpeechSessionId) return;

        if (!result.played) {
          state.isGeneratingAudio = false;
          state.isSpeaking = false;
          state.activeSpeechMessageId = null;
          spriteController.stopLipSync();
          updateVisualStatus();

          if (result.blocked) {
            if (state.latestAssistantMessageId === messageId) {
              setReplayButtonState('needs-tap');
            }
            showToast('自動再生が制限されました。「タップで再生」で再生できます。');
          } else if (!result.stopped) {
            if (state.latestAssistantMessageId === messageId) {
              setReplayButtonState('ready');
            }
            showError(
              '音声の再生に失敗しました',
              `お使いのブラウザで音声データを再生できませんでした（${result.error?.message || 'Audio playback error'}）。再生ボタンから再度お試しください。`
            );
          }

          if (!el.historyModal.hidden) {
            renderHistoryList();
          }
          return;
        }
      }

      if (sessionId === state.activeSpeechSessionId) {
        state.isGeneratingAudio = false;
        state.isSpeaking = false;
        state.activeSpeechMessageId = null;
        spriteController.stopLipSync();
        updateVisualStatus();
        if (state.latestAssistantMessageId === messageId) {
          setReplayButtonState('ready');
        }
        if (!el.historyModal.hidden) {
          renderHistoryList();
        }
      }
    } catch (err) {
      if (sessionId !== state.activeSpeechSessionId) return;

      state.isGeneratingAudio = false;
      state.isSpeaking = false;
      state.activeSpeechMessageId = null;
      spriteController.stopLipSync();
      updateVisualStatus();

      if (state.latestAssistantMessageId === messageId) {
        setReplayButtonState(hasAnyCachedSegment(messageId) ? 'ready' : 'generate');
      }
      if (!el.historyModal.hidden) {
        renderHistoryList();
      }

      const formatted = formatErrorForUser(err, 'tts');
      let action = null;
      if (formatted.actionType === 'settings') {
        action = { label: '設定を開く', onClick: () => openSettingsModal() };
      } else if (formatted.actionType === 'retry-tts') {
        action = {
          label: '音声を再試行',
          onClick: () => {
            audioEngine.unlock();
            hideError();
            speakMessageQueue(messageId, text, { emotion: targetEmotion, forceSynthesize: true });
          },
        };
      }
      showError(formatted.title, formatted.detail, action);
    }
  }

  /* ==========================================================================
     Main Chat Submission Flow
     ========================================================================== */
  async function handleSendMessage(event) {
    event.preventDefault();

    const userText = el.messageInput.value.trim();
    if (!userText || state.isGeneratingText) return;

    if (state.settings.voiceEnabled) {
      audioEngine.unlock();
    }

    if (!state.settings.apiKey.trim()) {
      showError(
        'Gemini APIキーが未設定です',
        '右上の歯車ボタン（設定）からGemini APIキーを入力して保存してください。',
        { label: '設定を開く', onClick: () => openSettingsModal() }
      );
      openSettingsModal();
      return;
    }

    hideError();
    stopSpeechQueue();

    if (window.matchMedia('(pointer: coarse)').matches) {
      el.messageInput.blur();
    }

    const userMessage = {
      id: createMessageId(),
      role: 'user',
      text: userText,
      createdAt: Date.now(),
    };
    state.history.push(userMessage);
    saveHistory();
    updateHistoryCountBadge();

    el.messageInput.value = '';
    autoResizeTextarea();

    state.isGeneratingText = true;
    setDialogueText('お返事を考えておりますわ…', { loading: true });
    setReplayButtonState('hidden');
    updateVisualStatus();

    try {
      const { emotion, cleanText } = await generateReplyText(state.history);

      const assistantMessage = {
        id: createMessageId(),
        role: 'model',
        text: cleanText,
        emotion,
        createdAt: Date.now(),
      };
      state.history.push(assistantMessage);
      saveHistory();
      updateHistoryCountBadge();

      state.latestAssistantMessageId = assistantMessage.id;
      state.isGeneratingText = false;
      spriteController.setEmotion(emotion, { react: true });
      setDialogueText(cleanText);
      updateVisualStatus();

      if (state.settings.voiceEnabled) {
        speakMessageQueue(assistantMessage.id, cleanText, { emotion });
      } else {
        setReplayButtonState('generate');
      }
    } catch (err) {
      state.history = state.history.filter((m) => m.id !== userMessage.id);
      saveHistory();
      updateHistoryCountBadge();

      state.isGeneratingText = false;
      el.messageInput.value = userText;
      autoResizeTextarea();
      refreshLatestDialogueFromHistory();
      updateVisualStatus();

      const formatted = formatErrorForUser(err, 'text');
      const action =
        formatted.actionType === 'settings'
          ? { label: '設定を開く', onClick: () => openSettingsModal() }
          : null;
      showError(formatted.title, formatted.detail, action);
    }
  }

  /* ==========================================================================
     Modals (Situation, Settings, History)
     ========================================================================== */
  function openSituationModal() {
    syncSituationSelectionUI(getCurrentSituation().id);
    el.situationModal.hidden = false;
  }

  function closeSituationModal() {
    el.situationModal.hidden = true;
  }

  function handleSelectSituation(situationId) {
    const normalized = normalizeSituationId(situationId);
    saveSettings({
      ...state.settings,
      situation: normalized,
    });
    closeSituationModal();
    applySituationTheme(normalized, { announce: true });
    if (state.bgmEnabled) {
      bgmEngine.transitionForSituation(normalized);
    }
  }

  function openSettingsModal() {
    state.pendingUiTheme = normalizeUiTheme(state.settings.uiTheme);
    syncUiThemeSelector(state.pendingUiTheme);
    state.pendingBgmVolume = normalizeBgmVolume(state.settings.bgmVolume);
    syncBgmVolumeSliderUI(state.pendingBgmVolume);
    el.settingApiKey.value = state.settings.apiKey;
    el.settingApiKey.type = 'password';
    el.toggleApiKeyBtn.textContent = '表示';
    el.settingVoiceId.value = state.settings.voiceId;
    el.settingTextModel.value = state.settings.textModel;
    el.settingTtsModel.value = state.settings.ttsModel;

    el.settingsModal.hidden = false;
    requestAnimationFrame(() => {
      if (!state.settings.apiKey.trim()) {
        el.settingApiKey.focus();
      }
    });
  }

  function closeSettingsModal() {
    el.settingsModal.hidden = true;
    // 保存せず閉じた場合はプレビュー中のUIテーマ・BGM音量を保存済みの値に戻す
    applyUiTheme(state.settings.uiTheme);
    bgmEngine.setVolumePercent(state.settings.bgmVolume);
  }

  function handleSettingsSubmit(event) {
    event.preventDefault();

    const apiKey = el.settingApiKey.value.trim();
    const voiceId = el.settingVoiceId.value.trim() || DEFAULT_SETTINGS.voiceId;
    const textModel = el.settingTextModel.value.trim() || DEFAULT_SETTINGS.textModel;
    const ttsModel = el.settingTtsModel.value.trim() || DEFAULT_SETTINGS.ttsModel;
    const uiTheme = normalizeUiTheme(state.pendingUiTheme);
    const bgmVolume = normalizeBgmVolume(state.pendingBgmVolume);

    saveSettings({
      ...state.settings,
      apiKey,
      voiceId,
      textModel,
      ttsModel,
      uiTheme,
      bgmVolume,
    });

    applyUiTheme(uiTheme);
    bgmEngine.setVolumePercent(bgmVolume);
    updateSettingsBadge();
    if (!state.history.length) {
      refreshLatestDialogueFromHistory();
    }
    hideError();
    closeSettingsModal();
    showToast('設定を保存しました');
  }

  function handleResetDefaults() {
    state.pendingUiTheme = DEFAULT_SETTINGS.uiTheme;
    syncUiThemeSelector(state.pendingUiTheme);
    applyUiTheme(state.pendingUiTheme);
    state.pendingBgmVolume = DEFAULT_SETTINGS.bgmVolume;
    syncBgmVolumeSliderUI(state.pendingBgmVolume);
    bgmEngine.setVolumePercent(state.pendingBgmVolume);
    el.settingVoiceId.value = DEFAULT_SETTINGS.voiceId;
    el.settingTextModel.value = DEFAULT_SETTINGS.textModel;
    el.settingTtsModel.value = DEFAULT_SETTINGS.ttsModel;
    showToast('テーマ・BGM音量・モデル名・Voice IDを初期値に戻しました（「保存する」で確定）');
  }

  function renderHistoryList() {
    el.historyList.innerHTML = '';

    if (state.history.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'history-empty';
      empty.textContent = 'まだ会話の履歴がありませんわ。\n下の入力欄から、お姉様に話しかけてみてくださいませ。';
      el.historyList.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    state.history.forEach((msg) => {
      const item = document.createElement('div');
      item.className = `history-item history-item--${msg.role === 'user' ? 'user' : 'model'}`;

      const meta = document.createElement('div');
      meta.className = 'history-meta';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = msg.role === 'user' ? 'お嬢様' : 'お姉様';
      meta.appendChild(nameSpan);

      const timeStr = formatTimestamp(msg.createdAt);
      if (timeStr) {
        const timeSpan = document.createElement('span');
        timeSpan.textContent = timeStr;
        meta.appendChild(timeSpan);
      }

      if (msg.role === 'model') {
        const replay = document.createElement('button');
        replay.type = 'button';
        replay.className = 'history-replay-btn';
        const isThisPlaying = state.isSpeaking && state.activeSpeechMessageId === msg.id;
        replay.textContent = isThisPlaying ? '■ 停止' : '▶ 再生';
        replay.addEventListener('click', () => {
          audioEngine.unlock();
          if (state.activeSpeechMessageId === msg.id && (state.isSpeaking || state.isGeneratingAudio)) {
            stopSpeechQueue();
          } else {
            hideError();
            speakMessageQueue(msg.id, msg.text, { emotion: msg.emotion || 'normal' });
          }
        });
        meta.appendChild(replay);
      }

      const bubble = document.createElement('div');
      bubble.className = 'history-bubble';
      bubble.textContent = msg.text;

      item.appendChild(meta);
      item.appendChild(bubble);
      fragment.appendChild(item);
    });

    el.historyList.appendChild(fragment);
    el.historyList.scrollTop = el.historyList.scrollHeight;
  }

  function resetClearConfirmButton() {
    state.pendingClearConfirm = false;
    if (state.clearConfirmTimer) {
      clearTimeout(state.clearConfirmTimer);
      state.clearConfirmTimer = null;
    }
    el.clearHistoryBtn.classList.remove('is-confirm');
    el.clearHistoryBtn.textContent = '履歴をクリア';
  }

  function openHistoryModal() {
    resetClearConfirmButton();
    renderHistoryList();
    el.historyModal.hidden = false;
  }

  function closeHistoryModal() {
    resetClearConfirmButton();
    el.historyModal.hidden = true;
  }

  function handleClearHistory() {
    if (state.history.length === 0) {
      showToast('消去する履歴がありません');
      return;
    }

    if (!state.pendingClearConfirm) {
      state.pendingClearConfirm = true;
      el.clearHistoryBtn.classList.add('is-confirm');
      el.clearHistoryBtn.textContent = 'もう一度押して消去';
      state.clearConfirmTimer = setTimeout(resetClearConfirmButton, 4000);
      return;
    }

    stopSpeechQueue();
    state.history = [];
    state.audioCache.clear();
    saveHistory();
    updateHistoryCountBadge();
    refreshLatestDialogueFromHistory();
    resetClearConfirmButton();
    renderHistoryList();
    showToast('会話履歴をクリアしました');
  }

  /* ==========================================================================
     iPhone Safari Software Keyboard & VisualViewport Dynamic Sync
     ========================================================================== */
  function autoResizeTextarea() {
    el.messageInput.style.height = 'auto';
    const maxH = el.appShell.classList.contains('is-keyboard-open') ? 76 : 92;
    const nextHeight = Math.min(el.messageInput.scrollHeight, maxH);
    el.messageInput.style.height = `${nextHeight}px`;
    updateVisualStatus();
  }

  function setupVisualViewportSync() {
    let baselineHeight = Math.round(
      window.innerHeight || (window.visualViewport ? window.visualViewport.height : 800)
    );
    let inputFocused = false;

    const syncViewport = () => {
      const isDesktop = window.matchMedia('(min-width: 540px)').matches;
      if (isDesktop) {
        document.documentElement.style.removeProperty('--app-height');
        document.documentElement.style.removeProperty('--stage-height');
        document.documentElement.style.removeProperty('--vv-offset-top');
        el.appShell.classList.remove('is-keyboard-open');
        return;
      }

      const vv = window.visualViewport;
      const vvHeight = Math.round(vv ? vv.height : window.innerHeight);
      const vvOffsetTop = Math.max(0, Math.round(vv ? vv.offsetTop : 0));

      // 通常時（キーボード非展開時）のみフル画面の基準高さを更新し、立ち絵・背景サイズを固定する
      if (!inputFocused && vvHeight > baselineHeight * 0.88) {
        baselineHeight = Math.max(baselineHeight, vvHeight);
      }

      document.documentElement.style.setProperty('--stage-height', `${baselineHeight}px`);
      document.documentElement.style.setProperty('--app-height', `${vvHeight}px`);
      document.documentElement.style.setProperty('--vv-offset-top', `${vvOffsetTop}px`);

      const heightShrank = baselineHeight - vvHeight > 120;
      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const isKeyboardOpen = heightShrank || (inputFocused && isCoarsePointer);

      el.appShell.classList.toggle('is-keyboard-open', isKeyboardOpen);
      if (!isKeyboardOpen && window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    };

    el.messageInput.addEventListener('focus', () => {
      inputFocused = true;
      syncViewport();
      setTimeout(syncViewport, 120);
      setTimeout(syncViewport, 320);
    });

    el.messageInput.addEventListener('blur', () => {
      inputFocused = false;
      setTimeout(syncViewport, 80);
      setTimeout(syncViewport, 280);
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncViewport);
      window.visualViewport.addEventListener('scroll', syncViewport);
    }

    window.addEventListener('resize', () => {
      if (!inputFocused) {
        baselineHeight = Math.round(window.innerHeight || baselineHeight);
      }
      syncViewport();
    });

    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        baselineHeight = Math.round(window.innerHeight || baselineHeight);
        syncViewport();
      }, 250);
    });

    syncViewport();
  }

  /* ==========================================================================
     Event Listeners & Initialization
     ========================================================================== */
  function bindEvents() {
    // 立ち絵タップリアクション（ホーム画面風インタラクション）
    el.characterTapZone.addEventListener('click', handleCharacterTap);

    // 場所（シチュエーション）選択モーダル
    el.situationBtn.addEventListener('click', openSituationModal);
    el.situationCloseBtn.addEventListener('click', closeSituationModal);
    el.situationModal.addEventListener('click', (event) => {
      if (event.target === el.situationModal) closeSituationModal();
    });

    // BGM ON/OFF切り替え（タップを起点にAudioContextをアンロックしフェードイン再生）
    if (el.bgmToggleBtn) {
      el.bgmToggleBtn.addEventListener('click', async () => {
        if (!state.bgmEnabled) {
          audioEngine.unlock();
          state.bgmEnabled = true;
          updateBgmToggleUI();
          const result = await bgmEngine.start(state.settings.situation);
          if (!state.bgmEnabled || result.cancelled) return;
          if (!result.ok) {
            state.bgmEnabled = false;
            updateBgmToggleUI();
            if (result.missing) {
              showToast('BGMファイル（bgm_salon.mp3）が見つかりませんでした');
            } else {
              showToast('BGMの再生を開始できませんでした');
            }
            return;
          }
          showToast('BGMをONにしました ♪');
        } else {
          state.bgmEnabled = false;
          updateBgmToggleUI();
          bgmEngine.stop();
          showToast('BGMをOFFにしました');
        }
      });
    }

    // 音声ON/OFF切り替え
    el.voiceToggleBtn.addEventListener('click', () => {
      const nextEnabled = !state.settings.voiceEnabled;
      if (nextEnabled) {
        audioEngine.unlock();
      } else {
        stopSpeechQueue();
      }
      saveSettings({
        ...state.settings,
        voiceEnabled: nextEnabled,
      });
      updateVoiceToggleUI();
      showToast(nextEnabled ? '音声読み上げをONにしました' : '音声読み上げをOFFにしました');
    });

    // 最新セリフの再生／停止ボタン
    el.replayBtn.addEventListener('click', () => {
      const msgId = state.latestAssistantMessageId;
      if (!msgId) return;

      audioEngine.unlock();
      if (state.activeSpeechMessageId === msgId && (state.isSpeaking || state.isGeneratingAudio)) {
        stopSpeechQueue();
        return;
      }

      const targetMsg = state.history.find((m) => m.id === msgId);
      if (targetMsg) {
        hideError();
        speakMessageQueue(msgId, targetMsg.text, { emotion: targetMsg.emotion || 'normal' });
      }
    });

    // エラーバナー
    el.errorCloseBtn.addEventListener('click', hideError);
    el.errorActionBtn.addEventListener('click', () => {
      if (typeof state.errorActionHandler === 'function') {
        state.errorActionHandler();
      }
    });

    // 送信フォーム＆テキストエリア
    el.composerForm.addEventListener('submit', handleSendMessage);
    el.messageInput.addEventListener('input', autoResizeTextarea);

    // PC利用時のみEnter送信（日本語IME変換中は送信しない / スマホでは改行）
    el.messageInput.addEventListener('keydown', (event) => {
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      if (
        isFinePointer &&
        event.key === 'Enter' &&
        !event.shiftKey &&
        !event.isComposing &&
        event.keyCode !== 229
      ) {
        event.preventDefault();
        el.composerForm.requestSubmit();
      }
    });

    // 設定モーダル
    el.settingsBtn.addEventListener('click', openSettingsModal);
    el.settingsCloseBtn.addEventListener('click', closeSettingsModal);
    el.settingsCancelBtn.addEventListener('click', closeSettingsModal);
    el.settingsForm.addEventListener('submit', handleSettingsSubmit);
    el.resetDefaultsBtn.addEventListener('click', handleResetDefaults);
    el.settingUiThemeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = normalizeUiTheme(btn.dataset.themeOption);
        state.pendingUiTheme = chosen;
        syncUiThemeSelector(chosen);
        applyUiTheme(chosen);
      });
    });
    if (el.settingBgmVolume) {
      el.settingBgmVolume.addEventListener('input', () => {
        const vol = normalizeBgmVolume(el.settingBgmVolume.value);
        state.pendingBgmVolume = vol;
        syncBgmVolumeSliderUI(vol);
        bgmEngine.setVolumePercent(vol);
      });
    }
    el.toggleApiKeyBtn.addEventListener('click', () => {
      const isPassword = el.settingApiKey.type === 'password';
      el.settingApiKey.type = isPassword ? 'text' : 'password';
      el.toggleApiKeyBtn.textContent = isPassword ? '隠す' : '表示';
    });
    el.settingsModal.addEventListener('click', (event) => {
      if (event.target === el.settingsModal) closeSettingsModal();
    });

    // 会話履歴モーダル
    el.historyBtn.addEventListener('click', openHistoryModal);
    el.historyCloseBtn.addEventListener('click', closeHistoryModal);
    el.clearHistoryBtn.addEventListener('click', handleClearHistory);
    el.historyModal.addEventListener('click', (event) => {
      if (event.target === el.historyModal) closeHistoryModal();
    });

    // バックグラウンドから戻った際にBGM用AudioContextを復帰
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        bgmEngine.resumeIfNeeded();
      }
    });

    // Escapeキーでモーダルを閉じる
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (!el.situationModal.hidden) closeSituationModal();
        if (!el.settingsModal.hidden) closeSettingsModal();
        if (!el.historyModal.hidden) closeHistoryModal();
      }
    });
  }

  function init() {
    setupVisualViewportSync();
    spriteController.init();
    renderSituationGrid();
    bindEvents();
    bgmEngine.setVolumePercent(state.settings.bgmVolume);
    updateBgmToggleUI();
    updateVoiceToggleUI();
    updateSettingsBadge();
    updateHistoryCountBadge();
    applyUiTheme(state.settings.uiTheme);
    applySituationTheme(state.settings.situation);
    refreshLatestDialogueFromHistory();
    autoResizeTextarea();
    updateVisualStatus();
  }

  init();
})();

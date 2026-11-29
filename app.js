/* Huy & Ly — External Application Script (CDN v2.0, defer) */
(() => {
  /* =========================================================================
     1. CONFIG & DEFAULT DATA
     ========================================================================= */
  const CONFIG = {
    webhookUrl: 'https://iloveyou.tdhuy073.workers.dev/',
    firebaseUrl: 'https://tinhyeu-huy-ly-default-rtdb.asia-southeast1.firebasedatabase.app',
    geoTraceUrl: 'https://www.cloudflare.com/cdn-cgi/trace',
    ytApiUrl: 'https://www.youtube.com/iframe_api',
    weatherUrl: 'https://api.open-meteo.com/v1/forecast?latitude=10.8231&longitude=106.6297&current=temperature_2m,weather_code,is_day&timezone=Asia%2FHo_Chi_Minh',
    imagekit: {
      uploadUrl: 'https://upload.imagekit.io/api/v1/files/upload',
      authUrl: 'https://iloveyou.tdhuy073.workers.dev/ik-auth',
      urlEndpoint: 'https://ik.imagekit.io/jwveax7u8',
      publicKey: 'public_KQKnVhn9tzg1C0IepgBzMqJuvbc=',
      folderRoot: '/huy-ly',
      maxVideoMB: 50 // Gói Free ImageKit hỗ trợ tối đa 100MB/video, 25MB/ảnh
    },
    appIcon: 'https://cdn.phototourl.com/anon/2026-11-25-d8c49e89-e5c4-4d89-b3dc-e4786d5aa32a.jpg',
    decoyUrl: 'https://vi.duolingo.com',
    startDate: new Date(2026, 9, 18), // 18/10/2026 (month is 0-indexed)
    milestones: [50, 100, 200, 300, 365, 500, 730, 1000],
    pin: {
      sha: '1a09807a0e6928a66d91025ed5fccd713c9edb101e72a1bbcb8a01cd9a53cb51',
      decoySha: '9af15b336e6a9619928537df30b2e6a2376569fcf9d7e773eccede65606529a0',
      fnv: 'b0c5de35',
      decoyFnv: 'b5edd2d5'
    },
    themes: [
      { id: 'pink', label: 'Hồng Đào 🌸', color: '#ffafbd' },
      { id: 'matcha', label: 'Xanh Bơ Matcha 🥑', color: '#d8f3dc' },
      { id: 'dark', label: 'Ban Đêm 🌙', color: '#131024' }
    ],
    names: { huy: 'Đức Huy', ly: 'Trúc Ly' },
    reactions: ['❤️', '😂', '😮', '😢', '😡']
  };

  // Preserve exact localStorage keys for backward compatibility
  const KEYS = {
    theme: 'app_theme',
    sfx: 'sfx_enabled',
    queue: 'offline_sync_queue_v1',
    gallery: 'custom_gallery_photos',
    timeline: 'custom_timeline',
    thoughtHuy: 'thought_huy',
    thoughtLy: 'thought_ly',
    storiesHuy: 'stories_huy',
    storiesLy: 'stories_ly',
    playlist: 'custom_playlist',
    pet: 'virtual_pet_v1',
    doodle: 'shared_doodle_v1',
    weather: 'live_weather_v1'
  };

  const DEFAULTS = {
    photos: [
      { url: 'https://cdn.imagetourls.com/uploads/tyImg/GkdZFarL.png', cap: 'Kỉ niệm ngày đầu tiên bên nhau 😝❤️' },
      { url: 'https://cdn.imagetourls.com/uploads/tyImg/AlAy0AdX.png', cap: 'Buổi Đi Chơi Định Mệnh 👩🏻‍❤️‍💋‍👨🏻' },
      { url: 'https://cdn.imagetourls.com/uploads/tyImg/165HrXflt.jpg', cap: 'Mãi yêu Bé Bơ của anh 😘🥑' }
    ],
    timeline: [
      { date: 'Ngày đầu quen nhau 😳', text: 'Những dòng tin nhắn đầu tiên làm quen đầy ngại ngùng,xong anh còn phải nhờ bạn giúp 😊' },
      { date: 'Buổi gặp mặt đầu tiên 💗', text: 'Đi ăn mì cay 🍜 (Mà Anh Tới Trễ Nên Không Ăn 😔) ,Nhưng Bù Được Chụp Photobooth.' },
      { date: '18 / 10 / 2026', text: 'Chính thức trở thành Người Yêu 🫂❤️ (Được Hun Được Nắm Tay)' },
      { date: 'Tương lai phía trước', text: 'Cùng nhau đi qua thật nhiều mùa sinh nhật và cột mốc mới 🥑' }
    ],
    promises: [
      { title: 'Điều 01', text: '<b>Luôn lắng nghe</b>, chia sẻ và không bao giờ im lặng qua ngày.' },
      { title: 'Điều 02', text: '<b>Dẫn bé bơ đi ăn</b> thật nhiều món ngon mỗi khi em buồn.' },
      { title: 'Điều 03', text: '<b>Lưu giữ kỉ niệm</b> bằng thật nhiều tấm ảnh đẹp qua từng năm tháng.' },
      { title: 'Điều 04', text: '<b>Nắm chặt tay nhau</b> dù có bất cứ chuyện gì xảy ra phía trước.' },
      { title: 'Điều Đặc Biệt', text: '<b>Luôn Yêu Thương Em</b> Không Phản Bội Em, Không Lừa Dối Em Và Mãi Bên Em ☺️ Anh Hứa ' }
    ],
    playlist: [
      { id: 'FN7ALfpGxiI', title: 'Nơi Này Có Anh', artist: 'Sơn Tùng M-TP' },
      { id: 'boKJ5XDs_mY', title: 'Lưu Niên', artist: 'Jack 97' },
      { id: 'iJKV5miglAg', title: 'Vô Cùng', artist: 'Minh Vương M4U & Thùy Chi' }
    ],
    msgs: [
      'Cảm ơn em đã xuất hiện và dịu dàng ôm lấy những góc khuất trong tâm hồn anh.',
      'Giữa thế giới rộng lớn này, tìm được một người thấu hiểu và thương mình thật chẳng dễ dàng.',
      'Cảm ơn vì đã đến và sưởi ấm trái tim anh trong mỗi ngày bình dị.',
      'Mỗi khoảnh khắc ở bên em đều biến những ngày bình thường nhất thành kỷ niệm khó quên.'
    ],
    pet: { level: 1, xp: 0, hunger: 80, happy: 85, lastUpdate: Date.now(), lastAct: 'Chưa có tương tác mới' },
    stars: {
      capricorn: {
        title: 'Chòm Sao Ma Kết ♑ (26/12)',
        desc: 'Vững chãi, chân thành và luôn âm thầm che chở cho người mình thương.',
        pts: [[30,60],[75,72],[125,65],[170,52],[152,102],[118,145],[92,158],[62,115],[30,60]]
      },
      virgo: {
        title: 'Chòm Sao Xử Nữ ♍ (23/08)',
        desc: 'Tinh tế, dịu dàng, chu đáo và mang ánh sáng ấm áp đến bên cạnh anh.',
        pts: [[35,55],[72,48],[105,75],[148,60],[168,95],[135,125],[95,112],[65,148],[38,132],[72,95],[35,55]]
      }
    }
  };

  /* =========================================================================
     2. CORE UTILITIES
     ========================================================================= */
  const $ = id => document.getElementById(id);
  const openModal = id => $(id)?.classList.add('show');
  const closeModal = id => $(id)?.classList.remove('show');
  const personName = who => CONFIG.names[who] || 'Trúc Ly';

  const Storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : raw;
      } catch (e) { return fallback; }
    },
    getJSON(key, fallback) {
      try {
        const val = JSON.parse(localStorage.getItem(key) || 'null');
        return val === null ? fallback : val;
      } catch (e) { return fallback; }
    },
    set(key, val) {
      try {
        const str = typeof val === 'string' ? val : JSON.stringify(val);
        if (str.length > 1800000) return; // Guard localStorage quota
        localStorage.setItem(key, str);
      } catch (e) {}
    }
  };

  const escapeHtml = str => String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');

  function debounce(fn, ms = 300) {
    let timer = null;
    return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
  }

  const preloadedUrls = new Set();
  function preloadImage(url) {
    if (!url || url.startsWith('data:') || preloadedUrls.has(url)) return;
    preloadedUrls.add(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  }

  // Append ImageKit CDN auto-resize & WebP/AVIF transform for fast display
  function ikThumb(url, width = 500) {
    if (!url || !url.includes('ik.imagekit.io') || url.includes('tr=')) return url;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return url;
    return `${url}${url.includes('?') ? '&' : '?'}tr=w-${width},q-80,f-auto`;
  }

  // Compress image into binary JPEG Blob (sharper & 33% lighter than Base64)
  function compressImageToBlob(file, maxDim = 1600, quality = 0.85) {
    return new Promise(resolve => {
      if (!file || !file.type.startsWith('image/')) return resolve(file);
      const tempUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          let { width: w, height: h } = img;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          c.toBlob(blob => {
            URL.revokeObjectURL(tempUrl);
            resolve(blob || file);
          }, 'image/jpeg', quality);
        } catch (err) {
          URL.revokeObjectURL(tempUrl);
          resolve(file);
        }
      };
      img.onerror = () => { URL.revokeObjectURL(tempUrl); resolve(file); };
      img.src = tempUrl;
    });
  }

  // Upload binary File/Blob directly to ImageKit using one-time Worker signature
  async function uploadToImageKit(fileOrBlob, fileName, subFolder = '') {
    if (!navigator.onLine) throw new Error('Không có kết nối mạng để tải tệp lên ImageKit!');

    const authRes = await fetch(CONFIG.imagekit.authUrl, { cache: 'no-store' });
    if (!authRes.ok) throw new Error('Không thể lấy chữ ký ImageKit từ Cloudflare Worker (' + authRes.status + ')');
    const auth = await authRes.json();
    const pubKey = auth.publicKey || CONFIG.imagekit.publicKey;
    if (!auth.token || !auth.signature || !auth.expire || !pubKey) {
      throw new Error('Chưa cấu hình IK_PUBLIC_KEY / IK_PRIVATE_KEY trên Cloudflare Worker!');
    }

    const cleanName = String(fileName || ('media_' + Date.now())).replace(/[^a-zA-Z0-9._-]/g, '_');
    const form = new FormData();
    form.append('file', fileOrBlob, cleanName);
    form.append('fileName', cleanName);
    form.append('publicKey', pubKey);
    form.append('signature', auth.signature);
    form.append('expire', String(auth.expire));
    form.append('token', auth.token);
    form.append('folder', CONFIG.imagekit.folderRoot + subFolder);
    form.append('useUniqueFileName', 'true');

    const upRes = await fetch(CONFIG.imagekit.uploadUrl, { method: 'POST', body: form });
    const data = await upRes.json().catch(() => ({}));
    if (!upRes.ok || !data.url) {
      throw new Error(data.message || 'Tải lên ImageKit thất bại (HTTP ' + upRes.status + ')');
    }
    return { url: data.url, fileId: data.fileId || '' };
  }

  function sendWebhook(title, description, color = 16731501, imageUrl = '') {
    const embed = {
      title,
      description,
      color,
      footer: { text: 'Tình Yêu Đôi Ta • ' + new Date().toLocaleString('vi-VN') }
    };
    if (imageUrl && imageUrl.startsWith('http')) embed.image = { url: imageUrl };
    fetch(CONFIG.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] })
    }).catch(() => {});
  }

  async function downloadMedia(url, isVid, prefix) {
    if (!url) return;
    const filename = `${prefix}_${Date.now()}.${isVid ? 'mp4' : 'jpg'}`;
    showToast(isVid ? 'Đang tải video về điện thoại... 🎬' : 'Đang tải ảnh về điện thoại... 📸', 'online', 2800);

    const clickLink = (href, blank = false) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = filename;
      a.rel = blank ? 'noopener noreferrer' : 'noopener';
      if (blank) a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      a.remove();
    };

    try {
      let blob;
      if (url.startsWith('data:')) {
        const [head, body] = url.split(',');
        const mime = (head.match(/:(.*?);/) || [])[1] || (isVid ? 'video/mp4' : 'image/jpeg');
        const bin = atob(body);
        const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
        blob = new Blob([bytes], { type: mime });
      } else {
        const res = await fetch(url, { mode: 'cors' });
        if (!res.ok) throw new Error('CORS/HTTP');
        blob = await res.blob();
      }
      const objUrl = URL.createObjectURL(blob);
      clickLink(objUrl);
      setTimeout(() => URL.revokeObjectURL(objUrl), 15000);
    } catch (e) {
      clickLink(url, true);
      showToast('Đã mở tệp trực tiếp — chạm giữ hoặc bấm nút Tải về trên trình duyệt nhé 💗', 'warn', 4200);
    }
  }

  /* =========================================================================
     3. TOAST, NETWORK STATUS & OFFLINE SYNC QUEUE
     ========================================================================= */
  let toastTimer = null;
  const toastEl = $('net-toast');
  const toastIco = $('net-toast-ico');
  const toastTxt = $('net-toast-txt');

  function showToast(msg, mode = 'warn', duration = 3200) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.classList.remove('online-mode', 'warn-mode');
    if (mode === 'online') { toastEl.classList.add('online-mode'); toastIco.textContent = '✨'; }
    else if (mode === 'offline') { toastIco.textContent = '📡'; }
    else { toastEl.classList.add('warn-mode'); toastIco.textContent = '⚠️'; }
    toastTxt.textContent = msg;
    toastEl.classList.add('show');
    if (duration > 0) toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
  }

  function enqueueSync(path, method, payload) {
    const queue = Storage.getJSON(KEYS.queue, []);
    const idx = queue.findIndex(item => item.path === path && item.method === method);
    const entry = { path, method, payload, ts: Date.now() };
    if (idx >= 0) queue[idx] = entry; else queue.push(entry);
    Storage.set(KEYS.queue, queue);
  }

  function syncWrite(path, method, payload) {
    if (!navigator.onLine) {
      enqueueSync(path, method, payload);
      handleNetworkChange(false);
      return;
    }
    fetch(CONFIG.firebaseUrl + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(r => { if (!r.ok) throw new Error(r.status); })
      .catch(() => enqueueSync(path, method, payload));
  }

  async function flushOfflineQueue() {
    if (!navigator.onLine) return;
    const queue = Storage.getJSON(KEYS.queue, []);
    if (!queue.length) return;
    const remaining = [];
    for (const item of queue) {
      try {
        const res = await fetch(CONFIG.firebaseUrl + item.path, {
          method: item.method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.payload)
        });
        if (!res.ok) remaining.push(item);
      } catch (e) { remaining.push(item); }
    }
    Storage.set(KEYS.queue, remaining);
  }

  function handleNetworkChange(isOnline) {
    if (!isOnline) {
      showToast('Mất kết nối Wi-Fi/4G! Kỷ niệm vẫn lưu tạm trên máy, có mạng sẽ tự đồng bộ 💗', 'offline', 0);
    } else {
      showToast('Đã kết nối lại Wi-Fi/4G! Đang đồng bộ dữ liệu kỷ niệm 💖', 'online', 3500);
      flushOfflineQueue().finally(() => { if (pinUnlocked) startSync(); });
    }
  }

  window.addEventListener('offline', () => handleNetworkChange(false));
  window.addEventListener('online', () => handleNetworkChange(true));
  if (!navigator.onLine) setTimeout(() => handleNetworkChange(false), 600);

  /* =========================================================================
     4. THEME, PWA MANIFEST & WEB AUDIO SFX
     ========================================================================= */
  let themeIdx = Math.max(0, CONFIG.themes.findIndex(t => t.id === Storage.get(KEYS.theme, 'pink')));

  function applyTheme(theme) {
    if (theme.id === 'pink') document.body.removeAttribute('data-theme');
    else document.body.setAttribute('data-theme', theme.id);
    $('meta-theme-color')?.setAttribute('content', theme.color);
  }
  applyTheme(CONFIG.themes[themeIdx]);

  function cycleTheme() {
    themeIdx = (themeIdx + 1) % CONFIG.themes.length;
    const theme = CONFIG.themes[themeIdx];
    applyTheme(theme);
    Storage.set(KEYS.theme, theme.id);
    showToast('Đã đổi chủ đề: ' + theme.label, 'online', 2200);
  }



  let sfxEnabled = Storage.get(KEYS.sfx, '1') !== '0';
  let audioCtx = null;

  function renderSfxBtn() {
    $('sfx-btn')?.classList.toggle('muted', !sfxEnabled);
    $('ico-sfx-use')?.setAttribute('href', sfxEnabled ? '#icon-sfx-on' : '#icon-sfx-off');
  }
  renderSfxBtn();

  function playSfx(type = 'tap') {
    if (!sfxEnabled || document.hidden) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const presets = {
        pop:   { wave: 'sine',     f1: 520, f2: 860, exp: true,  vol: 0.08,  dur: 0.09 },
        chime: { wave: 'triangle', f1: 660, f2: 880, step: 0.07, vol: 0.09,  dur: 0.22 },
        err:   { wave: 'sawtooth', f1: 220, f2: 140, exp: false, vol: 0.06,  dur: 0.15 },
        tap:   { wave: 'sine',     f1: 440, f2: 300, exp: true,  vol: 0.055, dur: 0.05 }
      };
      const p = presets[type] || presets.tap;
      osc.type = p.wave;
      osc.frequency.setValueAtTime(p.f1, now);
      if (p.step) osc.frequency.setValueAtTime(p.f2, now + p.step);
      else if (p.exp) osc.frequency.exponentialRampToValueAtTime(p.f2, now + p.dur - 0.005);
      else osc.frequency.linearRampToValueAtTime(p.f2, now + p.dur - 0.01);

      gain.gain.setValueAtTime(p.vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);
      osc.start(now);
      osc.stop(now + p.dur + 0.01);
    } catch (e) {}
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    Storage.set(KEYS.sfx, sfxEnabled ? '1' : '0');
    renderSfxBtn();
    if (sfxEnabled) playSfx('chime');
    showToast(sfxEnabled ? 'Đã bật âm thanh chạm 🔊' : 'Đã tắt âm thanh chạm 🔇', 'online', 2000);
  }

  /* =========================================================================
     5. SECURITY: VN GEO-LOCK, PIN LOCK & KEYBOARD HANDLERS
     ========================================================================= */
  // Geo-lock (Vietnam only)
  (() => {
    const lock = () => {
      openModal('geo-lock');
      if (player && player.stopVideo) player.stopVideo();
    };
    const isVNTimezone = () => {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        return new Date().getTimezoneOffset() === -420 || /Ho_Chi_Minh|Saigon|Bangkok|Hanoi/i.test(tz) || (navigator.language || '').toLowerCase().startsWith('vi');
      } catch (e) { return true; }
    };
    fetch(CONFIG.geoTraceUrl, { cache: 'no-store' })
      .then(r => r.text())
      .then(txt => { const m = txt.match(/loc=([A-Z]+)/); if (m && m[1] !== 'VN') lock(); })
      .catch(() => { if (!isVNTimezone()) lock(); });
  })();

  let currentPin = '';
  let pinAttempts = 0;
  let pinUnlocked = false;
  const pinDots = document.querySelectorAll('#pin-dots .dot');
  const pinDesc = $('pin-desc');

  function fnv1aHex(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, '0');
  }

  async function hashPin(str) {
    try {
      if (crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (e) {}
    return fnv1aHex(str);
  }

  const updatePinDots = () => pinDots.forEach((d, i) => d.classList.toggle('filled', i < currentPin.length));
  const resetPinMsg = () => { pinDesc.textContent = 'Enter your PIN to continue'; pinDesc.classList.remove('error'); };

  async function checkPin() {
    const hashed = await hashPin(currentPin);
    if (hashed === CONFIG.pin.sha || hashed === CONFIG.pin.fnv) {
      pinUnlocked = true;
      playSfx('chime');
      $('pin-lock').classList.add('hide');
      flushOfflineQueue().finally(startSync);
      loadYouTubeAPI();
      sendWebhook('🔓 TRUY CẬP HỢP LỆ', 'Ai đó vừa nhập ĐÚNG mật mã và mở khóa trang web!', 3066993);
    } else if (hashed === CONFIG.pin.decoySha || hashed === CONFIG.pin.decoyFnv) {
      location.href = CONFIG.decoyUrl;
    } else {
      pinAttempts++;
      playSfx('err');
      pinDesc.textContent = 'Incorrect PIN';
      pinDesc.classList.remove('error');
      void pinDesc.offsetWidth;
      pinDesc.classList.add('error');
      currentPin = '';
      setTimeout(updatePinDots, 200);
      if (pinAttempts >= 3) {
        sendWebhook('🚨 CẢNH BÁO TRUY CẬP SAI MÃ PIN!', `Có người lạ đang cố gắng nhập mã PIN. Đã nhập sai ${pinAttempts} lần!`, 15158332);
      }
    }
  }

  function enterPin(num) {
    playSfx('tap');
    if (currentPin.length < 4) {
      currentPin += num;
      updatePinDots();
      if (currentPin.length === 4) setTimeout(checkPin, 250);
    }
  }
  function deletePin() { if (currentPin.length) { currentPin = currentPin.slice(0, -1); updatePinDots(); resetPinMsg(); } }
  function clearPin() { currentPin = ''; updatePinDots(); resetPinMsg(); }

  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('dragstart', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    const key = e.key;
    if (key === 'F12' || (e.ctrlKey && e.shiftKey && 'IJCijc'.includes(key)) || (e.ctrlKey && 'USus'.includes(key))) {
      e.preventDefault();
      return;
    }
    if (!pinUnlocked) {
      if (/^[0-9]$/.test(key)) enterPin(key);
      else if (key === 'Backspace') { e.preventDefault(); deletePin(); }
      else if (key === 'Escape' || key === 'Delete') clearPin();
      return;
    }
    if (key === 'Escape') {
      if ($('custom-confirm-modal').classList.contains('show')) return closeModal('custom-confirm-modal');
      if ($('story-view-modal').classList.contains('show')) return closeStoryViewer();
      if ($('wrapped-modal').classList.contains('show')) return closeWrapped();
      if ($('star-modal').classList.contains('show')) return closeModal('star-modal');
      document.querySelector('.modal.show')?.classList.remove('show');
      return;
    }
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const step = key === 'ArrowRight' ? 1 : -1;
      if ($('modal').classList.contains('show')) { e.preventDefault(); navPhoto(step); }
      else if ($('story-view-modal').classList.contains('show')) { e.preventDefault(); step > 0 ? nextStory() : prevStory(); }
      else if ($('wrapped-modal').classList.contains('show')) { e.preventDefault(); step > 0 ? nextWrappedSlide() : prevWrappedSlide(); }
    }
  });

  /* =========================================================================
     6. PAGE VIEWS & REALTIME FIREBASE SYNC (SSE + POLLING FALLBACK)
     ========================================================================= */
  (() => {
    const pvUrl = CONFIG.firebaseUrl + '/pageViews.json';
    const counted = (() => { try { return sessionStorage.getItem('pv_counted') === '1'; } catch (e) { return false; } })();
    const record = counted
      ? Promise.resolve()
      : fetch(pvUrl, { method: 'POST', body: JSON.stringify({ time: Date.now() }) })
          .then(() => { try { sessionStorage.setItem('pv_counted', '1'); } catch (e) {} });

    record.then(() => fetch(pvUrl + '?shallow=true'))
      .then(r => r.json())
      .then(d => { if (d && typeof d === 'object') $('w-views-text').textContent = 'Lượt ghé thăm: ' + Object.keys(d).length; })
      .catch(() => { $('w-views-text').textContent = 'Lượt ghé thăm: 1+'; });
  })();

  const syncCache = { thoughts: '', stories: '', gallery: '', timeline: '', playlist: '', pet: '', doodle: '' };
  let sseSource = null;
  let pollTimer = null;

  function applyAppData(data) {
    if (!data || typeof data !== 'object') return;

    if (data.thoughts) {
      const s = JSON.stringify(data.thoughts);
      if (s !== syncCache.thoughts) {
        syncCache.thoughts = s;
        if (data.thoughts.huy) { thoughts.huy = data.thoughts.huy; Storage.set(KEYS.thoughtHuy, thoughts.huy); }
        if (data.thoughts.ly)  { thoughts.ly  = data.thoughts.ly;  Storage.set(KEYS.thoughtLy, thoughts.ly); }
        renderThoughts();
      }
    }
    if (data.stories && typeof data.stories === 'object') {
      let changed = false;
      ['huy', 'ly'].forEach(who => {
        if (Array.isArray(data.stories[who])) {
          const s = JSON.stringify(data.stories[who]);
          if (s !== JSON.stringify(stories[who])) {
            stories[who] = data.stories[who];
            Storage.set(who === 'huy' ? KEYS.storiesHuy : KEYS.storiesLy, s);
            changed = true;
          }
        }
      });
      if (changed) { syncCache.stories = JSON.stringify(stories); renderStoryRings(); }
    }
    if (Array.isArray(data.gallery)) {
      const s = JSON.stringify(data.gallery);
      if (s !== syncCache.gallery) { syncCache.gallery = s; photos = data.gallery; Storage.set(KEYS.gallery, s); renderMiniGallery(); }
    }
    if (Array.isArray(data.timeline)) {
      const s = JSON.stringify(data.timeline);
      if (s !== syncCache.timeline) { syncCache.timeline = s; timeline = data.timeline; Storage.set(KEYS.timeline, s); renderTimeline(); }
    }
    if (Array.isArray(data.playlist) && data.playlist.length) {
      const s = JSON.stringify(data.playlist);
      if (s !== syncCache.playlist) {
        syncCache.playlist = s;
        playlist = data.playlist;
        if (trackIdx >= playlist.length) trackIdx = 0;
        Storage.set(KEYS.playlist, s);
        renderPlaylist();
      }
    }
    if (data.pet && typeof data.pet === 'object') {
      const s = JSON.stringify(data.pet);
      if (s !== syncCache.pet) { syncCache.pet = s; pet = { ...DEFAULTS.pet, ...data.pet }; Storage.set(KEYS.pet, s); renderPet(); }
    }
    if (typeof data.doodle === 'string' && data.doodle !== syncCache.doodle) {
      syncCache.doodle = data.doodle;
      savedDoodle = data.doodle;
      Storage.set(KEYS.doodle, savedDoodle);
      if ($('doodle-modal').classList.contains('show')) loadDoodleToCanvas(savedDoodle);
    }
  }

  function fetchAppData(force = false) {
    if (!pinUnlocked || !navigator.onLine || (!force && document.hidden)) return;
    fetch(CONFIG.firebaseUrl + '/appData.json', { cache: 'no-store' })
      .then(r => r.json()).then(applyAppData).catch(() => {});
  }

  function stopSync() {
    if (sseSource) { try { sseSource.close(); } catch (e) {} sseSource = null; }
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }

  function startFallbackPoll() {
    if (!pollTimer) pollTimer = setInterval(() => fetchAppData(false), 15000);
  }

  function startSync() {
    if (!pinUnlocked || !navigator.onLine || document.hidden) return;
    stopSync();
    if (typeof EventSource !== 'undefined') {
      try {
        const es = new EventSource(CONFIG.firebaseUrl + '/appData.json');
        sseSource = es;
        const onEvent = ev => {
          try {
            const msg = JSON.parse(ev.data);
            if (!msg) return;
            if (msg.path === '/') return applyAppData(msg.data);
            const slice = msg.path.slice(1);
            if (slice in syncCache) applyAppData({ [slice]: msg.data });
            else fetchAppData(true);
          } catch (e) {}
        };
        es.addEventListener('put', onEvent);
        es.addEventListener('patch', onEvent);
        es.onerror = () => { stopSync(); fetchAppData(true); startFallbackPoll(); };
        return;
      } catch (e) {}
    }
    fetchAppData(true);
    startFallbackPoll();
  }

  /* =========================================================================
     7. GALLERY & POLAROID WALL
     ========================================================================= */
  let photos = Storage.getJSON(KEYS.gallery, DEFAULTS.photos);
  let pIdx = 0;
  let touchX = 0;
  let isPolaroidWall = false;
  let pendingGalFile = null, pendingGalName = '', galBlobPreview = '', galUploading = false;

  function renderMiniGallery() {
    if (!photos.length) photos = [...DEFAULTS.photos];
    $('mini-img').src = ikThumb(photos[0].url, 240);
    $('badge').textContent = '+' + photos.length;
  }
  renderMiniGallery();

  function renderFullGallery() {
    if (!photos.length) return;
    pIdx = Math.max(0, Math.min(pIdx, photos.length - 1));
    $('full-img').src = ikThumb(photos[pIdx].url, 1600);
    $('m-cap').textContent = photos[pIdx].cap;
    $('m-cnt').textContent = `${pIdx + 1} / ${photos.length}`;
    if (photos.length > 1) {
      preloadImage(ikThumb(photos[(pIdx + 1) % photos.length].url, 1600));
      preloadImage(ikThumb(photos[(pIdx - 1 + photos.length) % photos.length].url, 1600));
    }
  }

  function setGalleryWallMode(showWall) {
    isPolaroidWall = !!showWall;
    const wall = $('polaroid-wall');
    if (isPolaroidWall) {
      wall.innerHTML = photos.map((p, i) => `
        <div class="pol-card" data-action="pick-polaroid" data-idx="${i}">
          <img decoding="async" loading="lazy" src="${escapeHtml(ikThumb(p.url, 480))}"/>
          <div class="pol-cap">${escapeHtml(p.cap || 'Kỷ niệm 💖')}</div>
        </div>`).join('');
    }
    $('gal-single-box').style.display = isPolaroidWall ? 'none' : 'flex';
    $('m-cap').style.display = isPolaroidWall ? 'none' : 'block';
    $('m-cnt').style.display = isPolaroidWall ? 'none' : 'block';
    $('gal-dl-btn').style.display = isPolaroidWall ? 'none' : 'flex';
    $('gal-del-btn').style.display = isPolaroidWall ? 'none' : 'flex';
    wall.classList.toggle('show', isPolaroidWall);
    if (!isPolaroidWall) renderFullGallery();
  }

  function openGallery(i = 0) { pIdx = i; setGalleryWallMode(false); openModal('modal'); }
  function navPhoto(step) { pIdx = (pIdx + step + photos.length) % photos.length; renderFullGallery(); }

  const swipeBox = $('swipe-box');
  swipeBox.addEventListener('touchstart', e => { touchX = e.changedTouches[0].screenX; }, { passive: true });
  swipeBox.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) navPhoto(diff > 0 ? 1 : -1);
  }, { passive: true });

  function setGalPreview(url, isBlob = false) {
    if (galBlobPreview && galBlobPreview !== url) { URL.revokeObjectURL(galBlobPreview); galBlobPreview = ''; }
    if (isBlob) galBlobPreview = url;
    const img = $('gal-prev-img');
    $('gal-preview').classList.toggle('show', !!url);
    img.style.display = url ? 'block' : 'none';
    if (url) img.src = url; else img.removeAttribute('src');
  }

  function openGalleryUpload() {
    pendingGalFile = null;
    pendingGalName = '';
    $('gallery-file-txt').textContent = 'Chọn ảnh từ thiết bị (lưu vĩnh viễn ImageKit)';
    $('gallery-file-in').value = '';
    $('gallery-url-in').value = '';
    $('gallery-cap-in').value = '';
    setGalPreview('');
    openModal('gallery-up-modal');
  }

  async function handleGalleryFile(input) {
    const file = input.files[0];
    if (!file) return;
    $('gallery-file-txt').textContent = 'Đang tối ưu ảnh chất lượng cao...';
    const blob = await compressImageToBlob(file, 1600, 0.85);
    pendingGalFile = blob;
    pendingGalName = (file.name.replace(/\.[^.]+$/, '') || 'photo') + '.jpg';
    $('gallery-file-txt').textContent = `Đã chọn: ${file.name} (${Math.round(blob.size / 1024)} KB)`;
    setGalPreview(URL.createObjectURL(blob), true);
  }

  $('gallery-url-in').addEventListener('input', debounce(e => {
    if (!pendingGalFile) setGalPreview(/^https?:\/\//i.test(e.target.value.trim()) ? e.target.value.trim() : '');
  }));

  async function saveNewGalleryPhoto() {
    if (galUploading) return;
    const urlIn = $('gallery-url-in').value.trim();
    const cap = $('gallery-cap-in').value.trim() || 'Khoảnh khắc ngọt ngào ❤️';
    if (!pendingGalFile && !urlIn) return showToast('Vui lòng chọn ảnh hoặc dán link ảnh!', 'warn');

    const btn = $('gal-save-btn');
    let finalUrl = urlIn;
    let fileId = '';

    if (pendingGalFile) {
      galUploading = true;
      btn.disabled = true;
      btn.textContent = 'Đang lưu lên ImageKit... ☁️';
      try {
        const up = await uploadToImageKit(pendingGalFile, pendingGalName, '/gallery');
        finalUrl = up.url;
        fileId = up.fileId;
      } catch (err) {
        showToast(err.message || 'Lỗi tải ảnh lên ImageKit!', 'warn', 4200);
        return;
      } finally {
        galUploading = false;
        btn.disabled = false;
        btn.textContent = 'Thêm vào Khoảnh Khắc 💖';
      }
    }

    const item = fileId ? { url: finalUrl, fileId, cap } : { url: finalUrl, cap };
    photos.push(item);
    Storage.set(KEYS.gallery, photos);
    renderMiniGallery();
    setGalPreview('');
    pendingGalFile = null;
    closeModal('gallery-up-modal');
    showToast('Đã lưu ảnh kỷ niệm vĩnh viễn 💖', 'online', 2800);
    sendWebhook('📸 ẢNH KỶ NIỆM MỚI', `Đã thêm một bức ảnh vào khung kỷ niệm giữa 2 người!\n> 💬 *"${cap}"*`, 1603570, finalUrl);
    syncWrite('/appData/gallery.json', 'PUT', photos);
  }

  /* =========================================================================
     8. TIMELINE & PROMISES (CARD BACK)
     ========================================================================= */
  let timeline = Storage.getJSON(KEYS.timeline, DEFAULTS.timeline);
  let promisesRendered = false;

  function renderTimeline() {
    $('tl-list-container').innerHTML = timeline.map((item, idx) => `
      <div class='tl-item'>
        <div class='tl-head'>
          <div class='tl-date'>${escapeHtml(item.date)}</div>
          <button class='tl-del-btn' data-action='confirm-del-tl' data-idx='${idx}' title='Xóa mốc này' type='button'>&#10005;</button>
        </div>
        <div class='tl-text'>${escapeHtml(item.text)}</div>
      </div>`).join('');
  }

  function saveNewTimelineItem() {
    const date = $('tl-date-in').value.trim() || 'Mốc kỷ niệm mới';
    const text = $('tl-text-in').value.trim();
    if (!text) return showToast('Vui lòng nhập nội dung kỷ niệm!', 'warn');

    timeline.push({ date, text });
    Storage.set(KEYS.timeline, timeline);
    renderTimeline();
    closeModal('add-tl-modal');
    sendWebhook('✨ VŨ TRỤ KỶ NIỆM CẬP NHẬT', `Thêm mốc mới vào timeline:\n> **${date}**: *${text}*`, 16750502);
    syncWrite('/appData/timeline.json', 'PUT', timeline);
  }

  function ensurePromisesRendered() {
    if (promisesRendered) return;
    promisesRendered = true;
    $('promise-list-container').innerHTML = DEFAULTS.promises.map(p => `
      <div class='p-card'><span class='p-num'>${p.title}</span><div class='p-text'>${p.text}</div></div>`).join('');
  }

  /* =========================================================================
     9. THOUGHT BUBBLES & STORIES
     ========================================================================= */
  let activePerson = 'ly';
  const thoughts = {
    huy: Storage.get(KEYS.thoughtHuy, '💭 Đang nhớ Ly...'),
    ly:  Storage.get(KEYS.thoughtLy,  '💭 Chạm để ghi chú...')
  };
  const stories = {
    huy: Storage.getJSON(KEYS.storiesHuy, []),
    ly:  Storage.getJSON(KEYS.storiesLy,  [])
  };

  function renderThoughts() {
    ['huy', 'ly'].forEach(who => {
      const clean = (thoughts[who] || '').replace(/^💭\s*/, '');
      $('thought-' + who).innerHTML = `<svg class="tb-ico" viewBox="0 0 24 24"><use href="#icon-chat"/></svg>${escapeHtml(clean)}`;
    });
  }
  function renderStoryRings() {
    ['huy', 'ly'].forEach(who => $('avt-wrap-' + who).classList.toggle('has-story', stories[who].length > 0));
  }
  renderThoughts();
  renderStoryRings();

  function openThought(who) {
    activePerson = who;
    $('thought-modal-title').textContent = `Suy nghĩ của ${personName(who)} 💭`;
    $('thought-input').value = '';
    openModal('thought-modal');
  }

  function saveThought() {
    const val = $('thought-input').value.trim();
    if (!val) return;
    thoughts[activePerson] = val;
    Storage.set(activePerson === 'huy' ? KEYS.thoughtHuy : KEYS.thoughtLy, val);
    renderThoughts();
    closeModal('thought-modal');
    sendWebhook('💭 CẬP NHẬT SUY NGHĨ MỚI', `**${personName(activePerson)}** vừa đổi bong bóng suy nghĩ thành:\n> **${val}**`, 16750502);
    syncWrite('/appData/thoughts.json', 'PATCH', { [activePerson]: val });
  }

  // Story upload & viewer state
  let storyTarget = 'huy', pendingStoryFile = null, pendingStoryName = '', pendingStoryType = 'image';
  let stBlobPreview = '', stUploading = false;
  let storyIdx = 0, storyTimer = null, ytPausedByStory = false;
  let stStart = 0, stDur = 7000, stRemain = 7000, stPaused = false, stHoldTimer = null, stDidHold = false;

  function setStoryPreview(url, type, isBlob = false) {
    if (stBlobPreview && stBlobPreview !== url) { URL.revokeObjectURL(stBlobPreview); stBlobPreview = ''; }
    if (isBlob) stBlobPreview = url;
    const box = $('story-preview'), img = $('story-prev-img'), vid = $('story-prev-vid');
    if (!url) {
      box.classList.remove('show');
      img.style.display = 'none'; img.removeAttribute('src');
      vid.pause(); vid.style.display = 'none'; vid.removeAttribute('src'); vid.load();
      return;
    }
    if (type === 'video') {
      img.style.display = 'none';
      vid.src = url; vid.style.display = 'block'; vid.play().catch(() => {});
    } else {
      vid.pause(); vid.style.display = 'none';
      img.src = url; img.style.display = 'block';
    }
    box.classList.add('show');
  }

  function openStoryUpload(who) {
    storyTarget = who;
    pendingStoryFile = null;
    pendingStoryName = '';
    pendingStoryType = 'image';
    $('story-up-title-txt').textContent = 'Đăng Story • ' + personName(who);
    $('story-file-txt').textContent = `Chọn Ảnh hoặc Video (tối đa ${CONFIG.imagekit.maxVideoMB}MB • lưu ImageKit)`;
    $('story-file-in').value = '';
    $('story-url-in').value = '';
    $('story-cap-in').value = '';
    setStoryPreview('', 'image');
    openModal('story-up-modal');
  }

  async function handleStoryFile(input) {
    const file = input.files[0];
    if (!file) return;
    const lbl = $('story-file-txt');
    if (file.type.startsWith('video/')) {
      const maxBytes = CONFIG.imagekit.maxVideoMB * 1024 * 1024;
      if (file.size > maxBytes) {
        input.value = '';
        return showToast(`Video vượt quá ${CONFIG.imagekit.maxVideoMB}MB! Hãy chọn video ngắn hơn nhé.`, 'warn', 4200);
      }
      pendingStoryFile = file;
      pendingStoryName = file.name || ('story_' + Date.now() + '.mp4');
      pendingStoryType = 'video';
      lbl.textContent = `Đã chọn video: ${file.name} (${(file.size / 1048576).toFixed(1)} MB)`;
      setStoryPreview(URL.createObjectURL(file), 'video', true);
    } else if (file.type.startsWith('image/')) {
      lbl.textContent = 'Đang tối ưu ảnh chất lượng cao...';
      const blob = await compressImageToBlob(file, 1440, 0.84);
      pendingStoryFile = blob;
      pendingStoryName = (file.name.replace(/\.[^.]+$/, '') || 'story') + '.jpg';
      pendingStoryType = 'image';
      lbl.textContent = `Đã chọn ảnh: ${file.name} (${Math.round(blob.size / 1024)} KB)`;
      setStoryPreview(URL.createObjectURL(blob), 'image', true);
    }
  }

  $('story-url-in').addEventListener('input', debounce(e => {
    if (pendingStoryFile) return;
    const val = e.target.value.trim();
    if (/^https?:\/\//i.test(val)) setStoryPreview(val, /\.(mp4|webm|mov)(\?|$)/i.test(val) ? 'video' : 'image');
    else setStoryPreview('', 'image');
  }));

  async function saveStory() {
    if (stUploading) return;
    const urlIn = $('story-url-in').value.trim();
    const cap = $('story-cap-in').value.trim();
    if (!pendingStoryFile && !urlIn) return showToast('Bạn hãy chọn ảnh/video từ máy hoặc dán link vào nhé!', 'warn');

    const btn = $('story-save-btn');
    const txt = $('story-save-txt');
    let finalUrl = urlIn;
    let fileId = '';
    const type = !pendingStoryFile && /\.(mp4|webm|mov)(\?|$)/i.test(urlIn) ? 'video' : pendingStoryType;

    if (pendingStoryFile) {
      stUploading = true;
      btn.disabled = true;
      txt.textContent = type === 'video' ? 'Đang tải video lên ImageKit... ☁️' : 'Đang tải ảnh lên ImageKit... ☁️';
      try {
        const up = await uploadToImageKit(pendingStoryFile, pendingStoryName, '/stories/' + storyTarget);
        finalUrl = up.url;
        fileId = up.fileId;
      } catch (err) {
        showToast(err.message || 'Lỗi tải Story lên ImageKit!', 'warn', 4200);
        return;
      } finally {
        stUploading = false;
        btn.disabled = false;
        txt.textContent = 'Đăng lên Story';
      }
    }

    const now = new Date();
    const newStory = {
      id: 'st_' + Date.now(),
      url: finalUrl,
      ...(fileId ? { fileId } : {}),
      type,
      cap,
      time: now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' • ' + now.toLocaleDateString('vi-VN'),
      reactions: Object.fromEntries(CONFIG.reactions.map(r => [r, 0])),
      reactors: {}
    };

    if (!Array.isArray(stories[storyTarget])) stories[storyTarget] = [];
    stories[storyTarget].push(newStory);
    Storage.set(storyTarget === 'huy' ? KEYS.storiesHuy : KEYS.storiesLy, stories[storyTarget]);
    renderStoryRings();
    setStoryPreview('', 'image');
    pendingStoryFile = null;
    closeModal('story-up-modal');
    showToast('Đã đăng Story lên ImageKit 💙', 'online', 2800);

    const partNum = Math.ceil(stories[storyTarget].length / 10);
    const webhookImg = type === 'image' && finalUrl.startsWith('http') ? finalUrl : '';
    sendWebhook(
      `💙 STORY MỚI ĐƯỢC ĐĂNG (Phần ${partNum})!`,
      `**${personName(storyTarget)}** vừa đăng một ${type === 'video' ? 'Video ngắn 🎬' : 'Bức ảnh 📸'} lên Story!\n> 💬 *"${cap}"*`,
      1603570,
      webhookImg
    );
    syncWrite('/appData/stories.json', 'PATCH', { [storyTarget]: stories[storyTarget] });
  }

  function releaseStoryVideo(vid) {
    if (!vid) return;
    try { vid.pause(); vid.onloadedmetadata = null; vid.onended = null; vid.removeAttribute('src'); vid.load(); } catch (e) {}
  }

  function startStoryProgress(idx, sec) {
    stDur = Math.max(1000, sec * 1000);
    stRemain = stDur;
    stStart = performance.now();
    stPaused = false;
    $('story-viewer-box')?.classList.remove('paused');
    clearTimeout(storyTimer);
    setTimeout(() => {
      if (stPaused || !$('story-view-modal').classList.contains('show')) return;
      const fill = $('seg-fill-' + idx);
      if (fill) { fill.style.transition = `width ${stRemain / 1000}s linear`; fill.style.width = '100%'; }
    }, 50);
    storyTimer = setTimeout(nextStory, stRemain);
  }

  function pauseStory() {
    if (stPaused || !$('story-view-modal').classList.contains('show')) return;
    stPaused = true;
    stDidHold = true;
    clearTimeout(storyTimer);
    stRemain = Math.max(200, stRemain - (performance.now() - stStart));
    const fill = $('seg-fill-' + storyIdx);
    if (fill) {
      fill.style.transition = 'none';
      fill.style.width = Math.min(100, Math.max(0, ((stDur - stRemain) / stDur) * 100)) + '%';
    }
    const vid = $('st-vid');
    if (vid.style.display === 'block' && !vid.paused) vid.pause();
    $('story-viewer-box')?.classList.add('paused');
  }

  function resumeStory() {
    if (!stPaused) return;
    stPaused = false;
    stStart = performance.now();
    const fill = $('seg-fill-' + storyIdx);
    if (fill) { void fill.offsetWidth; fill.style.transition = `width ${stRemain / 1000}s linear`; fill.style.width = '100%'; }
    const vid = $('st-vid');
    if (vid.style.display === 'block') vid.play().catch(() => {});
    $('story-viewer-box')?.classList.remove('paused');
    clearTimeout(storyTimer);
    storyTimer = setTimeout(nextStory, stRemain);
    setTimeout(() => { stDidHold = false; }, 80);
  }

  const svBox = $('story-viewer-box');
  const endStoryHold = () => { clearTimeout(stHoldTimer); if (stPaused) resumeStory(); };
  svBox.addEventListener('pointerdown', e => {
    if (!e.target.classList.contains('st-tap-left') && !e.target.classList.contains('st-tap-right')) return;
    clearTimeout(stHoldTimer);
    stDidHold = false;
    stHoldTimer = setTimeout(pauseStory, 180);
  }, { passive: true });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => svBox.addEventListener(ev, endStoryHold, { passive: true }));

  function openStoryViewer(who, index) {
    storyTarget = who;
    const list = stories[who];
    if (!list || !list.length) return;
    storyIdx = Math.max(0, Math.min(index, list.length - 1));
    const st = list[storyIdx];

    $('st-user-avt').src = $('avt-img-' + who).src;
    $('st-user-name').textContent = personName(who) + (list.length > 1 ? ` (Phần ${Math.floor(storyIdx / 10) + 1})` : '');
    $('st-user-time').textContent = st.time || 'Vừa xong';
    $('st-cap').style.display = st.cap ? 'block' : 'none';
    $('st-cap').textContent = st.cap || '';

    const reacts = st.reactions || {};
    CONFIG.reactions.forEach(k => { const b = $('rc-' + k); if (b) b.textContent = reacts[k] || 0; });

    $('st-progress-container').innerHTML = list.map((_, i) =>
      `<div class='st-seg'><div class='st-seg-fill' id='seg-fill-${i}' style='width:${i < storyIdx ? '100%' : '0%'}'></div></div>`
    ).join('');

    const imgEl = $('st-img'), vidEl = $('st-vid');
    clearTimeout(storyTimer);
    clearTimeout(stHoldTimer);
    stPaused = false;
    stDidHold = false;

    if (st.type === 'video') {
      if (player && playing && player.pauseVideo) { ytPausedByStory = true; player.pauseVideo(); }
      imgEl.style.display = 'none';
      vidEl.style.display = 'block';
      // Attach listeners before setting src to prevent cached metadata race
      vidEl.onloadedmetadata = () => startStoryProgress(storyIdx, Math.min(vidEl.duration || 10, 30));
      vidEl.onended = nextStory;
      vidEl.src = st.url;
      vidEl.currentTime = 0;
      vidEl.play().catch(() => {});
    } else {
      if (ytPausedByStory && player && player.playVideo) { ytPausedByStory = false; player.playVideo(); }
      releaseStoryVideo(vidEl);
      vidEl.style.display = 'none';
      imgEl.style.display = 'block';
      imgEl.src = ikThumb(st.url, 1200);
      startStoryProgress(storyIdx, 7);
    }

    if (storyIdx + 1 < list.length && list[storyIdx + 1].type !== 'video') preloadImage(ikThumb(list[storyIdx + 1].url, 1200));
    openModal('story-view-modal');
  }

  function nextStory() {
    clearTimeout(storyTimer);
    if (storyIdx + 1 < stories[storyTarget].length) openStoryViewer(storyTarget, storyIdx + 1);
    else closeStoryViewer();
  }
  function prevStory() {
    clearTimeout(storyTimer);
    if (storyIdx > 0) openStoryViewer(storyTarget, storyIdx - 1);
  }
  function closeStoryViewer() {
    clearTimeout(storyTimer);
    clearTimeout(stHoldTimer);
    stPaused = false;
    stDidHold = false;
    $('story-viewer-box')?.classList.remove('paused');
    releaseStoryVideo($('st-vid'));
    closeModal('story-view-modal');
    if (ytPausedByStory && player && player.playVideo) { ytPausedByStory = false; player.playVideo(); }
  }

  function reactStory(emoji, e) {
    const list = stories[storyTarget];
    if (!list || !list[storyIdx]) return;
    const st = list[storyIdx];
    if (!st.reactions) st.reactions = Object.fromEntries(CONFIG.reactions.map(r => [r, 0]));
    st.reactions[emoji] = (st.reactions[emoji] || 0) + 1;
    const badge = $('rc-' + emoji);
    if (badge) badge.textContent = st.reactions[emoji];
    Storage.set(storyTarget === 'huy' ? KEYS.storiesHuy : KEYS.storiesLy, list);
    spawnBoom(e?.clientX ?? innerWidth / 2, e?.clientY ?? innerHeight / 2);
    sendWebhook('✨ CẢM XÚC STORY MỚI!', `Ai đó vừa thả cảm xúc **${emoji}** vào Story của **${personName(storyTarget)}**! 🥰`, 16750502);
    syncWrite(`/appData/stories/${storyTarget}/${storyIdx}/reactions.json`, 'PUT', st.reactions);
  }

  /* =========================================================================
     10. UNIFIED DELETE CONFIRMATION
     ========================================================================= */
  const pendingDel = { type: '', idx: -1 };

  function openConfirm(type, title, desc, idx = -1) {
    pendingDel.type = type;
    pendingDel.idx = idx;
    $('confirm-title').textContent = title;
    $('confirm-desc').textContent = desc;
    openModal('custom-confirm-modal');
  }

  function executeDelete() {
    closeModal('custom-confirm-modal');
    const { type, idx } = pendingDel;
    if (type === 'story') {
      const list = stories[storyTarget];
      list.splice(storyIdx, 1);
      Storage.set(storyTarget === 'huy' ? KEYS.storiesHuy : KEYS.storiesLy, list);
      renderStoryRings();
      closeStoryViewer();
      syncWrite('/appData/stories.json', 'PATCH', { [storyTarget]: list });
    } else if (type === 'gallery') {
      photos.splice(pIdx, 1);
      Storage.set(KEYS.gallery, photos);
      renderMiniGallery();
      closeModal('modal');
      sendWebhook('🗑️ XOÁ ẢNH KỶ NIỆM', 'Đã xoá một bức ảnh khỏi khung kỷ niệm giữa 2 người.', 16711680);
      syncWrite('/appData/gallery.json', 'PUT', photos);
    } else if (type === 'timeline' && idx >= 0 && idx < timeline.length) {
      const [removed] = timeline.splice(idx, 1);
      Storage.set(KEYS.timeline, timeline);
      renderTimeline();
      sendWebhook('🗑️ XOÁ MỐC KỶ NIỆM', `Đã xoá mốc: **${removed?.date || ''}**`, 16711680);
      syncWrite('/appData/timeline.json', 'PUT', timeline);
    } else if (type === 'track' && idx >= 0 && idx < playlist.length) {
      const wasCurrent = idx === trackIdx;
      const [removed] = playlist.splice(idx, 1);
      if (idx < trackIdx) trackIdx--;
      if (trackIdx >= playlist.length) trackIdx = 0;
      Storage.set(KEYS.playlist, playlist);
      renderPlaylist();
      if (wasCurrent && playing && player?.loadVideoById) player.loadVideoById(playlist[trackIdx].id);
      showToast('Đã xoá bài hát khỏi Playlist 🎵', 'online', 2400);
      sendWebhook('🗑️ XOÁ NHẠC PLAYLIST', `Đã xoá bài: **${removed?.title || ''}**`, 16711680);
      syncWrite('/appData/playlist.json', 'PUT', playlist);
    }
  }

  /* =========================================================================
     11. CONSTELLATION MODAL
     ========================================================================= */
  function openStar(sign) {
    const data = DEFAULTS.stars[sign];
    if (!data) return;
    let svg = '';
    for (let i = 0; i < data.pts.length - 1; i++) {
      const [x1, y1] = data.pts[i], [x2, y2] = data.pts[i + 1];
      svg += `<line class="star-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="animation-delay:${i * 0.14}s"/>`;
    }
    data.pts.slice(0, -1).forEach(([x, y], i) => {
      svg += `<circle class="star-dot" cx="${x}" cy="${y}" r="4" style="animation-delay:${i * 0.2}s"/>`;
    });
    $('star-svg').innerHTML = svg;
    $('star-title').textContent = data.title;
    $('star-desc').textContent = data.desc;
    openModal('star-modal');
  }

  /* =========================================================================
     12. AMBIENT FX CANVAS (Snow / Night Fireflies / Day Floaters + Fireworks)
     ========================================================================= */
  const fxCanvas = $('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  const reduceMotion = !!matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let cw = 0, ch = 0, fxRafId = null, lastFontPx = 0, journeyStarted = false;

  function resizeCanvas() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cw = innerWidth; ch = innerHeight;
    fxCanvas.width = Math.floor(cw * dpr);
    fxCanvas.height = Math.floor(ch * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', debounce(resizeCanvas, 150), { passive: true });

  const bgFloaters = [], shootingStars = [], particles = [];
  let fxMode = 'day';
  let nextStarTick = 120;

  function buildBgFloaters(mode) {
    fxMode = mode;
    bgFloaters.length = 0;
    shootingStars.length = 0;
    if (reduceMotion) return;

    const icons = mode === 'snow' ? ['❄️', '❅', '✨', '🤍', '🎄'] : ['🌸', '💗', '✨', '🥑', '💕'];
    const count = mode === 'rain' ? 46 : (mode === 'snow' ? 26 : (mode === 'night' ? 22 : 15));
    for (let i = 0; i < count; i++) {
      if (mode === 'rain') {
        bgFloaters.push({
          kind: 'rain',
          x: Math.random() * cw, y: Math.random() * ch,
          vx: -1.4 - Math.random() * 0.8, vy: 9.5 + Math.random() * 5.5,
          len: 10 + Math.random() * 12, alpha: 0.25 + Math.random() * 0.35
        });
      } else if (mode === 'snow') {
        bgFloaters.push({
          kind: i % 3 === 0 ? 'emoji' : 'snowdot',
          icon: icons[i % icons.length],
          x: Math.random() * cw, y: Math.random() * ch,
          vx: (Math.random() - 0.5) * 0.5, vy: 0.6 + Math.random() * 1.1,
          size: i % 3 === 0 ? 11 + Math.random() * 7 : 2 + Math.random() * 2.5,
          rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.025,
          phase: Math.random() * Math.PI * 2
        });
      } else if (mode === 'night') {
        bgFloaters.push({
          kind: 'firefly',
          x: Math.random() * cw, y: Math.random() * ch,
          vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.35 - 0.12,
          size: 2.2 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2, speed: 0.03 + Math.random() * 0.03,
          color: i % 2 === 0 ? '#ffe066' : '#a8ffdb'
        });
      } else {
        bgFloaters.push({
          kind: 'emoji', icon: icons[i % icons.length],
          x: Math.random() * cw, y: Math.random() * ch,
          vy: 0.45 + Math.random() * 0.65, size: 13 + Math.random() * 9,
          rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.03
        });
      }
    }
  }

  function getDefaultFxMode() {
    const n = new Date();
    if (n.getMonth() === 11) return 'snow';
    return (n.getHours() >= 18 || n.getHours() < 6) ? 'night' : 'day';
  }
  buildBgFloaters(getDefaultFxMode());

  function setFxFont(px) {
    const sz = px | 0;
    if (sz !== lastFontPx) { lastFontPx = sz; fxCtx.font = `${sz}px sans-serif`; }
  }

  function spawnBoom(cx, cy) {
    const icons = ['❤️', '💖', '🥑', '✨', '🌸'];
    for (let i = 0; i < 12 && particles.length <= 140; i++) {
      particles.push({
        kind: 'emoji', icon: icons[(Math.random() * 5) | 0],
        x: cx, y: cy, vx: (Math.random() - 0.5) * 6.5, vy: (Math.random() - 0.5) * 6.5,
        size: 20, life: 0, maxLife: 46
      });
    }
    startFxLoop();
  }

  function launchFireworks() {
    const colors = ['#ff4d6d', '#ffe066', '#ff85a2', '#ffffff', '#70e000'];
    for (let b = 0; b < 5; b++) {
      setTimeout(() => {
        if (document.hidden) return;
        const cx = (0.2 + Math.random() * 0.6) * cw;
        const cy = (0.15 + Math.random() * 0.45) * ch;
        const color = colors[b % colors.length];
        for (let i = 0; i < 20; i++) {
          const a = (Math.PI * 2 * i) / 20, sp = 1.6 + Math.random() * 2.1;
          particles.push({ kind: 'dot', color, x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 3.5, life: 0, maxLife: 62 });
        }
      }, b * 450);
    }
  }

  let lastTrailTime = 0;
  function onPointerTrail(x, y) {
    if (reduceMotion || !journeyStarted || document.hidden || particles.length > 140) return;
    const now = performance.now();
    if (now - lastTrailTime < 65) return;
    lastTrailTime = now;
    particles.push({
      kind: 'emoji', icon: ['✨', '💖', '🌸'][(Math.random() * 3) | 0],
      x, y, vx: (Math.random() - 0.5) * 0.6, vy: -1.1 - Math.random() * 0.6,
      size: 14, life: 0, maxLife: 48
    });
  }
  document.addEventListener('touchmove', e => { if (e.touches[0]) onPointerTrail(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('mousemove', e => onPointerTrail(e.clientX, e.clientY), { passive: true });

  function renderFx() {
    if (!journeyStarted || document.hidden) { fxRafId = null; return; }
    fxCtx.clearRect(0, 0, cw, ch);
    fxCtx.textAlign = 'center';
    fxCtx.textBaseline = 'middle';

    for (const f of bgFloaters) {
      if (f.kind === 'rain') {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y > ch + 20) { f.y = -20; f.x = Math.random() * (cw + 80); }
        if (f.x < -30) f.x = cw + 20;
        fxCtx.globalAlpha = f.alpha;
        fxCtx.strokeStyle = '#dbeafe';
        fxCtx.lineWidth = 1.35;
        fxCtx.beginPath();
        fxCtx.moveTo(f.x, f.y);
        fxCtx.lineTo(f.x + f.vx * 1.4, f.y + f.len);
        fxCtx.stroke();
      } else if (f.kind === 'snowdot' || (fxMode === 'snow' && f.kind === 'emoji')) {
        f.phase += 0.02;
        f.x += f.vx + Math.sin(f.phase) * 0.35;
        f.y += f.vy;
        if (f.y > ch + 24) { f.y = -20; f.x = Math.random() * cw; }
        if (f.x < -20) f.x = cw + 15; else if (f.x > cw + 20) f.x = -15;
        if (f.kind === 'snowdot') {
          fxCtx.globalAlpha = 0.65; fxCtx.fillStyle = '#fff';
          fxCtx.beginPath(); fxCtx.arc(f.x, f.y, f.size, 0, Math.PI * 2); fxCtx.fill();
        } else {
          f.rot += f.vrot;
          fxCtx.save(); fxCtx.globalAlpha = 0.45; fxCtx.translate(f.x, f.y); fxCtx.rotate(f.rot);
          setFxFont(f.size); fxCtx.fillText(f.icon, 0, 0); fxCtx.restore();
        }
      } else if (f.kind === 'firefly') {
        f.phase += f.speed;
        f.x += f.vx + Math.sin(f.phase) * 0.25;
        f.y += f.vy;
        if (f.y < -15) { f.y = ch + 15; f.x = Math.random() * cw; }
        if (f.x < -15) f.x = cw + 10; else if (f.x > cw + 15) f.x = -10;
        fxCtx.globalAlpha = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(f.phase * 2));
        fxCtx.fillStyle = f.color;
        fxCtx.beginPath(); fxCtx.arc(f.x, f.y, f.size, 0, Math.PI * 2); fxCtx.fill();
      } else {
        f.y -= f.vy; f.rot += f.vrot;
        if (f.y < -30) { f.y = ch + 24; f.x = Math.random() * cw; }
        const prog = 1 - f.y / (ch || 1);
        const alpha = prog < 0.15 ? (prog / 0.15) * 0.36 : prog > 0.85 ? ((1 - prog) / 0.15) * 0.36 : 0.36;
        fxCtx.save(); fxCtx.globalAlpha = Math.max(0, alpha); fxCtx.translate(f.x, f.y); fxCtx.rotate(f.rot);
        setFxFont(f.size); fxCtx.fillText(f.icon, 0, 0); fxCtx.restore();
      }
    }

    if (fxMode === 'night' && !reduceMotion) {
      if (--nextStarTick <= 0 && shootingStars.length < 2) {
        nextStarTick = 180 + ((Math.random() * 220) | 0);
        shootingStars.push({ x: Math.random() * cw * 0.85, y: Math.random() * ch * 0.35, vx: 7 + Math.random() * 4, vy: 3 + Math.random() * 2.5, life: 0, maxLife: 28 });
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (++s.life >= s.maxLife) { shootingStars.splice(i, 1); continue; }
        s.x += s.vx; s.y += s.vy;
        fxCtx.globalAlpha = (1 - s.life / s.maxLife) * 0.85;
        fxCtx.strokeStyle = '#fff6cc'; fxCtx.lineWidth = 1.8;
        fxCtx.beginPath(); fxCtx.moveTo(s.x, s.y); fxCtx.lineTo(s.x - s.vx * 4.5, s.y - s.vy * 4.5); fxCtx.stroke();
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (++p.life >= p.maxLife) { particles.splice(i, 1); continue; }
      p.x += p.vx; p.y += p.vy;
      const t = p.life / p.maxLife, scale = 1 - t * 0.75;
      fxCtx.globalAlpha = 1 - t;
      if (p.kind === 'dot') {
        p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.03;
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath(); fxCtx.arc(p.x, p.y, Math.max(0.8, p.r * scale), 0, Math.PI * 2); fxCtx.fill();
      } else {
        setFxFont(Math.max(6, (p.size * scale) | 0));
        fxCtx.fillText(p.icon, p.x, p.y);
      }
    }

    fxCtx.globalAlpha = 1;
    if (!bgFloaters.length && !particles.length) { fxRafId = null; return; }
    fxRafId = requestAnimationFrame(renderFx);
  }

  function startFxLoop() { if (journeyStarted && !fxRafId && !document.hidden) fxRafId = requestAnimationFrame(renderFx); }

  /* =========================================================================
     13. LOVE COUNTER, TYPEWRITER & TAB VISIBILITY SAVER
     ========================================================================= */
  let lastDayKey = '', tickTimer = null;

  function daysUntilBirthday(today, month, day) {
    const bday = new Date(today.getFullYear(), month - 1, day);
    if (bday < today) bday.setFullYear(today.getFullYear() + 1);
    return Math.round((bday - today) / 86400000);
  }

  function getMilestoneText(today, days) {
    let target = new Date(today.getFullYear(), today.getMonth(), 18);
    if (today > target) target = new Date(today.getFullYear(), today.getMonth() + 1, 18);
    const daysTo18 = Math.round((target - today) / 86400000);
    const months = (target.getFullYear() - CONFIG.startDate.getFullYear()) * 12 + (target.getMonth() - CONFIG.startDate.getMonth());
    const label = months % 12 === 0 ? `${months / 12} năm` : `${months} tháng`;
    const is18Today = daysTo18 === 0 && months > 0;
    const isMilestoneToday = days > 0 && (CONFIG.milestones.includes(days) || (days > 1000 && days % 100 === 0));

    if (is18Today && isMilestoneToday) return `Chúc mừng tròn ${label} & ${days} ngày bên nhau (18/${target.getMonth() + 1})! 💖`;
    if (is18Today) return `Chúc mừng kỷ niệm tròn ${label} bên nhau (18/${target.getMonth() + 1})! 💖`;
    if (isMilestoneToday) return `Chúc mừng kỷ niệm tròn ${days} ngày bên nhau! 💖`;

    const nextM = CONFIG.milestones.find(m => m > days) || Math.ceil((days + 1) / 100) * 100;
    const daysToM = nextM - days;
    return daysToM < daysTo18
      ? `Còn ${daysToM} ngày nữa là tròn ${nextM} ngày bên nhau`
      : `Còn ${daysTo18} ngày nữa là kỷ niệm ${label} bên nhau (18/${target.getMonth() + 1})`;
  }

  function tickCounter() {
    if (document.hidden) return;
    const now = new Date();
    const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    if (key === lastDayKey) return;
    lastDayKey = key;

    const days = Math.floor(Math.max(0, now - CONFIG.startDate) / 86400000);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    $('days').textContent = days;
    $('milestone').textContent = getMilestoneText(today, days);

    const dHuy = daysUntilBirthday(today, 12, 26);
    const dLy = daysUntilBirthday(today, 8, 23);
    $('bday-info').textContent =
      dHuy === 0 ? 'Hôm nay là sinh nhật Đức Huy!' :
      dLy === 0  ? 'Hôm nay là sinh nhật Trúc Ly!' :
      dHuy <= dLy ? `Còn ${dHuy} ngày tới sinh nhật Đức Huy` : `Còn ${dLy} ngày tới sinh nhật Trúc Ly`;
  }

  function startTick() { clearInterval(tickTimer); tickCounter(); tickTimer = setInterval(tickCounter, 30000); }
  startTick();

  // Typewriter quotes
  let msgIdx = 0, charIdx = 0, erasing = false, twTimer = null;
  function runTypewriter() {
    if (document.hidden) { twTimer = null; return; }
    const msg = DEFAULTS.msgs[msgIdx];
    if (!erasing) {
      if (charIdx < msg.length) { $('tw-text').textContent = msg.slice(0, ++charIdx); twTimer = setTimeout(runTypewriter, 95); }
      else { erasing = true; twTimer = setTimeout(runTypewriter, 3800); }
    } else {
      if (charIdx > 0) { $('tw-text').textContent = msg.slice(0, --charIdx); twTimer = setTimeout(runTypewriter, 45); }
      else { erasing = false; msgIdx = (msgIdx + 1) % DEFAULTS.msgs.length; twTimer = setTimeout(runTypewriter, 500); }
    }
  }
  runTypewriter();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      document.body.classList.add('tab-hidden');
      clearInterval(tickTimer); tickTimer = null;
      clearTimeout(twTimer); twTimer = null;
      if (fxRafId) { cancelAnimationFrame(fxRafId); fxRafId = null; }
      clearTimeout(storyTimer); storyTimer = null;
      const sv = $('st-vid'); if (sv && !sv.paused) sv.pause();
      pauseRainNoiseTemp();
      clearTimeout(wrTimer); wrTimer = null;
      stopSync();
    } else {
      document.body.classList.remove('tab-hidden');
      startTick();
      if (!twTimer) runTypewriter();
      startFxLoop();
      if ($('story-view-modal').classList.contains('show')) openStoryViewer(storyTarget, storyIdx);
      resumeRainNoiseTemp();
      applyDayPhaseLighting();
      if (pinUnlocked && navigator.onLine) flushOfflineQueue().finally(startSync);
    }
  });

  /* =========================================================================
     14. YOUTUBE PLAYLIST PLAYER
     ========================================================================= */
  const savedPl = Storage.getJSON(KEYS.playlist, null);
  let playlist = Array.isArray(savedPl) && savedPl.length ? savedPl : [...DEFAULTS.playlist];
  let trackIdx = 0, player = null, playing = false, ytLoading = false, pendingPlay = false;

  function extractYouTubeId(input) {
    const s = String(input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  function renderPlaylist() {
    if (!playlist.length) playlist = [...DEFAULTS.playlist];
    if (trackIdx >= playlist.length) trackIdx = 0;
    $('pl-items').innerHTML = playlist.map((t, i) => `
      <div class="pl-item ${i === trackIdx ? 'active' : ''}" data-action="select-track" data-idx="${i}">
        <div><div class="pl-name">${escapeHtml(t.title)}</div><div class="pl-artist">${escapeHtml(t.artist)}</div></div>
        <div class="pl-right">
          <span>${i === trackIdx ? '🎵' : '▶️'}</span>
          <button class="tl-del-btn" data-action="confirm-del-track" data-idx="${i}" title="Xóa bài hát" type="button">&#10005;</button>
        </div>
      </div>`).join('');
  }

  function saveNewTrack() {
    const id = extractYouTubeId($('pl-url-in').value);
    if (!id) return showToast('Link YouTube chưa hợp lệ! Hãy dán link video YouTube hoặc mã 11 ký tự.', 'warn', 3800);
    const track = {
      id,
      title: $('pl-title-in').value.trim() || 'Bài hát mới 🎵',
      artist: $('pl-artist-in').value.trim() || 'YouTube'
    };
    playlist.push(track);
    Storage.set(KEYS.playlist, playlist);
    renderPlaylist();
    closeModal('add-pl-modal');
    showToast('Đã thêm bài hát vào Playlist 🎵', 'online', 2600);
    sendWebhook('🎵 THÊM NHẠC PLAYLIST', `Đã thêm bài **${track.title}** (${track.artist}) vào Playlist chung!`, 16750502);
    syncWrite('/appData/playlist.json', 'PUT', playlist);
  }

  function loadYouTubeAPI() {
    if (ytLoading || player) return;
    ytLoading = true;
    const s = document.createElement('script');
    s.src = CONFIG.ytApiUrl;
    document.head.appendChild(s);
  }

  function selectTrack(i) {
    trackIdx = i;
    renderPlaylist();
    updateMediaSession();
    if (player?.loadVideoById) player.loadVideoById(playlist[trackIdx].id);
    else { pendingPlay = true; loadYouTubeAPI(); }
  }

  const nextTrack = step => selectTrack((trackIdx + step + playlist.length) % playlist.length);

  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player('yt-player', {
      height: '1', width: '1',
      videoId: playlist[trackIdx].id,
      playerVars: { autoplay: 0, loop: 1, playlist: playlist[trackIdx].id, controls: 0, playsinline: 1 },
      events: {
        onReady: e => { if (pendingPlay) { pendingPlay = false; e.target.playVideo(); } },
        onStateChange: e => {
          playing = e.data === 1;
          $('music-capsule').classList.toggle('playing', playing);
          $('music-btn').classList.toggle('spin', playing);
          $('ico-music-use')?.setAttribute('href', playing ? '#icon-music-on' : '#icon-music-off');
          updateMediaSession();
          if (e.data === 0) nextTrack(1);
        }
      }
    });
  };

  function startJourney() {
    $('welcome').classList.add('hide');
    journeyStarted = true;
    startFxLoop();
    if (player?.playVideo) player.playVideo();
    else { pendingPlay = true; loadYouTubeAPI(); }
    const now = new Date(), d = now.getDate(), m = now.getMonth() + 1;
    if (d === 18 || (d === 26 && m === 12) || (d === 23 && m === 8)) launchFireworks();
  }

  /* =========================================================================
     15. VIRTUAL PET (BÉ BƠ)
     ========================================================================= */
  let pet = { ...DEFAULTS.pet, ...Storage.getJSON(KEYS.pet, {}) };
  let lastPetActTs = 0;

  function applyPetDecay() {
    const now = Date.now();
    const hrs = Math.max(0, (now - (pet.lastUpdate || now)) / 3600000);
    if (hrs >= 1) {
      pet.hunger = Math.max(10, Math.round(pet.hunger - hrs * 3.5));
      pet.happy = Math.max(15, Math.round(pet.happy - hrs * 2.5));
      pet.lastUpdate = now;
    }
  }

  function renderPet() {
    applyPetDecay();
    const needXp = pet.level * 100;
    $('pet-lvl').textContent = 'Lv. ' + pet.level;
    $('pet-bar-hunger').style.width = pet.hunger + '%';
    $('pet-val-hunger').textContent = pet.hunger + '%';
    $('pet-bar-happy').style.width = pet.happy + '%';
    $('pet-val-happy').textContent = pet.happy + '%';
    $('pet-bar-xp').style.width = Math.min(100, Math.round((pet.xp / needXp) * 100)) + '%';
    $('pet-val-xp').textContent = `${pet.xp}/${needXp}`;
    $('pet-mood-txt').textContent =
      pet.hunger < 35 ? 'Bé Bơ đói bụng rồi, cho ăn đi nào! 🍼' :
      pet.happy < 40  ? 'Bé Bơ đang nhớ hai bạn, xoa đầu đi 🥺' :
      pet.level >= 5  ? 'Bé Bơ siêu cấp hạnh phúc! 🥑💖' : 'Bé Bơ đang rất vui vẻ! ✨';
    $('pet-meta').textContent = pet.lastAct || 'Cùng nhau chăm sóc Bé Bơ mỗi ngày nhé!';
  }

  function interactPet(act, e) {
    const now = Date.now();
    if (now - lastPetActTs < 1200) return;
    lastPetActTs = now;
    applyPetDecay();

    const spec = {
      feed: { hunger: 22, happy: 5,  xp: 15, label: 'Vừa cho Bé Bơ ăn no 🍼' },
      pet:  { hunger: 0,  happy: 18, xp: 12, label: 'Vừa xoa đầu Bé Bơ 🤚💗' },
      play: { hunger: -8, happy: 24, xp: 20, label: 'Vừa chơi cùng Bé Bơ 🎾✨' }
    }[act] || { hunger: -8, happy: 24, xp: 20, label: 'Vừa chơi cùng Bé Bơ 🎾✨' };

    pet.hunger = Math.max(5, Math.min(100, pet.hunger + spec.hunger));
    pet.happy = Math.min(100, pet.happy + spec.happy);
    pet.xp += spec.xp;

    let leveledUp = false;
    while (pet.xp >= pet.level * 100) { pet.xp -= pet.level * 100; pet.level++; leveledUp = true; }
    pet.lastUpdate = now;
    pet.lastAct = spec.label + ' • ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    Storage.set(KEYS.pet, pet);
    renderPet();
    spawnBoom(e?.clientX ?? innerWidth / 2, e?.clientY ?? innerHeight / 2);
    if (leveledUp) {
      showToast(`🎉 Bé Bơ đã lên Cấp ${pet.level}! 🥑✨`, 'online', 3500);
      sendWebhook('🥑 BÉ BƠ LÊN CẤP MỚI!', `Bé Bơ chung của hai đứa vừa đạt **Level ${pet.level}**! 🎉`, 5355400);
    }
    syncWrite('/appData/pet.json', 'PUT', pet);
  }

  /* =========================================================================
     16. SHARED DOODLE BOARD
     ========================================================================= */
  const dSizes = [{ px: 2.5, label: 'Nhỏ' }, { px: 5, label: 'Vừa' }, { px: 10, label: 'To' }];
  let dCanvas = null, dCtx = null, doodleReady = false;
  let savedDoodle = Storage.get(KEYS.doodle, '');
  let dColor = '#ff4d6d', dSizeIdx = 1, dDrawing = false, dLastX = 0, dLastY = 0;

  function clearDoodleCanvas() {
    if (!dCtx) return;
    dCtx.fillStyle = '#fff';
    dCtx.fillRect(0, 0, dCanvas.width, dCanvas.height);
  }

  function getDoodlePos(e) {
    const r = dCanvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * dCanvas.width, y: ((e.clientY - r.top) / r.height) * dCanvas.height };
  }

  function initDoodleOnce() {
    if (doodleReady) return;
    doodleReady = true;
    dCanvas = $('doodle-canvas');
    dCtx = dCanvas.getContext('2d');
    clearDoodleCanvas();

    dCanvas.addEventListener('pointerdown', e => {
      dDrawing = true;
      dCanvas.setPointerCapture(e.pointerId);
      const p = getDoodlePos(e);
      dLastX = p.x; dLastY = p.y;
      dCtx.fillStyle = dColor;
      dCtx.beginPath(); dCtx.arc(p.x, p.y, dSizes[dSizeIdx].px / 2, 0, Math.PI * 2); dCtx.fill();
    });
    dCanvas.addEventListener('pointermove', e => {
      if (!dDrawing) return;
      const p = getDoodlePos(e);
      dCtx.strokeStyle = dColor; dCtx.lineWidth = dSizes[dSizeIdx].px;
      dCtx.lineCap = 'round'; dCtx.lineJoin = 'round';
      dCtx.beginPath(); dCtx.moveTo(dLastX, dLastY); dCtx.lineTo(p.x, p.y); dCtx.stroke();
      dLastX = p.x; dLastY = p.y;
    });
    ['pointerup', 'pointercancel'].forEach(ev => dCanvas.addEventListener(ev, () => { dDrawing = false; }));
  }

  let doodleUploading = false;

  function loadDoodleToCanvas(src) {
    initDoodleOnce();
    clearDoodleCanvas();
    if (!src) return;
    const img = new Image();
    if (/^https?:\/\//i.test(src)) img.crossOrigin = 'anonymous';
    img.onload = () => { clearDoodleCanvas(); dCtx.drawImage(img, 0, 0, dCanvas.width, dCanvas.height); };
    img.src = src;
  }

  async function saveDoodle() {
    if (doodleUploading) return;
    initDoodleOnce();
    const btn = $('doodle-save-btn');
    doodleUploading = true;
    btn.disabled = true;
    btn.textContent = 'Đang lưu... ☁️';

    let finalVal = '';
    try {
      if (navigator.onLine) {
        const blob = await new Promise(res => dCanvas.toBlob(res, 'image/png'));
        if (blob) {
          const up = await uploadToImageKit(blob, `doodle_${Date.now()}.png`, '/doodle');
          finalVal = up.url;
        }
      }
    } catch (e) {
      // Fallback to inline PNG if offline or Worker not configured yet
    } finally {
      doodleUploading = false;
      btn.disabled = false;
      btn.textContent = 'Lưu & Gửi 💖';
    }

    if (!finalVal) finalVal = dCanvas.toDataURL('image/png');
    savedDoodle = finalVal;
    Storage.set(KEYS.doodle, savedDoodle);
    showToast(finalVal.startsWith('http') ? 'Đã lưu tranh vẽ lên ImageKit 🎨💖' : 'Đã lưu tạm nét vẽ chung 🎨💖', 'online', 2800);
    sendWebhook(
      '🎨 BẢNG VẼ CHUNG CẬP NHẬT',
      'Ai đó vừa vẽ một bức tranh mới lên bảng nháp chung! Mở web xem ngay nhé 💗',
      16750502,
      finalVal.startsWith('http') ? finalVal : ''
    );
    syncWrite('/appData/doodle.json', 'PUT', savedDoodle);
  }

  /* =========================================================================
     17. DYNAMIC ISLAND & LOCK SCREEN MEDIA SESSION
     ========================================================================= */
  const weatherState = { temp: null, icon: '🌤️', label: 'Sài Gòn', isRain: false, isDay: true };

  function renderIslandCompact() {
    const titleEl = $('di-title');
    const subEl = $('di-sub');
    const icoEl = $('di-ico');
    if (!titleEl || !subEl) return;

    const track = playlist[trackIdx] || DEFAULTS.playlist[0];
    if (playing && track) {
      titleEl.textContent = track.title;
      subEl.textContent = weatherState.temp !== null ? `${weatherState.icon} ${weatherState.temp}°` : '🎵';
    } else if (weatherState.temp !== null) {
      if (icoEl) icoEl.textContent = weatherState.icon;
      titleEl.textContent = `${weatherState.temp}°C • ${weatherState.label}`;
      subEl.textContent = 'Sài Gòn';
    } else {
      if (icoEl) icoEl.textContent = weatherState.icon;
      titleEl.textContent = 'Huy & Ly 💗';
      subEl.textContent = '🎵';
    }
  }

  function updateMediaSession() {
    const track = playlist[trackIdx] || DEFAULTS.playlist[0];
    if (!track) return;
    const cover = $('di-cover');
    if (cover) cover.src = `https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`;
    if ($('di-track')) $('di-track').textContent = track.title;
    if ($('di-artist')) $('di-artist').textContent = track.artist;
    if ($('di-play-btn')) $('di-play-btn').textContent = playing ? '⏸' : '▶';
    $('dyn-island')?.classList.toggle('playing', playing);
    renderIslandCompact();

    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: 'Đức Huy & Trúc Ly 💗',
        artwork: [
          { src: `https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`, sizes: '320x180', type: 'image/jpeg' },
          { src: `https://i.ytimg.com/vi/${track.id}/hqdefault.jpg`, sizes: '480x360', type: 'image/jpeg' }
        ]
      });
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    } catch (e) {}
  }

  // Register OS Lock Screen & Notification controls (Media Session API)
  (() => {
    if ('mediaSession' in navigator) {
      const bind = (act, fn) => { try { navigator.mediaSession.setActionHandler(act, fn); } catch (e) {} };
      bind('play', () => { if (player?.playVideo) player.playVideo(); else { pendingPlay = true; loadYouTubeAPI(); } });
      bind('pause', () => { if (player?.pauseVideo) player.pauseVideo(); });
      bind('stop', () => { if (player?.pauseVideo) player.pauseVideo(); });
      bind('previoustrack', () => nextTrack(-1));
      bind('nexttrack', () => nextTrack(1));
    }
    updateMediaSession();
  })();

  function toggleDynamicIsland() {
    playSfx('tap');
    $('dyn-island')?.classList.toggle('expanded');
  }

  /* =========================================================================
     18. LIVE WEATHER, REAL-TIME AMBIENT LIGHTING & LO-FI RAIN SOUND
     ========================================================================= */
  let rainSfxOn = false, rainNodes = null;

  function applyDayPhaseLighting() {
    const h = new Date().getHours();
    const phase = (h >= 5 && h <= 7) ? 'dawn' : (h >= 17 && h <= 18) ? 'sunset' : (h >= 19 || h < 5) ? 'night' : 'day';
    document.body.setAttribute('data-dayphase', phase);
  }
  applyDayPhaseLighting();
  setInterval(applyDayPhaseLighting, 300000);

  function describeWmoWeather(code, isDay) {
    if (code === 0) return { icon: isDay ? '☀️' : '🌙', label: isDay ? 'Trời quang' : 'Đêm quang', isRain: false };
    if (code <= 2) return { icon: isDay ? '⛅' : '☁️', label: 'Ít mây', isRain: false };
    if (code === 3 || code === 45 || code === 48) return { icon: '☁️', label: 'Nhiều mây', isRain: false };
    if ((code >= 51 && code <= 61) || code === 80) return { icon: '🌦️', label: 'Mưa nhẹ', isRain: true };
    if ((code >= 63 && code <= 67) || code === 81 || code === 82) return { icon: '🌧️', label: 'Đang mưa', isRain: true };
    if (code >= 95) return { icon: '⛈️', label: 'Mưa giông', isRain: true };
    return { icon: isDay ? '🌤️' : '🌙', label: 'Dễ chịu', isRain: false };
  }

  function applyWeatherState(data) {
    if (!data || typeof data.temp !== 'number') return;
    const info = describeWmoWeather(data.code, data.isDay);
    Object.assign(weatherState, { temp: Math.round(data.temp), ...info, isDay: !!data.isDay });

    document.body.setAttribute('data-weather', weatherState.isRain ? 'rain' : 'clear');
    const detailEl = $('di-weather-detail');
    if (detailEl) detailEl.textContent = `${weatherState.icon} ${weatherState.temp}°C • ${weatherState.label} • Sài Gòn`;
    renderIslandCompact();

    const targetFx = weatherState.isRain ? 'rain' : getDefaultFxMode();
    if (targetFx !== fxMode) buildBgFloaters(targetFx);
  }

  async function syncLiveWeather() {
    const cached = Storage.getJSON(KEYS.weather, null);
    if (cached && cached.ts && Date.now() - cached.ts < 900000) {
      applyWeatherState(cached);
      return;
    }
    if (!navigator.onLine) {
      if (cached) applyWeatherState(cached);
      return;
    }
    try {
      const res = await fetch(CONFIG.weatherUrl);
      if (!res.ok) return;
      const json = await res.json();
      const cur = json && json.current;
      if (!cur) return;
      const payload = { temp: cur.temperature_2m, code: cur.weather_code, isDay: cur.is_day === 1, ts: Date.now() };
      Storage.set(KEYS.weather, payload);
      applyWeatherState(payload);
    } catch (e) {
      if (cached) applyWeatherState(cached);
    }
  }
  syncLiveWeather();
  setInterval(syncLiveWeather, 900000);

  // Procedural Lo-fi Rain Noise (Web Audio API — zero external MP3 needed)
  function startRainNoise() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (rainNodes) return true;

      const sr = audioCtx.sampleRate;
      const buf = audioCtx.createBuffer(1, sr * 3, sr);
      const out = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < out.length; i++) {
        const white = Math.random() * 2 - 1;
        out[i] = (last + 0.04 * white) / 1.04;
        last = out[i];
        out[i] *= 2.8;
      }

      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 260;

      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1150;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.085, audioCtx.currentTime + 0.6);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      gain.connect(audioCtx.destination);
      src.start();
      rainNodes = { src, gain };
      return true;
    } catch (e) { return false; }
  }

  function stopRainNoise() {
    if (!rainNodes) return;
    try { rainNodes.src.stop(); rainNodes.src.disconnect(); rainNodes.gain.disconnect(); } catch (e) {}
    rainNodes = null;
  }

  function pauseRainNoiseTemp() { if (rainSfxOn) stopRainNoise(); }
  function resumeRainNoiseTemp() { if (rainSfxOn && !document.hidden) startRainNoise(); }

  function toggleRainSfx() {
    rainSfxOn = !rainSfxOn;
    const btn = $('di-rain-btn');
    if (rainSfxOn) {
      if (!startRainNoise()) { rainSfxOn = false; return; }
      if (fxMode !== 'rain') buildBgFloaters('rain');
      btn?.classList.add('active');
      showToast('Đã bật tiếng mưa Lo-fi thư giãn 🌧️🎧', 'online', 2400);
    } else {
      stopRainNoise();
      if (!weatherState.isRain) buildBgFloaters(getDefaultFxMode());
      btn?.classList.remove('active');
      showToast('Đã tắt tiếng mưa Lo-fi', 'online', 1800);
    }
  }

  /* =========================================================================
     19. SPOTIFY WRAPPED (5-SLIDE JOURNEY SUMMARY + HD POSTER PNG EXPORT)
     ========================================================================= */
  const WR_TOTAL = 5;
  let wrIdx = 0, wrTimer = null;

  function getWrappedStats() {
    const now = new Date();
    const diffMs = Math.max(0, now - CONFIG.startDate);
    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor(diffMs / 3600000);
    const months = Math.max(0, (now.getFullYear() - CONFIG.startDate.getFullYear()) * 12 + (now.getMonth() - CONFIG.startDate.getMonth()));
    const allStories = [...(stories.huy || []), ...(stories.ly || [])];
    const totalReactions = allStories.reduce((sum, st) => {
      const r = st.reactions || {};
      return sum + Object.values(r).reduce((a, b) => a + (Number(b) || 0), 0);
    }, 0);
    const topTrack = playlist[trackIdx] || playlist[0] || DEFAULTS.playlist[0];
    return {
      days, hours, months,
      photoCount: photos.length,
      storyCount: allStories.length,
      timelineCount: timeline.length,
      totalReactions,
      petLevel: pet.level || 1,
      petHappy: pet.happy || 85,
      trackCount: playlist.length,
      topTrack,
      samplePhotos: photos.slice(0, 4)
    };
  }

  function renderWrappedSlide(index) {
    wrIdx = Math.max(0, Math.min(index, WR_TOTAL - 1));
    const st = getWrappedStats();
    const box = $('wrapped-box');
    box.setAttribute('data-slide', String(wrIdx));
    $('wr-step').textContent = `${wrIdx + 1} / ${WR_TOTAL}`;
    $('wr-dl-btn').classList.toggle('show', wrIdx === WR_TOTAL - 1);

    $('wr-progress').innerHTML = Array.from({ length: WR_TOTAL }, (_, i) =>
      `<div class='st-seg'><div class='st-seg-fill' id='wr-fill-${i}' style='width:${i < wrIdx ? '100%' : '0%'}'></div></div>`
    ).join('');

    const thumbsHtml = st.samplePhotos.slice(0, 3).map(p =>
      `<img decoding='async' src='${escapeHtml(ikThumb(p.url, 320))}'/>`
    ).join('');

    const slides = [
      `<div class='wr-kicker'>Hành Trình Từ 18 . 10 . 2026</div>
       <div class='wr-big'>${st.days}</div>
       <div class='wr-title'>Ngày Bên Nhau 💗</div>
       <div class='wr-desc'>Tức là <b>${st.hours.toLocaleString('vi-VN')} giờ</b> hai đứa đã cùng chia sẻ từng khoảnh khắc ngọt ngào bên nhau.</div>`,

      `<div class='wr-kicker'>Kho Tàng Kỷ Niệm</div>
       <div class='wr-title'>Lưu Giữ Từng Khung Hình 📸</div>
       <div class='wr-photo-strip'>${thumbsHtml}</div>
       <div class='wr-grid'>
         <div class='wr-stat'><div class='wr-stat-num'>${st.photoCount}</div><div class='wr-stat-lbl'>Ảnh Kỷ Niệm</div></div>
         <div class='wr-stat'><div class='wr-stat-num'>${st.storyCount}</div><div class='wr-stat-lbl'>Story Chung</div></div>
         <div class='wr-stat'><div class='wr-stat-num'>${st.timelineCount}</div><div class='wr-stat-lbl'>Mốc Vũ Trụ</div></div>
         <div class='wr-stat'><div class='wr-stat-num'>${st.totalReactions}</div><div class='wr-stat-lbl'>Lượt Thả Tim</div></div>
       </div>`,

      `<div class='wr-kicker'>Giai Điệu Của Hai Đứa</div>
       <img class='wr-album-art' decoding='async' src='https://i.ytimg.com/vi/${escapeHtml(st.topTrack.id)}/hqdefault.jpg'/>
       <div class='wr-title'>${escapeHtml(st.topTrack.title)}</div>
       <div class='wr-desc'>${escapeHtml(st.topTrack.artist)}<br/>Playlist chung hiện có <b>${st.trackCount} bài hát</b> đồng hành cùng hai bạn 🎧</div>`,

      `<div class='wr-kicker'>Gia Đình Nhỏ &amp; Bé Bơ 🥑</div>
       <div class='wr-big'>Lv.${st.petLevel}</div>
       <div class='wr-title'>Bé Bơ Siêu Hạnh Phúc</div>
       <div class='wr-desc'>Độ vui vẻ của Bé Bơ đạt <b>${st.petHappy}%</b>. Cảm ơn Đức Huy &amp; Trúc Ly đã luôn chăm sóc nhau mỗi ngày!</div>`,

      `<div class='wr-kicker'>Tổng Kết Hành Trình</div>
       <div class='wr-title'>Đức Huy ❤️ Trúc Ly</div>
       <div class='wr-grid'>
         <div class='wr-stat'><div class='wr-stat-num'>${st.days}</div><div class='wr-stat-lbl'>Ngày Yêu</div></div>
         <div class='wr-stat'><div class='wr-stat-num'>${st.photoCount}</div><div class='wr-stat-lbl'>Tấm Ảnh</div></div>
         <div class='wr-stat'><div class='wr-stat-num'>Lv.${st.petLevel}</div><div class='wr-stat-lbl'>Bé Bơ 🥑</div></div>
         <div class='wr-stat'><div class='wr-stat-num'>${st.timelineCount}</div><div class='wr-stat-lbl'>Cột Mốc ✨</div></div>
       </div>
       <div class='wr-desc'>Bấm nút bên dưới để xuất ảnh Poster độ nét cao lưu làm kỷ niệm hoặc đăng Story nhé!</div>`
    ];

    const body = $('wr-body');
    body.style.animation = 'none';
    void body.offsetWidth;
    body.style.animation = '';
    body.innerHTML = slides[wrIdx];

    clearTimeout(wrTimer);
    if (wrIdx < WR_TOTAL - 1) {
      setTimeout(() => {
        if (!$('wrapped-modal').classList.contains('show')) return;
        const fill = $('wr-fill-' + wrIdx);
        if (fill) { fill.style.transition = 'width 6s linear'; fill.style.width = '100%'; }
      }, 40);
      wrTimer = setTimeout(nextWrappedSlide, 6000);
    } else {
      const fill = $('wr-fill-' + wrIdx);
      if (fill) fill.style.width = '100%';
    }
  }

  function openWrapped() {
    $('dyn-island')?.classList.remove('expanded');
    playSfx('chime');
    renderWrappedSlide(0);
    openModal('wrapped-modal');
    if (player && !playing && player.playVideo) player.playVideo();
  }
  function closeWrapped() { clearTimeout(wrTimer); wrTimer = null; closeModal('wrapped-modal'); }
  function nextWrappedSlide() { if (wrIdx + 1 < WR_TOTAL) renderWrappedSlide(wrIdx + 1); else closeWrapped(); }
  function prevWrappedSlide() { if (wrIdx > 0) renderWrappedSlide(wrIdx - 1); }

  function loadImgCors(url) {
    return new Promise(resolve => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function downloadWrappedPoster() {
    showToast('Đang tạo Poster kỷ niệm Full HD... ✨', 'online', 2600);
    const st = getWrappedStats();
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1920;
    const ctx = c.getContext('2d');

    // Background gradient
    const g = ctx.createLinearGradient(0, 0, 1080, 1920);
    g.addColorStop(0, '#1a1033');
    g.addColorStop(0.5, '#59185e');
    g.addColorStop(1, '#ff4d6d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1080, 1920);

    // Decorative glow orbs
    const orb1 = ctx.createRadialGradient(200, 320, 20, 200, 320, 380);
    orb1.addColorStop(0, 'rgba(255, 224, 102, 0.25)');
    orb1.addColorStop(1, 'rgba(255, 224, 102, 0)');
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, 1080, 1920);

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 34px Quicksand, sans-serif';
    ctx.fillText('✨  HUY & LY WRAPPED  ✨', 540, 150);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 84px "Dancing Script", cursive, sans-serif';
    ctx.fillText('Đức Huy & Trúc Ly', 540, 260);

    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = 'bold 34px Quicksand, sans-serif';
    ctx.fillText('Từ 18 . 10 . 2026 đến ' + new Date().toLocaleDateString('vi-VN'), 540, 330);

    // Hero days pill
    drawRoundRect(ctx, 140, 390, 800, 270, 48);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 148px Quicksand, sans-serif';
    ctx.fillText(String(st.days), 540, 545);
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 36px Quicksand, sans-serif';
    ctx.fillText('NGÀY BÊN NHAU 💗', 540, 615);

    // 4 Bento Stat Cards
    const cards = [
      { n: String(st.photoCount), l: 'Ảnh Kỷ Niệm 📸' },
      { n: String(st.storyCount), l: 'Story Chung 💙' },
      { n: 'Lv.' + st.petLevel, l: 'Nuôi Bé Bơ 🥑' },
      { n: String(st.timelineCount), l: 'Mốc Kỷ Niệm ✨' }
    ];
    cards.forEach((item, i) => {
      const col = i % 2, row = (i / 2) | 0;
      const x = 140 + col * 420, y = 710 + row * 210;
      drawRoundRect(ctx, x, y, 380, 180, 34);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 68px Quicksand, sans-serif';
      ctx.fillText(item.n, x + 190, y + 95);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 30px Quicksand, sans-serif';
      ctx.fillText(item.l, x + 190, y + 148);
    });

    // Featured Photos Strip (up to 3)
    const imgs = await Promise.all(st.samplePhotos.slice(0, 3).map(p => loadImgCors(ikThumb(p.url, 600))));
    const validImgs = imgs.filter(Boolean);
    if (validImgs.length) {
      const size = 240, gap = 36;
      const totalW = validImgs.length * size + (validImgs.length - 1) * gap;
      const startX = (1080 - totalW) / 2;
      validImgs.forEach((im, idx) => {
        const x = startX + idx * (size + gap), y = 1190;
        ctx.save();
        drawRoundRect(ctx, x, y, size, size, 32);
        ctx.clip();
        const scale = Math.max(size / im.width, size / im.height);
        const dw = im.width * scale, dh = im.height * scale;
        ctx.drawImage(im, x + (size - dw) / 2, y + (size - dh) / 2, dw, dh);
        ctx.restore();
        drawRoundRect(ctx, x, y, size, size, 32);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6;
        ctx.stroke();
      });
    }

    // Track & Footer
    drawRoundRect(ctx, 140, 1500, 800, 150, 34);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fill();
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 28px Quicksand, sans-serif';
    ctx.fillText('🎵 GIAI ĐIỆU TÌNH YÊU', 540, 1558);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px Quicksand, sans-serif';
    ctx.fillText(`${st.topTrack.title} — ${st.topTrack.artist}`, 540, 1615);

    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = 'bold 30px Quicksand, sans-serif';
    ctx.fillText('Mãi bên nhau • shiniubebo.opik.net 🥑💗', 540, 1810);

    try {
      downloadMedia(c.toDataURL('image/png'), false, 'huy_ly_wrapped');
    } catch (e) {
      showToast('Không thể xuất ảnh do hạn chế bảo mật ảnh ngoài, thử lại sau nhé!', 'warn', 3600);
    }
  }

  /* =========================================================================
     20. CENTRAL ACTION DISPATCHER (EVENT DELEGATION)
     ========================================================================= */
  const ACTIONS = {
    'pin-enter': el => enterPin(el.dataset.val),
    'pin-clear': clearPin,
    'pin-del': deletePin,
    'start-journey': startJourney,
    'open-modal': el => openModal(el.dataset.target),
    'close-modal': el => closeModal(el.dataset.target),
    'cycle-theme': () => { playSfx('tap'); cycleTheme(); },
    'toggle-sfx': toggleSfx,
    'toggle-flip': () => { playSfx('tap'); ensurePromisesRendered(); $('card-3d').classList.toggle('flipped'); },
    'boom': (_, e) => { playSfx('pop'); spawnBoom(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2); },

    // Timeline
    'open-timeline': () => { renderTimeline(); openModal('tl-modal'); },
    'open-add-tl': () => { $('tl-date-in').value = ''; $('tl-text-in').value = ''; openModal('add-tl-modal'); },
    'save-tl': saveNewTimelineItem,
    'confirm-del-tl': el => {
      if (timeline.length <= 1) return showToast('Cần giữ lại ít nhất 1 mốc kỷ niệm trong vũ trụ!', 'warn');
      openConfirm('timeline', 'Xoá mốc kỷ niệm này nhé? 🥺', 'Mốc kỷ niệm này sẽ được gỡ khỏi danh sách timeline của hai đứa mình.', Number(el.dataset.idx));
    },

    // Playlist & Music
    'open-playlist': () => { renderPlaylist(); openModal('pl-modal'); },
    'open-add-pl': () => { $('pl-url-in').value = ''; $('pl-title-in').value = ''; $('pl-artist-in').value = ''; openModal('add-pl-modal'); },
    'save-track': saveNewTrack,
    'select-track': el => selectTrack(Number(el.dataset.idx)),
    'next-track': el => nextTrack(Number(el.dataset.step)),
    'confirm-del-track': el => {
      if (playlist.length <= 1) return showToast('Cần giữ lại ít nhất 1 bài hát trong Playlist!', 'warn');
      openConfirm('track', 'Xoá bài hát này nhé? 🎵', 'Bài hát này sẽ được gỡ khỏi danh sách phát chung của hai đứa mình.', Number(el.dataset.idx));
    },
    'toggle-music': () => {
      if (player?.playVideo) playing ? player.pauseVideo() : player.playVideo();
      else { pendingPlay = true; loadYouTubeAPI(); }
    },

    // Thoughts & Stories
    'open-thought': el => openThought(el.dataset.who),
    'pick-preset': el => { $('thought-input').value = el.dataset.val || ''; },
    'save-thought': saveThought,
    'avatar-click': el => stories[el.dataset.who]?.length ? openStoryViewer(el.dataset.who, 0) : openStoryUpload(el.dataset.who),
    'open-story-up': el => openStoryUpload(el.dataset.who),
    'save-story': saveStory,
    'close-story': closeStoryViewer,
    'prev-story': () => { if (!stDidHold) prevStory(); },
    'next-story': () => { if (!stDidHold) nextStory(); },
    'download-story': () => {
      const st = stories[storyTarget]?.[storyIdx];
      if (st) downloadMedia(st.url, st.type === 'video', `story_${storyTarget}_${st.id || storyIdx}`);
    },
    'confirm-del-story': () => openConfirm('story', 'Xoá Story này nhé? 🥺', 'Hành động này sẽ gỡ khoảnh khắc này khỏi vũ trụ kỉ niệm của hai đứa mình.'),
    'react-story': (el, e) => reactStory(el.dataset.emoji, e),

    // Gallery & Polaroid
    'open-gallery': () => openGallery(0),
    'open-gallery-up': openGalleryUpload,
    'save-gallery': saveNewGalleryPhoto,
    'nav-photo': el => navPhoto(Number(el.dataset.step)),
    'toggle-polaroid': () => { playSfx('tap'); setGalleryWallMode(!isPolaroidWall); },
    'pick-polaroid': el => { playSfx('pop'); pIdx = Number(el.dataset.idx); setGalleryWallMode(false); },
    'download-gal': () => { if (photos[pIdx]) downloadMedia(photos[pIdx].url, false, `kyniem_${pIdx + 1}`); },
    'confirm-del-gal': () => {
      if (photos.length <= 1) return showToast('Cần giữ lại ít nhất 1 ảnh kỷ niệm trong khung!', 'warn');
      openConfirm('gallery', 'Xoá ảnh kỷ niệm này nhé? 🥺', 'Hành động này sẽ xoá vĩnh viễn bức ảnh này khỏi khung kỷ niệm chung.');
    },
    'exec-delete': executeDelete,

    // Stars, Pet & Doodle
    'open-star': el => openStar(el.dataset.sign),
    'open-pet': () => { renderPet(); openModal('pet-modal'); },
    'pet-action': (el, e) => { playSfx('chime'); interactPet(el.dataset.act, e); },
    'open-doodle': () => { loadDoodleToCanvas(savedDoodle); openModal('doodle-modal'); },
    'doodle-color': el => {
      dColor = el.dataset.col || '#ff4d6d';
      document.querySelectorAll('.d-swatch').forEach(sw => sw.classList.toggle('active', sw === el));
    },
    'doodle-size': () => {
      dSizeIdx = (dSizeIdx + 1) % dSizes.length;
      $('d-size-btn').textContent = 'Nét: ' + dSizes[dSizeIdx].label;
    },
    'doodle-clear': clearDoodleCanvas,
    'doodle-dl': () => { initDoodleOnce(); downloadMedia(dCanvas.toDataURL('image/png'), false, 'doodle_huy_ly'); },
    'doodle-save': saveDoodle,

    // Dynamic Island, Rain Lo-fi & Wrapped
    'toggle-island': toggleDynamicIsland,
    'toggle-rain-sfx': toggleRainSfx,
    'open-wrapped': openWrapped,
    'close-wrapped': closeWrapped,
    'wrapped-prev': prevWrappedSlide,
    'wrapped-next': nextWrappedSlide,
    'download-wrapped': downloadWrappedPoster
  };

  document.addEventListener('click', e => {
    const island = $('dyn-island');
    if (island && island.classList.contains('expanded') && !e.target.closest('#dyn-island')) {
      island.classList.remove('expanded');
    }
    const backdrop = e.target.dataset?.backdropClose;
    if (backdrop) {
      if (backdrop === 'story') closeStoryViewer();
      else if (backdrop === 'wrapped') closeWrapped();
      else e.target.classList.remove('show');
      return;
    }
    const el = e.target.closest('[data-action]');
    if (el) ACTIONS[el.dataset.action]?.(el, e);
  });

  document.addEventListener('change', e => {
    const act = e.target.dataset?.fileAction;
    if (act === 'story-file') handleStoryFile(e.target);
    else if (act === 'gallery-file') handleGalleryFile(e.target);
  });
})();

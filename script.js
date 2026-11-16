//<![CDATA[
    const WEBHOOK_URL = "https://iloveyou.tdhuy073.workers.dev/";
    const FIREBASE_DB_URL = "https://tinhyeu-huy-ly-default-rtdb.asia-southeast1.firebasedatabase.app";

    function notifyDiscord(title, desc, color, imageUrl) {
        const payload = {
            embeds: [{
                title: title,
                description: desc,
                color: color || 16731501,
                footer: { text: "Tình Yêu Đôi Ta • " + new Date().toLocaleString("vi-VN") }
            }]
        };
        if (imageUrl && imageUrl.startsWith("http")) {
            payload.embeds[0].image = { url: imageUrl };
        }
        fetch(WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        }).catch(() => {});
    }

    function updatePageViews() {
        if (!FIREBASE_DB_URL) return;
        const base = FIREBASE_DB_URL.replace(/\/$/, "");
        fetch(base + "/pageViews.json", { method: "POST", body: JSON.stringify({ time: Date.now() }) })
            .then(() => fetch(base + "/pageViews.json"))
            .then(r => r.json())
            .then(data => {
                if (data) {
                    const count = Object.keys(data).length;
                    document.getElementById("w-views-text").innerText = "Lượt ghé thăm: " + count;
                }
            }).catch(() => {
                document.getElementById("w-views-text").innerText = "Lượt ghé thăm: 1+";
            });
    }
    updatePageViews();

    let defaultPhotos = [
        { url: "https://cdn.imagetourls.com/uploads/tyImg/GkdZFarL.png", cap: "Kỉ niệm ngày đầu tiên bên nhau 😝❤️" },
        { url: "https://cdn.imagetourls.com/uploads/tyImg/AlAy0AdX.png", cap: "Buổi Đi Chơi Định Mệnh 👩🏻‍❤️‍💋‍👨🏻" },
        { url: "https://cdn.imagetourls.com/uploads/tyImg/165HrXflt.jpg", cap: "Mãi yêu Bé Bơ của anh 😘🥑" }
    ];
    let photos = JSON.parse(localStorage.getItem("custom_gallery_photos") || "null") || defaultPhotos;
    let pIdx = 0, touchX = 0;

    function renderGalleryMini() {
        if (photos.length === 0) {
            photos = [...defaultPhotos];
        }
        document.getElementById('mini-img').src = photos[0].url;
        document.getElementById('badge').innerText = "+" + photos.length;
    }
    renderGalleryMini();

    function openGallery(i) { pIdx = i; renderPhoto(); document.getElementById('modal').classList.add('show'); }
    function navPhoto(step, e) { if(e) e.stopPropagation(); pIdx = (pIdx + step + photos.length) % photos.length; renderPhoto(); }
    function renderPhoto() {
        if (photos.length === 0) return;
        pIdx = Math.max(0, Math.min(pIdx, photos.length - 1));
        document.getElementById('full-img').src = photos[pIdx].url;
        document.getElementById('m-cap').innerText = photos[pIdx].cap;
        document.getElementById('m-cnt').innerText = (pIdx + 1) + " / " + photos.length;
    }
    const sb = document.getElementById('swipe-box');
    sb.addEventListener('touchstart', e => touchX = e.changedTouches[0].screenX, {passive: true});
    sb.addEventListener('touchend', e => {
        let diff = touchX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) navPhoto(diff > 0 ? 1 : -1);
    }, {passive: true});

    function openGalleryUpload(e) {
        if (e) e.stopPropagation();
        document.getElementById("gallery-file-txt").innerText = "Chọn ảnh từ thiết bị (tự động nén)";
        document.getElementById("gallery-file-in").value = "";
        document.getElementById("gallery-url-in").value = "";
        document.getElementById("gallery-cap-in").value = "";
        document.getElementById("gallery-up-modal").classList.add("show");
    }

    let pendingGalleryData = "";
    function handleGalleryFile(input) {
        const file = input.files[0];
        if (!file) return;
        const lbl = document.getElementById("gallery-file-txt");
        lbl.innerText = "Đang tải ảnh...";
        const reader = new FileReader();
        reader.onload = e => {
            pendingGalleryData = e.target.result;
            lbl.innerText = "Đã chọn: " + file.name;
        };
        reader.readAsDataURL(file);
    }

    function saveNewGalleryPhoto() {
        const urlIn = document.getElementById("gallery-url-in").value.trim();
        const capIn = document.getElementById("gallery-cap-in").value.trim();
        let finalUrl = pendingGalleryData || urlIn;
        if (!finalUrl) {
            alert("Vui lòng chọn ảnh hoặc dán link ảnh!");
            return;
        }
        photos.push({ url: finalUrl, cap: capIn || "Khoảnh khắc ngọt ngào ❤️" });
        localStorage.setItem("custom_gallery_photos", JSON.stringify(photos));
        renderGalleryMini();
        document.getElementById("gallery-up-modal").classList.remove("show");
        notifyDiscord("📸 ẢNH KỶ NIỆM MỚI", `Đã thêm một bức ảnh vào khung kỷ niệm giữa 2 người!
> 💬 *"${capIn}"*`, 1603570, finalUrl);

        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + "/appData/gallery.json", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(photos)
            }).catch(() => {});
        }
    }

    let defaultTimeline = [
        { date: "Ngày đầu quen nhau 😳", text: "Những dòng tin nhắn đầu tiên làm quen đầy ngại ngùng,xong anh còn phải nhờ bạn giúp 😊" },
        { date: "Buổi gặp mặt đầu tiên 💗", text: "Đi ăn mì cay 🍜 (Mà Anh Tới Trễ Nên Không Ăn 😔) ,Nhưng Bù Được Chụp Photobooth." },
        { date: "18 / 10 / 2026", text: "Chính thức trở thành Người Yêu 🫂❤️ (Được Hun Được Nắm Tay)" },
        { date: "Tương lai phía trước", text: "Cùng nhau đi qua thật nhiều mùa sinh nhật và cột mốc mới 🥑" }
    ];

    let savedTimeline = JSON.parse(localStorage.getItem("custom_timeline") || "null") || defaultTimeline;

    function renderTimeline() {
        const container = document.getElementById("tl-list-container");
        container.innerHTML = savedTimeline.map(item => `
            <div class='tl-item'>
                <div class='tl-date'>${item.date}</div>
                <div class='tl-text'>${item.text}</div>
            </div>
        `).join('');
    }
    renderTimeline();

    function openTimelineModal() {
        renderTimeline();
        document.getElementById("tl-modal").classList.add("show");
    }

    function openAddTimelineModal() {
        document.getElementById("tl-date-in").value = "";
        document.getElementById("tl-text-in").value = "";
        document.getElementById("add-tl-modal").classList.add("show");
    }

    function saveNewTimelineItem() {
        const dateVal = document.getElementById("tl-date-in").value.trim();
        const textVal = document.getElementById("tl-text-in").value.trim();
        if (!textVal) {
            alert("Vui lòng nhập nội dung kỷ niệm!");
            return;
        }
        savedTimeline.push({
            date: dateVal || "Mốc kỷ niệm mới",
            text: textVal
        });
        localStorage.setItem("custom_timeline", JSON.stringify(savedTimeline));
        renderTimeline();
        document.getElementById("add-tl-modal").classList.remove("show");

        notifyDiscord("✨ VŨ TRỤ KỶ NIỆM CẬP NHẬT", `Thêm mốc mới vào timeline:
> **${dateVal}**: *${textVal}*`, 16750502);

        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + "/appData/timeline.json", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(savedTimeline)
            }).catch(() => {});
        }
    }

    let defaultPromises = [
        { title: "Điều 01", text: "<b>Luôn lắng nghe</b>, chia sẻ và không bao giờ im lặng qua ngày." },
        { title: "Điều 02", text: "<b>Dẫn bé bơ đi ăn</b> thật nhiều món ngon mỗi khi em buồn." },
        { title: "Điều 03", text: "<b>Lưu giữ kỉ niệm</b> bằng thật nhiều tấm ảnh đẹp qua từng năm tháng." },
        { title: "Điều 04", text: "<b>Nắm chặt tay nhau</b> dù có bất cứ chuyện gì xảy ra phía trước." },
        { title: "Điều Đặc Biệt", text: "<b>Luôn Yêu Thương Em</b> Không Phản Bội Em, Không Lừa Dối Em Và Mãi Bên Em ☺️ Anh Hứa " }
    ];

    function renderPromises() {
        const container = document.getElementById("promise-list-container");
        container.innerHTML = defaultPromises.map((p, i) => `
            <div class='p-card'>
                <span class='p-num'>${p.title}</span>
                <div class='p-text'>${p.text}</div>
            </div>
        `).join('');
    }
    renderPromises();

    let activePerson = "ly";
    const defaultThoughts = {
        huy: localStorage.getItem("thought_huy") || "💭 Đang nhớ Ly...",
        ly: localStorage.getItem("thought_ly") || "💭 Chạm để ghi chú..."
    };

    const storiesData = {
        huy: JSON.parse(localStorage.getItem("stories_huy") || "[]"),
        ly: JSON.parse(localStorage.getItem("stories_ly") || "[]")
    };

    const chatBubbleMiniSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.1 1 4.1 2.7 5.5-.2 1.3-.9 2.7-1.7 3.5 1.8.2 3.6-.4 4.9-1.2 1.3.4 2.7.7 4.1.7 5.5 0 10-3.6 10-8s-4.5-8-10-8z" fill="#ffe3e8" stroke="#ff4d6d" stroke-width="2" stroke-linejoin="round"/><path d="M12 13.5s-2.5-1.6-2.5-3c0-.8.7-1.4 1.4-1.4.4 0 .8.2 1.1.6.3-.4.7-.6 1.1-.6.7 0 1.4.6 1.4 1.4 0 1.4-2.5 3-2.5 3z" fill="#ff4d6d"/></svg>`;
    function formatThoughtHtml(txt) {
        const clean = (txt || "").replace(/^💭\s*/, "");
        const safe = clean.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `<img class="tb-ico" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(chatBubbleMiniSvg)}"/>` + safe;
    }
    function renderThoughts() {
        document.getElementById("thought-huy").innerHTML = formatThoughtHtml(defaultThoughts.huy);
        document.getElementById("thought-ly").innerHTML = formatThoughtHtml(defaultThoughts.ly);
    }

    function renderStoryRings() {
        document.getElementById("avt-wrap-huy").classList.toggle("has-story", storiesData.huy.length > 0);
        document.getElementById("avt-wrap-ly").classList.toggle("has-story", storiesData.ly.length > 0);
    }

    renderThoughts();
    renderStoryRings();

    function syncFirebaseData() {
        if (!FIREBASE_DB_URL) return;
        const base = FIREBASE_DB_URL.replace(/\/$/, "");
        fetch(base + "/appData.json")
            .then(r => r.json())
            .then(data => {
                if (data?.thoughts) {
                    if (data.thoughts.huy) { defaultThoughts.huy = data.thoughts.huy; localStorage.setItem("thought_huy", data.thoughts.huy); }
                    if (data.thoughts.ly) { defaultThoughts.ly = data.thoughts.ly; localStorage.setItem("thought_ly", data.thoughts.ly); }
                    renderThoughts();
                }
                if (data?.stories) {
                    storiesData.huy = data.stories?.huy || [];
                    storiesData.ly = data.stories?.ly || [];
                    localStorage.setItem("stories_huy", JSON.stringify(storiesData.huy));
                    localStorage.setItem("stories_ly", JSON.stringify(storiesData.ly));
                    renderStoryRings();
                }
                if (data?.gallery) {
                    photos = data.gallery;
                    localStorage.setItem("custom_gallery_photos", JSON.stringify(photos));
                    renderGalleryMini();
                }
                if (data?.timeline) {
                    savedTimeline = data.timeline;
                    localStorage.setItem("custom_timeline", JSON.stringify(savedTimeline));
                    renderTimeline();
                }
            }).catch(() => {});
    }
    syncFirebaseData();
    setInterval(syncFirebaseData, 6000);

    function openThought(who, e) {
        if (e) e.stopPropagation();
        activePerson = who;
        document.getElementById("thought-modal-title").innerText = who === "huy" ? "Suy nghĩ của Đức Huy 💭" : "Suy nghĩ của Trúc Ly 💭";
        document.getElementById("thought-input").value = "";
        document.getElementById("thought-modal").classList.add("show");
    }

    function pickPreset(text) {
        document.getElementById("thought-input").value = text;
    }

    function saveThought() {
        const val = document.getElementById("thought-input").value.trim();
        if (!val) return;
        defaultThoughts[activePerson] = val;
        localStorage.setItem("thought_" + activePerson, val);
        renderThoughts();
        document.getElementById("thought-modal").classList.remove("show");

        const whoName = activePerson === "huy" ? "Đức Huy" : "Trúc Ly";
        notifyDiscord("💭 CẬP NHẬT SUY NGHĨ MỚI", `**${whoName}** vừa đổi bong bóng suy nghĩ thành:
> **${val}**`, 16750502);

        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + "/appData/thoughts.json", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ [activePerson]: val })
            }).catch(() => {});
        }
    }

    let storyTarget = "huy";
    let pendingMediaData = "";
    let pendingMediaType = "image";
    let currentStoryIndex = 0;
    let storyTimer = null;
    let deleteTargetType = 'story';

    function openStoryUpload(who, e) {
        if (e) e.stopPropagation();
        storyTarget = who;
        pendingMediaData = "";
        pendingMediaType = "image";
        document.getElementById("story-up-title-txt").innerText = who === "huy" ? "Đăng Story • Đức Huy" : "Đăng Story • Trúc Ly";
        document.getElementById("story-file-txt").innerText = "Chạm để chọn Ảnh hoặc Video ngắn (tự động nén)";
        document.getElementById("story-file-in").value = "";
        document.getElementById("story-url-in").value = "";
        document.getElementById("story-cap-in").value = "";
        document.getElementById("story-up-modal").classList.add("show");
    }

    function handleStoryFile(input) {
        const file = input.files[0];
        if (!file) return;
        const lbl = document.getElementById("story-file-txt");

        if (file.type.startsWith("video/")) {
            if (file.size > 15 * 1024 * 1024) {
                alert("Video hơi lớn! Bạn hãy chọn video dưới 15MB hoặc dán link video nhé.");
                input.value = "";
                return;
            }
            lbl.innerText = "Đang tải video...";
            const reader = new FileReader();
            reader.onload = e => {
                pendingMediaData = e.target.result;
                pendingMediaType = "video";
                lbl.innerText = "Đã tải xong video: " + file.name;
            };
            reader.readAsDataURL(file);
        } else if (file.type.startsWith("image/")) {
            lbl.innerText = "Đang tải ảnh...";
            const reader = new FileReader();
            reader.onload = e => {
                pendingMediaData = e.target.result;
                pendingMediaType = "image";
                lbl.innerText = "Đã chọn ảnh: " + file.name;
            };
            reader.readAsDataURL(file);
        }
    }

    function saveStory() {
        const urlIn = document.getElementById("story-url-in").value.trim();
        const capIn = document.getElementById("story-cap-in").value.trim();
        let finalUrl = pendingMediaData || urlIn;
        if (!finalUrl) {
            alert("Bạn hãy chọn ảnh/video từ máy hoặc dán link vào nhé!");
            return;
        }
        let type = pendingMediaType;
        if (!pendingMediaData && /\.(mp4|webm|mov)(\?|$)/i.test(urlIn)) {
            type = "video";
        }

        const newStory = {
            id: 'st_' + Date.now(),
            url: finalUrl,
            type: type,
            cap: capIn,
            time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) + " • " + new Date().toLocaleDateString("vi-VN"),
            reactions: { "❤️": 0, "😂": 0, "😮": 0, "😢": 0, "😡": 0 },
            reactors: {}
        };

        if (!Array.isArray(storiesData[storyTarget])) {
            storiesData[storyTarget] = [];
        }
        storiesData[storyTarget].push(newStory);
        
        localStorage.setItem("stories_" + storyTarget, JSON.stringify(storiesData[storyTarget]));
        renderStoryRings();
        document.getElementById("story-up-modal").classList.remove("show");

        const whoName = storyTarget === "huy" ? "Đức Huy" : "Trúc Ly";
        const partNum = Math.ceil(storiesData[storyTarget].length / 10);
        let webhookImg = (type === "image" && finalUrl.startsWith("http")) ? finalUrl : "";
        notifyDiscord("💙 STORY MỚI ĐƯỢC ĐĂNG (Phần " + partNum + ")!", `**${whoName}** vừa đăng một ${type === "video" ? "Video ngắn 🎬" : "Bức ảnh 📸"} lên Story!
> 💬 *"${capIn}"*`, 1603570, webhookImg);

        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + "/appData/stories.json", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ [storyTarget]: storiesData[storyTarget] })
            }).catch(() => {});
        }
    }

    function onAvatarClick(who, e) {
        if (e) e.stopPropagation();
        if (storiesData[who] && storiesData[who].length > 0) {
            openStoryViewer(who, 0);
        } else {
            openStoryUpload(who, e);
        }
    }

    function openStoryViewer(who, index) {
        storyTarget = who;
        const list = storiesData[who];
        if (!list || list.length === 0) return;
        currentStoryIndex = Math.max(0, Math.min(index, list.length - 1));
        const st = list[currentStoryIndex];

        document.getElementById("st-user-avt").src = document.getElementById("avt-img-" + who).src;
        document.getElementById("st-user-name").innerText = (who === "huy" ? "Đức Huy" : "Trúc Ly") + (list.length > 1 ? ` (Phần ${Math.floor(currentStoryIndex/10)+1})` : "");
        document.getElementById("st-user-time").innerText = st.time || "Vừa xong";

        const capEl = document.getElementById("st-cap");
        capEl.style.display = st.cap ? "block" : "none";
        capEl.innerText = st.cap || "";

        const reacts = st.reactions || { "❤️": 0, "😂": 0, "😮": 0, "😢": 0, "😡": 0 };
        for (let k in reacts) {
            const badge = document.getElementById("rc-" + k);
            if (badge) badge.innerText = reacts[k];
        }

        const progContainer = document.getElementById("st-progress-container");
        progContainer.innerHTML = list.map((_, i) => `
            <div class='st-seg'>
                <div class='st-seg-fill' id='seg-fill-${i}' style='width: ${i < currentStoryIndex ? "100%" : (i === currentStoryIndex ? "0%" : "0%")}'></div>
            </div>
        `).join('');

        const imgEl = document.getElementById("st-img");
        const vidEl = document.getElementById("st-vid");

        clearTimeout(storyTimer);

        if (st.type === "video") {
            imgEl.style.display = "none";
            vidEl.style.display = "block";
            vidEl.src = st.url;
            vidEl.currentTime = 0;
            vidEl.play().catch(() => {});
            vidEl.onloadedmetadata = () => {
                const dur = Math.min(vidEl.duration || 10, 30);
                animateSegment(currentStoryIndex, dur);
                storyTimer = setTimeout(() => nextStoryInteractive(), dur * 1000);
            };
            vidEl.onended = () => nextStoryInteractive();
        } else {
            vidEl.pause();
            vidEl.style.display = "none";
            imgEl.style.display = "block";
            imgEl.src = st.url;
            animateSegment(currentStoryIndex, 7);
            storyTimer = setTimeout(() => nextStoryInteractive(), 7000);
        }

        document.getElementById("story-view-modal").classList.add("show");
    }

    function animateSegment(idx, duration) {
        setTimeout(() => {
            const fill = document.getElementById("seg-fill-" + idx);
            if (fill) {
                fill.style.transition = `width ${duration}s linear`;
                fill.style.width = "100%";
            }
        }, 50);
    }

    function nextStoryInteractive(e) {
        if (e) e.stopPropagation();
        clearTimeout(storyTimer);
        if (currentStoryIndex + 1 < storiesData[storyTarget].length) {
            openStoryViewer(storyTarget, currentStoryIndex + 1);
        } else {
            closeStoryViewer();
        }
    }

    function prevStory(e) {
        if (e) e.stopPropagation();
        clearTimeout(storyTimer);
        if (currentStoryIndex > 0) {
            openStoryViewer(storyTarget, currentStoryIndex - 1);
        }
    }

    function closeStoryViewer() {
        clearTimeout(storyTimer);
        const vidEl = document.getElementById("st-vid");
        vidEl.pause();
        document.getElementById("story-view-modal").classList.remove("show");
    }

    function confirmDeleteStory(e) {
        if (e) e.stopPropagation();
        deleteTargetType = 'story';
        document.querySelector('#custom-confirm-modal .confirm-title').innerText = "Xoá Story này nhé? 🥺";
        document.querySelector('#custom-confirm-modal .confirm-desc').innerText = "Hành động này sẽ gỡ khoảnh khắc này khỏi vũ trụ kỉ niệm của hai đứa mình.";
        document.getElementById("custom-confirm-modal").classList.add("show");
    }

    function confirmDeleteGalleryPhoto(e) {
        if (e) e.stopPropagation();
        if (photos.length <= 1) {
            alert("Cần giữ lại ít nhất 1 ảnh kỷ niệm trong khung!");
            return;
        }
        deleteTargetType = 'gallery';
        document.querySelector('#custom-confirm-modal .confirm-title').innerText = "Xoá ảnh kỷ niệm này nhé? 🥺";
        document.querySelector('#custom-confirm-modal .confirm-desc').innerText = "Hành động này sẽ xoá vĩnh viễn bức ảnh này khỏi khung kỷ niệm chung.";
        document.getElementById("custom-confirm-modal").classList.add("show");
    }

    function closeCustomConfirm() {
        document.getElementById("custom-confirm-modal").classList.remove("show");
    }

    function executeDelete() {
        closeCustomConfirm();
        if (deleteTargetType === 'story') {
            executeDeleteStoryInternal();
        } else if (deleteTargetType === 'gallery') {
            executeDeleteGalleryInternal();
        }
    }

    function executeDeleteStoryInternal() {
        const list = storiesData[storyTarget];
        list.splice(currentStoryIndex, 1);
        storiesData[storyTarget] = list;
        localStorage.setItem("stories_" + storyTarget, JSON.stringify(list));
        renderStoryRings();
        closeStoryViewer();
        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + "/appData/stories.json", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ [storyTarget]: list })
            }).catch(() => {});
        }
    }

    function executeDeleteGalleryInternal() {
        photos.splice(pIdx, 1);
        localStorage.setItem("custom_gallery_photos", JSON.stringify(photos));
        renderGalleryMini();
        document.getElementById('modal').classList.remove('show');
        
        notifyDiscord("🗑️ XOÁ ẢNH KỶ NIỆM", "Đã xoá một bức ảnh khỏi khung kỷ niệm giữa 2 người.", 16711680);

        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + "/appData/gallery.json", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(photos)
            }).catch(() => {});
        }
    }

    function reactStory(emoji, e) {
        if (e) e.stopPropagation();
        const list = storiesData[storyTarget];
        if (!list || !list[currentStoryIndex]) return;
        const st = list[currentStoryIndex];
        
        if (!st.reactions) st.reactions = { "❤️": 0, "😂": 0, "😮": 0, "😢": 0, "😡": 0 };
        st.reactions[emoji] = (st.reactions[emoji] || 0) + 1;
        
        const badge = document.getElementById("rc-" + emoji);
        if (badge) badge.innerText = st.reactions[emoji];

        boom(e);
        notifyDiscord("✨ CẢM XÚC STORY MỚI!", `Ai đó vừa thả cảm xúc **${emoji}** vào Story của **${storyTarget === "huy" ? "Đức Huy" : "Trúc Ly"}**! 🥰`, 16750502);

        if (FIREBASE_DB_URL) {
            fetch(FIREBASE_DB_URL.replace(/\/$/, "") + `/appData/stories/${storyTarget}/${currentStoryIndex}/reactions.json`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(st.reactions)
            }).catch(() => {});
        }
    }

    const toUri = svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

    const heartSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 60"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff7597"/><stop offset="100%" stop-color="#ff2a55"/></linearGradient></defs><path d="M32 56C32 56 4 38 4 18C4 9 11 3 19 3C25 3 30 7 32 12C34 7 39 3 45 3C53 3 60 9 60 18C60 38 32 56 32 56Z" fill="url(#hg)" stroke="#fff" stroke-width="2.5"/><path d="M13 14Q16 9 22 10" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/><path d="M46 16L48 20L52 22L48 24L46 28L44 24L40 22L44 20Z" fill="#ffe066"/></svg>`;
    document.getElementById('center-heart-img').src = toUri(heartSvg);
    document.getElementById('w-heart-img').src = toUri(heartSvg);

    const flipSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ff4d6d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`;
    document.getElementById('ico-flip-1').src = toUri(flipSvg);
    document.getElementById('ico-flip-2').src = toUri(flipSvg);

    const letterSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="7" width="26" height="18" rx="4" fill="#ffe3e8" stroke="#ff4d6d" stroke-width="2.2"/><path d="M4 9L16 18L28 9" fill="none" stroke="#ff4d6d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 21C16 21 12.5 18.5 12.5 16.3C12.5 15 13.5 14.2 14.6 14.2C15.2 14.2 15.7 14.6 16 15.1C16.3 14.6 16.8 14.2 17.4 14.2C18.5 14.2 19.5 15 19.5 16.3C19.5 18.5 16 21 16 21Z" fill="#ff4d6d"/></svg>`;
    document.getElementById('ico-letter').src = toUri(letterSvg);

    const clockSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="17" r="11" fill="#ffe3e8" stroke="#ff4d6d" stroke-width="2.2"/><path d="M16 11V17L20 19.5" fill="none" stroke="#ff4d6d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 3H20M16 3V6" fill="none" stroke="#ff4d6d" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    document.getElementById('ico-clock').src = toUri(clockSvg);

    const listSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ff4d6d" stroke-width="2.4" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="14" y2="18"/></svg>`;
    document.getElementById('ico-list').src = toUri(listSvg);

    const musicOnSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#ffe3e8" stroke="#ff4d6d" stroke-width="2.2"/><path d="M13 21V11L22 9V19" fill="none" stroke="#ff4d6d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="21" r="2.5" fill="#ff4d6d"/><circle cx="20" cy="19" r="2.5" fill="#ff4d6d"/></svg>`;
    const musicOffSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#f3f3f3" stroke="#999" stroke-width="2.2"/><path d="M13 21V11L22 9V19" fill="none" stroke="#999" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="21" r="2.5" fill="#999"/><circle cx="20" cy="19" r="2.5" fill="#999"/><line x1="7" y1="7" x2="25" y2="25" stroke="#ff4d6d" stroke-width="2.4" stroke-linecap="round"/></svg>`;
    const mIconEl = document.getElementById('ico-music');
    mIconEl.src = toUri(musicOffSvg);

    const targetSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#ffe3e8" stroke="#ff4d6d" stroke-width="2.2"/><circle cx="12" cy="12" r="5" fill="#fff" stroke="#ff4d6d" stroke-width="1.8"/><path d="M12 15C12 15 9.2 13 9.2 11.2C9.2 10.2 10 9.5 10.9 9.5C11.4 9.5 11.8 9.8 12 10.2C12.2 9.8 12.6 9.5 13.1 9.5C14 9.5 14.8 10.2 14.8 11.2C14.8 13 12 15 12 15Z" fill="#ff4d6d"/></svg>`;
    document.getElementById('ico-target').src = toUri(targetSvg);

    const cakeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="4" y="12" width="16" height="8" rx="2.5" fill="#ffc2d1" stroke="#ff4d6d" stroke-width="2"/><path d="M4 15Q8 17 12 15Q16 13 20 15" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="7" x2="12" y2="12" stroke="#ff4d6d" stroke-width="2.2" stroke-linecap="round"/><path d="M12 2.5C13.5 4.2 13.5 5.8 12 6.5C10.5 5.8 10.5 4.2 12 2.5Z" fill="#ffb703"/></svg>`;
    document.getElementById('ico-cake').src = toUri(cakeSvg);

    const avoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110"><path d="M22 62 Q10 54 14 47 Q19 42 26 54M78 62 Q90 54 86 47 Q81 42 74 54" fill="#5a8a27" stroke="#4a2c2a" stroke-width="3.5" stroke-linecap="round"/><path d="M40 94 L40 103 Q36 105 34 103M60 94 L60 103 Q64 105 66 103" fill="none" stroke="#4a2c2a" stroke-width="3.5" stroke-linecap="round"/><path d="M50 16 C32 16,18 46,18 68 C18 86,32 96,50 96 C68 96,82 86,82 68 C82 46,68 16,50 16Z" fill="#6b9e32" stroke="#4a2c2a" stroke-width="3.5"/><path d="M50 22 C36 22,24 48,24 67 C24 82,36 90,50 90 C64 90,76 82,76 67 C76 48,64 22,50 22Z" fill="#e8f398"/><path d="M50 82 C50 82,35 72,35 61 C35 55,40 52,45 52 C48 52,50 54,50 56 C50 54,52 52,55 52 C60 52,65 55,65 61 C65 72,50 82,50 82Z" fill="#8b532f" stroke="#4a2c2a" stroke-width="3"/><circle cx="40" cy="38" r="3.5" fill="#4a2c2a"/><circle cx="39" cy="37" r="1.2" fill="#fff"/><path d="M56 38 L62 35 M56 38 L62 41 M47 41 Q50 45 53 41" fill="none" stroke="#4a2c2a" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="33" cy="43" rx="4" ry="2.5" fill="#ff85a2" opacity="0.7"/><ellipse cx="67" cy="43" rx="4" ry="2.5" fill="#ff85a2" opacity="0.7"/><g transform="translate(56,15) rotate(18)"><path d="M0 0 C-9 -8,-16 -2,-13 6 C-11 11,-4 6,0 2Z M0 0 C9 -8,16 -2,13 6 C11 11,4 6,0 2Z" fill="#ff7597" stroke="#4a2c2a" stroke-width="2.8"/><circle cx="0" cy="1" r="4" fill="#ff9ebb" stroke="#4a2c2a" stroke-width="2.5"/></g></svg>`;
    document.getElementById('avo-img').src = toUri(avoSvg);

    const eyeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff6b8b"/><stop offset="100%" stop-color="#d6336c"/></linearGradient></defs><path d="M2 12C4.8 6.2 9.2 3.5 14 3.5C18.8 3.5 23.2 6.2 26 12C23.2 17.8 18.8 20.5 14 20.5C9.2 20.5 4.8 17.8 2 12Z" fill="#ffe3e8" stroke="url(#eg)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="14" cy="12" r="5" fill="url(#eg)"/><path d="M14 14.3C14 14.3 11.7 12.7 11.7 11.3C11.7 10.6 12.3 10 13 10C13.4 10 13.8 10.2 14 10.6C14.2 10.2 14.6 10 15 10C15.7 10 16.3 10.6 16.3 11.3C16.3 12.7 14 14.3 14 14.3Z" fill="#fff"/><circle cx="11.5" cy="9.2" r="1.1" fill="#fff" opacity="0.9"/></svg>`;
    document.getElementById('ico-eye').src = toUri(eyeSvg);

    const plusWhiteSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
    document.getElementById('ico-plus-huy').src = toUri(plusWhiteSvg);
    document.getElementById('ico-plus-ly').src = toUri(plusWhiteSvg);
    document.getElementById('ico-plus-mini').src = toUri(plusWhiteSvg);

    const camSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="19" rx="5" fill="#ffe3e8" stroke="#ff4d6d" stroke-width="2.2"/><path d="M10 8L12 4.5H20L22 8" fill="#ffc2d1" stroke="#ff4d6d" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="17.5" r="5.2" fill="#fff" stroke="#ff4d6d" stroke-width="2.2"/><path d="M16 19.8C16 19.8 13.8 18.2 13.8 16.9C13.8 16.2 14.3 15.7 15 15.7C15.4 15.7 15.8 15.9 16 16.3C16.2 15.9 16.6 15.7 17 15.7C17.7 15.7 18.2 16.2 18.2 16.9C18.2 18.2 16 19.8 16 19.8Z" fill="#ff4d6d"/><circle cx="24" cy="12.5" r="1.5" fill="#ff4d6d"/></svg>`;
    document.getElementById('ico-cam-story').src = toUri(camSvg);
    document.getElementById('ico-cam-gal').src = toUri(camSvg);

    const folderSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><path d="M3 8C3 6.3 4.3 5 6 5H11L13.5 8H22C23.7 8 25 9.3 25 11V20C25 21.7 23.7 23 22 23H6C4.3 23 3 21.7 3 20V8Z" fill="#ffc2d1" stroke="#ff4d6d" stroke-width="2" stroke-linejoin="round"/><path d="M14 18.5C14 18.5 10.8 16.2 10.8 14.4C10.8 13.4 11.6 12.6 12.6 12.6C13.2 12.6 13.7 12.9 14 13.4C14.3 12.9 14.8 12.6 15.4 12.6C16.4 12.6 17.2 13.4 17.2 14.4C17.2 16.2 14 18.5 14 18.5Z" fill="#fff"/></svg>`;
    document.getElementById('ico-folder-story').src = toUri(folderSvg);
    document.getElementById('ico-folder-gal').src = toUri(folderSvg);

    const sendStorySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z" fill="rgba(255,255,255,0.25)"/></svg>`;
    document.getElementById('ico-send-story').src = toUri(sendStorySvg);

    const trashSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="rgba(255,77,109,0.35)"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`;
    document.getElementById('ico-trash-story').src = toUri(trashSvg);
    document.getElementById('ico-trash-gal').src = toUri(trashSvg);

    const reLoveSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><defs><linearGradient id="rlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff5e7e"/><stop offset="100%" stop-color="#e01e48"/></linearGradient></defs><circle cx="18" cy="18" r="16" fill="url(#rlg)" stroke="#fff" stroke-width="1.5"/><path d="M18 27.5C18 27.5 8.5 21.2 8.5 14.3C8.5 11.2 10.9 9 13.7 9C15.6 9 17.2 10.1 18 11.7C18.8 10.1 20.4 9 22.3 9C25.1 9 27.5 11.2 27.5 14.3C27.5 21.2 18 27.5 18 27.5Z" fill="#fff"/></svg>`;
    const reHahaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><defs><linearGradient id="eyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe866"/><stop offset="100%" stop-color="#f59f00"/></linearGradient></defs><circle cx="18" cy="18" r="16" fill="url(#eyg)" stroke="#fff" stroke-width="1.5"/><path d="M9.5 13L14.5 15.5L9.5 17.5M26.5 13L21.5 15.5L26.5 17.5" fill="none" stroke="#4a2c2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 19.5H27C27 25.5 23 29 18 29C13 29 9 25.5 9 19.5Z" fill="#4a2c2a"/><path d="M12.5 24.5C14 23 22 23 23.5 24.5C22.2 27.2 19.8 28.5 18 28.5C16.2 28.5 13.8 27.2 12.5 24.5Z" fill="#ff4d6d"/><path d="M6.5 17.5C5 19.2 5.2 21.5 7 21.5C8.5 21.5 9 19.5 6.5 17.5ZM29.5 17.5C31 19.2 30.8 21.5 29 21.5C27.5 21.5 27 19.5 29.5 17.5Z" fill="#38bdf8"/></svg>`;
    const reWowSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><defs><linearGradient id="ewg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe866"/><stop offset="100%" stop-color="#f59f00"/></linearGradient></defs><circle cx="18" cy="18" r="16" fill="url(#ewg)" stroke="#fff" stroke-width="1.5"/><path d="M10 10.5Q12.5 8.5 15 10.5M21 10.5Q23.5 8.5 26 10.5" fill="none" stroke="#4a2c2a" stroke-width="2" stroke-linecap="round"/><ellipse cx="12.8" cy="14.8" rx="2.3" ry="2.8" fill="#4a2c2a"/><ellipse cx="23.2" cy="14.8" rx="2.3" ry="2.8" fill="#4a2c2a"/><ellipse cx="18" cy="24" rx="4.2" ry="5.2" fill="#4a2c2a"/></svg>`;
    const reSadSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><defs><linearGradient id="esg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe866"/><stop offset="100%" stop-color="#f59f00"/></linearGradient></defs><circle cx="18" cy="18" r="16" fill="url(#esg)" stroke="#fff" stroke-width="1.5"/><path d="M9.5 12.5Q12 10.8 14.8 12.8M26.5 12.5Q24 10.8 21.2 12.8" fill="none" stroke="#4a2c2a" stroke-width="2" stroke-linecap="round"/><circle cx="12.8" cy="16.5" r="2.2" fill="#4a2c2a"/><circle cx="23.2" cy="16.5" r="2.2" fill="#4a2c2a"/><path d="M13 25.5Q18 21.5 23 25.5" fill="none" stroke="#4a2c2a" stroke-width="2.3" stroke-linecap="round"/><path d="M24.2 19C22.8 21.5 23 24 24.5 24C26 24 26.2 21.5 24.2 19Z" fill="#38bdf8"/></svg>`;
    const reAngrySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><defs><linearGradient id="eag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff4d4d"/><stop offset="100%" stop-color="#f59f00"/></linearGradient></defs><circle cx="18" cy="18" r="16" fill="url(#eag)" stroke="#fff" stroke-width="1.5"/><path d="M9.5 13L15.5 16M26.5 13L20.5 16" fill="none" stroke="#4a2c2a" stroke-width="2.5" stroke-linecap="round"/><circle cx="13" cy="17.8" r="2.1" fill="#4a2c2a"/><circle cx="23" cy="17.8" r="2.1" fill="#4a2c2a"/><path d="M13 25.5Q18 22.2 23 25.5" fill="none" stroke="#4a2c2a" stroke-width="2.4" stroke-linecap="round"/></svg>`;

    document.getElementById('ico-re-love').src = toUri(reLoveSvg);
    document.getElementById('ico-re-haha').src = toUri(reHahaSvg);
    document.getElementById('ico-re-wow').src = toUri(reWowSvg);
    document.getElementById('ico-re-sad').src = toUri(reSadSvg);
    document.getElementById('ico-re-angry').src = toUri(reAngrySvg);

    const starData = {
        capricorn: {
            title: "Chòm Sao Ma Kết ♑ (26/12)",
            desc: "Vững chãi, chân thành và luôn âm thầm che chở cho người mình thương.",
            pts: [[30,60],[75,72],[125,65],[170,52],[152,102],[118,145],[92,158],[62,115],[30,60]]
        },
        virgo: {
            title: "Chòm Sao Xử Nữ ♍ (23/08)",
            desc: "Tinh tế, dịu dàng, chu đáo và mang ánh sáng ấm áp đến bên cạnh anh.",
            pts: [[35,55],[72,48],[105,75],[148,60],[168,95],[135,125],[95,112],[65,148],[38,132],[72,95],[35,55]]
        }
    };

    function openStar(sign, e) {
        if (e) e.stopPropagation();
        const data = starData[sign];
        const svg = document.getElementById('star-svg');
        let html = '';
        for (let i = 0; i < data.pts.length - 1; i++) {
            const [x1, y1] = data.pts[i];
            const [x2, y2] = data.pts[i + 1];
            html += `<line class="star-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="animation-delay:${i * 0.14}s"/>`;
        }
        data.pts.slice(0, -1).forEach(([x, y], i) => {
            html += `<circle class="star-dot" cx="${x}" cy="${y}" r="4" style="animation-delay:${i * 0.2}s"/>`;
        });
        svg.innerHTML = html;
        document.getElementById('star-title').innerText = data.title;
        document.getElementById('star-desc').innerText = data.desc;
        document.getElementById('star-modal').classList.add('show');
    }

    const bgF = document.getElementById('bg-float');
    ['🌸', '💗', '✨', '🥑', '💕'].forEach(ic => {
        for (let i = 0; i < 3; i++) {
            let el = document.createElement('div');
            el.className = 'f-item';
            el.innerText = ic;
            el.style.left = Math.random() * 95 + 'vw';
            el.style.fontSize = (12 + Math.random() * 10) + 'px';
            el.style.animationDuration = (7 + Math.random() * 7) + 's';
            el.style.animationDelay = (Math.random() * 5) + 's';
            bgF.appendChild(el);
        }
    });

    let lastTrail = 0;
    function spawnTrail(x, y) {
        const now = Date.now();
        if (now - lastTrail < 55) return;
        lastTrail = now;
        const t = document.createElement('div');
        t.className = 'trail-heart';
        t.innerText = ['✨', '💖', '🌸'][Math.floor(Math.random() * 3)];
        t.style.left = x + 'px';
        t.style.top = y + 'px';
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 850);
    }
    document.addEventListener('touchmove', e => spawnTrail(e.touches[0].clientX, e.touches[0].clientY), {passive: true});
    document.addEventListener('mousemove', e => spawnTrail(e.clientX, e.clientY));

    function toggleFlip(e) {
        e.stopPropagation();
        document.getElementById('card-3d').classList.toggle('flipped');
    }

    const startDate = new Date(2026, 9, 18);
    const milestones = [50, 100, 200, 300, 365, 500, 730, 1000];
        const msgs = [
        "Cảm ơn em đã xuất hiện và dịu dàng ôm lấy những góc khuất trong tâm hồn anh.",
        "Giữa thế giới rộng lớn này, tìm được một người thấu hiểu và thương mình thật chẳng dễ dàng.",
        "Cảm ơn vì đã đến và sưởi ấm trái tim anh trong mỗi ngày bình dị.",
        "Mỗi khoảnh khắc ở bên em đều biến những ngày bình thường nhất thành kỷ niệm khó quên."
    ];


    function nextBirthdayDays(month, day) {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        let bday = new Date(now.getFullYear(), month - 1, day);
        if (bday < today) bday.setFullYear(now.getFullYear() + 1);
        return Math.round((bday - today) / 86400000);
    }

    function getAnniversaryText(now, d) {
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        let target = new Date(now.getFullYear(), now.getMonth(), 18);
        if (today > target) {
            target = new Date(now.getFullYear(), now.getMonth() + 1, 18);
        }
        const daysTo18 = Math.round((target - today) / 86400000);
        const monthsCount = (target.getFullYear() - startDate.getFullYear()) * 12 + (target.getMonth() - startDate.getMonth());
        const label = (monthsCount % 12 === 0) ? `${monthsCount / 12} năm` : `${monthsCount} tháng`;

        if (daysTo18 === 0 && monthsCount > 0) {
            return `Chúc mừng kỷ niệm tròn ${label} bên nhau (18/${target.getMonth() + 1})! 💖`;
        }
        const nextM = milestones.find(m => m > d) || (Math.ceil((d + 1) / 100) * 100);
        const daysToM = nextM - d;
        if (daysToM < daysTo18) {
            return `Còn ${daysToM} ngày nữa là tròn ${nextM} ngày bên nhau`;
        }
        return `Còn ${daysTo18} ngày nữa là kỷ niệm ${label} bên nhau (18/${target.getMonth() + 1})`;
    }

    function tick() {
        const now = new Date();
        const diff = now - startDate;
        const d = Math.floor(diff / 86400000);
        document.getElementById('days').innerText = d;
        document.getElementById('clock').innerText = [3600000, 60000, 1000].map((u, i) => String(Math.floor((diff / u) % (i ? 60 : 24))).padStart(2, '0')).join(':');
        document.getElementById('milestone').innerText = getAnniversaryText(now, d);

        const dHuy = nextBirthdayDays(12, 26);
        const dLy = nextBirthdayDays(8, 23);
        const bEl = document.getElementById('bday-info');
        if (dHuy === 0) bEl.innerText = "Hôm nay là sinh nhật Đức Huy!";
        else if (dLy === 0) bEl.innerText = "Hôm nay là sinh nhật Trúc Ly!";
        else if (dHuy <= dLy) bEl.innerText = `Còn ${dHuy} ngày tới sinh nhật Đức Huy`;
        else bEl.innerText = `Còn ${dLy} ngày tới sinh nhật Trúc Ly`;
    }
    setInterval(tick, 1000); tick();

    let mI = 0, cI = 0; const tw = document.getElementById('tw-text');
    (function type() {
        if (cI < msgs[mI].length) { tw.innerHTML += msgs[mI][cI++]; setTimeout(type, 100); }
        else setTimeout(function erase() {
            if (cI > 0) { tw.innerHTML = msgs[mI].slice(0, --cI); setTimeout(erase, 50); }
            else { mI = (mI + 1) % msgs.length; setTimeout(type, 500); }
        }, 4000);
    })();

    function boom(e) {
        const icons = ['❤️', '💖', '🥑', '✨', '🌸'];
        const cx = e?.clientX || window.innerWidth / 2;
        const cy = e?.clientY || window.innerHeight / 2;
        for (let i = 0; i < 12; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.innerHTML = icons[Math.floor(Math.random() * 5)];
            p.style.left = cx + 'px'; p.style.top = cy + 'px';
            p.style.setProperty('--tx', (Math.random() - 0.5) * 240 + 'px');
            p.style.setProperty('--ty', (Math.random() - 0.5) * 240 + 'px');
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 800);
        }
    }

    function launchFireworks() {
        const colors = ['#ff4d6d', '#ffe066', '#ff85a2', '#ffffff', '#70e000'];
        for (let b = 0; b < 5; b++) {
            setTimeout(() => {
                const cx = (20 + Math.random() * 60) * window.innerWidth / 100;
                const cy = (15 + Math.random() * 45) * window.innerHeight / 100;
                const col = colors[b % colors.length];
                for (let i = 0; i < 20; i++) {
                    const dot = document.createElement('div');
                    dot.className = 'fw-dot';
                    dot.style.left = cx + 'px';
                    dot.style.top = cy + 'px';
                    dot.style.background = col;
                    const angle = (Math.PI * 2 * i) / 20;
                    const dist = 55 + Math.random() * 65;
                    dot.style.setProperty('--fx', Math.cos(angle) * dist + 'px');
                    dot.style.setProperty('--fy', Math.sin(angle) * dist + 'px');
                    document.body.appendChild(dot);
                    setTimeout(() => dot.remove(), 1100);
                }
            }, b * 450);
        }
    }

    const playlist = [
        { id: "FN7ALfpGxiI", title: "Nơi Này Có Anh", artist: "Sơn Tùng M-TP" },
        { id: "boKJ5XDs_mY", title: "Lưu Niên", artist: "Jack 97" },
        { id: "iJKV5miglAg", title: "Vô Cùng", artist: "Minh Vương M4U & Thùy Chi" }
    ];
    let trackIdx = 0;

    function renderPlaylist() {
        document.getElementById('cap-song-name').innerText = playlist[trackIdx].title;
        const box = document.getElementById('pl-items');
        box.innerHTML = playlist.map((t, i) => `
            <div class="pl-item ${i === trackIdx ? 'active' : ''}" onclick="selectTrack(${i})">
                <div>
                    <div class="pl-name">${t.title}</div>
                    <div class="pl-artist">${t.artist}</div>
                </div>
                <span>${i === trackIdx ? '🎵' : '▶️'}</span>
            </div>
        `).join('');
    }
    renderPlaylist();

    function openPlaylist() {
        renderPlaylist();
        document.getElementById('pl-modal').classList.add('show');
    }

    function selectTrack(i) {
        trackIdx = i;
        renderPlaylist();
        if (player && typeof player.loadVideoById === 'function') {
            player.loadVideoById(playlist[trackIdx].id);
        }
    }

    function nextTrack(step) {
        selectTrack((trackIdx + step + playlist.length) % playlist.length);
    }

    const s = document.createElement('script'); s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
    let player, playing = false;
    const mCap = document.getElementById('music-capsule');
    const mBtn = document.getElementById('music-btn');

    function onYouTubeIframeAPIReady() {
        player = new YT.Player('yt-player', {
            height: '1', width: '1', videoId: playlist[0].id,
            playerVars: { autoplay: 0, loop: 1, playlist: playlist[0].id, controls: 0, playsinline: 1 },
            events: {
                onStateChange: e => {
                    playing = e.data === 1;
                    mCap.classList.toggle('playing', playing);
                    mBtn.classList.toggle('spin', playing);
                    mIconEl.src = toUri(playing ? musicOnSvg : musicOffSvg);
                    if (e.data === 0) nextTrack(1);
                }
            }
        });
    }

    function startJourney() {
        document.getElementById('welcome').classList.add('hide');
        if (player?.playVideo) player.playVideo();
        const now = new Date();
        const d = now.getDate(), m = now.getMonth() + 1;
        if (d === 18 || (d === 26 && m === 12) || (d === 23 && m === 8)) {
            launchFireworks();
        }
    }
    function toggleMusic(e) { e.stopPropagation(); if (player?.playVideo) playing ? player.pauseVideo() : player.playVideo(); }
    //]]>

(() => {
  const $ = (id) => document.getElementById(id);
  const toast = (message) => {
    const el = $("toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2400);
  };
  const safeNumber = (value) => {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied to clipboard.");
    } catch {
      const area = document.createElement("textarea");
      area.value = text; document.body.appendChild(area); area.select();
      document.execCommand("copy"); area.remove(); toast("Copied to clipboard.");
    }
  };

  // Navigation and tool switching
  const titles = {
    resizer: ["Video Resizer", "Choose a platform format and calculate matching video dimensions."],
    clips: ["Clip Calculator", "Estimate how many clips you can make from a longer recording."],
    planner: ["Content Planner", "Organize upcoming posts and keep your ideas in one place."],
    thumbnail: ["Thumbnail Checker", "Check an image's dimensions, aspect ratio and file size."],
    engagement: ["Engagement Calculator", "Calculate engagement rate from views or followers."]
  };
  function openTool(tool) {
    if (!titles[tool]) return;
    $("workspace").classList.add("open");
    $("workspaceTitle").textContent = titles[tool][0];
    $("workspaceDescription").textContent = titles[tool][1];
    document.querySelectorAll(".tool-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tool));
    document.querySelectorAll(".tool-view").forEach(v => v.classList.toggle("active", v.id === `view-${tool}`));
    $("workspace").scrollIntoView({behavior:"smooth", block:"start"});
  }
  document.querySelectorAll("[data-tool]").forEach(card => card.addEventListener("click", () => openTool(card.dataset.tool)));
  document.querySelectorAll(".tool-tab").forEach(tab => tab.addEventListener("click", () => openTool(tab.dataset.tab)));
  $("closeTool").addEventListener("click", () => $("workspace").classList.remove("open"));
  $("mobileMenu").addEventListener("click", () => {
    const nav = document.querySelector(".main-nav");
    const open = nav.classList.toggle("mobile-open");
    $("mobileMenu").setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("mobile-open");
    $("mobileMenu").setAttribute("aria-expanded","false");
  }));
  $("toolSearch").addEventListener("input", e => {
    const query = e.target.value.toLowerCase().trim(); let shown = 0;
    document.querySelectorAll(".tool-card").forEach(card => {
      const match = card.textContent.toLowerCase().includes(query);
      card.hidden = !match; if (match) shown++;
    });
    $("noResults").hidden = shown !== 0;
  });

  // Video dimension calculator
  const presets = {"9:16":[9,16],"16:9":[16,9],"1:1":[1,1],"4:5":[4,5],"4:3":[4,3]};
  function getRatio() {
    const key = $("ratioPreset").value;
    if (key !== "custom") return presets[key];
    const match = $("customRatio").value.trim().match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);
    if (!match || Number(match[1]) <= 0 || Number(match[2]) <= 0) return null;
    return [Number(match[1]), Number(match[2])];
  }
  function updateVideo() {
    const ratio = getRatio(), width = Math.max(1, safeNumber($("videoWidth").value));
    if (!ratio) { $("videoResult").textContent = "Enter a valid ratio"; $("videoRatioLabel").textContent = "Example: 3:2"; return; }
    const height = Math.round(width * ratio[1] / ratio[0]);
    $("videoResult").innerHTML = `${Math.round(width)} × ${height} <small>px</small>`;
    $("videoRatioLabel").textContent = `Aspect ratio ${ratio[0]}:${ratio[1]}`;
  }
  $("ratioPreset").addEventListener("change", () => {
    $("customRatioWrap").classList.toggle("hidden", $("ratioPreset").value !== "custom"); updateVideo();
  });
  ["videoWidth","customRatio"].forEach(id => $(id).addEventListener("input", updateVideo));
  $("copyVideoResult").addEventListener("click", () => copyText($("videoResult").textContent.replace(/\s+/g," ").trim()));

  // Clip calculator
  function updateClips() {
    const total = safeNumber($("sourceMinutes").value) * 60 + safeNumber($("sourceSeconds").value);
    const length = Math.max(1, safeNumber($("clipLength").value));
    const percent = Math.min(100, Math.max(0, safeNumber($("usablePercent").value)));
    const usable = total * percent / 100;
    const count = Math.floor(usable / length);
    const remainder = Math.floor(usable - count * length);
    $("clipCount").textContent = count.toLocaleString();
    const mins = Math.floor(usable / 60), secs = Math.round(usable % 60);
    $("usableTime").textContent = mins ? `${mins}m ${secs}s` : `${secs}s`;
    $("clipRemainder").textContent = `${remainder} sec`;
  }
  ["sourceMinutes","sourceSeconds","clipLength","usablePercent"].forEach(id => $(id).addEventListener("input", updateClips));

  // Content planner (local browser storage only)
  const STORAGE_KEY = "creatorkit-posts-v1";
  let posts = [];
  try { posts = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); if (!Array.isArray(posts)) posts = []; } catch { posts = []; }
  const savePosts = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); } catch { toast("Could not save in this browser."); } };
  function renderPosts() {
    const list = $("plannerList"); list.innerHTML = "";
    if (!posts.length) { list.innerHTML = '<div class="empty-state">No posts yet. Add your first idea above.</div>'; return; }
    posts.sort((a,b) => (a.date || "9999").localeCompare(b.date || "9999"));
    posts.forEach(post => {
      const item = document.createElement("div"); item.className = `planner-item${post.done ? " done" : ""}`;
      const check = document.createElement("input"); check.type = "checkbox"; check.checked = !!post.done; check.setAttribute("aria-label","Mark post complete");
      check.addEventListener("change", () => { post.done = check.checked; savePosts(); renderPosts(); });
      const info = document.createElement("div"); info.className = "post-info";
      const title = document.createElement("b"); title.textContent = post.title;
      const meta = document.createElement("small"); meta.textContent = `${post.platform}${post.date ? " · " + post.date : ""}`;
      info.append(title,meta);
      const del = document.createElement("button"); del.className = "delete-post"; del.type = "button"; del.textContent = "×"; del.setAttribute("aria-label","Delete post");
      del.addEventListener("click", () => { posts = posts.filter(p => p.id !== post.id); savePosts(); renderPosts(); });
      item.append(check,info,del); list.append(item);
    });
  }
  $("plannerForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = $("postTitle").value.trim(); if (!title) return;
    posts.push({id: Date.now() + Math.random(), title, platform: $("postPlatform").value, date: $("postDate").value, done:false});
    savePosts(); renderPosts(); $("postTitle").value = ""; toast("Added to your planner.");
  });
  $("clearPlanner").addEventListener("click", () => {
    if (!posts.length) return;
    if (confirm("Clear all items from your content planner?")) { posts = []; savePosts(); renderPosts(); }
  });

  // Thumbnail checker - image is read locally and not uploaded.
  let currentPreviewUrl = null;
  $("thumbnailFile").addEventListener("change", e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    if (!file.type.startsWith("image/")) { toast("Please choose an image file."); return; }
    if (currentPreviewUrl) URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      const ratioText = `${(Math.round(ratio * 100) / 100).toFixed(2)}:1`;
      const size = file.size < 1024 * 1024 ? `${(file.size/1024).toFixed(1)} KB` : `${(file.size/1024/1024).toFixed(2)} MB`;
      const youtube = img.width === 1280 && img.height === 720;
      $("thumbnailResult").classList.remove("hidden");
      $("thumbnailResult").innerHTML = "";
      const preview = document.createElement("img"); preview.src = currentPreviewUrl; preview.alt = "Selected thumbnail preview";
      const details = document.createElement("div");
      const heading = document.createElement("h4"); heading.textContent = file.name;
      const p1 = document.createElement("p"); p1.textContent = `Dimensions: ${img.width.toLocaleString()} × ${img.height.toLocaleString()} px`;
      const p2 = document.createElement("p"); p2.textContent = `Aspect ratio: ${ratioText}`;
      const p3 = document.createElement("p"); p3.textContent = `File size: ${size}`;
      const pill = document.createElement("span"); pill.className = "status-pill"; pill.textContent = youtube ? "Matches 1280 × 720" : "Image checked successfully";
      details.append(heading,p1,p2,p3,pill); $("thumbnailResult").append(preview,details);
    };
    img.onerror = () => toast("That image could not be read. Try another file.");
    img.src = currentPreviewUrl;
  });

  // Engagement calculator
  function updateEngagement() {
    const method = $("engagementMethod").value;
    const audience = safeNumber($("audienceSize").value);
    const interactions = ["likes","comments","shares","saves"].reduce((sum,id) => sum + safeNumber($(id).value),0);
    $("audienceLabel").firstChild.textContent = method === "views" ? "Views" : "Followers";
    if (!audience) {
      $("engagementResult").textContent = "—";
      $("engagementBreakdown").textContent = "Enter a value greater than zero.";
      return;
    }
    const rate = interactions / audience * 100;
    $("engagementResult").textContent = `${rate.toFixed(2)}%`;
    $("engagementBreakdown").textContent = `${interactions.toLocaleString()} total interactions ÷ ${audience.toLocaleString()} ${method}`;
  }
  ["engagementMethod","audienceSize","likes","comments","shares","saves"].forEach(id => $(id).addEventListener("input", updateEngagement));
  $("copyEngagement").addEventListener("click", () => copyText(`${$("engagementResult").textContent} engagement rate`));

  $("year").textContent = new Date().getFullYear();
  $("postDate").value = new Date().toISOString().slice(0,10);
  updateVideo(); updateClips(); updateEngagement(); renderPosts();
})();
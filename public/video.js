async function api(path, options) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 401) {
    window.location.href = "/login";
    throw new Error("unauthorized");
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `request failed: ${res.status}`);
  }
  return res.json();
}

function escapeHtml(str) {
  return (str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function field(label, valueHtml) {
  return `
    <div class="detail-field">
      <div class="detail-label">${label}</div>
      <div class="detail-value">${valueHtml}</div>
    </div>
  `;
}

function socialLinksHtml(video) {
  const links = [
    ["YouTube", video.youtube_link],
    ["Instagram", video.instagram_link],
    ["Facebook", video.facebook_link],
    ["TikTok", video.tiktok_link],
  ];
  const rows = links.map(([label, url]) =>
    url
      ? `<div><a href="${escapeHtml(url)}" target="_blank" rel="noopener">${label} post ↗</a></div>`
      : `<div class="detail-muted">${label}: not live yet</div>`
  );
  return rows.join("");
}

function metricoolInfoHtml(video) {
  if (!video.metricool_added_at) {
    return `<span class="detail-muted">Not added to Metricool yet</span>`;
  }
  let parsed = {};
  try {
    parsed = video.metricool_post_ids ? JSON.parse(video.metricool_post_ids) : {};
  } catch (e) {
    parsed = {};
  }
  const plannerLink = parsed.plannerUrl
    ? `<div><a href="${escapeHtml(parsed.plannerUrl)}" target="_blank" rel="noopener">Open in Metricool calendar ↗</a></div>`
    : "";
  return `
    <div>Added: ${escapeHtml(video.metricool_added_at)}</div>
    ${plannerLink}
  `;
}

async function loadVideo() {
  const id = window.location.pathname.split("/").pop();
  const detail = document.getElementById("detail");

  let video;
  try {
    video = await api(`/api/videos/${id}`);
  } catch (err) {
    detail.innerHTML = `<div class="empty">Couldn't load video: ${escapeHtml(err.message)}</div>`;
    return;
  }

  document.getElementById("pageTitle").textContent = video.title;
  document.title = `solid-que — ${video.title}`;

  detail.innerHTML = `
    <div class="detail-grid">
      <div class="detail-media">
        <video id="player" src="${video.video_url}"${video.thumbnail_url ? ` poster="${video.thumbnail_url}"` : ""} controls preload="metadata"></video>
        <div class="cover-picker">
          <div class="detail-label">Pick cover frame</div>
          <input type="range" id="coverSlider" min="0" max="0" step="0.05" value="0" disabled />
          <div class="cover-picker-row">
            <span id="coverTime" class="detail-muted">0.0s</span>
            <button id="setCoverBtn">🖼 Set as cover</button>
          </div>
          <img id="coverPreview" class="cover-preview" src="${video.thumbnail_url || ""}" ${video.thumbnail_url ? "" : "hidden"} />
        </div>
        <div class="detail-actions">
          <button id="openFolderBtn">📁 Open folder</button>
        </div>
      </div>
      <div class="detail-info">
        ${field("Status", `<span class="status-badge">${escapeHtml(video.display_status)}</span>`)}
        ${video.status === "queued" && video.scheduled_time ? field(!video.metricool_added_at && new Date(video.scheduled_time) < new Date() ? "⚠ Missed slot — never sent to Metricool" : new Date(video.scheduled_time) < new Date() ? "Posted on" : video.metricool_added_at ? "Posts on (in Metricool)" : "Posts on", `<span class="post-time">${escapeHtml(formatPostTime(video.scheduled_time))}</span>`) : ""}
        ${field("ID", `#${video.id}`)}
        ${field("Title", escapeHtml(video.title))}
        ${field("Description", escapeHtml(video.description).replace(/\n/g, "<br>"))}
        ${field("IG collaborators", video.ig_collaborators ? video.ig_collaborators.split(",").map((u) => `<a href="https://www.instagram.com/${encodeURIComponent(u.trim())}/" target="_blank" rel="noopener">@${escapeHtml(u.trim())}</a>`).join(", ") : "—")}
        ${field("Source project", escapeHtml(video.source_project) || "—")}
        ${field("Metricool", metricoolInfoHtml(video))}
        ${field("Live post links", socialLinksHtml(video))}
        ${field("File path", `<span class="detail-path">${escapeHtml(video.video_path)}</span>`)}
      </div>
    </div>
  `;

  document.getElementById("openFolderBtn").addEventListener("click", async () => {
    try {
      await api(`/api/videos/${video.id}/open-folder`, { method: "POST" });
    } catch (err) {
      showToast(`Couldn't open folder: ${err.message}`, "error");
    }
  });

  const player = document.getElementById("player");
  const slider = document.getElementById("coverSlider");
  const timeLabel = document.getElementById("coverTime");
  const setCoverBtn = document.getElementById("setCoverBtn");
  const preview = document.getElementById("coverPreview");

  player.addEventListener("loadedmetadata", () => {
    slider.max = String(player.duration);
    slider.disabled = false;
  });
  slider.addEventListener("input", () => {
    player.currentTime = Number(slider.value);
    timeLabel.textContent = `${Number(slider.value).toFixed(1)}s`;
  });
  player.addEventListener("timeupdate", () => {
    slider.value = String(player.currentTime);
    timeLabel.textContent = `${player.currentTime.toFixed(1)}s`;
  });

  setCoverBtn.addEventListener("click", async () => {
    setCoverBtn.disabled = true;
    setCoverBtn.textContent = "Capturing…";
    try {
      const result = await api(`/api/videos/${video.id}/thumbnail-frame`, {
        method: "POST",
        body: JSON.stringify({ time: player.currentTime }),
      });
      preview.src = `${result.thumbnail_url}?t=${Date.now()}`;
      preview.hidden = false;
      showToast("Cover frame set.", "success");
    } catch (err) {
      showToast(`Couldn't set cover: ${err.message}`, "error");
    } finally {
      setCoverBtn.disabled = false;
      setCoverBtn.textContent = "🖼 Set as cover";
    }
  });
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await api("/api/logout", { method: "POST" });
  window.location.href = "/login";
});

loadVideo();

// Posting slots are Miami time (Metricool brand timezone America/New_York).
function formatPostTime(iso) {
  const d = new Date(iso);
  const when = d.toLocaleString("en-US", {
    timeZone: "America/New_York", weekday: "short", month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short",
  });
  const days = Math.round((d - Date.now()) / 86400000);
  const rel = days > 1 ? `in ${days} days` : days === 1 ? "tomorrow" : days === 0 ? "today" : `${-days} days ago`;
  return `${when} (${rel})`;
}

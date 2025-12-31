let currentVideo = null;

const currentUser = sessionStorage.getItem("currentUser");
if (!currentUser) window.location.href = "login.html";

document.getElementById("welcomeText").textContent = "Welcome, " + currentUser + "!";

document.getElementById("logoutBtn").onclick = () => {
  sessionStorage.removeItem("currentUser");
  window.location.href = "login.html";
};

document.getElementById("toPlaylistsBtn").onclick = () => {
  window.location.href = "playlists.html";
};

document.getElementById("searchBtn").onclick = searchYouTube;
document.getElementById("confirmAddBtn").onclick = confirmAdd;

async function searchYouTube() {
  const q = document.getElementById("searchInput").value.trim();
  if (!q) return;

  const API_KEY = "AIzaSyCFgYgc53YGkbmiLGF7j3OcIs-LDQiPUQQ";
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(q)}&key=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  const results = document.getElementById("results");
  results.innerHTML = "";

  data.items.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.style.marginTop = "10px";

    div.innerHTML = `
      <h4>${item.snippet.title}</h4>
      <img src="${item.snippet.thumbnails.medium.url}" style="width:100%;border-radius:10px;">
      <p class="small-muted">${item.snippet.channelTitle}</p>
      <button>Add to Playlist</button>
    `;

    div.querySelector("button").onclick = () => openAddModal(item);
    results.appendChild(div);
  });
}

function openAddModal(item) {
  currentVideo = item;
  document.getElementById("addModal").style.display = "flex";

  const select = document.getElementById("playlistSelect");
  select.innerHTML = "<option value=''>Select playlist</option>";

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === currentUser);
  if (!user.playlists) user.playlists = [];

  user.playlists.forEach((p, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = p.name;
    select.appendChild(opt);
  });
}

function closeAddModal() {
  document.getElementById("addModal").style.display = "none";
  document.getElementById("newPlaylistInput").value = "";
  document.getElementById("playlistSelect").value = "";
}

function confirmAdd() {
  const selectIndex = document.getElementById("playlistSelect").value;
  const newName = document.getElementById("newPlaylistInput").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === currentUser);
  if (!user.playlists) user.playlists = [];

  let playlist;
  if (newName) {
    playlist = { name: newName, videos: [] };
    user.playlists.push(playlist);
  } else if (selectIndex !== "") {
    playlist = user.playlists[selectIndex];
  } else {
    return alert("Choose or create a playlist");
  }

  playlist.videos.push({
    id: currentVideo.id.videoId,
    title: currentVideo.snippet.title,
    channel: currentVideo.snippet.channelTitle,
    thumbnail: currentVideo.snippet.thumbnails.medium.url
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("Added!");
  closeAddModal();
}

const currentUser = sessionStorage.getItem("currentUser");
if (!currentUser) window.location.href = "login.html";

document.getElementById("playlistUser").textContent = "Playlists for " + currentUser;
document.getElementById("backBtn").onclick = () => window.location.href = "search.html";
document.getElementById("createPlaylistBtn").onclick = createPlaylist;

function createPlaylist() {
  const name = document.getElementById("newPlaylistName").value.trim();
  if (!name) return;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === currentUser);
  if (!user.playlists) user.playlists = [];

  user.playlists.push({ name, videos: [] });
  localStorage.setItem("users", JSON.stringify(users));
  document.getElementById("newPlaylistName").value = "";
  renderPlaylists();
}

function deletePlaylist(i) {
  if (!confirm("Delete playlist?")) return;
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === currentUser);
  user.playlists.splice(i, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderPlaylists();
}

function removeVideo(pi, vi) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === currentUser);
  user.playlists[pi].videos.splice(vi, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderPlaylists();
}

function openModal(id) {
  const origin = location.origin || "file://";
  document.getElementById("videoFrame").src =
    `https://www.youtube.com/embed/${id}?autoplay=1&origin=${origin}`;
  document.getElementById("videoModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("videoFrame").src = "";
  document.getElementById("videoModal").style.display = "none";
}

function renderPlaylists() {
  const list = document.getElementById("playlistsList");
  list.innerHTML = "";

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.username === currentUser);

  if (!user.playlists || user.playlists.length === 0) {
    list.innerHTML = "<p class='small-muted'>No playlists</p>";
    return;
  }

  user.playlists.forEach((pl, pi) => {
    const div = document.createElement("div");
    div.className = "card";
    div.style.marginTop = "10px";

    const vids = pl.videos.map((v, vi) => `
      <div style="display:flex;align-items:center;gap:10px;margin-top:10px;">
        <img src="${v.thumbnail}" style="width:100px;border-radius:8px;cursor:pointer;"
             onclick="openModal('${v.id}')">
        <span style="flex:1;">${v.title}</span>
        <button onclick="removeVideo(${pi},${vi})" style="width:auto;background:#ff5c5c;color:white;padding:4px 8px;border-radius:6px;font-size:12px;">Remove</button>
      </div>
    `).join("");

    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;">
        <h4>${pl.name}</h4>
        <button onclick="deletePlaylist(${pi})" style="width:auto;background:#ff5c5c;color:white;padding:5px 10px;border-radius:6px;font-size:12px;">Delete</button>
      </div>
      ${vids}
    `;
    list.appendChild(div);
  });
}

renderPlaylists();

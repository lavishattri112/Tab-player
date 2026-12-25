
const videoURL = document.getElementById("videoURL");
const generate = document.getElementById("generate");
const clear = document.getElementById("clear");
const videoGrid = document.getElementById("videoGrid");
const count = document.getElementById("count");
const status = document.getElementById("status");

const TOTAL_PLAYERS = 50;

function getVideoID(url) {
  try {
    const parsed = new URL(url);
    let id = "";

    if (parsed.hostname === "youtu.be") {
      id = parsed.pathname.slice(1).split("/")[0];
    } else {
      id = parsed.searchParams.get("v") || "";

      if (!id) {
        const parts = parsed.pathname.split("/");
        const index = parts.findIndex(p =>
          ["shorts", "embed", "live"].includes(p)
        );
        if (index !== -1) id = parts[index + 1];
      }
    }

    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function createPlayer(id, number) {
  const card = document.createElement("div");
  card.className = "video-card";

  const heading = document.createElement("h3");
  heading.textContent = `Player ${number}`;

  const box = document.createElement("div");
  box.className = "video-box";

  const button = document.createElement("button");
  button.className = "play-button";
  button.textContent = "▶ PLAY VIDEO";

  button.onclick = () => {
    if (box.querySelector("iframe")) return;

    const iframe = document.createElement("iframe");

    iframe.src =
      `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&enablejsapi=1`;

    iframe.title = `Player ${number}`;
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;

    box.replaceChildren(iframe);
    button.textContent = "VIDEO LOADED";
  };

  box.appendChild(button);
  card.append(heading, box);

  return card;
}

generate.onclick = () => {
  const id = getVideoID(videoURL.value.trim());

  if (!id) {
    status.textContent = "Invalid YouTube URL!";
    return;
  }

  videoGrid.replaceChildren();

  const fragment = document.createDocumentFragment();

  for (let i = 1; i <= TOTAL_PLAYERS; i++) {
    fragment.appendChild(createPlayer(id, i));
  }

  videoGrid.appendChild(fragment);

  count.textContent = "Players: 50/50";
  status.textContent = "Players created!";
};

clear.onclick = () => {
  videoGrid.replaceChildren();
  count.textContent = "Players: 0/50";
  status.textContent = "Cleared!";
};

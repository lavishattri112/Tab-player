
const videoURL = document.getElementById("videoURL");
const generate = document.getElementById("generate");
const clear = document.getElementById("clear");
const videoGrid = document.getElementById("videoGrid");
const count = document.getElementById("count");
const status = document.getElementById("status");

const TOTAL_PLAYERS = 50;

function getVideoID(url) {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, "");

    let id = "";

    if (host === "youtu.be") {
      id = parsed.pathname.split("/")[1] || "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        id = parsed.searchParams.get("v") || "";
      } else {
        const parts = parsed.pathname.split("/");
        const index = parts.findIndex(part =>
          ["shorts", "embed", "live"].includes(part)
        );

        if (index !== -1) {
          id = parts[index + 1] || "";
        }
      }
    }

    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;

  } catch (error) {
    return null;
  }
}

function createPlayer(id, number) {
  const card = document.createElement("div");
  card.className = "video-card";

  const heading = document.createElement("h3");
  heading.textContent = "Player " + number;

  const box = document.createElement("div");
  box.className = "video-box";

  const button = document.createElement("button");
  button.className = "play-button";
  button.textContent = "▶ PLAY VIDEO";

  button.addEventListener("click", () => {
    if (box.querySelector("iframe")) return;

    const iframe = document.createElement("iframe");

    iframe.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(id) +
      "?playsinline=1&autoplay=1";

    iframe.title = "YouTube Player " + number;

    iframe.allow =
      "autoplay; encrypted-media; picture-in-picture; fullscreen";

    iframe.allowFullscreen = true;

    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    iframe.loading = "lazy";

    box.replaceChildren(iframe);
    button.textContent = "VIDEO LOADED";
  });

  box.appendChild(button);
  card.append(heading, box);

  return card;
}

generate.addEventListener("click", () => {
  const id = getVideoID(videoURL.value);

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
  status.textContent = "50 players generated!";
});

clear.addEventListener("click", () => {
  videoGrid.replaceChildren();

  count.textContent = "Players: 0/50";
  status.textContent = "All players cleared!";
});

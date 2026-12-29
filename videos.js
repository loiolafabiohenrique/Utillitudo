(() => {
  const feed = document.querySelector(".video-feed");
  const cards = [...feed.querySelectorAll(".video-card")];

  for (let index = cards.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]];
  }
  cards.forEach(card => feed.appendChild(card));

  const visibility = new Map(cards.map(card => [card, 0]));
  const loadedFrames = new WeakSet();
  let activeCard = null;

  function postYouTubeCommand(frame, command) {
    frame.contentWindow.postMessage(JSON.stringify({
      event: "command",
      func: command,
      args: []
    }), "https://www.youtube.com");
  }

  function postTikTokCommand(frame, type) {
    frame.contentWindow.postMessage({
      type,
      "x-tiktok-player": true
    }, "https://www.tiktok.com");
  }

  function controlCard(card, action) {
    const frame = card.querySelector("iframe");
    if (!frame || !loadedFrames.has(frame) || frame.src === "about:blank") return;

    if (frame.dataset.player === "youtube") {
      if (action === "play") postYouTubeCommand(frame, "mute");
      postYouTubeCommand(frame, action === "play" ? "playVideo" : "pauseVideo");
    } else if (frame.dataset.player === "tiktok") {
      if (action === "play") postTikTokCommand(frame, "mute");
      postTikTokCommand(frame, action);
    }
  }

  function chooseActiveCard() {
    const nextCard = [...visibility.entries()]
      .filter(([, ratio]) => ratio >= 0.65)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    cards.forEach(card => {
      if (card !== nextCard && card !== activeCard) controlCard(card, "pause");
    });

    if (nextCard === activeCard) return;
    if (activeCard) controlCard(activeCard, "pause");
    activeCard = nextCard;
    if (activeCard) controlCard(activeCard, "play");
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => visibility.set(entry.target, entry.intersectionRatio));
    chooseActiveCard();
  }, {
    root: feed,
    threshold: [0, 0.65, 1]
  });

  cards.forEach(card => observer.observe(card));

  document.querySelectorAll('iframe[data-player="youtube"], iframe[data-player="tiktok"]').forEach(frame => {
    frame.addEventListener("load", () => {
      loadedFrames.add(frame);
      const card = frame.closest(".video-card");
      controlCard(card, card === activeCard ? "play" : "pause");
    });
  });

  window.addEventListener("message", event => {
    if (event.origin !== "https://www.tiktok.com" || event.data?.type !== "onPlayerReady") return;

    const frame = [...document.querySelectorAll('iframe[data-player="tiktok"]')]
      .find(candidate => candidate.contentWindow === event.source);
    const card = frame?.closest(".video-card");
    if (frame) loadedFrames.add(frame);
    if (card) controlCard(card, card === activeCard ? "play" : "pause");
  });

  document.addEventListener("visibilitychange", () => {
    if (!activeCard) return;
    controlCard(activeCard, document.hidden ? "pause" : "play");
  });
})();

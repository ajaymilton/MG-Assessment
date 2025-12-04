
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const DUMMY_USER_EMAIL = "test@example.com";
const DUMMY_USER_NAME = "Test User";
const DUMMY_SESSION_ID = "demo-session-123";

export const sendChatToApi = async ({ prompt, file }) => {
  const formData = new FormData();

  formData.append("user_email", DUMMY_USER_EMAIL);
  formData.append("user_name", DUMMY_USER_NAME);
  formData.append("user_message", prompt);
  formData.append("session_id", DUMMY_SESSION_ID);
  formData.append("message_id", crypto.randomUUID());

  if (file) {
    const byteCharacters = atob(file.base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], {
      type: file.type || "application/octet-stream",
    });
    const fileToSend = new File([blob], file.name, {
      type: file.type || "application/octet-stream",
    });

    formData.append("attachments", fileToSend);
  }

  const res = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  const data = await res.json();
  console.log("CHAT API RAW RESPONSE:", data);

  const text =
    typeof data === "string"
      ? data
      : data.aiText ||
        data.response ||
        data.reply ||
        data.message ||
        "No text from backend.";

  return {
    aiText: text,
    summary: "",
    sentiment: "",
    keywords: [],
    chartData: [],
    timestamp: new Date().toISOString(),
    fileName: file?.name || null,
  };
};
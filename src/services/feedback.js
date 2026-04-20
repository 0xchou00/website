import { getRuntimeConfig } from "./runtime";

export async function sendFeedback(payload) {
  const { feedbackEndpoint } = getRuntimeConfig();
  const requestBody = {
    ...payload,
    _subject: "0xchou00 website feedback",
  };

  if (!feedbackEndpoint) {
    return {
      ok: false,
      code: "endpoint_missing",
    };
  }

  try {
    const response = await fetch(feedbackEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      return {
        ok: false,
        code: "request_failed",
      };
    }

    return {
      ok: true,
    };
  } catch {
    return {
      ok: false,
      code: "request_failed",
    };
  }
}

export function getRuntimeConfig() {
  const apiUrl = import.meta.env.VITE_API_URL?.trim() || "";
  const feedbackEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || "";

  return {
    apiUrl,
    feedbackEndpoint,
  };
}

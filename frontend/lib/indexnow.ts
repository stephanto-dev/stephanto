import indexNowConfig from "./indexnow-key.json";

export const indexNowKey = indexNowConfig.key;

export async function submitToIndexNow(urls: string[]): Promise<number> {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "www.stephanto.com.br",
      key: indexNowKey,
      keyLocation: `https://www.stephanto.com.br/${indexNowKey}.txt`,
      urlList: urls,
    }),
  });
  return response.status;
}

export default async function handler(req, res) {
  const targetUrl = req.query.url;
  if (!targetUrl) {
    return res.status(400).send("URLを指定してください");
  }
  try {
    const response = await fetch(targetUrl);
    const body = await response.text();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(body);
  } catch (err) {
    res.status(500).send("取得エラー: " + err.message);
  }
}
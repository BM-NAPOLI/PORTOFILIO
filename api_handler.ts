import { parse } from "url";

export default function handler(req, res) {
  const { pathname } = parse(req.url);

  if (pathname === "/api/health") {
    return res.status(200).json({ status: "ok" });
  }

  res.status(404).json({ error: "Not found" });
}

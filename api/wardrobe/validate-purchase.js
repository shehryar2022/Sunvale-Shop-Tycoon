import { validateWardrobePurchasePayload } from "../../lib/gameValidation.js";

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ valid: false, error: "Method not allowed." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ valid: false, error: "Malformed JSON payload." });
    }
  }

  const result = validateWardrobePurchasePayload(body);
  return res.status(result.status).json(result.payload);
}

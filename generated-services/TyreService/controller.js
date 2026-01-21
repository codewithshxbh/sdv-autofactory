import { updateData, getStatus } from "./service.js";

export function postUpdate(req, res) {
  updateData(req.body);
  res.json({ status: "ok", service: "TyreService" });
}

export function getCurrentStatus(req, res) {
  res.json({
    service: "TyreService",
    data: getStatus(),
  });
}

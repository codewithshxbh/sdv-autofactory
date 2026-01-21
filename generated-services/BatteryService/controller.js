import { updateData, getStatus } from "./service.js";

export function postUpdate(req, res) {
  updateData(req.body);
  res.json({ status: "ok", service: "BatteryService" });
}

export function getCurrentStatus(req, res) {
  res.json({
    service: "BatteryService",
    data: getStatus(),
  });
}

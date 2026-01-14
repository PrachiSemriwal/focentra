import { Response } from "express";

export function SuccessResponse(res: Response, data: any) {
  return res.json({ success: true, data });
}

export function FailureResponse(res: Response, err: any) {
  return res.json({ success: false, message: err.toString() });
}

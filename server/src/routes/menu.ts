import { Router } from "express";
import { MENU } from "../data/menu.js";

export const menuRouter = Router();

menuRouter.get("/", (_req, res) => {
  res.json({ items: MENU });
});

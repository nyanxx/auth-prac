import { Router } from "express";
import {
    createItem,
    deleteItems,
    getItems,
    getItemByID,
    updateItemByID,
} from "../controllers/items.controllers";

const itemRouter: Router = Router();

itemRouter.get("/", getItems);
itemRouter.get("/:id", getItemByID);
itemRouter.post("/", createItem);
itemRouter.put("/:id", updateItemByID);
itemRouter.delete("/:id", deleteItems);

export default itemRouter;

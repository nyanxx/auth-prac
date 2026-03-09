import { Request, Response, NextFunction } from "express";
import { type Item } from "../models/items.models";
import {
    addItem as addItemService,
    getItems as getItemsService,
    getItemByID as getItemByIDService,
    updateItemByID as updateItemByIDService,
    deleteItemById as deleteItemByIdService
} from "../services/items.services";

export const createItem = (
    request: Request<{}, {}, { name: string }>,
    response: Response,
    next: NextFunction,
) => {
    try {
        const { name } = request.body
        const newItem: Item = { id: Date.now(), name }
        const { status } = addItemService(newItem)
        if (status) {
            response.status(200).json({ message: `"${name}" added succesfully!` })
        } else {
            throw new Error
        }

    } catch (error) {
        next(error);
    }
};

export const getItems = (
    request: Request,
    response: Response,
    next: NextFunction,
) => {
    try {
        const items = getItemsService()
        response.status(200).json(items)
    } catch (error) {
        next(error);
    }
};

export const getItemByID = (
    request: Request,
    response: Response,
    next: NextFunction,
) => {
    try {
        // const id = parseInt(request.params.id, 10);
        const id = request.params.id as string
        const item = getItemByIDService(+id)
        if (!item) {
            response.status(404).json({ message: 'Item not found' });
            return;
        }
        response.json(item);
    } catch (error) {
        next(error);
    }
};


export const updateItemByID = (
    request: Request,
    response: Response,
    next: NextFunction,
) => {
    try {
        const id = request.params.id as string
        const name: string = request.body.name
        const result = updateItemByIDService(+id, name)
        if (result.status) {
            response.json(result.item);
        } else {
            response.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        next(error);
    }
};

export const deleteItems = (
    request: Request,
    response: Response,
    next: NextFunction,
) => {
    try {
        const id = request.params.id as string
        const result = deleteItemByIdService(+id)
        if (result.status) {
            response.json(result.item);
        } else {
            response.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        next(error);
    }
};
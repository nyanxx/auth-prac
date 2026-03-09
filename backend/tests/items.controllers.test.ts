import { Request, Response } from "express";
import { items } from "../src/models/items.models"
import { getItems } from "../src/controllers/items.controllers"

describe("Item Controller", () => {
    it("should return an empty array when no items exist", () => {
        const request = {} as Request;
        const response = {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
        } as unknown as Response;

        items.length = 0;

        getItems(request, response, jest.fn());

        expect(response.json).toHaveBeenCalledWith([]);
    })
})
import { Item, items } from "../models/items.models"

export const addItem = (item: Item) => {
    try {
        items.push(item)
        return { status: true }
    } catch (error) {
        console.error(error)
        return { status: false }
    }
}

export const getItems = () => {
    return items
}

export const getItemByID = (id: number) => {
    return items.find((i) => i.id === +id);
}

export const updateItemByID = (id: number, name: string): { status: boolean, item?: Item } => {
    const itemIndex = items.findIndex((i) => i.id === +id);
    if (itemIndex === -1 || items[itemIndex] === undefined) {
        return { status: false }
    }
    items[itemIndex].name = name;
    return { status: true, item: items[itemIndex] }
}

export const deleteItemById = (id: number): { status: boolean, item?: Item } => {
    const itemIndex = items.findIndex((i) => i.id === +id);
    if (itemIndex === -1 || items[itemIndex] === undefined) {
        return { status: false }
    }
    const deletedItem = items.splice(itemIndex, 1)[0];
    return { status: true, item: deletedItem! }
}

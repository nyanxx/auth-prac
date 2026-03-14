import fs from "fs";
import path from "path";
const filePath = path.join(__dirname, "data.json");

export type Data = {
    id: string
    data: string[]
}

export const getUsersData = (): Data[] => {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as Data[];
};

export const saveUsersData = (data: Data[]): void => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const getDataByUserId = (id: Data["id"]): Data | undefined => {
    const data = getUsersData();
    // This is not just returning the data but the object containing id and the data
    return data.find((d) => d.id === id);
};


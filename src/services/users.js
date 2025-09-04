import { instance } from "@/api/instance";
import axios from "axios";

export const getUsersData ={
    get: async () =>{
        const response = await instance("/users")
        return response
    }
}

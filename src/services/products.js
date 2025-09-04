import { instance } from "@/api/instance"

export const productsService = {
    get: async () =>{
        const response = await instance("/products")
        return response;
    }
}


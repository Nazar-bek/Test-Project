import axios from "axios";
import { toast } from "sonner";

export const instance = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1",
  timeout: 5000,
});

const baseUrl = "https://api.escuelajs.co/api/v1/products"


export const getSingleSlug = async (slug) =>{
  try {
    const response = await axios(`${baseUrl}/slug/${slug}`)
    return response.data
  } catch (error) {
    toast(`This is error ${error}`)
  }
}
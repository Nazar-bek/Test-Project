import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { XCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AddProduct = ({ onClose }) => {
  return (
    <div>
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
        <Card className="w-[400px] relative">
          <CardContent className="p-4">
            <div className="flex justify-between">
              <h2 className="text-xl font-semibold mb-4 items-center">
                Add a new product
              </h2>
              <Button
                className="absolute top-1 cursor-pointer right-0.5"
                onClick={onClose}
              >
                <XCircle />
              </Button>
            </div>
            <form className="flex flex-col gap-3 mb-4">
              <input
                type="text"
                placeholder="Name of the product"
                className="border w-full p-3 rounded-xl"
              />
              <input
                type="text"
                placeholder="Name of the product"
                className="border w-full p-3 rounded-xl"
              />
              <Select className="border">
                <SelectTrigger className="w-[180px] border">
                  <SelectValue placeholder="Select a fruit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Fruits</SelectLabel>
                    <SelectItem value="1">Clothes</SelectItem>
                    <SelectItem value="2">Electronics</SelectItem>
                    <SelectItem value="3">Furniture</SelectItem>
                    <SelectItem value="4">Shoes</SelectItem>
                    <SelectItem value="5">Miscellaneous</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <input
                type="text"
                placeholder="Name of the product"
                className="border w-full p-3 rounded-xl"
              />
              <input
                type="text"
                placeholder="Name of the product"
                className="border w-full p-3 rounded-xl"
              />
              <Button>
                Create the product
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddProduct;

import AddProduct from "@/components/AddProduct";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { productsService } from "@/services/products";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const Cards = () => {

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const[showModal, setShowModal] = useState(false)
  const { get } = productsService;
  useEffect(() => {
    get()
      .then((product) => {
        setProducts(product?.data);
        setIsLoading(false);
      })
      .catch((error) => {
        toast(error.message);
        setIsLoading(false);
      });
  }, []);



  useEffect(() => {
  if (showModal) {
    document.body.classList.add("overflow-hidden");
  } else {
    document.body.classList.remove("overflow-hidden");
  }
}, [showModal]);



  return (
    <div>
      <div className="flex justify-between px-2 items-center">
        <div>
        <h1 className="text-3xl font-bold">Products</h1>
      <p className="text-[15px] mt-2">Manage your products</p>
      </div>
      <Button onClick={() => setShowModal(true)}>
        Add products
      </Button>
      </div>
      <div className="grid  lg:grid-cols-3 h-[250px]  md:grid-cols-2 sm:grid-cols-1 gap-3">
         {[1,2,3,4,5,5,6,6,7].map(() =>(
         <>
         {isLoading && (
            <div>
              <Skeleton className="w-full h-[250px]" />
              <Skeleton className="w-full mt-4 h-6" />
              <Skeleton className="w-full mt-4 h-7" />
              <Skeleton className="w-full mt-4 h-8" />
            </div>
          )}
         </>
      ))}
        {products.map((product) => (
          <ProductCard product={product} />
        ))}
      </div>
      {showModal && <AddProduct onClose={() => setShowModal(false)}/>}
    </div>
  );
};

export default Cards;

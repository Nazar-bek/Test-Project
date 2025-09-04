import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Favorites = () => {
  const [pro, setPro] = useState([])
  useEffect(() =>{
    const res = localStorage.getItem("saved-products")
    console.log(res)
    if(res){
      setPro(JSON.parse(res))
    }
  }, [])
  
  
  return (
    <div>
      <h1>The products that are your favorite</h1>
      <div className='grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-3'>
        {pro.map((product) =>(
          
          <Card key={product.id} className="shadow-none border-none bg-accent w-full">
            <CardContent className="border rounded-2xl p-2">
              <img src={product.images[0]} className="w-full rounded-3xl"  alt="jcbwdjhb" />
              <Link to={`/products/${product.slug}`}>
              <CardTitle className="line-clamp-1 mt-2">{product.title}</CardTitle>
              </Link>
              <CardDescription className="line-clamp-4 mt-3">{product.description}</CardDescription>
              <Button className="w-full mt-4">
                Delete this from favorite
              </Button>
            </CardContent>
          </Card>
        ))}
    </div>
    </div>
  )
}

export default Favorites; 
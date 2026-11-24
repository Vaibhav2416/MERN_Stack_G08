import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import ProductCard from './Components/ProductCard'

const App = () => {
  const products=[
    {url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEVP4d6mrE_NtK4sOZdxyW6KplWp6I5XVvDAbqU0PWDA&s",title:"Iphone",price:"70000"},
    {url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEVP4d6mrE_NtK4sOZdxyW6KplWp6I5XVvDAbqU0PWDA&s",title:"Samsung",price:"90000"},
    {url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEVP4d6mrE_NtK4sOZdxyW6KplWp6I5XVvDAbqU0PWDA&s",title:"Vivo",price:"10000"},
    {url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEVP4d6mrE_NtK4sOZdxyW6KplWp6I5XVvDAbqU0PWDA&s",title:"Realme",price:"20000"}
  ]

  return (
    <div style={{
      height:"100vH",
      display:"flex",
      flexDirection:"column",
      justifyContent:"space-between"
    }}>
        <Navbar />
        <div style={{
          display:"flex",
          gap:"20px"
        }}>
            {
              products.map((el)=>{
                return <ProductCard imageUrl={el.url} productTitle={el.title}
                    productPrice={el.price}
                />
              })
            }      
        </div>
        <Footer />
    </div>
  )
}

export default App
import Section3 from './Section3'
const Section3parent = () => {

  const fashionClothes = [
  {
    id: 1,
    name: "Classic Denim Jacket",
    description: "A timeless blue denim jacket suitable for casual and semi-casual outfits.",
    price: 79,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 2,
    name: "Oversized Cotton T-Shirt",
    description: "Soft cotton oversized t-shirt designed for everyday comfort and style.",
    price: 29,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a"
  },
  {
    id: 3,
    name: "Slim Fit Chinos",
    description: "Modern slim-fit chinos perfect for office wear or casual outings.",
    price: 59,
    image: "https://i.pinimg.com/1200x/05/e8/8e/05e88e1909df3870d03ccd368fff8598.jpg"
  },
  {
    id: 4,
    name: "Leather Biker Jacket",
    description: "Premium leather biker jacket with a bold and rugged look.",
    price: 199,
    image: "https://i.pinimg.com/736x/9e/aa/38/9eaa384ca13ce2b96b212c2dd84ff719.jpg"
  },
  {
    id: 5,
    name: "Floral Summer Dress",
    description: "Lightweight floral dress designed for summer comfort and elegance.",
    price: 69,
    image: "https://i.pinimg.com/1200x/10/0f/13/100f13584b178ded0e0b9a0ad6b53216.jpg"
  },
  {
    id: 6,
    name: "Hooded Sweatshirt",
    description: "Warm and cozy hoodie ideal for cool weather and casual wear.",
    price: 49,
    image: "https://i.pinimg.com/736x/5a/07/8d/5a078db1555045ea3593a7f25de56333.jpg"
  },
  {
    id: 7,
    name: "Formal White Shirt",
    description: "Crisp white formal shirt suitable for business and formal occasions.",
    price: 45,
    image: "https://i.pinimg.com/736x/da/91/d0/da91d04a7eb33771fdf380aa706e8089.jpg"
  },
  {
    id: 8,
    name: "Ripped Blue Jeans",
    description: "Stylish ripped jeans offering a trendy and modern street wear look.",
    price: 64,
    image: "https://i.pinimg.com/1200x/ca/45/e9/ca45e9a830ed75f853ef6985db6539ab.jpg"
  },
  {
    id: 9,
    name: "Wool Winter Coat",
    description: "Elegant wool coat providing warmth and premium winter styling.",
    price: 149,
    image: "https://i.pinimg.com/736x/89/59/2d/89592db9afe519ba2a7325f248d34445.jpg"
  },
  {
    id: 10,
    name: "Athletic Jogger Pants",
    description: "Comfort-fit joggers ideal for workouts and relaxed daily wear.",
    price: 39,
    image: "https://i.pinimg.com/736x/da/4e/64/da4e64fccd2ab6473a1654c78c60f2a5.jpg"
  }
];

  return (
    <div id='section3parent' className=' px-20 mb-25 flex overflow-x-auto overflow-y-hidden '>
      {fashionClothes.map(function(elem, idx){
        return <Section3 key={idx} name={elem.name} img={elem.image} desc={elem.description} price={elem.price}/>
      })}
    </div>
  )
}

export default Section3parent
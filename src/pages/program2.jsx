import React from 'react'

const Program2 = () => {
  const fruitsCalories = [
    { name: "Apple", calories: 52 },
    { name: "Banana", calories: 89 },
    { name: "Orange", calories: 47 },
    { name: "Mango", calories: 60 },
    { name: "Strawberry", calories: 32 },
    { name: "Pineapple", calories: 50 },
    { name: "Grapes", calories: 69 },
    { name: "Watermelon", calories: 30 },
    { name: "Papaya", calories: 43 },
    { name: "Kiwi", calories: 61 }
  ];
  const name = fruitsCalories.map(function(arr){
    return <li>{arr.name}</li>
  })
  const calories = fruitsCalories.map(function(arr){
    return <li>{arr.calories}</li>
  })
  // const fruit = fruitsCalories.filter((e) => e.calories <50)
  // const fruitdis =fruit.map(function(){
  //   return <li>{fruit}</li>
  // })
  // const list = fruitsCalories.map(function(arr){
  //   return <li>{arr.name} - {arr.calories}</li>
  // })

  console.log(name)
  console.log(calories)

  return(
    <div className='flex gap-2.5 text-2xl ml-3 mt-3'>
      <ul>{name}</ul>
      <ul>{calories}</ul>
      {/* <ul className='gap-2.5 text-2xl ml-3 mt-3'>{list}</ul> */}
      {/* <ul>{fruitdis}</ul> */}
    </div>

  )
}

export default Program2

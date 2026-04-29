// import React, { useRef } from 'react'


// const UseRef = () => {
//     // const [email, setEmail] = useState("")
//     // const [password, setPassword] = useState("")
//        const emailRef =  useRef("");
//        const passwordRef =  useRef("");

//        console.log("Form is rendering...");
 
//     function handleSubmit(e) {
//         e.preventDefault();
//         console.log(emailRef.current.value);
//         console.log(passwordRef.current.value);
//     }

//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <input type="email" placeholder='@gmail.com'
//               ref={emailRef}
//             />
//             <input type="password" 
//               ref={passwordRef}
//             />
//             <button>Submit</button>
//         </form>
//     </div>
//   )
// }

// export default UseRef


// import React, {useRef} from 'react'

// const UseRef = () => {

//             const textRef  =  useRef("")
//             const numberRef  =  useRef("")


//     console.log("Form is rendering..... ..");
    
//     function handleSubmit(e) {
//         e.preventDefault();
//           console.log(textRef.current.value);
//           console.log(numberRef.current.value);    
//     }

//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <input type="text" placeholder='hello'
//             ref={textRef}
           
//             />
//             <input type="number" placeholder='3232232'
//             ref={numberRef}
//             />
//             <button>Submit</button>
//         </form>
//     </div>
//   )
// }

// export default UseRef

import React, {useRef}from 'react'


const UseRef = () => {

   const nameRef = useRef("")
   const numberRef = useRef(0)

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value)
    console.log(numberRef.current.value)


  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text"
        placeholder='Enter Your Name'
        ref={nameRef}
        />
        <br /> <br />
        <input type="number"
        placeholder='Enter your AGe'
        ref={numberRef}
        />
        <br /> <br />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default UseRef
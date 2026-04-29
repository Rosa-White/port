import React from 'react';
import { useState } from 'react';

const Form2 = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [country, setCountry] = useState("")
    const [review, setReview] = useState("")

    const submit = (e) => {
        e.preventDefault();
        console.log("Info:", name, email, password, country, review)
        setName("");
        setEmail("");
        setPassword("");
        setCountry("");
        setReview("");
    };

    return (
        <div className="flex flex-col justify-center items-center bg-gray-200 h-screen">
            <h1 className='text-5xl text-center mb-10'>Form</h1>
            <form onSubmit={submit}>
                <label htmlFor="name">Name: </label>
                <input
                    type="text"
                    placeholder='Enter your Name...'
                    value={name}
                    onChange={(e) => {
                        setName(e.target.value)
                        console.log("user is typing...",e.target.value) 
                    }}
                    className='w-fit border border-gray-400 p-2 rounded-[15px] mb-3'
                >
                </input>
                <br></br><br></br>
                <label htmlFor="email">Email: </label>
                <input
                    type="email"
                    placeholder='Email...'
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                    }}
                    className='w-fit border border-gray-400 p-2 rounded-[15px] mb-3'
                >
                </input>
                <br></br><br></br>
                <label htmlFor="password">Password: </label>
                <input
                    type="password"
                    placeholder='Password...'
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                    }}
                    className='w-fit border border-gray-400 p-2 rounded-[15px] mb-3'
                >
                </input>
                <br></br><br></br>
                <h2>Select your Country: </h2>
                <select name="country"
                    value={country}
                    onChange={(e) => {
                        setCountry(e.target.value);
                    }}
                    className='border-black border-2 border-solid mt-2 rounded-[15px] w-fit h-fit p-2'
                >
                    <option value="None">None of The Following</option>
                    <option value="India">India</option>
                    <option value="Australia">Australia</option>
                    <option value="America">America</option>
                    <option value="Japan">Japan</option>
                </select>
                <br></br><br></br>
                <h3>Review: </h3>
                <textarea
                    placeholder='Enter Text...'
                    value={review}
                    onChange={(e) => {
                        setReview(e.target.value);
                    }}
                    className='w-fit border border-gray-400 p-2 rounded-[15px] mb-3'
                >
                </textarea>
                <br /> <br />
                <button type='submit'  className='w-fit border-black bg-white border-4 p-2 rounded-2xl'>Submit</button>
                
            </form>
        </div>
    );
}

export default Form2;

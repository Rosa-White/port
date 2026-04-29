import React from "react";
import { useState } from "react";

const FormHandling = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [review, setReview] = useState("");
  // This function will be called when the form is submitted
  // Two-way data binding is not possible in React, so we need to handle form submission manually
  // Onchange event is used to perform two-way data binding in React
  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("FOrm submitted by", name, email, paymentMethod);

    setName("");
    setEmail("");
    setPaymentMethod("");
    setReview("");
  };

  const handleName = (event) => {
    setName(event.target.value);
  };
  return (
    <div>
      <h1>Form Handling</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Enter Your Name:</label>
        <input type="text" id="name" onChange={handleName} value={name} />
        <br /> <br />
        <label htmlFor="email">Email: </label>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <br /> <br />
        <label htmlFor="">Password: </label>
        <input type="password" />
        <br /> <br />
        <h1>Choose a Payment Method</h1>
        <select
          name=""
          id=""
          value={paymentMethod}
          onChange={(event) => {
            setPaymentMethod(event.target.value);
          }}
        >
          <option value="">Select a Payment Option</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Debit Card">Debit Card</option>
          <option value="UPI">UPI</option>
          <option value="Cash">Cash</option>
        </select>
        <h2>You chose: {paymentMethod}</h2>
        <textarea
          placeholder="Enter your Review..."
          value={review}
          onChange={(event) => {
            setReview(event.target.value);
          }}
        ></textarea>
        <button type="submit">Submit</button>
        <h2>Your Review: {review}</h2>
      </form>
    </div>
  );
};

export default FormHandling;
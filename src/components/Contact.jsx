import React from 'react'
import { assets } from '../assets/assets.js'
import { toast } from 'react-toastify';
import {motion} from "framer-motion";

const Contact = () => {

     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "96a47251-b01b-457d-b54e-b9c95b6f62a6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Message sent successfully!");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error("Failed to send message. Please try again.");
      setResult();
    }
  };

  return (
    
    <motion.div 
    initial={{ opacity: 0, x: 200 }}
        transition={{ duration: 1  }}
        whileInView={{opacity: 1, x: 0 }}
        viewport={{ once: true }}
    className='py-10 px-6 md:px-20 lg:px-32 w-full' id='Contact'> 
      <h1 className="text-2xl font-bold mb-4 text-center">Contact Us</h1>
      <div className="max-w-md mx-auto bg-white rounded shadow p-8">
        <form onSubmit={onSubmit} className="flex flex-col">
          <label className="mb-2" htmlFor="name">Name</label>
          <input className="w-full border border-gray-300 rounded py-3 px-2 mb-4" type="text" id="name" name="name" required />

          <label className="mb-2" htmlFor="email">Email</label>
          <input className="w-full border border-gray-300 rounded py-3 px-2 mb-4" type="email" id="email" name="email" required />

          <label className="mb-2" htmlFor="message">Message</label>
          <textarea className="border p-2 mb-4 resize-none rounded" name="message" required></textarea>

          <button className="bg-blue-500 text-white p-2 rounded" type="submit">{result ? result : "Send Message"}</button>
        </form>
      </div>
    </motion.div>
  )
}

export default Contact
import { useState } from "react";
import axios from "axios";

export default function ContactForm() {
  const [data, setData] = useState({ name: "", email: "", phone: "", message: "" });
  const valid = data.name && data.phone;

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/contacts", data);
    window.location.reload();
  };

  return (
    <form onSubmit={submit} className="card p-3 mb-3 shadow">
      <input className="form-control mb-2" placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
      <input className="form-control mb-2" placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input className="form-control mb-2" placeholder="Phone" onChange={e=>setData({...data,phone:e.target.value})}/>
      <textarea className="form-control mb-2" placeholder="Message" onChange={e=>setData({...data,message:e.target.value})}></textarea>
      <button disabled={!valid} className="btn btn-primary w-100">Submit</button>
    </form>
  );
}

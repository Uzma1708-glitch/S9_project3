import { Link } from "react-router-dom"
import profile from "/pfp.jpg"; 

const Contact = () => {
  return (
    <div style={{ padding: "20px" }}>
       < div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">contact</Link>
      
        </div>
      <h2>Contact Details</h2>

      <img
        src={profile}
        alt="My Pic"
        width="150"
        style={{ borderRadius: "50%" }}
      />

      <p><b>ID:</b> 2500030304</p>
      <p><b>Name:</b> Uzma Samreen</p>
      <p><b>Address:</b> Vijayawada, Andhra Pradesh</p>
      <p><b>Email:</b> uzma@gmail.com</p>
      <p><b>Phone:</b> 9876543210</p>
    </div>
  );
};

export default Contact;

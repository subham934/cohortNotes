import {  useNavigate } from "react-router";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="flex shrink-0 justify-center bg-gray-800 px-4 py-4 text-white">
      <p>&copy; {new Date().getFullYear()} My App. All rights reserved.</p>
      <button className='mx-4 px-4 py-2 bg-blue-500 text-white rounded-3xl' onClick={() => navigate(-1)}>Previous</button>
    </footer>
  );
};

export default Footer;

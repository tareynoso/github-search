import logo from '../../assets/github-outline-fill-svgrepo-com.svg';
function Footer() {
  const foooterYear = new Date().getFullYear();

  return (
    <footer className="footer p-10 bg-gray-700 text-primary-content footer-center">
      <div>
        <img src={logo} alt="GitHub Logo" className="w-16 mb-2" />
        <p>Copyright &copy; {foooterYear} All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;

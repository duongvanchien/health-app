import { Link } from "react-router-dom";

const Footer = () => {
  const footerLinks = [
    { path: "/member-registration", label: "会員登録" },
    { path: "/company", label: "運営会社" },
    { path: "/terms", label: "利用規約" },
    { path: "/privacy", label: "個人情報の取扱について" },
    { path: "/specific-terms", label: "特定商取引法に基づく表記" },
    { path: "/contact", label: "お問い合わせ" },
  ];

  return (
    <footer className="bg-[#414141] text-gray-300 py-6 sm:py-8 md:py-10">
      <div className="container max-w-7xl m-auto">
        <nav className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center xl:justify-start gap-x-4 gap-y-3 sm:gap-x-6 sm:gap-y-4 md:gap-x-8 lg:gap-6 xl:gap-8">
          {footerLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-xs sm:text-sm hover:text-[#FF963C] transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;

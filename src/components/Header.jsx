import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import IconMemo from "../assets/icon_memo.png";
import IconChallenge from "../assets/icon_challenge.png";
import IconInfo from "../assets/icon_info.png";
import IconMenu from "../assets/icon_menu.png";
import Logo from "../assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const desktopMenuItems = [
    {
      path: "/records",
      icon: IconMemo,
      label: "自分の記録",
      alt: "Memo icon",
    },
    {
      path: "/challenge",
      icon: IconChallenge,
      label: "チャレンジ",
      alt: "Challenge icon",
    },
    {
      path: "/notifications",
      icon: IconInfo,
      label: "お知らせ",
      alt: "Info icon",
      hasNotification: true,
      notificationCount: 1,
    },
  ];

  const sidebarMenuItems = [
    { path: "/my-record", label: "自分の記録" },
    { path: "/body-record", label: "体重グラフ" },
    { path: "/target", label: "目標" },
    { path: "/selected-course", label: "選択中のコース" },
    { path: "/columns", label: "コラム一覧" },
    { path: "/settings", label: "設定" },
  ];

  return (
    <>
      <header className="bg-[#414141] text-white shadow-lg sticky top-0 z-40">
        <div className="container max-w-7xl m-auto">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-18">
            <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
              <img
                src={Logo}
                alt="Healthy Logo"
                className="h-6 sm:h-8 md:h-10 w-auto object-contain"
              />
            </Link>

            <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
              {desktopMenuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1.5 lg:space-x-2 transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-[#FF963C]"
                      : "hover:text-[#FF963C]"
                  }`}
                >
                  <div className="relative">
                    <img
                      src={item.icon}
                      alt={item.alt}
                      className="w-5 h-5 lg:w-6 lg:h-6"
                    />
                    {item.hasNotification && (
                      <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-[#EA6C00] text-white text-[9px] sm:text-[10px] rounded-full w-3.5 h-3.5 sm:w-4 sm:h-4 flex items-center justify-center font-medium">
                        {item.notificationCount}
                      </span>
                    )}
                  </div>
                  <span className="text-xs lg:text-sm whitespace-nowrap">
                    {item.label}
                  </span>
                </Link>
              ))}

              <button
                onClick={toggleMenu}
                className="text-white hover:text-[#FF963C] focus:outline-none transition-colors duration-200 ml-2"
                aria-label="Open menu"
              >
                <img
                  src={IconMenu}
                  alt="Menu icon"
                  className="w-5 h-5 lg:w-6 lg:h-6"
                />
              </button>
            </nav>

            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-white hover:text-[#FF963C] focus:outline-none transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              isMobileMenuOpen ? "max-h-64" : "max-h-0"
            }`}
          >
            <nav className="py-2 space-y-1 border-t border-[#666666]">
              {desktopMenuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 transition-colors duration-200 ${
                    isActive(item.path)
                      ? "bg-[#666666] text-[#FFCC21]"
                      : "hover:bg-[#555555]"
                  }`}
                  onClick={closeMenu}
                >
                  <div className="relative">
                    <img src={item.icon} alt={item.alt} className="w-5 h-5" />
                    {item.hasNotification && (
                      <span className="absolute -top-1 -right-1 bg-[#EA6C00] text-white text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-medium">
                        {item.notificationCount}
                      </span>
                    )}
                  </div>
                  <span className="text-sm">{item.label}</span>
                </Link>
              ))}
              <button
                onClick={() => {
                  toggleMobileMenu();
                  toggleMenu();
                }}
                className="flex items-center space-x-3 px-4 py-3 w-full text-left hover:bg-[#555555] transition-colors duration-200"
              >
                <img src={IconMenu} alt="Menu icon" className="w-5 h-5" />
                <span className="text-sm">メニュー</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div
        className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-[#777777] text-white transform transition-transform duration-300 ease-in-out z-50 shadow-2xl ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4 sm:p-6">
          <button
            onClick={closeMenu}
            className="text-white hover:text-[#FF963C] focus:outline-none bg-[#414141] p-2 rounded transition-colors duration-200"
            aria-label="Close menu"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col">
          {sidebarMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-5 sm:px-6 py-4 sm:py-5 transition-colors duration-200 border-b border-[#666666] text-sm sm:text-base ${
                isActive(item.path)
                  ? "bg-[#666666] text-[#FFCC21] font-medium"
                  : "hover:bg-[#666666]"
              }`}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;

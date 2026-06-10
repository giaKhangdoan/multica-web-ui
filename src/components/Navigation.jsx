import React, { useState, useEffect } from "react";

export default function Navigation({ activeSection, onNavClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Trang chủ" },
    { id: "khai-niem", label: "Khái niệm" },
    { id: "nguyen-ly", label: "Nguyên lý" },
    { id: "du-an", label: "Dự án" },
    { id: "tai-nguyen", label: "Tài nguyên" },
    { id: "ve-chung-toi", label: "Về chúng tôi" }
  ];

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? "scrolled" : ""}`}
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          background: scrolled ? "rgba(5, 11, 20, 0.92)" : "rgba(5, 11, 20, 0.85)",
          borderBottom: "1px solid rgba(0, 212, 255, 0.1)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          height: scrolled ? "60px" : "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 2rem",
          boxShadow: scrolled ? "0 10px 30px -10px rgba(0, 212, 255, 0.15), 0 1px 0 rgba(0, 212, 255, 0.05)" : "none",
        }}
      >
        {/* Logo */}
        <div
          className="logo"
          onClick={() => handleLinkClick("home")}
          style={{
            fontFamily: "JetBrains Mono, Fira Code, monospace",
            fontWeight: "bold",
            fontSize: "1.4rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            letterSpacing: "-0.5px",
          }}
        >
          <span style={{ color: "#00D4FF" }}>HESD</span>
          <span style={{ color: "#3AFFA0" }}>_2026</span>
        </div>

        {/* Desktop Nav Links */}
        <nav
          className="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`nav-link ${isActive ? "active" : ""}`}
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  textDecoration: "none",
                  color: isActive ? "#FFFFFF" : "rgba(240, 244, 255, 0.65)",
                  position: "relative",
                  padding: "0.5rem 0",
                  transition: "color 0.2s ease",
                  cursor: "pointer",
                }}
              >
                {link.label}
                {/* Underline Slide-in or Active Indicator Dot */}
                {isActive ? (
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      backgroundColor: "#00D4FF",
                      boxShadow: "0 0 8px #00D4FF",
                    }}
                  />
                ) : (
                  <span
                    className="underline-hover"
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: 0,
                      width: "100%",
                      height: "1px",
                      backgroundColor: "#00D4FF",
                      transform: "scaleX(0)",
                      transformOrigin: "right",
                      transition: "transform 0.3s ease",
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action Side */}
        <div
          className="nav-actions-right"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          {/* Badge 2026 */}
          <span
            className="badge-2026"
            style={{
              fontSize: "11px",
              fontFamily: "JetBrains Mono, monospace",
              fontWeight: "600",
              color: "#00D4FF",
              border: "1px solid rgba(0, 212, 255, 0.4)",
              borderRadius: "4px",
              padding: "2px 8px",
              letterSpacing: "1px",
              backgroundColor: "rgba(0, 212, 255, 0.05)",
            }}
          >
            2026
          </span>

          {/* Register button */}
          <button
            onClick={() => handleLinkClick("register")}
            className="register-btn"
            style={{
              backgroundColor: "rgba(0, 212, 255, 0.1)",
              border: "1px solid #00D4FF",
              color: "#00D4FF",
              fontWeight: "600",
              fontSize: "13px",
              padding: "8px 18px",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: "0 0 10px rgba(0, 212, 255, 0.1)",
            }}
          >
            Đăng ký
          </button>

          {/* Hamburger Menu Icon (Mobile Only) */}
          <button
            className="hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none", // Managed by CSS media query
              flexDirection: "column",
              gap: "6px",
              padding: "4px",
              zIndex: 1001,
            }}
          >
            <span
              style={{
                width: "24px",
                height: "2px",
                backgroundColor: "#F0F4FF",
                transition: "all 0.3s ease",
                transform: mobileMenuOpen ? "rotate(45deg) translate(5px, 6px)" : "none",
              }}
            />
            <span
              style={{
                width: "24px",
                height: "2px",
                backgroundColor: "#F0F4FF",
                transition: "all 0.3s ease",
                opacity: mobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: "24px",
                height: "2px",
                backgroundColor: "#F0F4FF",
                transition: "all 0.3s ease",
                transform: mobileMenuOpen ? "rotate(-45deg) translate(5px, -6px)" : "none",
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay & Drawer */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(5, 11, 20, 0.6)",
          backdropFilter: "blur(4px)",
          zIndex: 998,
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? "all" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      <div
        className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "280px",
          backgroundColor: "#050B14",
          borderLeft: "1px solid rgba(0, 212, 255, 0.1)",
          zIndex: 999,
          padding: "80px 2rem 2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          transform: mobileMenuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.5)",
        }}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              style={{
                fontSize: "16px",
                fontWeight: "500",
                color: isActive ? "#00D4FF" : "rgba(240, 244, 255, 0.7)",
                textDecoration: "none",
                padding: "0.5rem 0",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                display: "block",
                transition: "color 0.2s ease",
              }}
            >
              {link.label}
            </a>
          );
        })}

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "rgba(240, 244, 255, 0.4)", fontSize: "14px" }}>HESD Version</span>
            <span style={{ color: "#00D4FF", fontSize: "14px", fontFamily: "monospace" }}>2026</span>
          </div>
          <button
            onClick={() => handleLinkClick("register")}
            style={{
              backgroundColor: "#00D4FF",
              border: "none",
              color: "#050B14",
              fontWeight: "600",
              padding: "12px",
              borderRadius: "6px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Đăng ký ngay
          </button>
        </div>
      </div>
    </>
  );
}

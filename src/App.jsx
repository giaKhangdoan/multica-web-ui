import React, { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import ConceptsSection from "./components/ConceptsSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "Developer",
    reason: ""
  });

  // Smooth scroll target
  const scrollToSection = (id) => {
    if (id === "register") {
      setShowRegisterModal(true);
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 70; // height of sticky nav
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  // IntersectionObserver to auto-update active nav links on scroll
  useEffect(() => {
    const sections = ["home", "khai-niem", "nguyen-ly", "du-an", "tai-nguyen", "ve-chung-toi"];
    const observers = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          },
          { rootMargin: "-30% 0px -60% 0px" } // trigger when section occupies screen center
        );
        observer.observe(el);
        observers.push({ observer, el });
      }
    });

    return () => {
      observers.forEach(({ observer, el }) => {
        observer.unobserve(el);
      });
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setRegisterSuccess(true);
      setTimeout(() => {
        // Reset state after success show
        setRegisterSuccess(false);
        setShowRegisterModal(false);
        setFormData({ fullName: "", email: "", phone: "", role: "Developer", reason: "" });
      }, 3000);
    }, 800);
  };

  return (
    <div style={{ backgroundColor: "#050B14", minHeight: "100vh" }}>
      {/* Navigation */}
      <Navigation activeSection={activeSection} onNavClick={scrollToSection} />

      {/* Hero Section */}
      <HeroSection
        onRegisterClick={() => setShowRegisterModal(true)}
        onLearnMoreClick={() => scrollToSection("khai-niem")}
      />

      {/* Concepts Section */}
      <ConceptsSection />

      {/* Principles Section (Nguyên lý) */}
      <section
        id="nguyen-ly"
        style={{
          padding: "100px 2rem",
          maxWidth: "1200px",
          margin: "0 auto",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)"
        }}
      >
        <span style={{ color: "#7B2FBE", fontFamily: "monospace", fontSize: "13px", display: "block", marginBottom: "1rem" }}>
          // Trọng tâm kỹ thuật
        </span>
        <h2 style={{ fontSize: "2.2rem", fontWeight: "800", color: "#FFFFFF", marginBottom: "3rem" }}>
          Nguyên lý Thiết kế AI-Native
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {[
            {
              title: "Tách biệt Logic & Điều phối",
              desc: "Phân định rõ ràng mã nguồn nghiệp vụ tĩnh với các tác vụ gọi mô hình linh hoạt của AI Agents.",
              number: "01"
            },
            {
              title: "Hộp cát thực thi Cô lập",
              desc: "Đảm bảo mã nguồn do AI tự động sinh ra chỉ được chạy thử nghiệm trong môi trường ảo sandbox an toàn.",
              number: "02"
            },
            {
              title: "Kiểm định đầu ra liên tục",
              desc: "Đóng gói kết quả đầu ra của AI vào các bộ test-cases (Harness) kiểm định logic nghiêm ngặt.",
              number: "03"
            }
          ].map((principle, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255, 255, 255, 0.01)",
                border: "1px solid rgba(255, 255, 255, 0.03)",
                padding: "2.5rem 2rem",
                borderRadius: "12px",
                textAlign: "left",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  fontSize: "3.5rem",
                  fontWeight: "900",
                  fontFamily: "monospace",
                  color: "rgba(123, 47, 190, 0.1)",
                  position: "absolute",
                  top: "10px",
                  right: "20px"
                }}
              >
                {principle.number}
              </div>
              <h3 style={{ color: "#FFFFFF", fontSize: "1.25rem", fontWeight: "700", marginBottom: "1rem" }}>
                {principle.title}
              </h3>
              <p style={{ color: "rgba(240, 244, 255, 0.55)", fontSize: "0.95rem", lineHeight: "1.5" }}>
                {principle.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section (Dự án) */}
      <section
        id="du-an"
        style={{
          padding: "100px 2rem",
          backgroundColor: "rgba(5, 11, 20, 0.5)",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)"
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <span style={{ color: "#3AFFA0", fontFamily: "monospace", fontSize: "13px", display: "block", marginBottom: "1rem" }}>
            // Sản phẩm thực chiến
          </span>
          <h2 style={{ fontSize: "2.2rem", fontWeight: "800", color: "#FFFFFF", marginBottom: "3rem" }}>
            Dự án Tiêu biểu
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2rem" }}>
            {[
              {
                title: "AI Auto-Coder Agent",
                tech: "React | Node.js | Gemini API",
                desc: "Hệ thống AI Agent tự động đọc hiểu issues trong kho mã nguồn Github, tự viết code, chạy kiểm thử trong Sandbox và gửi Pull Request hoàn chỉnh.",
                stat: "Giảm 45% thời gian fix bugs"
              },
              {
                title: "Context-Aware RAG Engine",
                tech: "Python | VectorDB | LangChain",
                desc: "Động cơ tri xuất tri thức ngữ cảnh sâu dành cho tài liệu kỹ thuật nội bộ, tích hợp bộ Harness lọc ảo giác đạt độ chính xác lên đến 98%.",
                stat: "Độ trễ truy xuất < 200ms"
              }
            ].map((project, index) => (
              <div
                key={index}
                style={{
                  background: "linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)",
                  border: "1px solid rgba(0, 212, 255, 0.1)",
                  borderRadius: "16px",
                  padding: "2rem",
                  textAlign: "left"
                }}
              >
                <div style={{ color: "#00D4FF", fontSize: "12px", fontFamily: "monospace", marginBottom: "0.5rem" }}>
                  {project.tech}
                </div>
                <h3 style={{ color: "#FFFFFF", fontSize: "1.4rem", fontWeight: "700", marginBottom: "1rem" }}>
                  {project.title}
                </h3>
                <p style={{ color: "rgba(240, 244, 255, 0.6)", fontSize: "0.95rem", lineHeight: "1.5", marginBottom: "1.5rem" }}>
                  {project.desc}
                </p>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: "rgba(0, 212, 255, 0.08)",
                    border: "1px solid rgba(0, 212, 255, 0.2)",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    fontSize: "12px",
                    color: "#00D4FF",
                    fontWeight: "600"
                  }}
                >
                  {project.stat}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section (Tài nguyên) */}
      <section
        id="tai-nguyen"
        style={{
          padding: "100px 2rem",
          maxWidth: "1200px",
          margin: "0 auto",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)"
        }}
      >
        <span style={{ color: "#00D4FF", fontFamily: "monospace", fontSize: "13px", display: "block", marginBottom: "1rem" }}>
          // Cẩm nang tài nguyên
        </span>
        <h2 style={{ fontSize: "2.2rem", fontWeight: "800", color: "#FFFFFF", marginBottom: "3rem" }}>
          Tài nguyên Học tập
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
          {[
            { title: "Slide & Giáo trình HESD 2026", type: "PDF Document" },
            { title: "Github Repo Bài tập Lab & Boilerplates", type: "Open Source Code" },
            { title: "Tài liệu kỹ thuật AI Agent & Sandbox", type: "Documentation" },
            { title: "Video bài giảng & Case Studies", type: "Video Lectures" }
          ].map((res, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                padding: "1.5rem",
                borderRadius: "10px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#00D4FF";
                e.currentTarget.style.background = "rgba(0, 212, 255, 0.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
              }}
            >
              <h4 style={{ color: "#FFFFFF", fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem" }}>{res.title}</h4>
              <span style={{ color: "#00D4FF", fontSize: "12px", fontFamily: "monospace" }}>{res.type} →</span>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section (Về chúng tôi) */}
      <section
        id="ve-chung-toi"
        style={{
          padding: "100px 2rem",
          backgroundColor: "#03070d",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)"
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#FFFFFF", marginBottom: "1.5rem" }}>
            Hội đồng Huấn luyện HESD
          </h2>
          <p style={{ color: "rgba(240, 244, 255, 0.65)", fontSize: "1.05rem", lineHeight: "1.7", marginBottom: "2rem" }}>
            HESD 2026 được dẫn dắt bởi các chuyên gia công nghệ hàng đầu, các kỹ sư AI trưởng thành từ các phòng lab nghiên cứu lớn toàn cầu và các tập đoàn công nghệ tiên phong trong làn sóng AI-Native.
          </p>
          <a
            href="mailto:contact@hesd.vn"
            style={{
              color: "#3AFFA0",
              fontFamily: "monospace",
              fontSize: "14px",
              textDecoration: "none",
              borderBottom: "1px dashed #3AFFA0",
              paddingBottom: "2px"
            }}
          >
            Liên hệ ban tổ chức: contact@hesd.vn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "3rem 2rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          textAlign: "center",
          backgroundColor: "#050B14"
        }}
      >
        <div style={{ fontSize: "14px", color: "rgba(240, 244, 255, 0.45)" }}>
          &copy; {new Date().getFullYear()} HESD 2026. Thiết kế bởi Ban Công nghệ & AI-Native Engineering.
        </div>
      </footer>

      {/* Registration Form Glass Modal */}
      {showRegisterModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(5, 11, 20, 0.8)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
            padding: "1rem"
          }}
        >
          <div
            style={{
              background: "rgba(5, 11, 20, 0.9)",
              border: "1px solid rgba(0, 212, 255, 0.2)",
              borderRadius: "16px",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(0, 212, 255, 0.05)",
              width: "100%",
              maxWidth: "500px",
              padding: "2.5rem 2rem",
              position: "relative",
              color: "#FFFFFF",
              animation: "fadeIn 0.3s ease"
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowRegisterModal(false)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "none",
                border: "none",
                color: "rgba(240, 244, 255, 0.5)",
                fontSize: "24px",
                cursor: "pointer",
                padding: "4px"
              }}
            >
              &times;
            </button>

            {registerSuccess ? (
              /* Success Animation */
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3AFFA0"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    margin: "0 auto 1.5rem",
                    filter: "drop-shadow(0 0 8px rgba(58, 255, 160, 0.4))",
                    animation: "scaleUp 0.5s ease"
                  }}
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#FFFFFF", marginBottom: "0.5rem" }}>
                  Đăng ký thành công!
                </h3>
                <p style={{ color: "rgba(240, 244, 255, 0.65)", fontSize: "0.95rem" }}>
                  Ban tổ chức HESD 2026 sẽ liên hệ lại qua email của bạn trong thời gian sớm nhất.
                </p>
              </div>
            ) : (
              /* Form */
              <>
                <h3 style={{ fontSize: "1.6rem", fontWeight: "800", color: "#FFFFFF", marginBottom: "0.5rem" }}>
                  Đăng ký HESD 2026
                </h3>
                <p style={{ color: "rgba(240, 244, 255, 0.55)", fontSize: "0.9rem", marginBottom: "2rem" }}>
                  Học viên sẽ qua vòng phỏng vấn chuyên môn để chọn ra 80 nhân tố tốt nhất.
                </p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "rgba(240, 244, 255, 0.6)", marginBottom: "6px", fontWeight: "600" }}>
                      Họ và Tên *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        backgroundColor: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "6px",
                        color: "#FFFFFF",
                        outline: "none"
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#00D4FF")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.1)")}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(240, 244, 255, 0.6)", marginBottom: "6px", fontWeight: "600" }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "10px 14px",
                          backgroundColor: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          borderRadius: "6px",
                          color: "#FFFFFF",
                          outline: "none"
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#00D4FF")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.1)")}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(240, 244, 255, 0.6)", marginBottom: "6px", fontWeight: "600" }}>
                        Số điện thoại *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "10px 14px",
                          backgroundColor: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          borderRadius: "6px",
                          color: "#FFFFFF",
                          outline: "none"
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#00D4FF")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.1)")}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "rgba(240, 244, 255, 0.6)", marginBottom: "6px", fontWeight: "600" }}>
                      Vai trò công việc hiện tại
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        backgroundColor: "#050B14",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "6px",
                        color: "#FFFFFF",
                        outline: "none"
                      }}
                    >
                      <option value="Developer">Software Developer / Engineer</option>
                      <option value="AI Engineer">AI Engineer / Data Scientist</option>
                      <option value="Tech Lead">Tech Lead / Architect</option>
                      <option value="Student">Sinh viên chuyên ngành CNTT</option>
                      <option value="Other">Khác</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "rgba(240, 244, 255, 0.6)", marginBottom: "6px", fontWeight: "600" }}>
                      Lý do bạn muốn tham gia HESD 2026? *
                    </label>
                    <textarea
                      name="reason"
                      required
                      rows="3"
                      value={formData.reason}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        backgroundColor: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "6px",
                        color: "#FFFFFF",
                        outline: "none",
                        resize: "none"
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#00D4FF")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.1)")}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      background: "linear-gradient(135deg, #00D4FF 0%, #7B2FBE 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      fontWeight: "700",
                      padding: "12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      marginTop: "1rem",
                      transition: "all 0.3s ease"
                    }}
                  >
                    Gửi thông tin đăng ký
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

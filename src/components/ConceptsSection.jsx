import React, { useEffect, useRef, useState } from "react";

export default function ConceptsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const concepts = [
    {
      id: "ai-native",
      badge: "Foundation",
      title: "AI-Native Software Engineering",
      color: "#00D4FF",
      glowColor: "rgba(0, 212, 255, 0.4)",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Circuit/Brain representation */}
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" strokeDasharray="3 3" />
          <path d="M12 6v12M6 12h12" />
          <circle cx="12" cy="12" r="3" fill="#050B14" />
          <circle cx="6" cy="12" r="1.5" fill="#00D4FF" />
          <circle cx="18" cy="12" r="1.5" fill="#00D4FF" />
          <circle cx="12" cy="6" r="1.5" fill="#00D4FF" />
          <circle cx="12" cy="18" r="1.5" fill="#00D4FF" />
        </svg>
      ),
      definition: "Phương pháp luận xây dựng phần mềm đặt AI làm hạt nhân trung tâm của vòng đời phát triển, tối ưu hóa sự cộng tác giữa Người và Máy.",
      bullets: [
        "Chuyển dịch từ mã hóa trực tiếp (Direct Coding) sang thiết kế luồng tác vụ và giám sát AI (Orchestration).",
        "Tận dụng AI như một cộng sự đồng lập trình sở hữu ngữ cảnh dự án sâu rộng (Deep Context Collaborator).",
        "Xây dựng kiến trúc phần mềm Module hóa cao độ để AI dễ dàng đọc hiểu, bảo trì và mở rộng tự động."
      ]
    },
    {
      id: "context-eng",
      badge: "Core Skill",
      title: "Context Engineering",
      color: "#7B2FBE",
      glowColor: "rgba(123, 47, 190, 0.45)",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Layers/Stack Icon */}
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      definition: "Kỹ thuật quản trị cấu trúc thông tin đưa vào mô hình ngôn ngữ lớn để tối đa hóa tính chính xác, nhất quán và giảm thiểu ảo giác của AI.",
      diagram: true, // Inline Diagram
      bullets: [] // Controlled by diagram content below
    },
    {
      id: "harness-eng",
      badge: "Applied",
      title: "Harness Engineering",
      color: "#3AFFA0",
      glowColor: "rgba(58, 255, 160, 0.4)",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Workflow/Git-branch Icon */}
          <line x1="6" y1="3" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
      ),
      definition: "Nghệ thuật thiết kế hệ thống khung ràng buộc (Harness), kiểm thử tự động và môi trường cát để đóng gói, chạy thử và kiểm soát các quyết định của AI.",
      bullets: [
        "Ứng dụng thực tế: Thiết lập môi trường Sandboxed Sandbox thực thi mã nguồn tự động an toàn cho AI Agents.",
        "Ứng dụng thực tế: Xây dựng bộ test-cases tự động (Harness Tests) kiểm định kết quả đầu ra của AI theo thời gian thực.",
        "Ứng dụng thực tế: Tích hợp chốt chặn con người kiểm duyệt (Human-in-the-loop) đối với các hành động nhạy cảm."
      ]
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="khai-niem"
      className="concepts-section"
      style={{
        position: "relative",
        backgroundColor: "#050B14",
        padding: "120px 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background decoration glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.04) 0%, rgba(5, 11, 20, 0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Section Header */}
      <div
        style={{
          textAlign: "center",
          maxWidth: "700px",
          marginBottom: "5rem",
          zIndex: 2,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <span
          style={{
            fontFamily: "JetBrains Mono, Fira Code, monospace",
            color: "#00D4FF",
            fontSize: "13px",
            fontWeight: "600",
            letterSpacing: "2px",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "1rem",
          }}
        >
          // Kiến thức cốt lõi
        </span>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: "800",
            color: "#FFFFFF",
            lineHeight: "1.2",
            margin: "0 0 1.5rem 0",
            letterSpacing: "-0.5px",
          }}
        >
          Khái niệm Cốt lõi của HESD
        </h2>
        <p
          style={{
            color: "rgba(240, 244, 255, 0.6)",
            fontSize: "1.1rem",
            lineHeight: "1.6",
          }}
        >
          Hành trình học tập được thiết kế xung quanh 3 trụ cột tri thức định hình năng lực kỹ sư phần mềm chuyên nghiệp thời đại AI-Native.
        </p>
      </div>

      {/* Glassmorphic Cards Grid */}
      <div
        className="concepts-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          width: "100%",
          maxWidth: "1200px",
          zIndex: 2,
        }}
      >
        {concepts.map((concept, idx) => {
          // Setup state hooks locally within the mapped items or use vanilla triggers
          const delay = `${150 + idx * 150}ms`;

          return (
            <div
              key={concept.id}
              className={`concept-card concept-card-${concept.id}`}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(0, 212, 255, 0.15)",
                borderRadius: "16px",
                padding: "2.5rem 2.2rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transitionDelay: isVisible ? delay : "0ms",
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02) translateY(-4px)";
                e.currentTarget.style.borderColor = concept.color;
                e.currentTarget.style.boxShadow = `0 15px 35px -10px ${concept.glowColor}`;
                
                // Add soft colored gradient background highlight on hover
                const overlay = e.currentTarget.querySelector(".card-bg-overlay");
                if (overlay) overlay.style.opacity = "0.06";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1) translateY(0)";
                e.currentTarget.style.borderColor = "rgba(0, 212, 255, 0.15)";
                e.currentTarget.style.boxShadow = "none";
                
                const overlay = e.currentTarget.querySelector(".card-bg-overlay");
                if (overlay) overlay.style.opacity = "0";
              }}
            >
              {/* Subtle hover gradient background */}
              <div
                className="card-bg-overlay"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(circle at 20% 20%, ${concept.color} 0%, transparent 60%)`,
                  opacity: 0,
                  transition: "opacity 0.4s ease",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              />

              {/* Card Badge */}
              <div
                style={{
                  fontFamily: "JetBrains Mono, Fira Code, monospace",
                  fontSize: "11px",
                  fontWeight: "600",
                  color: concept.color,
                  backgroundColor: `${concept.color}15`,
                  border: `1px solid ${concept.color}33`,
                  borderRadius: "100px",
                  padding: "4px 12px",
                  marginBottom: "2rem",
                  zIndex: 1,
                }}
              >
                {concept.badge}
              </div>

              {/* Title & Icon Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1.25rem",
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    color: concept.color,
                    backgroundColor: `${concept.color}10`,
                    padding: "12px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `inset 0 0 10px ${concept.color}15`,
                  }}
                >
                  {concept.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: "700",
                    color: "#FFFFFF",
                    margin: 0,
                    lineHeight: "1.25",
                  }}
                >
                  {concept.title}
                </h3>
              </div>

              {/* Short Definition */}
              <p
                style={{
                  color: "rgba(240, 244, 255, 0.75)",
                  fontSize: "0.95rem",
                  lineHeight: "1.6",
                  marginBottom: "1.75rem",
                  zIndex: 1,
                }}
              >
                {concept.definition}
              </p>

              {/* Dynamic content (Bullets or Diagram) */}
              {concept.diagram ? (
                /* Card 2: Inline Diagram Input -> Context -> Output */
                <div
                  className="diagram-container"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem",
                    backgroundColor: "rgba(5, 11, 20, 0.4)",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    borderRadius: "8px",
                    boxSizing: "border-box",
                    marginTop: "auto",
                    zIndex: 1,
                  }}
                >
                  {/* Input Node */}
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: "10px",
                        fontFamily: "monospace",
                        color: "rgba(240, 244, 255, 0.4)",
                        textTransform: "uppercase",
                        marginBottom: "4px",
                      }}
                    >
                      Raw Input
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#FFFFFF",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "4px",
                        padding: "4px 8px",
                      }}
                    >
                      Prompt
                    </div>
                  </div>

                  {/* Flow Arrow 1 */}
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      position: "relative",
                      height: "2px",
                      background: "linear-gradient(to right, rgba(255,255,255,0.1), #7B2FBE)",
                      margin: "0 8px",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        right: 0,
                        top: "-2px",
                        width: "6px",
                        height: "6px",
                        borderTop: "2px solid #7B2FBE",
                        borderRight: "2px solid #7B2FBE",
                        transform: "rotate(45deg)",
                      }}
                    />
                  </div>

                  {/* Context Node */}
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: "10px",
                        fontFamily: "monospace",
                        color: "#7B2FBE",
                        textTransform: "uppercase",
                        fontWeight: "600",
                        marginBottom: "4px",
                      }}
                    >
                      Inject Context
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "#FFFFFF",
                        backgroundColor: "rgba(123, 47, 190, 0.15)",
                        border: "1px solid #7B2FBE",
                        borderRadius: "4px",
                        padding: "6px 10px",
                        boxShadow: "0 0 10px rgba(123, 47, 190, 0.3)",
                      }}
                    >
                      RAG / Knowledge
                    </div>
                  </div>

                  {/* Flow Arrow 2 */}
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      position: "relative",
                      height: "2px",
                      background: "linear-gradient(to right, #7B2FBE, rgba(255,255,255,0.1))",
                      margin: "0 8px",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        right: 0,
                        top: "-2px",
                        width: "6px",
                        height: "6px",
                        borderTop: "2px solid rgba(255,255,255,0.4)",
                        borderRight: "2px solid rgba(255,255,255,0.4)",
                        transform: "rotate(45deg)",
                      }}
                    />
                  </div>

                  {/* Output Node */}
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: "10px",
                        fontFamily: "monospace",
                        color: "rgba(240, 244, 255, 0.4)",
                        textTransform: "uppercase",
                        marginBottom: "4px",
                      }}
                    >
                      AI Response
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#3AFFA0",
                        backgroundColor: "rgba(58, 255, 160, 0.05)",
                        border: "1px solid rgba(58, 255, 160, 0.2)",
                        borderRadius: "4px",
                        padding: "4px 8px",
                      }}
                    >
                      Optimal Code
                    </div>
                  </div>
                </div>
              ) : (
                /* Card 1 & 3: Bullet points list */
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "auto 0 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    zIndex: 1,
                  }}
                >
                  {concept.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      style={{
                        fontSize: "0.88rem",
                        color: "rgba(240, 244, 255, 0.65)",
                        lineHeight: "1.45",
                        position: "relative",
                        paddingLeft: "1.25rem",
                      }}
                    >
                      {/* Custom list marker bullet */}
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "6px",
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          backgroundColor: concept.color,
                          boxShadow: `0 0 6px ${concept.color}`,
                        }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

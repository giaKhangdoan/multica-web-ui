import React from "react";
import ParticleNetwork from "./ParticleNetwork";

export default function HeroSection({ onRegisterClick, onLearnMoreClick }) {
  const badgePills = [
    { label: "AI Agent", color: "#00D4FF" },
    { label: "Context Eng", color: "#7B2FBE" },
    { label: "80 HV", color: "#3AFFA0" },
    { label: "6 ngày", color: "#FF9F43" },
  ];

  const stats = [
    { value: "6 ngày", label: "Học tập & Trải nghiệm thực tế" },
    { value: "80 HV", label: "Học viên chọn lọc toàn quốc" },
    { value: "48h lab", label: "Hackathon & Phòng Lab chuyên sâu" },
    { value: "4-6 HV", label: "Thành viên mỗi nhóm làm dự án" },
  ];

  return (
    <section
      id="home"
      className="hero-section"
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "#050B14",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "100px 2rem 60px",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* 40px CSS Grid Overlay */}
      <div
        className="grid-overlay"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Radiant glow spots */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, rgba(5, 11, 20, 0) 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "5%",
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, rgba(123, 47, 190, 0.08) 0%, rgba(5, 11, 20, 0) 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Main Two-Column Content Container */}
      <div
        className="hero-container"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1200px",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "4rem",
          alignItems: "center",
          zIndex: 2,
          marginBottom: "5rem",
        }}
      >
        {/* Left Column: Text & CTA */}
        <div
          className="hero-left"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left",
          }}
        >
          {/* Eyebrow */}
          <div
            className="eyebrow"
            style={{
              fontFamily: "JetBrains Mono, Fira Code, monospace",
              color: "#3AFFA0",
              fontSize: "13px",
              fontWeight: "600",
              letterSpacing: "1px",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>// HESD 2026 — AI-Native Engineering</span>
          </div>

          {/* Heading */}
          <h1
            className="hero-h1"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
              fontWeight: "800",
              lineHeight: "1.15",
              color: "#FFFFFF",
              margin: "0 0 1.5rem 0",
              letterSpacing: "-1.5px",
            }}
          >
            Harness Engineering
            <span
              style={{
                display: "block",
                marginTop: "0.25rem",
                background: "linear-gradient(135deg, #00D4FF 0%, #7B2FBE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Kỷ nguyên AI-Native
            </span>
          </h1>

          {/* Subtext (2-line layout) */}
          <p
            className="hero-subtext"
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.6",
              color: "rgba(240, 244, 255, 0.6)",
              margin: "0 0 2rem 0",
              maxWidth: "580px",
            }}
          >
            Chương trình huấn luyện tiên phong định hình thế hệ kỹ sư phần mềm AI-Native.
            <br /> Làm chủ nghệ thuật Context & Harness Engineering để điều phối AI hiệu quả cao.
          </p>

          {/* Badge Pills Row */}
          <div
            className="badge-row"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "2.5rem",
            }}
          >
            {badgePills.map((pill, idx) => (
              <div
                key={idx}
                className="badge-pill"
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "6px 14px",
                  borderRadius: "100px",
                  border: `1px solid rgba(255, 255, 255, 0.08)`,
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(6px)",
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#FFFFFF",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border = `1px solid ${pill.color}`;
                  e.currentTarget.style.boxShadow = `0 0 12px ${pill.color}33`;
                  e.currentTarget.style.background = `${pill.color}0d`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                }}
              >
                {/* Visual Dot */}
                <span
                  style={{
                    display: "inline-block",
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: pill.color,
                    marginRight: "8px",
                    boxShadow: `0 0 8px ${pill.color}`,
                  }}
                />
                {pill.label}
              </div>
            ))}
          </div>

          {/* CTA Action Buttons */}
          <div
            className="cta-row"
            style={{
              display: "flex",
              gap: "1.25rem",
              alignItems: "center",
            }}
          >
            <button
              onClick={onRegisterClick}
              className="btn-primary"
              style={{
                background: "linear-gradient(135deg, #00D4FF 0%, #7B2FBE 100%)",
                color: "#FFFFFF",
                border: "none",
                fontWeight: "600",
                fontSize: "15px",
                padding: "14px 28px",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 20px rgba(0, 212, 255, 0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(0, 212, 255, 0.45)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 212, 255, 0.25)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Đăng ký ngay
            </button>
            <button
              onClick={onLearnMoreClick}
              className="btn-secondary-ghost"
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                color: "rgba(240, 244, 255, 0.85)",
                border: "1px solid rgba(240, 244, 255, 0.15)",
                fontWeight: "600",
                fontSize: "15px",
                padding: "14px 28px",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.borderColor = "#00D4FF";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                e.currentTarget.style.borderColor = "rgba(240, 244, 255, 0.15)";
                e.currentTarget.style.color = "rgba(240, 244, 255, 0.85)";
              }}
            >
              Tìm hiểu thêm
            </button>
          </div>
        </div>

        {/* Right Column: Canvas Interactive Network */}
        <div
          className="hero-right"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ParticleNetwork />
        </div>
      </div>

      {/* Stat Row Below */}
      <div
        className="stats-container"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1200px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
          zIndex: 2,
          paddingTop: "2rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="stat-card"
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(0, 212, 255, 0.2)";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px -10px rgba(0, 212, 255, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span
              style={{
                fontSize: "2rem",
                fontWeight: "800",
                color: "#FFFFFF",
                fontFamily: "JetBrains Mono, Fira Code, monospace",
                background: "linear-gradient(135deg, #00D4FF 0%, #3AFFA0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "rgba(240, 244, 255, 0.55)",
                lineHeight: "1.4",
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

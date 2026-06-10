import { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  Shield, 
  Activity, 
  Award, 
  Terminal, 
  FileText, 
  Eye, 
  Code, 
  Play, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  FlaskConical, 
  Database, 
  Network, 
  Layers, 
  ShieldAlert, 
  Brain, 
  ExternalLink, 
  Menu, 
  X
} from 'lucide-react';

function App() {
  // Navigation & Active section
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Resource filter
  const [resourceFilter, setResourceFilter] = useState('all');

  // References
  const timelineRef = useRef(null);
  const canvasRef = useRef(null);

  // IntersectionObserver for Scroll Reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // IntersectionObserver for Active Nav Link
  useEffect(() => {
    const sections = ['hero', 'concept', 'timeline', 'projects', 'resources', 'about'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          threshold: 0.3,
          rootMargin: '-80px 0px -50% 0px' // adjust for nav height
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  // Canvas particle network animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas dimensions
    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particles configuration
    const PARTICLE_COUNT = 40;
    const particles = [];
    const connectionDistance = 120;
    
    // Mouse interaction
    const mouse = { x: null, y: null, radius: 150 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    
    canvas.parentElement.addEventListener('mousemove', handleMouseMove);
    canvas.parentElement.addEventListener('mouseleave', handleMouseLeave);

    // Initialize particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
        color: Math.random() > 0.4 ? 'rgba(0, 212, 255, 0.7)' : 'rgba(123, 47, 190, 0.7)'
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw particle network lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Update positions
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Boundary collision
        if (p1.x < 0 || p1.x > canvas.width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > canvas.height) p1.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.fill();

        // Connect to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.25;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const mouseDist = Math.hypot(p1.x - mouse.x, p1.y - mouse.y);
          if (mouseDist < mouse.radius) {
            const alpha = (1 - mouseDist / mouse.radius) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(58, 255, 160, ${alpha})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      if (canvas && canvas.parentElement) {
        canvas.parentElement.removeEventListener('mousemove', handleMouseMove);
        canvas.parentElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // Horizontal scroll controls
  const scrollTimeline = (direction) => {
    if (timelineRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      timelineRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Data Definitions
  const stats = [
    { value: '40+', label: 'Connected Nodes', desc: 'Canvas Network Simulation', purple: false },
    { value: '6', label: 'Workshops & Sprints', desc: 'Intensive Labs Daily', purple: true },
    { value: '12', label: 'Lab Projects', desc: 'Agentic Sandboxes Built', purple: false },
    { value: '99%', label: 'Industry Readiness', desc: 'Top AI-Native Engineers', purple: true }
  ];

  const concepts = [
    {
      title: 'AI-Native Engineering',
      desc: 'Thiết kế kiến trúc phần mềm với AI là hạt nhân trung tâm. Không chỉ là gọi API, chúng ta xây dựng hệ thống tự trị đa tác nhân (Multi-Agent Systems) có khả năng tự suy luận, tự sửa lỗi và cộng tác.',
      icon: <Brain size={24} />,
      tech: 'Autonomous Agents, LLM Orchestration, Memory Systems',
      style: ''
    },
    {
      title: 'Context Engineering',
      desc: 'Nghệ thuật thu thập, tinh lọc và cung cấp thông tin ngữ cảnh chính xác cho AI. Tập trung tối ưu hóa kiến trúc Vector, kỹ thuật phân mảnh dữ liệu (chunking) thông minh và chuỗi suy luận phân tầng.',
      icon: <Database size={24} />,
      tech: 'Vector Databases, RAG Pipelines, Metadata Structuring',
      style: 'concept-card-purple'
    },
    {
      title: 'Harness Engineering',
      desc: 'Xây dựng bệ đỡ kiểm thử, đo lường và giám định hiệu năng nghiêm ngặt cho hệ thống AI. Đảm bảo phần mềm hoạt động ổn định, kiểm soát hiện tượng ảo giác (hallucination) và tối ưu hóa chi phí token.',
      icon: <ShieldAlert size={24} />,
      tech: 'Evaluation Frameworks, CI/CD for AI, Stress Testing',
      style: 'concept-card-green'
    }
  ];

  const timelineDays = [
    {
      day: 'DAY 01',
      title: 'AI-Native Foundation',
      icon: <Cpu size={20} />,
      activities: [
        'Tổng quan kiến trúc phần mềm AI-Native',
        'Kỹ thuật Prompting & Chuỗi suy luận nâng cao',
        'Thiết lập môi trường Sandbox lab cá nhân'
      ]
    },
    {
      day: 'DAY 02',
      title: 'Context Construction',
      icon: <Database size={20} />,
      activities: [
        'Kỹ thuật xây dựng Vector Database & Embedding',
        'Phát triển mô hình RAG (Retrieval-Augmented Generation)',
        'Quản lý State và Long-term Memory cho Agent'
      ]
    },
    {
      day: 'DAY 03',
      title: 'Harnessing Systems',
      icon: <Shield size={20} />,
      activities: [
        'Thiết kế bộ kiểm thử (Evaluation Harness) cho LLMs',
        'Giám sát độ lệch dữ liệu (drift) & Ảo giác',
        'Triển khai Automated Unit Tests cho tác nhân tự trị'
      ]
    },
    {
      day: 'DAY 04',
      title: 'Multi-Agent Choreography',
      icon: <Network size={20} />,
      activities: [
        'Giao thức truyền tin giữa các Agent tự trị',
        'Hợp tác & Giải quyết xung đột trạng thái',
        'Phân rã tác vụ phức tạp thành đồ thị luồng (DAG)'
      ]
    },
    {
      day: 'DAY 05',
      title: 'Real-World Sandbox',
      icon: <Activity size={20} />,
      activities: [
        'Stress-test hệ thống trong môi trường Lab cô lập',
        'Tối ưu hóa Token Caching & Phân luồng suy luận',
        'Phòng vệ Prompt Injection & Lỗ hổng bảo mật AI'
      ]
    },
    {
      day: 'DAY 06',
      title: 'Final Lab Showcase',
      icon: <Award size={20} />,
      activities: [
        'Demo Day - Trực quan hóa kết quả đồ án nhóm',
        'Hội đồng chuyên môn phản biện & Đánh giá năng lực',
        'Trao chứng nhận & Kết nối doanh nghiệp tuyển dụng'
      ]
    }
  ];

  const projects = [
    {
      title: 'Autonomous Lab Assistant',
      desc: 'Hệ thống quản trị phòng thí nghiệm ảo tự động phân tích kết quả đo đạc, lập báo cáo tóm tắt và đề xuất tỷ lệ hóa chất tối ưu.',
      status: 'active',
      statusText: 'Đang vận hành',
      tags: ['React', 'Agentic Node', 'Canvas-Net', 'FastAPI'],
      repo: 'https://github.com/hesd-labs/lab-assistant',
      date: 'Q3 2026'
    },
    {
      title: 'Vector Space Visualizer',
      desc: 'Công cụ đồ họa 3D trực quan hóa phân bố không gian vector ngữ cảnh, hỗ trợ phát hiện các vùng mù thông tin của mô hình RAG.',
      status: 'building',
      statusText: 'Đang phát triển',
      tags: ['Next.js', 'Three.js', 'VectorDB', 'Python'],
      repo: 'https://github.com/hesd-labs/vector-vis',
      date: 'Q4 2026'
    },
    {
      title: 'Automated Code Harness',
      desc: 'Hệ thống tự động biên dịch, chạy unit test và quét lỗ hổng bảo mật đối với toàn bộ mã nguồn do AI tự động tạo ra.',
      status: 'completed',
      statusText: 'Đã hoàn thành',
      tags: ['Docker', 'Rust', 'GitHub Actions', 'Security'],
      repo: 'https://github.com/hesd-labs/code-harness',
      date: 'Q2 2026'
    }
  ];

  const resources = [
    {
      title: 'Sách Trắng Harness Engineering 2026',
      desc: 'Cẩm nang toàn diện về xây dựng hạ tầng kiểm thử và tối ưu hoá hệ thống AI-Native.',
      category: 'tailieu',
      icon: <FileText size={20} />,
      link: '#'
    },
    {
      title: 'Báo cáo Xu hướng Agentic AI',
      desc: 'Nghiên cứu về chuyển đổi từ Chatbot truyền thống sang Tác nhân tự trị đa nhiệm.',
      category: 'tailieu',
      icon: <Layers size={20} />,
      link: '#'
    },
    {
      title: 'HESD Dev Sandbox CLI',
      desc: 'Bộ công cụ CLI khởi tạo nhanh môi trường lập trình giả lập tác nhân cục bộ.',
      category: 'congcu',
      icon: <Terminal size={20} />,
      link: '#'
    },
    {
      title: 'Context Visualizer Portal',
      desc: 'Cổng thông tin giám sát và đo lường trực quan luồng thông tin ngữ cảnh truyền dẫn.',
      category: 'congcu',
      icon: <Eye size={20} />,
      link: '#'
    },
    {
      title: 'Multi-Agent Comm Boilerplate',
      desc: 'Khung mã nguồn mở thiết lập truyền thông điệp giữa các Agent bằng NodeJS/Python.',
      category: 'code',
      icon: <Code size={20} />,
      link: '#'
    },
    {
      title: 'LLM Testing Harness Script',
      desc: 'Kịch bản Python kiểm thử hiệu năng phản hồi và độ lệch logic đầu ra của mô hình.',
      category: 'code',
      icon: <Play size={20} />,
      link: '#'
    }
  ];

  const teamMembers = [
    {
      name: 'Dr. Evelyn Sterling',
      role: 'Director of AI Lab',
      bio: 'Cựu chuyên gia nghiên cứu cấp cao tại MIT Lab, hơn 15 năm kinh nghiệm phát triển các hệ thống tác nhân tự trị quy mô lớn.',
      initials: 'ES'
    },
    {
      name: 'Alex Mercer',
      role: 'Lead Context Engineer',
      bio: 'Kiến trúc sư trưởng giải pháp tìm kiếm ngữ cảnh, chuyên môn sâu về tối ưu cơ sở dữ liệu vector đa chiều và đồ thị tri thức.',
      initials: 'AM'
    },
    {
      name: 'Clara Vance',
      role: 'Head of Harnessing',
      bio: 'Kỹ sư chuyên trách hệ thống CI/CD và an ninh bảo mật AI, người thiết lập chuẩn hóa quy trình đánh giá tự động tại HESD.',
      initials: 'CV'
    },
    {
      name: 'Marcus Brody',
      role: 'Program Coordinator',
      bio: 'Đóng vai trò cầu nối tổ chức chuyên môn, đồng hành hỗ trợ phát triển định hướng sự nghiệp cho các thực tập sinh tài năng.',
      initials: 'MB'
    }
  ];

  const filteredResources = resourceFilter === 'all' 
    ? resources 
    : resources.filter(r => r.category === resourceFilter);

  return (
    <>
      {/* Sticky Navigation Bar */}
      <nav className="navbar">
        <div className="container navbar-container">
          <a href="#hero" className="logo">
            <FlaskConical size={22} className="logo-icon" />
            HESD <span>LAB</span>
            <span className="logo-dot"></span>
          </a>

          {/* Nav Links */}
          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li>
              <a 
                href="#hero" 
                className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                // HERO
              </a>
            </li>
            <li>
              <a 
                href="#concept" 
                className={`nav-link ${activeSection === 'concept' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                // KHÁI NIỆM
              </a>
            </li>
            <li>
              <a 
                href="#timeline" 
                className={`nav-link ${activeSection === 'timeline' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                // NGUYÊN LÝ
              </a>
            </li>
            <li>
              <a 
                href="#projects" 
                className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                // DỰ ÁN
              </a>
            </li>
            <li>
              <a 
                href="#resources" 
                className={`nav-link ${activeSection === 'resources' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                // TÀI NGUYÊN
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                // VỀ CHÚNG TÔI
              </a>
            </li>
          </ul>

          {/* Mobile Menu Toggler */}
          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="nav-cta">
            <a href="#about" className="btn-terminal">
              RUN_INIT_SYSTEM
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-canvas-container">
          <canvas ref={canvasRef} />
        </div>
        <div className="container hero-container">
          <div className="hero-content reveal">
            <div className="hero-eyebrow">
              <Terminal size={14} className="day-icon" /> [SYSTEM STATE: ACTIVE] // 2026
            </div>
            <h1 className="hero-title">
              Harness Engineering Summer Development
            </h1>
            <p className="hero-description">
              Chương trình thực chiến 6 ngày khám phá kiến trúc phát triển phần mềm AI-Native, thiết lập mô hình Context Engineering vượt trội và cấu trúc bệ đỡ Harness kiểm thử tự động.
            </p>
            <div className="hero-actions">
              <a href="#concept" className="btn-primary">
                Bắt đầu hành trình <ArrowRight size={18} />
              </a>
              <a href="#timeline" className="btn-secondary">
                Lịch trình 6 ngày
              </a>
            </div>
          </div>

          <div className="hero-stats reveal">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className={`glass stat-card ${stat.purple ? 'stat-card-purple' : ''}`}
              >
                <div className="stat-val">
                  {stat.value.replace('+', '')}<span>+</span>
                </div>
                <div className="stat-lbl">{stat.label}</div>
                <div className="stat-desc">&gt; {stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Khái niệm Section */}
      <section id="concept" className="concept-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">// Core Framework</span>
            <h2 className="section-title">Ba Trụ Cột Tri Thức HESD</h2>
            <p className="section-desc">
              Hệ thống hóa năng lực lập trình kỷ nguyên trí tuệ nhân tạo, tập trung chuyển đổi từ viết code truyền thống sang kiến trúc tích hợp hệ tác nhân.
            </p>
          </div>

          <div className="concept-grid">
            {concepts.map((concept, i) => (
              <div 
                key={i} 
                className={`glass concept-card ${concept.style} reveal`}
              >
                <div className="concept-icon-wrap">
                  {concept.icon}
                </div>
                <h3 className="concept-card-title">{concept.title}</h3>
                <p className="concept-card-desc">{concept.desc}</p>
                <div className="concept-card-tech">
                  <span></span> {concept.tech}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Nguyên lý Section */}
      <section id="timeline" className="timeline-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">// Intensive Syllabus</span>
            <h2 className="section-title">Hành Trình Nghiên Cứu 6 Ngày</h2>
            <p className="section-desc">
              Chương trình đào tạo áp lực cao giả lập hoạt động của các Lab nghiên cứu AI hàng đầu, thúc đẩy năng lực bộc phá sản phẩm.
            </p>
          </div>

          <div className="timeline-outer reveal">
            <div className="timeline-nav-btns">
              <button className="btn-nav-timeline" onClick={() => scrollTimeline('left')} aria-label="Scroll left">
                <ChevronLeft size={20} />
              </button>
              <button className="btn-nav-timeline" onClick={() => scrollTimeline('right')} aria-label="Scroll right">
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="timeline-container" ref={timelineRef}>
              {timelineDays.map((day, i) => (
                <div key={i} className="glass timeline-day-card">
                  <div className="day-num">{day.day}</div>
                  <h3 className="day-title">
                    <span className="day-icon">{day.icon}</span>
                    {day.title}
                  </h3>
                  <ul className="day-activities">
                    {day.activities.map((act, j) => (
                      <li key={j} className="day-act-item">
                        {act}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dự án Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">// Research Prototypes</span>
            <h2 className="section-title">Đồ Án Phòng Thí Nghiệm</h2>
            <p className="section-desc">
              Các sản phẩm thử nghiệm được xây dựng bởi thế hệ kỹ sư tài năng trong khuôn khổ chương trình HESD.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, i) => (
              <div key={i} className="glass project-card reveal">
                <div className="project-meta">
                  <span className={`project-status status-${project.status}`}>
                    <span className="status-dot"></span>
                    {project.statusText}
                  </span>
                  <span className="project-date">{project.date}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-footer">
                  <div className="project-tags">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="project-tag">{tag}</span>
                    ))}
                  </div>
                  <a href={project.repo} className="project-repo-link" target="_blank" rel="noreferrer">
                    <svg className="lucide lucide-github" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg> Source
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tài nguyên Section */}
      <section id="resources" className="resources-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">// Open-Source Vault</span>
            <h2 className="section-title">Kho Tài Nguyên Học Thuật</h2>
            <p className="section-desc">
              Tổng hợp giáo trình, thư viện mã nguồn và bộ công cụ phục vụ tự học và nghiên cứu sau chương trình.
            </p>
          </div>

          <div className="resources-filter-tabs reveal">
            <button 
              className={`btn-filter ${resourceFilter === 'all' ? 'active' : ''}`}
              onClick={() => setResourceFilter('all')}
            >
              [ ALL_VAULT ]
            </button>
            <button 
              className={`btn-filter ${resourceFilter === 'tailieu' ? 'active' : ''}`}
              onClick={() => setResourceFilter('tailieu')}
            >
              [ TÀI LIỆU ]
            </button>
            <button 
              className={`btn-filter ${resourceFilter === 'congcu' ? 'active' : ''}`}
              onClick={() => setResourceFilter('congcu')}
            >
              [ CÔNG CỤ ]
            </button>
            <button 
              className={`btn-filter ${resourceFilter === 'code' ? 'active' : ''}`}
              onClick={() => setResourceFilter('code')}
            >
              [ MẪU CODE ]
            </button>
          </div>

          <div className="resources-list reveal">
            {filteredResources.map((res, i) => (
              <div key={i} className="glass resource-card">
                <div className="resource-icon-wrap">
                  {res.icon}
                </div>
                <div className="resource-info">
                  <h3 className="resource-title">{res.title}</h3>
                  <p className="resource-desc">{res.desc}</p>
                </div>
                <a href={res.link} className="resource-link" aria-label={`Read more about ${res.title}`}>
                  <ExternalLink size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Về chúng tôi Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">// Laboratory Team</span>
            <h2 className="section-title">Đội Ngũ Điều Hành & Sứ Mệnh</h2>
            <p className="section-desc">
              Ban nghiên cứu và hỗ trợ kỹ thuật đồng hành kiến thiết nền móng công nghệ tương lai.
            </p>
          </div>

          <div className="about-grid">
            <div className="glass mission-box reveal">
              <span className="section-eyebrow">// Mission Statement</span>
              <h3 className="mission-headline">Định hình kỷ nguyên AI-Native bền vững</h3>
              <p className="mission-desc">
                Sứ mệnh của chúng tôi tại HESD 2026 không dừng lại ở việc dạy lập trình. Chúng tôi kiến tạo nên một kỷ luật kỹ nghệ mới - Harness Engineering, trang bị tư duy thực nghiệm khoa học nghiêm túc để kiểm soát hành vi mô hình ngôn ngữ lớn, giúp các kỹ sư tự tin làm chủ và tích hợp trí tuệ nhân tạo một cách có hệ thống, an toàn và tối ưu.
              </p>
              <div className="mission-tech-footer">
                <div>SYSTEM_VERSION: HESD_V2.0.26</div>
                <div>LAB_LOCATION: HANOI_SECURE_ZONE_01</div>
                <div>LAB_STATUS: SECURE_CHANNEL_READY</div>
              </div>
            </div>

            <div className="team-grid">
              {teamMembers.map((member, i) => (
                <div key={i} className="glass team-card reveal">
                  <div className="team-avatar-wrap">
                    <div className="team-avatar">
                      {member.initials}
                    </div>
                  </div>
                  <h4 className="team-name">{member.name}</h4>
                  <div className="team-role">{member.role}</div>
                  <p className="team-bio">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-logo">
            <FlaskConical size={18} style={{ display: 'inline', marginRight: '6px', color: '#00D4FF' }} />
            HESD <span>2026</span>
          </div>
          <p className="footer-text">&gt;_ HARNESS ENGINEERING SUMMER DEVELOPMENT. ALL RIGHTS RESERVED.</p>
          <ul className="footer-links">
            <li><a href="#hero">// BACK TO TOP</a></li>
            <li><a href="https://github.com/giaKhangdoan/multica-web-ui" target="_blank" rel="noreferrer">// GITHUB REPO</a></li>
            <li><a href="#about">// SECURE CHANNEL</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;

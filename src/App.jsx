const skills = [
  'Cyber Security',
  'Network Security',
  'Python',
  'C++',
  'x86 Assembly (EMU8086)',
  'JavaScript',
  'React',
  'Node.js',
  'MongoDB',
  'Git & GitHub',
]

const projects = [
  {
    title: 'NetGuard — Network Security Analysis System',
    description:
      'A Python desktop application for network security analysis: live packet capture and analysis with Scapy, anomaly detection for heavy traffic and possible port scanning, Windows Firewall rule management, malware and web security analysis, AES-GCM encryption, risk assessment, and CSV reporting.',
    tech: ['Python', 'Tkinter', 'Scapy', 'Matplotlib', 'SQLite'],
    link: 'https://github.com/Kaptaan-107/Cyber-Security-Project',
  },
  {
    title: 'Mini Firewall System — x86 Assembly',
    description:
      'A menu-driven firewall simulator written in 8086 Assembly for EMU8086: add rules, block and unblock ports, route traffic by destination IP and port to get a BLOCKED or ALLOWED decision, and view all rules. Covers everyday services like FTP, SSH, DNS, HTTP, HTTPS, and RDP.',
    tech: ['x86 Assembly', 'EMU8086', 'DOSBox'],
    link: 'https://github.com/Kaptaan-107/COAL-Project',
  },
  {
    title: 'Nafees Mall POS',
    description:
      'A cloud point-of-sale system designed for a real retail mall, with separate Fabrics and Garments versions: product and variant management with barcodes, sales and invoices, suppliers and customers, staff and payroll, role-based system users, and daily sales reporting.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Vercel'],
    link: 'https://github.com/Kaptaan-107',
  },
  {
    title: 'University Management System',
    description:
      'A full-stack university management system with admin, instructor, and student dashboards, role-based login, and a MongoDB database, deployed live on Vercel.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/KAPTAAN-01/university-management-system',
  },
]

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <a className="logo" href="#top">MA</a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Assalam o Alaikum, I am</p>
          <h1>Muhammad Awais</h1>
          <h2>Cyber Security Student</h2>
          <p className="hero-text">
            I study Cyber Security at Riphah International University and build
            practical software — from network security tools and assembly
            language projects to full-stack web applications.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">View Projects</a>
            <a className="btn" href="https://github.com/Kaptaan-107" target="_blank" rel="noreferrer">
              GitHub Profile
            </a>
          </div>
        </section>

        <section id="about" className="section">
          <h3>About Me</h3>
          <p>
            I am a Cyber Security student who learns by building. My work
            ranges from low-level programming in x86 Assembly and C++ to
            Python security tools and modern web development with React and
            Node.js. I enjoy understanding how systems work under the hood —
            and how to protect them.
          </p>
        </section>

        <section id="skills" className="section">
          <h3>Skills</h3>
          <div className="chips">
            {skills.map((skill) => (
              <span className="chip" key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h3>Projects</h3>
          <div className="grid">
            {projects.map((project) => (
              <article className="card" key={project.title}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="chips small">
                  {project.tech.map((tech) => (
                    <span className="chip" key={tech}>{tech}</span>
                  ))}
                </div>
                <a className="card-link" href={project.link} target="_blank" rel="noreferrer">
                  View on GitHub →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h3>Contact</h3>
          <p>Want to collaborate or talk about a project? Find me on GitHub.</p>
          <a className="btn primary" href="https://github.com/Kaptaan-107" target="_blank" rel="noreferrer">
            github.com/Kaptaan-107
          </a>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Muhammad Awais — Built with React</p>
      </footer>
    </div>
  )
}

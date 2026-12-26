
import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  X,
  BriefcaseBusiness,
  Sparkles
} from 'lucide-react';

import './styles.css';

const skills = [
  ['Programming', ['Python', 'Java'], Code2],
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'React.js'], Code2],
  ['Backend', ['FastAPI', 'Flask', 'Node.js'], Code2],
  ['Database', ['PostgreSQL', 'MySQL'], Database],
  ['AI & Data', ['Machine Learning', 'Deep Learning', 'NumPy', 'Pandas', 'OpenCV', 'Matplotlib'], BrainCircuit],
  ['Tools', ['Git', 'GitHub', 'VS Code'], Code2]
];

const education = [
  ['2025 — 2027', 'Master of Computer Applications (MCA)', 'Krishnaswamy College of Engineering and Technology', 'Currently pursuing'],
  ['Undergraduate', 'B.Sc. Physics', 'Periyar Arts and Science College', '70%'],
  ['Higher Secondary', 'HSC · 12th Standard', 'Tamil Nadu State Board', '444 / 600 · 74%'],
  ['Secondary', 'SSLC · 10th Standard', 'Tamil Nadu State Board', '314 marks']
];

function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const ids = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];

      const currentSection = ids
        .map(id => document.getElementById(id))
        .filter(el => el && el.getBoundingClientRect().top < 170)
        .pop();

      if (currentSection) {
        setActive(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(el => {
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const nav = [
    ['home', 'Home'],
    ['about', 'About'],
    ['skills', 'Skills'],
    ['projects', 'Project'],
    ['journey', 'Journey'],
    ['contact', 'Contact']
  ];

  return (
    <div className="app">

      <div className="glow g1"></div>
      <div className="glow g2"></div>

      {/* NAVIGATION */}

      <header className="nav">

        <a className="brand" href="#home">
          <b>J.</b> JAYASURIYA<span>.</span>
        </a>

        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'links show' : 'links'}>

          {nav.map(([id, title]) => (
            <a
              key={id}
              className={active === id ? 'active' : ''}
              href={'#' + id}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}

          <a
            className="navbutton"
            href="mailto:jayasuriyasuriya811@gmail.com"
          >
            Let's talk ↗
          </a>

        </nav>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero wrap" id="home">

          <div className="heroText">

            <p className="eyebrow">
              <i></i> OPEN TO FRESHER OPPORTUNITIES
            </p>

            <p className="hello">HELLO, I'M</p>

            <h1>
              M. Jayasuriya<span>.</span>
            </h1>

            <h2>
              AI/ML Engineer <em>·</em> Full Stack Developer
            </h2>

            <p className="intro">
              An MCA student passionate about building practical
              software solutions using Python, Artificial Intelligence,
              Machine Learning, and Full Stack Development.
            </p>

            <div className="actions">

              <a className="primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="secondary" href="#contact">
                Get in touch <ArrowDown size={16} />
              </a>

            </div>

            <p className="location">
              <MapPin size={15} />
              Villupuram, Tamil Nadu
              <span>·</span>
              MCA 2025—2027
            </p>

          </div>

          {/* PROFILE PHOTO */}

          <div className="orbital">

            <div className="orbit o1"></div>
            <div className="orbit o2"></div>

            <div className="sphere">
              <img
                src="/images/profile.jpg"
                alt="M. Jayasuriya"
              />
            </div>

            <div className="float f1">
              <BrainCircuit />
              <small>AI / ML</small>
            </div>

            <div className="float f2">
              <Code2 />
              <small>FULL STACK</small>
            </div>

            <div className="orb-caption">
              BUILD WITH<br />
              <b>CURIOSITY & CODE</b>
            </div>

          </div>

          <a className="scroll" href="#about">
            SCROLL TO EXPLORE ↓
          </a>

        </section>

        {/* ABOUT SECTION */}

        <section className="wrap about" id="about">

          <div className="heading reveal">

            <p className="eyebrow">
              01 / A LITTLE INTRODUCTION
            </p>

            <h2>
              Curious mind.<br />
              <span>Practical builder.</span>
            </h2>

          </div>

          <div className="aboutGrid">

            <div className="profileIntro reveal">

              <div className="profileNumber">
                01 — PROFESSIONAL PROFILE
              </div>

              <div className="profileBigText">
                AI<span>/</span>ML
              </div>

              <h3>ENGINEER</h3>

              <div className="profileLine"></div>

              <h4>FULL STACK DEVELOPER</h4>

              <p>
                Building intelligent applications and practical
                software solutions through technology.
              </p>

              <div className="profileTags">
                <span>PYTHON</span>
                <span>MACHINE LEARNING</span>
                <span>FULL STACK</span>
              </div>

            </div>

            <div className="aboutCopy reveal">

              <h3>
                Hi, I'm Jayasuriya — an MCA student currently pursuing
                my second year and an aspiring developer.
              </h3>

              <p>
                I'm interested in Full Stack Development, Artificial
                Intelligence, Machine Learning, and Python Development.
                I enjoy learning new technologies and building practical
                projects that help me strengthen my problem-solving
                and development skills.
              </p>

              <p>
                I'm currently developing <strong>SmartSecure</strong>,
                an academic records management platform, as an
                individual project.
              </p>

              <div className="facts">

                <div>
                  <small>01</small>
                  <b>Learn continuously</b>
                  <span>Explore new tools and ideas</span>
                </div>

                <div>
                  <small>02</small>
                  <b>Build practically</b>
                  <span>Turn concepts into projects</span>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section className="band" id="skills">

          <div className="wrap">

            <div className="heading reveal">

              <p className="eyebrow">02 / MY TOOLKIT</p>

              <h2>
                Skills & <span>technologies.</span>
              </h2>

              <p className="sub">
                Technologies I have studied and explored through
                learning and project development.
              </p>

            </div>

            <div className="skillGrid">

              {skills.map(([title, items, Icon], index) => (

                <article className="skill reveal" key={title}>

                  <div className="skillTop">
                    <Icon />
                    <small>0{index + 1}</small>
                  </div>

                  <h3>{title}</h3>

                  <div className="tags">
                    {items.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* PROJECT SECTION */}

        <section className="wrap projects" id="projects">

          <div className="heading reveal">

            <p className="eyebrow">03 / SELECTED WORK</p>

            <h2>
              Building things<br />
              <span>that matter.</span>
            </h2>

          </div>

          <article className="project reveal">

            <div className="preview">

              <div className="browser">
                ● ● ●
                <span>SMARTSECURE / STUDENT PORTAL</span>
              </div>

              <div className="dash">

                <aside>
                  <b>SS.</b>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </aside>

                <div className="dashMain">

                  <small>STUDENT PORTAL</small>

                  <h3>
                    Academic records,<br />
                    in one secure place.
                  </h3>

                  <div className="stats">
                    <b>Certificates</b>
                    <b>Mark sheets</b>
                    <b>Achievements</b>
                  </div>

                  <div className="progress"></div>

                </div>

              </div>

            </div>

            <div className="projectInfo">

              <div className="projectMeta">
                <small>INDIVIDUAL PROJECT</small>
                <label>● IN PROGRESS</label>
              </div>

              <h3>SmartSecure</h3>

              <h4>
                Cloud-Based Digital Student Certificate &
                Comprehensive Academic Record Management System
              </h4>

              <p>
                A platform in development to help students manage
                academic certificates, mark sheets, and other important
                records digitally, with secure access and administration.
              </p>

              <div className="tags">
                {[
                  'Python',
                  'FastAPI',
                  'PostgreSQL',
                  'HTML',
                  'CSS',
                  'JavaScript',
                  'Machine Learning',
                  'Git & GitHub'
                ].map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="projectFoot">
                Currently in initial development
                <ArrowUpRight />
              </div>

            </div>

          </article>

        </section>

        {/* EDUCATION AND INTERNSHIP */}

        <section className="band journey" id="journey">

          <div className="wrap">

            <div className="heading reveal">

              <p className="eyebrow">
                04 / THE JOURNEY SO FAR
              </p>

              <h2>
                Education & <span>experience.</span>
              </h2>

            </div>

            <div className="journeyGrid">

              <div>

                <h3 className="columnTitle">
                  <GraduationCap /> Education
                </h3>

                <div className="timeline">

                  {education.map(([date, degree, school, note]) => (

                    <div className="timelineItem reveal" key={degree}>

                      <small>{date}</small>

                      <h4>{degree}</h4>

                      <p>{school}</p>

                      <span>{note}</span>

                    </div>

                  ))}

                </div>

              </div>

              <div className="reveal">

                <h3 className="columnTitle">
                  <BriefcaseBusiness /> Internship
                </h3>

                <div className="intern">

                  <small>ONLINE INTERNSHIP · 1 MONTH</small>

                  <h3>
                    Data Science &<br />
                    Cloud Computing
                  </h3>

                  <p>
                    Completed a one-month online internship while
                    studying in college.
                  </p>

                  <label>✓ Certificate available</label>

                  <span>
                    Organization details can be added later.
                  </span>

                </div>

                <p className="fresher">
                  <Sparkles />
                  Fresher · Looking forward to my first professional opportunity.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="wrap contact" id="contact">

          <div className="contactPanel reveal">

            <p className="eyebrow">05 / LET'S CONNECT</p>

            <h2>
              Have an opportunity<br />
              or an idea<span>?</span>
            </h2>

            <p>
              I'm open to connecting about fresher opportunities,
              development, and learning.
            </p>

            <a
              className="primary"
              href="mailto:jayasuriyasuriya811@gmail.com"
            >
              <Mail />
              jayasuriyasuriya811@gmail.com
              <ArrowUpRight />
            </a>

            <small>
              <MapPin />
              Villupuram, Tamil Nadu, India
            </small>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="wrap footer">

        <a className="brand" href="#home">
          <b>J.</b> JAYASURIYA<span>.</span>
        </a>

        <p>Designed with intent. Built with curiosity.</p>

        <small>
          © {new Date().getFullYear()} M. Jayasuriya
        </small>

      </footer>

    </div>
  );
}

export default App;

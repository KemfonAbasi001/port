import { useEffect, useRef, useState } from "react";
import me from "../assets/IMG-20251221-WA0035.jpg";

const aboutStyles = `
  .about-wrap {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    width: 90%;
  }
  .about-text-col { width: 47%; }
  .about-img-col  { width: 47%; }
  .about-heading  { font-size: 40px; }
  .about-para     { font-size: 18px; }

  @media (max-width: 767px) {
    .about-wrap {
      flex-direction: column;
      gap: 40px;
    }
    .about-text-col { width: 100%; }
    .about-img-col  { width: 100%; }
    .about-heading  { font-size: 28px; }
    .about-para     { font-size: 16px; }
    .about-stats    { margin-top: 24px; }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    .about-wrap {
      flex-direction: column;
      gap: 40px;
      align-items: flex-start;
    }
    .about-text-col { width: 100%; }
    .about-img-col  { width: 70%; align-self: center; }
    .about-heading  { font-size: 32px; }
  }
`

function SlidingNumber({ target }) {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          buildSlidingNumber(el, target);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, animated]);

  return (
    <div
      ref={ref}
      className="font-['Cookie',cursive] text-[50px] text-[#E5E5E5] flex items-start leading-none overflow-hidden h-[1.15em]"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        maskImage:       "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
      }}
    />
  );
}

function buildSlidingNumber(container, target) {
  const digits = String(target).split("");
  container.innerHTML = "";
  const cols = digits.map((d) => {
    const col = document.createElement("div");
    col.style.cssText = "overflow:hidden; height:1.15em; position:relative;";
    const strip = document.createElement("div");
    strip.style.cssText = "display:flex; flex-direction:column;";
    for (let n = 0; n <= 9; n++) {
      const cell = document.createElement("div");
      cell.style.cssText = "display:flex; align-items:center; justify-content:center; height:1.15em;";
      cell.textContent = n;
      strip.appendChild(cell);
    }
    col.appendChild(strip);
    container.appendChild(col);
    return { col, strip, target: parseInt(d) };
  });
  const plus = document.createElement("span");
  plus.style.cssText = "display:flex; align-items:center; height:1.15em; padding-left:2px;";
  plus.textContent = "+";
  container.appendChild(plus);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const cellH = cols[0].col.offsetHeight;
      cols.forEach((c, i) => {
        c.col.style.width = c.col.offsetWidth + "px";
        c.strip.style.transition = "none";
        c.strip.style.transform = "translateY(0px)";
        setTimeout(() => {
          c.strip.style.transition = "transform 1s cubic-bezier(0.34, 1.42, 0.64, 1)";
          c.strip.style.transform = `translateY(${-c.target * cellH}px)`;
        }, 80 + i * 70);
      });
    });
  });
}

function About() {
  const imgWrapperRef = useRef(null);
  const imgRef = useRef(null);
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    const current = sectionRef.current;
    if (current) observer.observe(current);
    return () => observer.disconnect();
  }, []);

  function handleMouseMove(e) {
    const wrapper = imgWrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img) return;
    const rect = wrapper.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2))  / (rect.width  / 2);
    const dy = (e.clientY - (rect.top  + rect.height / 2)) / (rect.height / 2);
    img.style.transition = "transform 0.1s ease, box-shadow 0.4s cubic-bezier(0.16,1,0.3,1)";
    img.style.transform  = `perspective(800px) rotateX(${-dy * 8}deg) rotateY(${dx * 8}deg) scale(0.9)`;
  }

  function handleMouseLeave() {
    const img = imgRef.current;
    if (!img) return;
    img.style.transition = "transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1)";
    img.style.transform  = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(0.9)";
  }

  return (
    <>
      <style>{aboutStyles}</style>
      <section ref={sectionRef} className="w-full py-20 flex justify-center items-center bg-[#0a0a0b]" id="about" style={{ overflowX: 'hidden' }}>
        <div className="about-wrap">

          {/* Text column */}
          <div
            className="about-text-col flex flex-col gap-3.5"
            style={{
              transform: inView ? 'translateX(0)' : 'translateX(-80px)',
              opacity: inView ? 1 : 0,
              transition: 'transform 0.75s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.75s ease',
            }}
          >
            <h1 className="about-heading leading-tight text-[#f6f6f7] font-semibold tracking-[-0.02em]">About Me</h1>
            <p className="about-para text-[#B5B5B5] leading-7">
              I'm a passionate designer and developer with over 5 years of experience creating digital experiences that matter. My work focuses on the intersection of aesthetics and functionality.
            </p>
            <p className="about-para text-[#B5B5B5] leading-7">
              I believe in the power of thoughtful design to solve complex problems and create meaningful connections between people and technology.
            </p>

            <div className="about-stats flex flex-row justify-between items-center w-full mt-5">
              <div className="flex flex-col w-1/2 gap-1 justify-center items-center">
                <SlidingNumber target={2} />
                <p className="text-[#B5B5B5] text-[15px]">Years Of Experience</p>
              </div>
              <div className="flex flex-col w-1/2 gap-1 justify-center items-center border-l border-[#a1a1aa]/40">
                <SlidingNumber target={30} />
                <p className="text-[#B5B5B5] text-[15px]">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Image column */}
          <div
            ref={imgWrapperRef}
            className="about-img-col rounded-xl overflow-hidden"
            style={{
              transformStyle: "preserve-3d",
              perspective: "800px",
              transform: inView ? 'translateX(0)' : 'translateX(80px)',
              opacity: inView ? 1 : 0,
              transition: 'transform 0.75s cubic-bezier(0.25,0.46,0.45,0.94) 0.1s, opacity 0.75s ease 0.1s',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              ref={imgRef}
              src={me}
              alt="Profile photo"
              className="w-full block rounded-sm"
              style={{
                transform: "perspective(800px) rotateX(0deg) rotateY(0deg) scale(0.9)",
                transition: "box-shadow 0.4s cubic-bezier(0.16,1,0.3,1)",
                willChange: "transform",
              }}
            />
          </div>

        </div>
      </section>
    </>
  );
}

export default About;
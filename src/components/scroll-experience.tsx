import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Layers, MoveUpRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { WebsitePreview } from '@/components/website-preview';

const chapters = [
  { name: 'The blueprint', title: 'Great things start\nwith a clear idea.', detail: 'Structure first. A thoughtful foundation for everything your business can become.' },
  { name: 'Your identity', title: 'Not just a website.\nYour point of view.', detail: 'Color, character, and typography turn a framework into something unmistakably yours.' },
  { name: 'The full picture', title: 'Every detail.\nWorking together.', detail: 'Real imagery. Words that connect. A first impression with a lasting impact.' },
  { name: 'Ready to bloom', title: 'From possibility\nto beautifully real.', detail: 'One cohesive experience, crafted for your business and ready for its next chapter.' },
];
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function ScrollExperience() {
  const section = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const paint = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const header = window.innerWidth <= 760 ? 73 : 91;
      const progress = motion.matches ? 1 : clamp((header - rect.top) / Math.max(1, rect.height - (window.innerHeight - header)));
      const identity = clamp((progress - .12) / .29);
      const content = clamp((progress - .35) / .3);
      const image = clamp((progress - .53) / .28);
      const polish = clamp((progress - .78) / .22);
      for (const [key, value] of Object.entries({ progress, identity, content, image, polish })) {
        element.style.setProperty(`--${key}`, String(value));
      }
      element.dataset['progress'] = progress.toFixed(3);
      setChapter(Math.min(3, Math.floor(progress * 4)));
    };
    const requestPaint = () => { if (!frame) frame = window.requestAnimationFrame(paint); };
    paint();
    setReady(true);
    window.addEventListener('scroll', requestPaint, { passive: true });
    window.addEventListener('resize', requestPaint);
    motion.addEventListener('change', requestPaint);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestPaint);
      window.removeEventListener('resize', requestPaint);
      motion.removeEventListener('change', requestPaint);
    };
  }, []);
  const jumpTo = (index: number) => {
    const element = section.current;
    if (!element) return;
    const header = window.innerWidth <= 760 ? 73 : 91;
    const start = element.getBoundingClientRect().top + window.scrollY - header;
    const travel = element.offsetHeight - (window.innerHeight - header);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: reduced ? start : start + travel * [0, .37, .68, 1][index]!, behavior: reduced ? 'instant' : 'smooth' });
  };
  const current = chapters[chapter]!;
  return <section ref={section} className="bloom-experience" aria-label="From blueprint to bloom" data-testid="scroll-experience" data-ready={ready}>
    <div className="experience-pin">
      <div className="experience-grid" aria-hidden="true" />
      <div className="experience-orbit orbit-one" aria-hidden="true" />
      <div className="experience-orbit orbit-two" aria-hidden="true" />
      <div className="experience-inner container">
        <div className="experience-topline"><span><Layers size={14}/> THE MAKING OF A FIRST IMPRESSION</span><span className="experience-scroll"><ArrowDown size={13}/> SCROLL TO CREATE</span></div>
        <div className="experience-main">
          <div className="experience-copy">
            <span className="experience-kicker">FROM BLUEPRINT TO BLOOM</span>
            <div className="experience-titles">{chapters.map((item, index) => <h2 key={item.name} aria-hidden={chapter !== index} className={chapter === index ? 'is-current' : ''}>{item.title.split('\n').map((line, i) => <span key={line}>{line}{i === 0 && <br/>}</span>)}</h2>)}</div>
            <p>{current.detail}</p>
            <div className="experience-chapter-count"><span>0{chapter + 1}</span><i/>04 <span className="experience-chapter-name">{current.name}</span></div>
          </div>
          <div className="experience-stage">
            <div className="experience-halo" aria-hidden="true"/>
            <span className="experience-measure measure-top" aria-hidden="true">DESIGNED WITH INTENTION <MoveUpRight size={12}/></span>
            <div className="experience-mockup">
              <WebsitePreview compact/>
              <div className="blueprint-overlay" aria-hidden="true"><span className="blueprint-brand">LOGO / IDENTITY</span><div className="blueprint-columns"><div><span className="blueprint-label">YOUR NEXT CHAPTER</span><i/><i/><i/><small>CONTENT / STORY</small><b/></div><div className="blueprint-image"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L100 100M100 0L0 100"/></svg><span>IMAGE / POSSIBILITY</span></div></div><span className="blueprint-footer">STRUCTURE → IDENTITY → EXPERIENCE</span></div>
            </div>
            <div className="experience-floating"><span className="experience-status-dot"/><span>Crafted. Connected. Complete.</span><ArrowUpRight size={15}/></div>
            <div className="experience-stage-caption"><span>SUMMIT REALTY GROUP</span><span>FICTIONAL CONCEPT / LIVE TRANSFORMATION</span></div>
          </div>
        </div>
        <div className="experience-bottom"><nav aria-label="Website transformation chapters">{chapters.map((item, index) => <button key={item.name} onClick={() => jumpTo(index)} aria-current={index === chapter ? 'step' : undefined}><span>0{index + 1}</span>{item.name}<i/></button>)}</nav><Link to="/booking" className="experience-cta">Your business, next <ArrowUpRight size={16}/></Link></div>
      </div>
      <div className="experience-progress" aria-hidden="true"><i/></div>
    </div>
  </section>;
}

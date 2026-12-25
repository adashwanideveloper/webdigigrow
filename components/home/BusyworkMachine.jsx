"use client";

import Image from "next/image";
import PlayButton from "@/components/home/PlayButton";
import useAuto from "@/components/home/useAuto";
import Icon from "@/components/ui/Icon";

const PIC = "/assets/img/home/machine";

function Thing({ name, className, loading }) {
  return (
    <span className={className}>
      <Image src={`${PIC}/${name}.webp`} alt="" width={420} height={420} sizes="(max-width: 1000px) 24vw, 180px" loading={loading} />
    </span>
  );
}

function Label({ side, words: [icon, title, note] }) {
  return (
    <p className={`am-label is-${side}`}>
      <i>
        <Icon name={icon} size={20} />
      </i>
      <span>
        <small>{side}</small>
        <b>{title}</b>
      </span>
      <span className="sr-only">{note}</span>
    </p>
  );
}

// One job at a time rides through the machine; the whole run is CSS, started
// again by the key. The buttons below hold all the words, so the picture
// itself is decoration.
export default function BusyworkMachine({ jobs, children }) {
  const { box, on, play, seen, setPlay, next, pick } = useAuto(jobs.length);
  const job = jobs[on];
  return (
    <div ref={box} className={`am-box${seen ? " is-seen" : ""}`}>
      <div className="am-stage">
        <div className="am-shot" aria-hidden="true">
          <Image src={`${PIC}/machine.webp`} alt="" width={2048} height={1152} quality={90} sizes="(max-width: 1000px) 215vw, 100vw" />
          <span className="am-belt is-in" />
          <span className="am-belt is-out" />
          <div key={on} className={`am-run tone-${job.tone}`}>
            <div className="am-lane is-in">
              <Thing name={`in-${job.key}`} className="am-thing" />
            </div>
            <div className="am-lane is-out">
              <Thing name={`out-${job.key}`} className="am-thing" />
            </div>
            <div className="am-screen">
              <span className="am-eyes">
                <i />
                <i />
              </span>
              <ol>
                {job.steps.map((t, i) => (
                  <li key={t} style={{ "--i": i }}>
                    <i>
                      <Icon name="check" size="1.2em" />
                    </i>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
            <Label side="in" words={job.from} />
            <Label side="out" words={job.to} />
          </div>
          <Image className="am-front is-left" src={`${PIC}/front-left.webp`} alt="" width={60} height={200} sizes="60px" />
          <Image className="am-front is-right" src={`${PIC}/front-right.webp`} alt="" width={86} height={200} sizes="86px" />
          <span className="am-lamp" />
          {/* The other things load once the machine is in view. */}
          {seen ? (
            <span className="am-store">
              {jobs.flatMap((j) => [`in-${j.key}`, `out-${j.key}`]).map((name) => (
                <Thing key={name} name={name} loading="eager" />
              ))}
            </span>
          ) : null}
          <span className="am-puffs">
            <i />
            <i />
            <i />
          </span>
        </div>
        {children}
      </div>

      <div className="am-jobs">
        <div role="group" aria-label="What the machine does">
          {jobs.map((j, i) => (
            <button key={j.key} type="button" className={`tone-${j.tone}`} aria-pressed={i === on} onClick={() => pick(i)}>
              {[j.from, j.to].map(([icon, title, note], n) => (
                <span key={title}>
                  <i>
                    <Icon name={icon} size={20} />
                  </i>
                  <span>
                    <span className="sr-only">{n ? "becomes " : ""}</span>
                    <b>{title}</b>
                    <small>{note}</small>
                  </span>
                </span>
              ))}
              {i === on && play ? <i key={on} className="am-timer" onAnimationEnd={next} /> : null}
            </button>
          ))}
        </div>
        <PlayButton play={play} setPlay={setPlay} what="the machine" />
      </div>
    </div>
  );
}

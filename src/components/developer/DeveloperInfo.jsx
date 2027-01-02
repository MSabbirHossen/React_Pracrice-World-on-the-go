import { useState } from "react";
import { DEVELOPER_NAME, PROFILES, PROJECTS, outside } from "./developerData";
import { BrandMark } from "./BrandMark";
import { DeveloperContact } from "./DeveloperContact";
import { ICONS, PHOTO } from "./developerImages";
import { TEXT } from "./developerText";
import "./developer.css";

const ProjectIcon = ({ id, name }) =>
  ICONS[id] ? (
    <img className="dev-icon" src={ICONS[id]} alt="" width="44" height="44" />
  ) : (
    <span className="dev-icon dev-letter" aria-hidden="true">
      {name[0]}
    </span>
  );

const LinkRow = ({ link, mark, title, text, tip }) => (
  <li>
    <a {...outside(link)} className="dev-row" data-tip={tip}>
      {mark}
      <span className="dev-row-text">
        <bdi className="dev-row-title">{title}</bdi>
        <bdi dir="ltr" className="dev-row-note">
          {text}
        </bdi>
      </span>
      <svg className="dev-arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 7h10v10M7 17 17 7" />
      </svg>
    </a>
  </li>
);

/** Who made this app: the same page in every project, in the colours of the app around it. */
export function DeveloperInfo({ lang = "en" }) {
  const [open, setOpen] = useState(false);
  const text = TEXT[lang] ?? TEXT.en;

  return (
    <div className="dev-info">
      <header className="dev-head">
        <img src={PHOTO} alt="" width="96" height="96" />
        <h1>
          <bdi>{DEVELOPER_NAME}</bdi>
        </h1>
        <p>{text.role}</p>
        <p className="dev-place">{text.location}</p>
      </header>

      <section className="dev-tile">
        <h2>{text.overview}</h2>
        <p>{text.about}</p>
        <div id="dev-more" hidden={!open}>
          {text.more.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <button
          type="button"
          className="dev-toggle"
          aria-expanded={open}
          aria-controls="dev-more"
          onClick={() => setOpen(!open)}
        >
          {open ? text.showLess : text.readMore}
        </button>
      </section>

      <DeveloperContact text={text} />

      <section className="dev-tile">
        <h2>{text.projects}</h2>
        <ul className="dev-rows">
          {PROJECTS.map((project) => (
            <LinkRow
              key={project.id}
              link={project.site}
              mark={<ProjectIcon {...project} />}
              title={project.name}
              tip={text.open.replace("{app}", project.name)}
              text={project.site.replace(/^https:\/\/|\/$/g, "")}
            />
          ))}
        </ul>
      </section>

      <ul className="dev-profiles">
        {PROFILES.map((profile) => (
          <li key={profile.id}>
            <a
              {...outside(profile.link)}
              aria-label={text.links[profile.id]}
              data-tip={text.links[profile.id]}
            >
              <BrandMark {...profile} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

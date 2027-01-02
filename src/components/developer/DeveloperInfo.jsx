import { useState } from "react";
import { CHATS, DEVELOPER_NAME, PROFILES, PROJECTS } from "./developerData";
import { ICONS, PHOTO } from "./developerImages";
import { TEXT } from "./developerText";
import "./developer.css";

const GLOBE =
  "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8 8 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.7a14.7 14.7 0 0 1-.1 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.8-5.6a16.5 16.5 0 0 0 0-4h3.4a8 8 0 0 1 0 4z";

// Mail links open the mail app; everything else opens in a new tab.
const outside = (link) =>
  link.startsWith("mailto:")
    ? { href: link }
    : { href: link, target: "_blank", rel: "noopener noreferrer" };

const BrandMark = ({ color, path }) => (
  <span className="dev-mark" style={{ background: color }} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d={path ?? GLOBE} />
    </svg>
  </span>
);

const ProjectIcon = ({ id, name }) =>
  ICONS[id] ? (
    <img className="dev-icon" src={ICONS[id]} alt="" width="44" height="44" />
  ) : (
    <span className="dev-icon dev-letter" aria-hidden="true">
      {name[0]}
    </span>
  );

const LinkRow = ({ link, mark, title, text }) => (
  <li>
    <a {...outside(link)} className="dev-row">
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

      <section className="dev-tile">
        <h2>{text.direct}</h2>
        <ul className="dev-rows">
          {CHATS.map((chat) => (
            <LinkRow
              key={chat.id}
              link={chat.link}
              mark={<BrandMark {...chat} />}
              title={text.links[chat.id]}
              text={chat.handle}
            />
          ))}
        </ul>
      </section>

      <section className="dev-tile">
        <h2>{text.projects}</h2>
        <ul className="dev-rows">
          {PROJECTS.map((project) => (
            <LinkRow
              key={project.id}
              link={project.site}
              mark={<ProjectIcon {...project} />}
              title={project.name}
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
              title={text.links[profile.id]}
            >
              <BrandMark {...profile} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

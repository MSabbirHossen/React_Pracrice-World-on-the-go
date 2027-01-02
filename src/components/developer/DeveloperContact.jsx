import { useState } from "react";
import { BrandMark } from "./BrandMark";
import { CHATS, messageLink } from "./developerData";

/** One message, written here and sent from the visitor's own WhatsApp, Telegram or email. */
export function DeveloperContact({ text }) {
  const [picked, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [via, setVia] = useState("whatsapp");

  // A reason picked before the language changed no longer counts
  const reason = text.reasons.includes(picked) ? picked : "";
  const subject = reason ? `${reason} · ${text.subject}` : text.subject;
  const sendLabel =
    via === "email" ? text.sendEmail : via === "telegram" ? text.sendTelegram : text.sendWhatsapp;

  const send = () => {
    const chat = CHATS.find(({ id }) => id === via);
    if (!chat) return;
    const link = messageLink(chat.link, subject, message.trim());
    // A mail link must not leave an empty tab behind
    if (via === "email") window.open(link, "_self");
    else window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="dev-tile">
      <h2>{text.direct}</h2>
      <form
        className="dev-form"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
      >
        <fieldset className="dev-reasons">
          <legend className="dev-sr">{text.reason}</legend>
          {text.reasons.map((item) => (
            <label key={item} className="dev-reason">
              <input
                type="radio"
                name="dev-reason"
                value={item}
                checked={reason === item}
                onChange={() => setReason(item)}
              />
              {item}
            </label>
          ))}
        </fieldset>
        <textarea
          aria-label={text.placeholder}
          dir="auto"
          rows={3}
          maxLength={1000}
          required
          placeholder={text.placeholder}
          value={message}
          onChange={(event) => {
            // Spaces alone are not a message
            event.target.setCustomValidity(event.target.value.trim() ? "" : text.placeholder);
            setMessage(event.target.value);
          }}
        />
        <div className="dev-actions">
          <fieldset className="dev-logos">
            <legend className="dev-sr">{text.sendVia}</legend>
            {CHATS.map((chat) => (
              <label
                key={chat.id}
                className="dev-logo"
                data-tip={`${text.links[chat.id]}\n${chat.handle}`}
              >
                <input
                  type="radio"
                  name="dev-via"
                  value={chat.id}
                  aria-label={text.links[chat.id]}
                  checked={via === chat.id}
                  onChange={() => setVia(chat.id)}
                />
                <BrandMark {...chat} />
              </label>
            ))}
          </fieldset>
          <button type="submit" className="dev-send" aria-label={sendLabel} title={sendLabel}>
            {text.send}
          </button>
        </div>
      </form>
    </section>
  );
}

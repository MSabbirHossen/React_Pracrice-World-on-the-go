import { useState } from "react";
import { BrandMark } from "./BrandMark";
import { CHATS, messageLink } from "./developerData";

/** A message that the visitor sends from their own WhatsApp or email. */
export function DeveloperMessage({ text }) {
  const [message, setMessage] = useState("");
  const [via, setVia] = useState("whatsapp");

  const send = () => {
    const chat = CHATS.find(({ id }) => id === via);
    if (!chat) return;
    const link = messageLink(chat.link, text.subject, message.trim());
    if (via === "email") window.location.href = link;
    else window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="dev-tile">
      <h2 id="dev-message">{text.message}</h2>
      <p className="dev-note">{text.messageNote}</p>
      <form
        className="dev-form"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
      >
        <textarea
          aria-labelledby="dev-message"
          dir="auto"
          rows={4}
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
        <fieldset className="dev-choices">
          <legend className="dev-sr">{text.sendVia}</legend>
          {["whatsapp", "email"].map((id) => (
            <label key={id} className="dev-choice">
              <input
                type="radio"
                name="dev-via"
                value={id}
                checked={via === id}
                onChange={() => setVia(id)}
              />
              {CHATS.filter((chat) => chat.id === id).map((chat) => (
                <BrandMark key={chat.id} {...chat} />
              ))}
              {text.links[id]}
            </label>
          ))}
        </fieldset>
        <button type="submit" className="dev-send">
          {via === "email" ? text.sendEmail : text.sendWhatsapp}
        </button>
      </form>
    </section>
  );
}

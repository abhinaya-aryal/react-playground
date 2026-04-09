import type React from "react";
import type { Contact, MessageAction } from "../_types";

type ChatProps = {
  contact: Contact;
  message: string;
  dispatch: React.Dispatch<MessageAction>;
};

export default function Chat({ contact, message, dispatch }: ChatProps) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={"Chat to " + contact.name}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
          dispatch({
            type: "edited_message",
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(`${message} from ${contact.email}`);
          dispatch({
            type: "sent_message",
          });
        }}
      >
        Send to {contact.email}
      </button>
    </section>
  );
}

export type Contact = {
  id: number;
  name: string;
  email: string;
};

export type Message = {
  selectedId: number;
  messages: Record<number, string>;
};

export type MessageAction =
  | { type: "changed_selection"; contactId: number }
  | {
      type: "edited_message";
      message: string;
    }
  | {
      type: "sent_message";
    };

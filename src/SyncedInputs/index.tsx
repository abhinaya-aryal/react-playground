import React, { useState } from "react";

export default function SyncedInputs() {
  const [text, setText] = useState("");

  return (
    <>
      <Input label="First input" text={text} setText={setText} />
      <Input label="Second input" text={text} setText={setText} />
    </>
  );
}

type InputProps = {
  label: string;
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
};

function Input({ label, text, setText }: InputProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
  }

  return (
    <label>
      {label} <input value={text} onChange={handleChange} />
    </label>
  );
}

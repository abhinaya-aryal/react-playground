import { useState, useEffect } from "react";

async function fetchBio(person: string, signal: AbortSignal) {
  const delay = person === "Bob" ? 2000 : 200;

  return new Promise<string>((resolve, reject) => {
    const timeout = setTimeout(() => {
      resolve("This is " + person + "’s bio.");
    }, delay);

    signal.addEventListener("abort", () => {
      clearTimeout(timeout);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}

export default function FetchEffects() {
  const [person, setPerson] = useState("Alice");
  const [bio, setBio] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    setBio(null);

    fetchBio(person, signal)
      .then((result) => {
        setBio(result);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      });

    return () => {
      controller.abort();
    };
  }, [person]);

  return (
    <>
      <select
        value={person}
        onChange={(e) => {
          setPerson(e.target.value);
        }}
      >
        <option value="Alice">Alice</option>
        <option value="Bob">Bob</option>
        <option value="Taylor">Taylor</option>
      </select>

      <hr />

      <p>
        <i>{bio ?? "Loading..."}</i>
      </p>
    </>
  );
}

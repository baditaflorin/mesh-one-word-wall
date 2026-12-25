import { useState } from "react";
import { MeshNameInput, useNamedPeer, useSharedResponses } from "@baditaflorin/mesh-common";
import type { MeshConfig, YRoom } from "@baditaflorin/mesh-common";

type Props = { room: YRoom | null; config: MeshConfig };
export function Feature({ room, config }: Props) {
  const wall = useSharedResponses(room, "one-word-wall");
  const named = useNamedPeer(config, room);
  const [word, setWord] = useState("");
  const submit = () => {
    if (wall.submit(word)) setWord("");
  };
  const from = (peerId: string) => (peerId === room?.peerId ? "you" : named.nameOf(peerId)?.trim());
  return (
    <main className="sheet">
      <header>
        <h1>One-word wall</h1>
        <p>How is everyone today? One word each, on one wall.</p>
      </header>
      <section>
        <label>
          Your word
          <input
            value={word}
            maxLength={40}
            onChange={(event) => setWord(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") submit();
            }}
          />
        </label>
        <MeshNameInput
          label="Your name, if you want it under the word"
          value={named.name}
          onChange={named.setName}
          maxLength={32}
        />
        <div className="row">
          <button type="button" className="main" onClick={submit} disabled={!room || !word.trim()}>
            Share word
          </button>
        </div>
      </section>
      <section aria-live="polite" aria-label="Shared wall">
        <h2>
          {wall.responses.length
            ? `${wall.responses.length} word${wall.responses.length === 1 ? "" : "s"}`
            : "No words yet"}
        </h2>
        <ul className="wall">
          {wall.responses.map((response) => (
            <li key={response.peerId}>
              <strong>{response.text}</strong>
              {from(response.peerId) && <span className="note">{from(response.peerId)}</span>}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

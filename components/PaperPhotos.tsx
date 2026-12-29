"use client";

import { useEffect, useRef, useState } from "react";
import { openPhoto } from "@/lib/blackout/image";
import { labelInSentence } from "@/lib/labels";
import { PAPER_KINDS, PAPER_LABELS, type PaperKind } from "@/lib/types";
import { BlackoutEditor } from "./BlackoutEditor";
import { Hinglish } from "./Hinglish";
import { useT } from "./Language";
import { PaperIcon } from "./PaperSheet";
import styles from "./photos.module.css";

const HELP: Record<PaperKind, string> = {
  pan: "The income tax card",
  passbook: "The first page, with the name and account number",
  pf: "From the employer or the EPFO website",
  death_certificate: "From the registrar or municipal office",
};

export type Photos = Partial<Record<PaperKind, Blob>>;

function Thumbnail({ photo }: { photo: Blob }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const next = URL.createObjectURL(photo);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [photo]);
  return url ? <img className={styles.thumbnail} src={url} alt="" /> : null;
}

interface Props {
  reading: boolean;
  onPhotos: (photos: Photos) => void;
  onType: () => void;
}

export function PaperPhotos({ reading, onPhotos, onType }: Props) {
  const t = useT();
  const [agreed, setAgreed] = useState(false);
  const [started, setStarted] = useState(false);
  const [photos, setPhotos] = useState<Photos>({});
  const [editing, setEditing] = useState<{ kind: PaperKind; image: ImageBitmap } | null>(null);
  const [opening, setOpening] = useState<PaperKind | null>(null);
  const [error, setError] = useState<{ kind: PaperKind; message: string } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const count = Object.keys(photos).length;

  useEffect(() => {
    if (started && !editing) heading.current?.focus();
  }, [started, editing]);

  const choose = async (kind: PaperKind, file: File | undefined) => {
    if (!file) return;
    setError(null);
    setOpening(kind);
    try {
      setEditing({ kind, image: await openPhoto(file) });
    } catch (cause) {
      setError({ kind, message: cause instanceof Error ? cause.message : "We could not open this file." });
    } finally {
      setOpening(null);
    }
  };

  const closeEditor = () => {
    editing?.image.close();
    setEditing(null);
  };

  if (!started) {
    return (
      <>
        <h1>
          <Hinglish>{t("Use your own *kaagaz*")}</Hinglish>
        </h1>
        <p>{t("Before you add photos, please read this.")}</p>
        <ul className={styles.terms}>
          <li>
            <strong>{t("Your photos stay on this phone or computer.")}</strong>{" "}
            {t("They are read here, not sent to us or anyone else, and not saved.")}
          </li>
          <li>
            <strong>{t("You check every letter.")}</strong>{" "}
            {t("Reading can get letters wrong, so compare each name with the paper.")}
          </li>
          <li>
            <strong>{t("We never ask for an Aadhaar number, an OTP, a password or money.")}</strong>{" "}
            {t("You can black out an Aadhaar number on the next screen.")}
          </li>
        </ul>
        <label className={styles.consent}>
          <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
          <span>{t("I understand, and I am allowed to use these papers.")}</span>
        </label>
        <div className={styles.actions}>
          <button type="button" className="button" disabled={!agreed} onClick={() => setStarted(true)}>
            {t("Add photos")}
          </button>
          <button type="button" className="button secondary" onClick={onType}>
            {t("Type the details instead")}
          </button>
        </div>
      </>
    );
  }

  if (editing) {
    return (
      <BlackoutEditor
        image={editing.image}
        label={t(labelInSentence(editing.kind))}
        onCancel={closeEditor}
        onDone={(photo) => {
          setPhotos((all) => ({ ...all, [editing.kind]: photo }));
          closeEditor();
        }}
      />
    );
  }

  return (
    <>
      <h1 ref={heading} tabIndex={-1}>
        <Hinglish>{t("Add the *kaagaz* you have")}</Hinglish>
      </h1>
      <p>{t("One clear, straight photo of each paper, in good light. It is fine if some are missing.")}</p>
      <ul className={styles.papers}>
        {PAPER_KINDS.map((kind) => {
          const photo = photos[kind];
          return (
            <li key={kind}>
              {photo ? <Thumbnail photo={photo} /> : <PaperIcon kind={kind} />}
              <div className={styles.paperText}>
                <h2>{t(PAPER_LABELS[kind])}</h2>
                <p>{t(opening === kind ? "Opening the photo" : photo ? "Ready" : HELP[kind])}</p>
              </div>
              <div className={styles.paperActions}>
                <label className="button secondary" data-disabled={opening !== null || undefined}>
                  {photo ? t("Change") : t("Add photo")}
                  <span className="visually-hidden"> {t("of the {0}", t(labelInSentence(kind)))}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="visually-hidden"
                    disabled={opening !== null}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      event.target.value = "";
                      void choose(kind, file);
                    }}
                  />
                </label>
                {photo && (
                  <button
                    type="button"
                    className={styles.remove}
                    onClick={() => {
                      setPhotos(({ [kind]: _removed, ...rest }) => rest);
                      heading.current?.focus();
                    }}
                  >
                    {t("Remove")}
                    <span className="visually-hidden"> {t("the {0}", t(labelInSentence(kind)))}</span>
                  </button>
                )}
              </div>
              {error?.kind === kind && (
                <p role="alert" className={styles.error}>
                  {t(error.message)}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" className="button" disabled={count === 0 || reading} onClick={() => onPhotos(photos)}>
        {reading ? t("Reading your photos") : t("Read my photos")}
      </button>
      <p role="status">{reading && t("This can take up to a minute the first time.")}</p>
    </>
  );
}

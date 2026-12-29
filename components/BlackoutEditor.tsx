"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { boxFromDrag, exportRedacted, type Box, type Point } from "@/lib/blackout/image";
import { useT } from "./Language";
import styles from "./photos.module.css";

const STEPS: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

interface Props {
  image: ImageBitmap;
  label: string;
  onDone: (photo: Blob) => void;
  onCancel: () => void;
}

export function BlackoutEditor({ image, label, onDone, onCancel }: Props) {
  const t = useT();
  const canvas = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [drag, setDrag] = useState<{ from: Point; to: Point } | null>(null);
  const [preview, setPreview] = useState<{ photo: Blob; url: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (preview) return;
    canvas.current?.getContext("2d")?.drawImage(image, 0, 0);
  }, [image, preview]);

  useEffect(() => {
    heading.current?.focus();
  }, [preview]);

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview.url);
  }, [preview]);

  const pointAt = (event: PointerEvent): Point => {
    const area = canvas.current!.getBoundingClientRect();
    return {
      x: ((event.clientX - area.left) / area.width) * image.width,
      y: ((event.clientY - area.top) / area.height) * image.height,
    };
  };

  const place = (box: Box) => ({
    left: `${(box.x / image.width) * 100}%`,
    top: `${(box.y / image.height) * 100}%`,
    width: `${(box.width / image.width) * 100}%`,
    height: `${(box.height / image.height) * 100}%`,
  });

  const finishDrag = () => {
    if (!drag) return;
    const box = boxFromDrag(drag.from, drag.to, image);
    setDrag(null);
    // Ignore taps that were not meant as a box.
    if (box.width > image.width * 0.01 && box.height > image.height * 0.005) setBoxes((all) => [...all, box]);
  };

  const addBox = () => {
    const width = image.width * 0.4;
    const height = image.height * 0.08;
    setBoxes((all) => [...all, { x: (image.width - width) / 2, y: (image.height - height) / 2, width, height }]);
  };

  const moveBox = (event: KeyboardEvent, index: number) => {
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      setBoxes((all) => all.filter((_, i) => i !== index));
      heading.current?.focus();
      return;
    }
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const dx = step.x * image.width * 0.02;
    const dy = step.y * image.height * 0.02;
    const resize = event.shiftKey;
    setBoxes((all) =>
      all.map((box, i) => {
        if (i !== index) return box;
        if (resize) {
          return {
            ...box,
            width: Math.min(Math.max(box.width + dx, image.width * 0.02), image.width - box.x),
            height: Math.min(Math.max(box.height + dy, image.height * 0.02), image.height - box.y),
          };
        }
        return {
          ...box,
          x: Math.min(Math.max(box.x + dx, 0), image.width - box.width),
          y: Math.min(Math.max(box.y + dy, 0), image.height - box.height),
        };
      }),
    );
  };

  const showPreview = async () => {
    setBusy(true);
    setError(null);
    try {
      const photo = await exportRedacted(image, boxes);
      setPreview({ photo, url: URL.createObjectURL(photo) });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not prepare this photo.");
    } finally {
      setBusy(false);
    }
  };

  if (preview) {
    return (
      <section aria-labelledby="editor-heading">
        <h2 id="editor-heading" ref={heading} tabIndex={-1}>
          {t("Check your {0} photo", label)}
        </h2>
        <p>{t("This is the copy Kadi will read. Look closely. Can you still read an Aadhaar number anywhere?")}</p>
        {/* A local blob, so next/image has nothing to optimise. */}
        <img className={styles.preview} src={preview.url} alt={t("Your {0} with the hidden parts in black", label)} />
        <div className={styles.actions}>
          <button type="button" className="button" onClick={() => onDone(preview.photo)}>
            {t("No, keep this photo")}
          </button>
          <button type="button" className="button secondary" onClick={() => setPreview(null)}>
            {t("Yes, hide more")}
          </button>
        </div>
      </section>
    );
  }

  const current = drag && boxFromDrag(drag.from, drag.to, image);

  return (
    <section aria-labelledby="editor-heading">
      <h2 id="editor-heading" ref={heading} tabIndex={-1}>
        {t("Hide any Aadhaar number")}
      </h2>
      <p>{t("Drag across the number to cover it in black. If there is no Aadhaar number, go on without a box.")}</p>
      <div className={styles.stage}>
        <div className={styles.photo}>
          <canvas
            ref={canvas}
            width={image.width}
            height={image.height}
            role="img"
            aria-label={t("Your {0} photo", label)}
            onPointerDown={(event) => {
              if (event.button !== 0 || !event.isPrimary) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              const point = pointAt(event);
              setDrag({ from: point, to: point });
            }}
            onPointerMove={(event) => {
              if (drag && event.isPrimary) setDrag({ ...drag, to: pointAt(event) });
            }}
            onPointerUp={finishDrag}
            onPointerCancel={() => setDrag(null)}
          />
          {boxes.map((box, index) => (
            <button
              key={index}
              type="button"
              className={styles.box}
              style={place(box)}
              aria-label={t(
                "Black box {0}. Arrow keys move it, Shift and arrow keys resize it, Delete removes it.",
                index + 1,
              )}
              onKeyDown={(event) => moveBox(event, index)}
            />
          ))}
          {current && <div className={styles.box} style={place(current)} />}
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className="button secondary" onClick={addBox}>
          {t("Add a box")}
        </button>
        <button
          type="button"
          className="button secondary"
          disabled={boxes.length === 0}
          onClick={() => setBoxes((all) => all.slice(0, -1))}
        >
          {t("Undo last box")}
        </button>
      </div>
      {error && (
        <p role="alert" className={styles.error}>
          {t(error)}
        </p>
      )}
      <div className={styles.actions}>
        <button type="button" className="button" disabled={busy} onClick={showPreview}>
          {busy ? t("Preparing the photo") : t("See the copy")}
        </button>
        <button type="button" className="button secondary" onClick={onCancel}>
          {t("Cancel")}
        </button>
      </div>
    </section>
  );
}

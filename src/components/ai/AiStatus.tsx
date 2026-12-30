"use client";

import { useT } from "@/lib/i18n/client";
interface Props {
  loading: boolean;
  /** What the AI is doing now */
  text: string;
  error: string;
}

/** Shown while the AI writes, or after a fault. */
const AiStatus = ({ loading, text, error }: Props) => {
  const t = useT();
  return (
    <div role="status">
      {loading && (
        <div className="panel mt-6 flex items-center gap-5 p-6">
          <span aria-hidden className="flex gap-1.5">
            {["bg-sun", "bg-brand", "bg-leaf-bright"].map((color, index) => (
              <span
                key={color}
                style={{ animationDelay: `${index * 150}ms` }}
                className={`size-4 animate-bounce rounded-full ${color}`}
              />
            ))}
          </span>
          <p>
            <span className="font-bold">{text}</span>{" "}
            <span className="text-muted">
              {t("This can take up to a minute.")}
            </span>
          </p>
        </div>
      )}
      {error && !loading && (
        <p className="mt-6 rounded-2xl bg-coral-soft p-5 font-bold text-coral">
          {t(error)}
        </p>
      )}
    </div>
  );
};

export default AiStatus;

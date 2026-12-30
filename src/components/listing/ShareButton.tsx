"use client";

import { CheckIcon, ShareIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import { useT } from "@/lib/i18n/client";

/** Opens the share menu of the phone, or copies the address. */
const ShareButton = ({ title }: { title: string }) => {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // The user closed the menu, or the browser does not allow copying.
    }
  };

  return (
    <button
      onClick={() => void share()}
      className="btn border-2 border-white/50 hover:bg-white hover:text-brand"
    >
      {copied ? (
        <CheckIcon className="size-5" aria-hidden />
      ) : (
        <ShareIcon className="size-5" aria-hidden />
      )}
      <span role="status">{copied ? t("Link copied") : t("Share")}</span>
    </button>
  );
};

export default ShareButton;

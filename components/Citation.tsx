"use client";

import React, { memo, useCallback } from "react";
import { sources } from "@/data/sources";

interface CitationProps {
  number: string | number;
  id?: string;
}

function CitationInner({ number, id }: CitationProps) {
  const sourceIndex =
    typeof number === "number" ? number - 1 : parseInt(String(number), 10) - 1;
  const source = sources[sourceIndex];
  const tipId = `cite-tip-${number}`;

  const scrollToFootnote = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("nguon-trich-dan");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <span className="citation-wrapper">
      <a
        href="#nguon-trich-dan"
        onClick={scrollToFootnote}
        className="citation-mark"
        aria-describedby={source ? tipId : undefined}
      >
        <sup id={id ?? `cite-ref-${number}`}>{number}</sup>
      </a>

      {source && (
        <span id={tipId} role="tooltip" className="citation-tooltip">
          <span className="tooltip-header">Nguồn tài liệu {number}</span>
          <span className="tooltip-body">{source.text}</span>
          <span className="tooltip-footer">{source.url}</span>
        </span>
      )}
    </span>
  );
}

const Citation = memo(CitationInner);
export default Citation;

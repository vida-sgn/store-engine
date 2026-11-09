"use client";

export interface SpacerProps {
  /** ارتفاع فضای خالی به پیکسل */
  height?: number;
}

/**
 * فاصله‌گذار؛ معادل «Spacer» المنتور.
 * هیچ محتوایی ندارد و فقط فضای خالی می‌سازد؛ انتخابش در بیلدر با outline خود Puck انجام می‌شود.
 */
export const Spacer = ({ height = 32 }: SpacerProps) => <div aria-hidden style={{ height }} />;

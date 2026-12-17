"use client";

import { QRCodeSVG } from "qrcode.react";
import { cn } from "@/lib/utils";

interface PixQrCodeProps {
  value?: string;
  size?: number;
  title?: string;
  className?: string;
}

const DEFAULT_PIX_QR_VALUE =
  "00020126430014BR.GOV.BCB.PIX0121memeamajair@gmail.com5204000053039865802BR5925JAIR COSTA DOS SANTOS JUN6009SAO PAULO622605224AI9HH2TYZ2RrurEPzj6qx6304481B";

export function PixQrCode({
  value = DEFAULT_PIX_QR_VALUE,
  size = 168,
  title = "QR Code PIX",
  className,
}: Readonly<PixQrCodeProps>) {
  return (
    <QRCodeSVG
      value={value}
      size={size}
      level="M"
      marginSize={1}
      bgColor="transparent"
      fgColor="#3e070f"
      title={title}
      aria-label={title}
      className={cn("h-full w-full", className)}
    />
  );
}

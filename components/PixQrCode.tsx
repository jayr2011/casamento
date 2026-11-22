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
  "https://casamento-jair-aimee.example/pix/casamento.jairyaimee@gmail.com";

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

"use client";

import { ArrowClockwiseIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function OfflineRetryButton() {
  return (
    <Button
      type="button"
      variant="primary"
      size="pill"
      onClick={() => window.location.reload()}
    >
      <ArrowClockwiseIcon className="h-4.5 w-4.5" weight="bold" aria-hidden="true" />
      <span>Tentar novamente</span>
    </Button>
  );
}

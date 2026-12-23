"use client";

import { useState } from "react";
import { TrashIcon } from "@phosphor-icons/react";
import type { InviteStatus } from "@/components/rsvp/rsvp-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Invite } from "./admin-api";
import { STATUS_LABELS } from "./admin-config";
import { InviteCopyButtons } from "./InviteCopyButtons";

type StatusFilter = "todos" | InviteStatus;

const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "pendente", label: "Pendentes" },
  { value: "confirmado", label: "Confirmados" },
  { value: "recusado", label: "Recusados" },
];

const STATUS_BADGE_VARIANT: Record<InviteStatus, "secondary" | "outline" | "tertiary"> = {
  confirmado: "secondary",
  pendente: "outline",
  recusado: "tertiary",
};

interface AdminInviteListProps {
  invites: Invite[] | null;
  listError?: string;
  reloading: boolean;
  onToast: (kind: "success" | "error", message: string) => void;
  onDeleteRequest: (invite: Invite) => void;
  onReload: () => void;
}

export function AdminInviteList({
  invites,
  listError,
  reloading,
  onToast,
  onDeleteRequest,
  onReload,
}: AdminInviteListProps) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<StatusFilter>("todos");

  const termo = busca.trim().toLowerCase();
  const filtrados = (invites ?? []).filter((invite) => {
    if (filtro !== "todos" && invite.status !== filtro) return false;
    if (termo && !invite.nome.toLowerCase().includes(termo)) return false;
    return true;
  });

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline-sm text-headline-sm text-primary">Convidados</h2>
          <Button
            type="button"
            variant="surface"
            size="sm"
            onClick={onReload}
            disabled={reloading}
            className="uppercase tracking-wider"
          >
            {reloading ? "Atualizando..." : "Atualizar"}
          </Button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome..."
            aria-label="Buscar convidado por nome"
            className="sm:max-w-xs"
          />
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por status">
            {FILTER_OPTIONS.map((opcao) => (
              <button
                key={opcao.value}
                type="button"
                onClick={() => setFiltro(opcao.value)}
                aria-pressed={filtro === opcao.value}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1.5 font-label-sm text-label-sm uppercase tracking-wider transition-colors",
                  filtro === opcao.value
                    ? "bg-primary-container text-on-primary"
                    : "bg-surface-container text-on-surface-variant hover:text-on-surface",
                )}
              >
                {opcao.label}
              </button>
            ))}
          </div>
        </div>

        {listError ? (
          <p role="alert" className="font-body-sm text-body-sm text-error">
            {listError}
          </p>
        ) : null}

        {invites === null && !listError ? (
          <p className="font-body-sm text-body-sm text-on-surface-variant">Carregando...</p>
        ) : null}

        {invites !== null && filtrados.length === 0 ? (
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {invites.length === 0
              ? "Nenhum convite criado ainda."
              : "Nenhum convite encontrado com esses filtros."}
          </p>
        ) : null}

        <ul className="flex flex-col divide-y divide-outline-variant/30">
          {filtrados.map((invite) => (
            <li
              key={invite.codigo}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 flex-1 basis-40">
                <p className="truncate font-body-md text-body-md font-semibold text-on-surface">
                  {invite.nome}
                </p>
                <p className="font-body-sm text-body-sm tracking-[0.18em] text-on-surface-variant">
                  {invite.codigo}
                </p>
              </div>
              <Badge variant={STATUS_BADGE_VARIANT[invite.status]}>
                {STATUS_LABELS[invite.status]}
              </Badge>
              <div className="flex items-center gap-1">
                <InviteCopyButtons invite={invite} onToast={onToast} />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  title="Excluir convite"
                  aria-label={`Excluir convite de ${invite.nome}`}
                  onClick={() => onDeleteRequest(invite)}
                  className="h-9 w-9 text-error"
                >
                  <TrashIcon className="h-4 w-4" weight="regular" aria-hidden="true" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

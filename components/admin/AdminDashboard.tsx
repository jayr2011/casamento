"use client";

import { useState } from "react";
import { SignOutIcon, XIcon } from "@phosphor-icons/react";
import { LiquidGlassToast } from "@/components/LiquidGlassToast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Invite } from "./admin-api";
import { AdminCreateCard } from "./AdminCreateCard";
import { AdminInviteList } from "./AdminInviteList";
import { InviteCopyButtons } from "./InviteCopyButtons";
import { useAdminInvites } from "./useAdminInvites";
import { useToast } from "./useToast";

interface AdminDashboardProps {
  token: string;
  onLogout: () => void;
  onUnauthorized: () => void;
}

export function AdminDashboard({ token, onLogout, onUnauthorized }: AdminDashboardProps) {
  const { invites, listError, reloading, reload, createBatch, remove } = useAdminInvites(
    token,
    onUnauthorized,
  );
  const { toast, visible, showToast } = useToast();
  const [lastCreated, setLastCreated] = useState<Invite[]>([]);
  const [pendingDelete, setPendingDelete] = useState<Invite | null>(null);
  const [deleting, setDeleting] = useState(false);

  const contagens = {
    total: invites?.length ?? 0,
    confirmado: invites?.filter((c) => c.status === "confirmado").length ?? 0,
    pendente: invites?.filter((c) => c.status === "pendente").length ?? 0,
    recusado: invites?.filter((c) => c.status === "recusado").length ?? 0,
  };

  function handleToast(kind: "success" | "error", message: string) {
    showToast({ kind, message });
  }

  function handleCreated(criados: Invite[]) {
    setLastCreated(criados);
    showToast({
      kind: "success",
      message: criados.length === 1 ? "1 convite criado!" : `${criados.length} convites criados!`,
    });
  }

  async function handleConfirmDelete() {
    if (!pendingDelete || deleting) return;
    setDeleting(true);
    try {
      await remove(pendingDelete.codigo);
      showToast({ kind: "success", message: `Convite de ${pendingDelete.nome} excluído.` });
      setLastCreated((prev) => prev.filter((c) => c.codigo !== pendingDelete.codigo));
      setPendingDelete(null);
    } catch (error) {
      showToast({
        kind: "error",
        message: error instanceof Error ? error.message : "Não foi possível excluir o convite.",
      });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
          {(
            [
              ["Total", contagens.total],
              ["Confirmados", contagens.confirmado],
              ["Pendentes", contagens.pendente],
              ["Recusados", contagens.recusado],
            ] as const
          ).map(([rotulo, valor]) => (
            <Card key={rotulo} className="p-4 text-center">
              <p className="font-headline-md text-headline-md text-primary">{valor}</p>
              <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                {rotulo}
              </p>
            </Card>
          ))}
        </div>
        <Button
          type="button"
          variant="surface"
          size="sm"
          onClick={onLogout}
          className="uppercase tracking-wider gap-1.5"
        >
          <SignOutIcon className="h-4 w-4" weight="regular" aria-hidden="true" />
          Sair
        </Button>
      </div>

      <AdminCreateCard
        onCreate={createBatch}
        onCreated={handleCreated}
        onError={(message) => showToast({ kind: "error", message })}
      />

      {lastCreated.length > 0 ? (
        <Card className="p-5 sm:p-6 border-secondary/40">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-headline-sm text-headline-sm text-primary">
                Criados agora — copie e envie
              </h2>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Limpar lista de criados agora"
                onClick={() => setLastCreated([])}
                className="h-8 w-8"
              >
                <XIcon className="h-4 w-4" weight="regular" aria-hidden="true" />
              </Button>
            </div>
            <ul className="flex flex-col divide-y divide-outline-variant/30">
              {lastCreated.map((invite) => (
                <li
                  key={invite.codigo}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2"
                >
                  <div className="min-w-0 flex-1 basis-40">
                    <p className="truncate font-body-md text-body-md font-semibold text-on-surface">
                      {invite.nome}
                    </p>
                    <p className="font-body-sm text-body-sm tracking-[0.18em] text-on-surface-variant">
                      {invite.codigo}
                    </p>
                  </div>
                  <InviteCopyButtons invite={invite} onToast={handleToast} />
                </li>
              ))}
            </ul>
          </div>
        </Card>
      ) : null}

      <AdminInviteList
        invites={invites}
        listError={listError}
        reloading={reloading}
        onToast={handleToast}
        onDeleteRequest={setPendingDelete}
        onReload={() => void reload()}
      />

      <Dialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open && !deleting) setPendingDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-left">Excluir convite</DialogTitle>
            <DialogDescription className="text-left">
              {pendingDelete ? (
                <>
                  Excluir o convite de{" "}
                  <span className="font-semibold text-on-surface">{pendingDelete.nome}</span> (
                  {pendingDelete.codigo})? O código deixará de funcionar imediatamente e esta ação
                  não pode ser desfeita.
                </>
              ) : null}
            </DialogDescription>
          </DialogHeader>

          {pendingDelete && pendingDelete.status !== "pendente" ? (
            <p
              role="alert"
              className="rounded-lg bg-error-container/60 px-4 py-3 font-body-sm text-body-sm text-on-error-container"
            >
              Atenção: este convite já tem resposta registrada (
              {pendingDelete.status === "confirmado" ? "presença confirmada" : "presença recusada"}
              ).
            </p>
          ) : null}

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="surface"
              disabled={deleting}
              onClick={() => setPendingDelete(null)}
            >
              Cancelar
            </Button>
            <Button type="button" disabled={deleting} onClick={handleConfirmDelete}>
              {deleting ? "Excluindo..." : "Excluir convite"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <LiquidGlassToast toast={toast} visible={visible} />
    </div>
  );
}

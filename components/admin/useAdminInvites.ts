"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminApiError, createInvites, deleteInvite, listInvites, type Invite } from "./admin-api";

function errorMessage(error: unknown) {
  return error instanceof Error && error.message
    ? error.message
    : "Não foi possível concluir a operação agora. Tente novamente.";
}

function isUnauthorized(error: unknown) {
  return error instanceof AdminApiError && error.unauthorized;
}

export function useAdminInvites(token: string, onUnauthorized: () => void) {
  const [invites, setInvites] = useState<Invite[] | null>(null);
  const [listError, setListError] = useState<string>();
  const [reloading, setReloading] = useState(false);

  const reload = useCallback(async () => {
    setReloading(true);
    try {
      const lista = await listInvites(token);
      setInvites(lista);
      setListError(undefined);
    } catch (error) {
      if (isUnauthorized(error)) {
        onUnauthorized();
      } else {
        setListError(errorMessage(error));
      }
    } finally {
      setReloading(false);
    }
  }, [token, onUnauthorized]);

  useEffect(() => {
    void reload();
  }, [reload]);

  async function createBatch(nomes: string[]) {
    try {
      const criados = await createInvites(token, nomes);
      await reload();
      return criados;
    } catch (error) {
      if (isUnauthorized(error)) onUnauthorized();
      throw error;
    }
  }

  async function remove(codigo: string) {
    try {
      await deleteInvite(token, codigo);
      setInvites((prev) => (prev ? prev.filter((c) => c.codigo !== codigo) : prev));
    } catch (error) {
      if (isUnauthorized(error)) onUnauthorized();
      throw error;
    }
  }

  return { invites, listError, reloading, reload, createBatch, remove };
}

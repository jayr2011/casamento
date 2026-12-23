"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { PlusIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Invite } from "./admin-api";
import { parseNamesInput } from "./admin-config";

interface AdminCreateCardProps {
  onCreate: (nomes: string[]) => Promise<Invite[]>;
  onCreated: (criados: Invite[]) => void;
  onError: (message: string) => void;
}

export function AdminCreateCard({ onCreate, onCreated, onError }: AdminCreateCardProps) {
  const [nomesRaw, setNomesRaw] = useState("");
  const [creating, setCreating] = useState(false);

  const nomes = parseNamesInput(nomesRaw);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (creating || nomes.length === 0) return;

    setCreating(true);
    try {
      const criados = await onCreate(nomes);
      setNomesRaw("");
      onCreated(criados);
    } catch (error) {
      onError(error instanceof Error ? error.message : "Não foi possível criar os convites.");
    } finally {
      setCreating(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <h2 className="font-headline-sm text-headline-sm text-primary">Criar convites</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Um nome por linha. Todos são criados de uma vez e já aparecem na lista abaixo.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="nomes-convidados">Nomes dos convidados</Label>
          <Textarea
            id="nomes-convidados"
            disabled={creating}
            value={nomesRaw}
            onChange={(e) => setNomesRaw(e.target.value)}
            placeholder={"Maria Silva\nJoão Santos\nAna Oliveira"}
            rows={4}
          />
        </div>

        <Button
          type="submit"
          size="pill"
          disabled={creating || nomes.length === 0}
          className="h-auto w-auto self-start px-6 py-3 uppercase tracking-wider gap-2"
        >
          <PlusIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
          {creating
            ? "Criando..."
            : nomes.length > 0
              ? `Criar ${nomes.length} ${nomes.length === 1 ? "convite" : "convites"}`
              : "Criar convites"}
        </Button>
      </form>
    </Card>
  );
}

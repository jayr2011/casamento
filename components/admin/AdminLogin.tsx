"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { listInvites } from "./admin-api";

function errorMessage(error: unknown) {
  return error instanceof Error && error.message
    ? error.message
    : "Não foi possível validar o token. Tente novamente.";
}

interface AdminLoginProps {
  notice?: string;
  onLogin: (token: string) => void;
}

export function AdminLogin({ notice, onLogin }: AdminLoginProps) {
  const [token, setToken] = useState("");
  const [error, setError] = useState<string>();
  const [validating, setValidating] = useState(false);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const limpo = token.trim();
    if (!limpo || validating) return;

    setValidating(true);
    setError(undefined);

    try {
      await listInvites(limpo);
      onLogin(limpo);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setValidating(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md p-6 sm:p-8">
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <h2 className="font-headline-sm text-headline-sm text-primary">Acesso restrito</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Informe o token administrativo para gerenciar os convites.
          </p>
        </div>

        {notice ? (
          <p role="status" className="font-body-sm text-body-sm text-secondary">
            {notice}
          </p>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="admin-token">Token administrativo</Label>
          <Input
            id="admin-token"
            type="password"
            autoComplete="off"
            required
            disabled={validating}
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Cole o token aqui"
          />
        </div>

        {error ? (
          <p role="alert" className="font-body-sm text-body-sm text-error">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          size="pill"
          disabled={validating || !token.trim()}
          className="h-auto w-auto self-start px-6 py-3 uppercase tracking-wider gap-2"
        >
          {validating ? "Validando..." : "Entrar"}
          <ArrowRightIcon className="h-4 w-4" weight="regular" aria-hidden="true" />
        </Button>

        <p className="font-body-sm text-body-sm text-on-surface-variant">
          O token fica salvo apenas nesta aba do navegador e é descartado ao fechá-la.
        </p>
      </form>
    </Card>
  );
}

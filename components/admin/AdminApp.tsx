"use client";

import { use, useState } from "react";
import { browser } from "react-dom";
import { ADMIN_TOKEN_STORAGE_KEY } from "./admin-config";
import { AdminDashboard } from "./AdminDashboard";
import { AdminLogin } from "./AdminLogin";

export function AdminApp() {
  use(browser("A administração é renderizada apenas no navegador."));

  const [token, setToken] = useState<string | null>(() =>
    sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY),
  );
  const [loginNotice, setLoginNotice] = useState<string>();

  function handleLogin(novoToken: string) {
    sessionStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, novoToken);
    setLoginNotice(undefined);
    setToken(novoToken);
  }

  function handleLogout(aviso?: string) {
    sessionStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    setLoginNotice(aviso);
    setToken(null);
  }

  if (!token) {
    return <AdminLogin notice={loginNotice} onLogin={handleLogin} />;
  }

  return (
    <AdminDashboard
      token={token}
      onLogout={() => handleLogout()}
      onUnauthorized={() => handleLogout("Sua sessão expirou. Entre novamente.")}
    />
  );
}

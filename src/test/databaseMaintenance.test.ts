import { describe, expect, it, vi } from "vitest";
import { createMaintenanceFetch, isDatabaseWriteAction, shouldBlockDatabaseRequest } from "@/lib/databaseMaintenance";

const origin = "https://clinic.example";
const url = (path: string) => new URL(path, origin);

describe("temporary database write suspension", () => {
  it.each(["POST", "PATCH", "PUT", "DELETE"])("blocks %s without reaching the database", async method => {
    const original = vi.fn<typeof fetch>();
    const notify = vi.fn();
    const guarded = createMaintenanceFetch(original, origin, notify, true);
    const result = await guarded(url("/rest/v1/patients"), { method });
    expect(result.status).toBe(503);
    expect(original).not.toHaveBeenCalled();
    expect(notify).toHaveBeenCalledOnce();
  });

  it.each(["GET", "HEAD"])("preserves %s consultations", async method => {
    const response = new Response("[]");
    const original = vi.fn<typeof fetch>().mockResolvedValue(response);
    const notify = vi.fn();
    expect(await createMaintenanceFetch(original, origin, notify)(url("/rest/v1/receivables"), { method })).toBe(response);
    expect(original).toHaveBeenCalledOnce();
    expect(notify).not.toHaveBeenCalled();
  });

  it.each(["import_pagbank_receivables", "delete_import_batch", "generate_commission_payables", "set_clinic_member_permission", "unknown_function"])("blocks mutating or unknown RPC %s even via GET", name => {
    expect(shouldBlockDatabaseRequest(url(`/rest/v1/rpc/${name}`), "POST", origin)).toBe(true);
    expect(shouldBlockDatabaseRequest(url(`/rest/v1/rpc/${name}`), "GET", origin)).toBe(true);
  });

  it("preserves explicitly read-only RPC previews", () => {
    expect(shouldBlockDatabaseRequest(url("/rest/v1/rpc/preview_commissions"), "POST", origin)).toBe(false);
  });

  it("blocks user management and attachment changes", () => {
    expect(shouldBlockDatabaseRequest(url("/functions/v1/manage-clinic-users"), "POST", origin)).toBe(true);
    expect(shouldBlockDatabaseRequest(url("/storage/v1/object/patrimony-photos/photo.jpg"), "POST", origin)).toBe(true);
    expect(shouldBlockDatabaseRequest(url("/storage/v1/object/clinical-attachments"), "DELETE", origin)).toBe(true);
  });

  it("preserves storage consultations", () => {
    expect(shouldBlockDatabaseRequest(url("/storage/v1/object/list/clinical-attachments"), "POST", origin)).toBe(false);
    expect(shouldBlockDatabaseRequest(url("/storage/v1/object/sign/clinical-attachments/photo.jpg"), "POST", origin)).toBe(false);
    expect(shouldBlockDatabaseRequest(url("/storage/v1/object/public/photo.jpg"), "GET", origin)).toBe(false);
  });

  it("allows sign-in, session refresh and sign-out but blocks registration and profile changes", () => {
    expect(shouldBlockDatabaseRequest(url("/auth/v1/token?grant_type=password"), "POST", origin)).toBe(false);
    expect(shouldBlockDatabaseRequest(url("/auth/v1/token?grant_type=refresh_token"), "POST", origin)).toBe(false);
    expect(shouldBlockDatabaseRequest(url("/auth/v1/logout"), "POST", origin)).toBe(false);
    expect(shouldBlockDatabaseRequest(url("/auth/v1/user"), "GET", origin)).toBe(false);
    expect(shouldBlockDatabaseRequest(url("/auth/v1/user"), "PUT", origin)).toBe(true);
    expect(shouldBlockDatabaseRequest(url("/auth/v1/signup"), "POST", origin)).toBe(true);
  });

  it.each([
    ["/rest/v1/patients", "POST"],
    ["/rest/v1/patients", "PATCH"],
    ["/rest/v1/patients", "DELETE"],
    ["/rest/v1/rpc/import_pagbank_receivables", "POST"],
    ["/functions/v1/manage-clinic-users", "POST"],
    ["/storage/v1/object/clinical-attachments/file.pdf", "POST"],
    ["/auth/v1/user", "PUT"],
  ])("allows %s %s without a maintenance notice by default", async (path, method) => {
    const response = new Response("{}");
    const original = vi.fn<typeof fetch>().mockResolvedValue(response);
    const notify = vi.fn();
    const guarded = createMaintenanceFetch(original, origin, notify);
    expect(await guarded(url(path), { method })).toBe(response);
    expect(original).toHaveBeenCalledWith(url(path), { method });
    expect(notify).not.toHaveBeenCalled();
  });

  it("restores original requests when the switch is off", async () => {
    const response = new Response("{}");
    const original = vi.fn<typeof fetch>().mockResolvedValue(response);
    const notify = vi.fn();
    const guarded = createMaintenanceFetch(original, origin, notify, false);
    expect(await guarded(url("/rest/v1/patients"), { method: "DELETE" })).toBe(response);
    expect(original).toHaveBeenCalledOnce();
    expect(notify).not.toHaveBeenCalled();
  });

  it("does not block unrelated hosts", () => {
    expect(shouldBlockDatabaseRequest(new URL("https://other.example/rest/v1/items"), "POST", origin)).toBe(false);
  });

  it.each(["Novo lançamento", "Editar", "Salvar", "Excluir", "Baixar", "Fechar Caixa", "Importar", "Atualizar"])("stops the %s control before its action", label => {
    expect(isDatabaseWriteAction(label)).toBe(true);
  });

  it.each(["Atualizar registros", "Gerar PDF", "Exportar Excel", "Cancelar", "Selecionar caixa", "Entrar"])("keeps %s available", label => {
    expect(isDatabaseWriteAction(label)).toBe(false);
  });
});
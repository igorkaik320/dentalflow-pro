// Re-enable application writes by changing this single switch to false.
export const DATABASE_WRITES_PAUSED = false;
export const DATABASE_PAUSED_MESSAGE = "Não foi possível concluir a operação: as chamadas de gravação no banco de dados estão temporariamente suspensas. Verifique a disponibilidade do serviço e a licença do banco com o responsável. Nenhum dado foi alterado.";

const readOnlyRpcs = new Set(["preview_commissions"]);

export function shouldBlockDatabaseRequest(url: URL, method: string, backendOrigin: string) {
  if (url.origin !== backendOrigin) return false;
  const path = decodeURIComponent(url.pathname);
  const verb = method.toUpperCase();
  if (path.startsWith("/rest/v1/rpc/")) {
    return !readOnlyRpcs.has(path.slice("/rest/v1/rpc/".length));
  }
  if (path.startsWith("/functions/v1/")) return true;
  if (path.startsWith("/rest/v1/")) return !["GET", "HEAD", "OPTIONS"].includes(verb);
  if (path.startsWith("/storage/v1/")) {
    // Listing objects and generating signed read URLs are consultations, not writes.
    if (verb === "POST" && /^\/storage\/v1\/object\/(list|sign)\//.test(path)) return false;
    return !["GET", "HEAD", "OPTIONS"].includes(verb);
  }
  if (path.startsWith("/auth/v1/admin")) return true;
  return (path === "/auth/v1/user" && !["GET", "HEAD", "OPTIONS"].includes(verb))
    || (path === "/auth/v1/signup" && verb === "POST");
}

export function isDatabaseWriteAction(label: string) {
  const text = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  return /^(novo|nova|novos|novas|cadastrar|criar|editar|salvar|excluir|remover|baixar|importar|confirmar importacao|abrir caixa|fechar caixa|alterar senha|trocar senha|definir senha|atualizar senha)(\s|$)/.test(text)
    || text === "atualizar";
}

export function createMaintenanceFetch(
  original: typeof fetch,
  backendOrigin: string,
  notify: () => void,
  paused = DATABASE_WRITES_PAUSED,
): typeof fetch {
  return async (input, init) => {
    const request = typeof input === "object" && "url" in input ? input : undefined;
    const url = new URL(request?.url ?? String(input), backendOrigin);
    const method = init?.method ?? request?.method ?? "GET";
    if (paused && shouldBlockDatabaseRequest(url, method, backendOrigin)) {
      notify();
      return new Response(JSON.stringify({
        code: "DATABASE_WRITES_PAUSED", message: DATABASE_PAUSED_MESSAGE,
        details: "Modo de consulta temporário.", hint: null,
      }), { status: 503, headers: { "Content-Type": "application/json" } });
    }
    return original(input, init);
  };
}
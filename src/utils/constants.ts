/**
 * Constantes da aplicação
 * Domínio permitido para login institucional UFPE.
 */

/** Sufixo de e-mail permitido para acesso à plataforma */
export const ALLOWED_EMAIL_DOMAIN = '@ufpe.br';

/** Mensagem exibida quando o usuário tenta entrar com e-mail não institucional */
export const RESTRICTED_ACCESS_MESSAGE =
  'Acesso restrito a contas institucionais da UFPE (@ufpe.br).';

/** Verifica se o e-mail pertence ao domínio @ufpe.br */
export function isAllowedEmail(email: string | null | undefined): boolean {
  if (!email || typeof email !== 'string') return false;
  return email.trim().toLowerCase().endsWith(ALLOWED_EMAIL_DOMAIN);
}

import { findDestination } from './destinations';
import type { Destination, DestinationLanguage, Module, Conversation } from './types';

export interface Resolved {
  dest: Destination;
  lang: DestinationLanguage;
  module?: Module;
  conversation?: Conversation;
}

export function resolve(
  destId?: string,
  langCode?: string,
  moduleId?: string,
  convId?: string,
): Resolved | null {
  const dest = destId ? findDestination(destId) : undefined;
  if (!dest) return null;
  const lang = dest.content.find((c) => c.code === langCode);
  if (!lang) return null;
  const module = lang.modules.find((m) => m.id === moduleId);
  const conversation = module?.conversations.find((c) => c.id === convId);
  return { dest, lang, module, conversation };
}

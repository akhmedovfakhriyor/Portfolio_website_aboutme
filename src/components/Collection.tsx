import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Layers } from 'lucide-react';

const storageKey = 'portfolio.collected.v1';
const Collection = createContext({
  cards: new Set<string>(),
  collect: (_id: string) => {},
});

function readCards(): Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(ids)) return new Set(ids.filter(id => typeof id === 'string'));
  } catch { /* Storage can be disabled in private windows. */ }
  return new Set();
}

export function CollectionProvider({children}: {children: ReactNode}) {
  const [cards, setCards] = useState(readCards);
  function collect(id: string) {
    if (cards.has(id)) return;
    const next = new Set(cards).add(id);
    setCards(next);
    try { localStorage.setItem(storageKey, JSON.stringify([...next])); }
    catch { /* Keep this session's progress in memory. */ }
  }
  return <Collection.Provider value={{cards, collect}}>{children}</Collection.Provider>;
}

export function useCollectOnOpen(id?: string) {
  const {collect} = useContext(Collection);
  useEffect(() => { if (id) collect(id); }, [id, collect]);
}

export function useCollected(id: string) {
  return useContext(Collection).cards.has(id);
}

export function CollectionCount({works}: {works: {id: string}[]}) {
  const {cards} = useContext(Collection);
  const count = works.filter(work => cards.has(work.id)).length;
  return <span className="collection-count" aria-live="polite" title="Open a card to add it to your collection">
    <Layers size={15}/> {count} / {works.length} collected
  </span>;
}

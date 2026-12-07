"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import toast from "react-hot-toast";

import { getProduct } from "@/data/products";
import type { Product } from "@/types/product";

/* ------------------------------------------------------------------ */
/*  Tiny localStorage-backed store (no backend – the cart lives in the  */
/*  customer's browser and survives refreshes).                         */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = "sri-gowri-cart-v1";

type StoredItem = { slug: string; qty: number };

const EMPTY: StoredItem[] = [];
let cache: StoredItem[] | null = null;
const listeners = new Set<() => void>();

function sanitize(value: unknown): StoredItem[] {
  if (!Array.isArray(value)) return EMPTY;
  return value
    .filter(
      (v): v is StoredItem =>
        !!v && typeof v.slug === "string" && Number.isInteger(v.qty) && v.qty > 0,
    )
    .map((v) => ({ slug: v.slug, qty: Math.min(v.qty, 99) }));
}

function read(): StoredItem[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? sanitize(JSON.parse(raw)) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: StoredItem[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage may be blocked (private mode) – the cart still works in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = null; // another tab changed the cart
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/* ------------------------------------------------------------------ */

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: Product, qty?: number, opts?: { silent?: boolean }) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [isOpen, setIsOpen] = useState(false);

  const lines = useMemo<CartLine[]>(
    () =>
      stored.flatMap((item) => {
        const product = getProduct(item.slug);
        return product ? [{ product, qty: item.qty }] : [];
      }),
    [stored],
  );

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const add = useCallback<CartContextValue["add"]>((product, qty = 1, opts) => {
    const current = read();
    const existing = current.find((i) => i.slug === product.slug);
    write(
      existing
        ? current.map((i) =>
            i.slug === product.slug ? { ...i, qty: Math.min(i.qty + qty, 99) } : i,
          )
        : [...current, { slug: product.slug, qty: Math.min(qty, 99) }],
    );
    if (!opts?.silent) toast.success("Added to your bag");
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    const current = read();
    write(
      qty <= 0
        ? current.filter((i) => i.slug !== slug)
        : current.map((i) => (i.slug === slug ? { ...i, qty: Math.min(qty, 99) } : i)),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    write(read().filter((i) => i.slug !== slug));
  }, []);

  const clear = useCallback(() => write(EMPTY), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ lines, count, subtotal, isOpen, open, close, add, setQty, remove, clear }),
    [lines, count, subtotal, isOpen, open, close, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

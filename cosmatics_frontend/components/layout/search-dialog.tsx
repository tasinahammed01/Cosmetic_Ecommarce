"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { shopProducts } from "@/data/shop-products";
import { gsap } from "@/lib/gsap";
import { normalizeSearchText, searchProducts } from "@/lib/product-search";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { SearchResultRow } from "./search-result-row";

const popularSearches = ["Lip Tint", "Korean Skin Care", "Serum", "Sunscreen", "Fragrance", "New Arrivals"];
const resultLimit = 6;

type Phase = "closed" | "opening" | "open" | "closing";

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const dialogHeader = useRef<HTMLElement>(null);
  const searchField = useRef<HTMLDivElement>(null);
  const resultsContent = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const phaseRef = useRef<Phase>("opening");
  const [phase, setPhaseState] = useState<Phase>("opening");
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = normalizeSearchText(deferredQuery);
  const results = useMemo(() => normalizedQuery ? searchProducts(shopProducts, normalizedQuery).slice(0, resultLimit) : [], [normalizedQuery]);
  const totalResults = useMemo(() => normalizedQuery ? searchProducts(shopProducts, normalizedQuery).length : 0, [normalizedQuery]);

  const setPhase = useCallback((nextPhase: Phase) => {
    phaseRef.current = nextPhase;
    setPhaseState(nextPhase);
  }, []);

  const finishClose = useCallback(() => {
    timeline.current?.kill();
    timeline.current = null;
    setQuery("");
    setActiveIndex(-1);
    setPhase("closed");
    onClose();
  }, [onClose, setPhase]);

  const requestClose = useCallback(() => {
    if (phaseRef.current === "closing" || phaseRef.current === "closed") return;
    setPhase("closing");
    root.current?.focus({ preventScroll: true });
    if (reducedMotion) {
      gsap.to(root.current, { opacity: 0, duration: .01, overwrite: "auto", onComplete: finishClose });
      return;
    }
    const activeTimeline = timeline.current;
    if (!activeTimeline) {
      finishClose();
      return;
    }
    activeTimeline.eventCallback("onReverseComplete", finishClose);
    activeTimeline.timeScale(1.8).reverse();
  }, [finishClose, reducedMotion, setPhase]);

  const reopen = useCallback(() => {
    if (phaseRef.current !== "closing") return;
    timeline.current?.eventCallback("onReverseComplete", null);
    setPhase("opening");
    timeline.current?.timeScale(1).play();
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }, [setPhase]);

  const navigate = (href: string) => {
    requestClose();
    router.push(href);
  };
  const searchFor = (value: string) => {
    setQuery(value);
    setActiveIndex(-1);
    requestAnimationFrame(() => input.current?.focus());
  };

  useEffect(() => {
    const wasLocked = document.body.classList.contains("overflow-hidden");
    document.body.classList.add("overflow-hidden");
    const keydown = (event: KeyboardEvent) => {
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash = !event.ctrlKey && !event.metaKey && !event.altKey && event.key === "/";
      if ((shortcut || slash) && phaseRef.current === "closing") {
        event.preventDefault();
        reopen();
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
      }
      if (event.key === "Tab" && dialog.current && phaseRef.current !== "closing") {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>("button, a, input")].filter((element) => element.tabIndex !== -1);
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", keydown);
    return () => {
      if (!wasLocked) document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", keydown);
    };
  }, [reopen, requestClose]);

  useGSAP(() => {
    if (!root.current || !backdrop.current || !dialog.current) return;
    timeline.current?.kill();
    if (reducedMotion) {
      gsap.set(backdrop.current, { opacity: 1 });
      gsap.set(dialog.current, { autoAlpha: 1, y: 0, scale: 1, boxShadow: "0 26px 80px rgb(33 26 24 / 20%)" });
      gsap.set([dialogHeader.current, searchField.current, ...gsap.utils.toArray<HTMLElement>("[data-search-intro-item]")], { opacity: 1, y: 0 });
      const frame = requestAnimationFrame(() => {
        setPhase("open");
        input.current?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
    const duration = reducedMotion ? .01 : .48;
    const opening = gsap.timeline({
      paused: true,
      defaults: { overwrite: "auto" },
      onComplete: () => {
        setPhase("open");
        input.current?.focus({ preventScroll: true });
      },
    });
    opening
      .fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: reducedMotion ? .01 : .28, ease: "power2.out" }, 0)
      .fromTo(dialog.current, {
        autoAlpha: 0,
        y: reducedMotion ? 0 : 26,
        scale: reducedMotion ? 1 : .985,
        boxShadow: "0 12px 30px rgb(33 26 24 / 0%)",
      }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        boxShadow: "0 26px 80px rgb(33 26 24 / 20%)",
        duration,
        ease: "power3.out",
      }, .04)
      .fromTo([dialogHeader.current, searchField.current], {
        opacity: 0,
        y: reducedMotion ? 0 : 8,
      }, {
        opacity: 1,
        y: 0,
        duration: reducedMotion ? .01 : .3,
        stagger: reducedMotion ? 0 : .055,
        ease: "power3.out",
      }, .14)
      .call(() => {
        if (phaseRef.current !== "closing") input.current?.focus({ preventScroll: true });
      }, undefined, reducedMotion ? .01 : .32)
      .fromTo("[data-search-intro-item]", {
        opacity: 0,
        y: reducedMotion ? 0 : 7,
      }, {
        opacity: 1,
        y: 0,
        duration: reducedMotion ? .01 : .18,
        stagger: reducedMotion ? 0 : .015,
        ease: "power3.out",
      }, .24);
    timeline.current = opening;
    opening.play(0);
    return () => {
      opening.kill();
      if (timeline.current === opening) timeline.current = null;
    };
  }, { scope: root, dependencies: [reducedMotion] });

  useGSAP(() => {
    if (phaseRef.current === "closing" || !resultsContent.current) return;
    gsap.fromTo(resultsContent.current, {
      opacity: reducedMotion ? .9 : .72,
      y: reducedMotion ? 0 : 4,
    }, {
      opacity: 1,
      y: 0,
      duration: reducedMotion ? .01 : .19,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, { scope: root, dependencies: [normalizedQuery, results.length, reducedMotion] });

  const activeId = activeIndex >= 0 ? `search-result-${results[activeIndex]?.id}` : undefined;
  const viewAllHref = `/shop?${new URLSearchParams({ q: query.trim() }).toString()}`;
  const closing = phase === "closing";

  return (
    <div ref={root} tabIndex={-1} className="fixed inset-0 z-[80] outline-none" data-search-phase={phase}>
      <div ref={backdrop} aria-hidden className="absolute inset-0 bg-ink/45 opacity-0" onMouseDown={requestClose} />
      <div
        ref={dialog}
        id="product-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-dialog-title"
        aria-busy={closing}
        inert={closing ? true : undefined}
        className="absolute inset-0 flex min-h-0 flex-col border-border bg-background opacity-0 shadow-2xl sm:inset-x-4 sm:bottom-auto sm:top-[8vh] sm:mx-auto sm:max-h-[84vh] sm:max-w-3xl sm:rounded-[1.75rem] sm:border"
      >
        <header ref={dialogHeader} className="flex shrink-0 items-center justify-between gap-4 border-b hairline px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] opacity-0 sm:px-7 sm:py-5">
          <div><p className="eyebrow text-accent">Find your ritual</p><h2 id="search-dialog-title" className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">Search Tasnuhaa</h2></div>
          <button onClick={requestClose} aria-label="Close product search" className="focus-ring grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-ink/5"><X className="size-5" /></button>
        </header>

        <div ref={searchField} className="shrink-0 px-4 py-4 opacity-0 sm:px-7 sm:py-5">
          <form role="search" onSubmit={(event) => { event.preventDefault(); if (results[activeIndex]) navigate(`/product/${results[activeIndex].slug}`); else if (normalizedQuery) navigate(viewAllHref); }}>
            <label htmlFor="site-search" className="sr-only">Search products, brands and categories</label>
            <div className="group flex min-h-14 items-center gap-3 rounded-[1rem] border hairline bg-white/45 px-3 transition-[border-color,background-color] duration-300 focus-within:border-accent focus-within:bg-white">
              <Search aria-hidden className="size-5 shrink-0 text-muted transition-colors duration-300 group-focus-within:text-accent" />
              <input
                ref={input}
                id="site-search"
                type="search"
                role="combobox"
                aria-autocomplete="list"
                aria-controls="product-search-results"
                aria-expanded={Boolean(normalizedQuery)}
                aria-activedescendant={activeId}
                value={query}
                onChange={(event) => { setQuery(event.target.value); setActiveIndex(-1); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && results[activeIndex]) {
                    event.preventDefault();
                    navigate(`/product/${results[activeIndex].slug}`);
                    return;
                  }
                  if (!results.length) return;
                  if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(index + 1, results.length - 1)); }
                  if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(index - 1, -1)); }
                }}
                placeholder="Search products, brands and categories"
                enterKeyHint="search"
                spellCheck={false}
                autoCapitalize="none"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-3 text-base outline-none sm:text-lg"
              />
              {query && <button type="button" onClick={() => { setQuery(""); setActiveIndex(-1); input.current?.focus(); }} aria-label="Clear search" className="focus-ring grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-accent"><X className="size-4" /></button>}
              <kbd className="hidden rounded-md border hairline px-2 py-1 text-[.62rem] text-muted lg:block">Esc</kbd>
            </div>
          </form>
          <p aria-live="polite" aria-atomic="true" className="sr-only">{normalizedQuery ? `${totalResults} ${totalResults === 1 ? "result" : "results"} found` : "Search suggestions available"}</p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-7">
          <div ref={resultsContent} id="product-search-results">
            {!normalizedQuery ? <div>
              <h3 data-search-intro-item className="text-xs font-bold uppercase tracking-[.12em]">Popular searches</h3>
              <div className="mt-4 flex flex-wrap gap-2">{popularSearches.map((item) => <button data-search-intro-item key={item} onClick={() => searchFor(item)} className="focus-ring min-h-11 rounded-full border hairline px-4 text-xs font-semibold transition hover:border-accent hover:text-accent">{item}</button>)}</div>
              <div data-search-intro-item className="mt-8 flex items-center justify-between"><h3 className="text-xs font-bold uppercase tracking-[.12em]">Suggested products</h3><button onClick={() => navigate("/shop")} className="focus-ring min-h-11 text-xs underline underline-offset-4">Browse all</button></div>
              <div className="mt-2" role="list">{shopProducts.filter(({ isFeatured, inStock }) => isFeatured && inStock).slice(0, 3).map((product) => <div data-search-intro-item key={product.id}><SearchResultRow id={`suggested-${product.id}`} product={product} query="" active={false} onSelect={requestClose} /></div>)}</div>
            </div> : results.length ? <div>
              <div className="flex items-center justify-between gap-4"><h3 className="text-xs font-bold uppercase tracking-[.12em]">Products</h3><p className="text-xs text-muted">{totalResults} {totalResults === 1 ? "match" : "matches"}</p></div>
              <div role="listbox" aria-label="Product search results" className="mt-2">{results.map((product, index) => <SearchResultRow key={product.id} id={`search-result-${product.id}`} product={product} query={query} active={index === activeIndex} onSelect={requestClose} />)}</div>
              <button onClick={() => navigate(viewAllHref)} className="focus-ring my-4 flex min-h-12 w-full items-center justify-between border-y hairline px-2 text-left text-sm font-semibold"><span>View all results for “{query.trim()}”</span><ArrowRight className="size-4" /></button>
            </div> : <div className="py-10 text-center sm:py-14"><h3 className="font-serif text-4xl font-medium">No beauty matches found</h3><p className="mt-3 text-sm text-muted">Try a product name, brand or category.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><button onClick={() => searchFor("")} className="focus-ring min-h-11 rounded-full bg-ink px-5 text-xs font-bold text-white">Clear search</button><button onClick={() => navigate("/shop")} className="focus-ring min-h-11 rounded-full border hairline px-5 text-xs font-bold">Browse all products</button></div><div className="mt-7 flex flex-wrap justify-center gap-2">{["Skin Care", "Makeup", "Fragrance"].map((item) => <button key={item} onClick={() => searchFor(item)} className="focus-ring min-h-11 px-3 text-xs text-muted underline underline-offset-4">{item}</button>)}</div></div>}
          </div>
        </div>
      </div>
    </div>
  );
}

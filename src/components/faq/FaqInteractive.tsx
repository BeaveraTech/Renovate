"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Minus, Plus, Search, X } from "lucide-react";
import type { FaqBlock, FaqCategory, FaqItem } from "@/content/faq";
import { faqCategories, faqPage } from "@/content/faq";

const skippedQuestions = faqCategories.flatMap((category) =>
  category.items.filter((item) => item.answer === null).map((item) => item.question),
);

let hasWarnedAboutSkippedQuestions = false;

type FaqAnsweredItem = FaqItem & { answer: FaqBlock[] };
type FaqAnsweredCategory = Omit<FaqCategory, "items"> & { items: FaqAnsweredItem[] };

function hasApprovedAnswer(item: FaqItem): item is FaqAnsweredItem {
  return item.answer !== null;
}

function normalizeSearchText(text: string) {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

function getAnswerText(blocks: FaqBlock[]) {
  return blocks
    .map((block) =>
      block.type === "p"
        ? block.text
        : block.items.map((item) => `${item.label ?? ""} ${item.text}`).join(" "),
    )
    .join(" ");
}

function renderAnswer(blocks: FaqBlock[]) {
  return blocks.map((block, index) => {
    if (block.type === "p") {
      return (
        <p key={`paragraph-${index}`} className="text-body text-pretty text-textdark">
          {block.text}
        </p>
      );
    }

    return (
      <ul
        key={`list-${index}`}
        className="list-disc space-y-stack-sm pl-pad-lg text-body text-pretty text-textdark"
      >
        {block.items.map((item, itemIndex) => (
          <li key={`${item.label ?? "item"}-${itemIndex}`}>
            {item.label && <span className="font-semibold">{item.label} </span>}
            {item.text}
          </li>
        ))}
      </ul>
    );
  });
}

interface FaqQuestionProps {
  item: FaqAnsweredItem;
  open: boolean;
  onToggle: () => void;
}

function FaqQuestion({ item, open, onToggle }: FaqQuestionProps) {
  const questionId = `faq-question-${item.id}`;
  const answerId = `faq-answer-${item.id}`;
  const AnswerIcon = open ? Minus : Plus;

  return (
    <div id={item.id} className="scroll-mt-section">
      <h3 className="text-body font-semibold text-color3">
        <button
          id={questionId}
          type="button"
          aria-expanded={open}
          aria-controls={answerId}
          onClick={onToggle}
          className="flex w-full items-start gap-stack-sm rounded-medium text-left focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
        >
          <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-color3" />
          <span className="min-w-0 flex-1 text-[16px] text-pretty">{item.question}</span>
          <AnswerIcon
            aria-hidden="true"
            className="size-5 shrink-0 text-color3"
            strokeWidth={1.75}
          />
        </button>
      </h3>
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid max-w-prose gap-stack-sm p-[8px]">
            {renderAnswer(item.answer)}
          </div>
        </div>
      </div>
    </div>
  );
}

interface FaqCategoryProps {
  category: FaqAnsweredCategory;
  open: boolean;
  isQuestionOpen: (item: FaqItem) => boolean;
  onCategoryToggle: () => void;
  onQuestionToggle: (item: FaqItem) => void;
}

function FaqCategoryBlock({
  category,
  open,
  isQuestionOpen,
  onCategoryToggle,
  onQuestionToggle,
}: FaqCategoryProps) {
  const headingId = `faq-category-heading-${category.id}`;
  const contentId = `faq-category-content-${category.id}`;

  return (
    <section className="grid gap-stack-sm" aria-labelledby={headingId}>
      <h2 id={headingId} className="text-title font-semibold text-color3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={onCategoryToggle}
          className="flex min-h-control w-full items-center justify-between gap-stack-sm rounded-medium text-left focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
        >
          <span className="min-w-0 text-pretty">{category.title}</span>
          <ChevronDown
            aria-hidden="true"
            className={`size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
              open ? "" : "-rotate-90"
            }`}
            strokeWidth={1.75}
          />
        </button>
      </h2>
      <div
        id={contentId}
        role="region"
        aria-labelledby={headingId}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-[16px] rounded-large bg-bg1 px-pad-md py-stack-sm sm:px-pad-lg">
            {category.items.map((item) => (
              <FaqQuestion
                key={item.id}
                item={item}
                open={isQuestionOpen(item)}
                onToggle={() => onQuestionToggle(item)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqInteractive() {
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeSearchText(query);
  const [openCategories, setOpenCategories] = useState(
    () => new Set(faqCategories.map((category) => category.id)),
  );
  const [openQuestions, setOpenQuestions] = useState(() => new Set<string>());
  const [searchOverrides, setSearchOverrides] = useState(() => ({
    query: "",
    closedCategories: new Set<string>(),
    closedQuestions: new Set<string>(),
  }));
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (
      process.env.NODE_ENV !== "development" ||
      skippedQuestions.length === 0 ||
      hasWarnedAboutSkippedQuestions
    ) {
      return;
    }

    hasWarnedAboutSkippedQuestions = true;
    console.warn(
      "FAQ questions skipped because no approved answer is available:",
      skippedQuestions,
    );
  }, []);

  const visibleCategories = useMemo<FaqAnsweredCategory[]>(
    () =>
      faqCategories
        .map((category) => ({
          ...category,
          items: category.items.filter(hasApprovedAnswer).filter((item) => {
            if (!normalizedQuery) return true;

            const searchableText = normalizeSearchText(
              `${item.question} ${getAnswerText(item.answer)}`,
            );
            return searchableText.includes(normalizedQuery);
          }),
        }))
        .filter((category) => category.items.length > 0),
    [normalizedQuery],
  );

  const categoriesByColumn = useMemo(
    () =>
      [faqCategories.slice(0, 3), faqCategories.slice(3)].map((column) =>
        column.flatMap((category) => {
          const visibleCategory = visibleCategories.find((visible) => visible.id === category.id);
          return visibleCategory ? [visibleCategory] : [];
        }),
      ),
    [visibleCategories],
  );

  const resultCount = visibleCategories.reduce(
    (count, category) => count + category.items.length,
    0,
  );
  const hasSearch = normalizedQuery.length > 0;
  const matchingQuestionIds = useMemo(
    () => new Set(visibleCategories.flatMap((category) => category.items.map((item) => item.id))),
    [visibleCategories],
  );
  const matchingCategoryIds = useMemo(
    () => new Set(visibleCategories.map((category) => category.id)),
    [visibleCategories],
  );

  function isCategoryOpen(category: FaqCategory) {
    const shouldAutoOpen = hasSearch && matchingCategoryIds.has(category.id);
    const closedBySearch =
      searchOverrides.query === normalizedQuery &&
      searchOverrides.closedCategories.has(category.id);
    return (openCategories.has(category.id) || shouldAutoOpen) && !closedBySearch;
  }

  function isQuestionOpen(item: FaqItem) {
    const shouldAutoOpen = hasSearch && matchingQuestionIds.has(item.id);
    const closedBySearch =
      searchOverrides.query === normalizedQuery && searchOverrides.closedQuestions.has(item.id);
    return (openQuestions.has(item.id) || shouldAutoOpen) && !closedBySearch;
  }

  function toggleCategory(category: FaqCategory) {
    if (hasSearch && matchingCategoryIds.has(category.id)) {
      setSearchOverrides((current) => {
        const closedCategories =
          current.query === normalizedQuery ? new Set(current.closedCategories) : new Set<string>();
        const closedQuestions =
          current.query === normalizedQuery ? current.closedQuestions : new Set<string>();
        if (isCategoryOpen(category)) closedCategories.add(category.id);
        else closedCategories.delete(category.id);
        return { query: normalizedQuery, closedCategories, closedQuestions };
      });
      return;
    }

    setOpenCategories((current) => {
      const next = new Set(current);
      if (next.has(category.id)) next.delete(category.id);
      else next.add(category.id);
      return next;
    });
  }

  function toggleQuestion(item: FaqItem) {
    if (hasSearch && matchingQuestionIds.has(item.id)) {
      setSearchOverrides((current) => {
        const closedCategories =
          current.query === normalizedQuery ? current.closedCategories : new Set<string>();
        const closedQuestions =
          current.query === normalizedQuery ? new Set(current.closedQuestions) : new Set<string>();
        if (isQuestionOpen(item)) closedQuestions.add(item.id);
        else closedQuestions.delete(item.id);
        return { query: normalizedQuery, closedCategories, closedQuestions };
      });
    } else {
      setOpenQuestions((current) => {
        const next = new Set(current);
        if (next.has(item.id)) next.delete(item.id);
        else next.add(item.id);
        return next;
      });
    }

    window.history.replaceState(null, "", `#${item.id}`);
  }

  function updateSearch(nextQuery: string) {
    setQuery(nextQuery);
    setSearchOverrides({
      query: normalizeSearchText(nextQuery),
      closedCategories: new Set(),
      closedQuestions: new Set(),
    });
  }

  useEffect(() => {
    function openQuestionFromHash() {
      const questionId = window.location.hash.slice(1);
      const category = faqCategories.find((entry) =>
        entry.items.some((item) => item.id === questionId && item.answer !== null),
      );
      if (!category || !questionId) return;

      setOpenCategories((current) => new Set(current).add(category.id));
      setOpenQuestions((current) => new Set(current).add(questionId));
      setSearchOverrides((current) => {
        const closedCategories = new Set(current.closedCategories);
        const closedQuestions = new Set(current.closedQuestions);
        closedCategories.delete(category.id);
        closedQuestions.delete(questionId);
        return { ...current, closedCategories, closedQuestions };
      });

      window.requestAnimationFrame(() => {
        const question = document.getElementById(questionId);
        if (!question) return;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const pageHeader = document.querySelector("header.sticky");
        const headerHeight = pageHeader?.getBoundingClientRect().height ?? 0;
        const scrollMargin = Number.parseFloat(window.getComputedStyle(question).scrollMarginTop);
        window.scrollTo({
          top:
            question.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            (Number.isNaN(scrollMargin) ? 0 : scrollMargin),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
    }

    openQuestionFromHash();
    window.addEventListener("hashchange", openQuestionFromHash);
    return () => window.removeEventListener("hashchange", openQuestionFromHash);
  }, []);

  const noResultsPhrase = faqPage.noResults;
  const contactText = "contact us";
  const contactTextStart = noResultsPhrase.lastIndexOf(contactText);

  return (
    <div className="grid gap-stack-lg">
      <header className="mx-auto grid w-full max-w-content justify-items-center gap-stack-sm text-center">
        <h1 className="text-header font-semibold text-color2">{faqPage.title}</h1>
        <p className="text-section-description text-textdark">{faqPage.description}</p>
        <div className="mt-stack-sm w-full max-w-form">
          <label htmlFor="faq-search" className="sr-only">
            {faqPage.searchLabel}
          </label>
          <div className="flex min-h-control items-center gap-pad-xs rounded-pill border border-color2/15 bg-bg1 px-pad-md focus-within:ring-2 focus-within:ring-color1">
            <Search aria-hidden="true" className="size-5 shrink-0 text-color3" />
            <input
              ref={searchInputRef}
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder={faqPage.searchPlaceholder}
              autoComplete="off"
              className="min-w-0 flex-1 appearance-none bg-transparent py-pad-xs text-body text-color3 placeholder:text-textdark/70 focus-visible:outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                aria-label={`${faqPage.searchLabel}: clear`}
                onClick={() => {
                  updateSearch("");
                  searchInputRef.current?.focus();
                }}
                className="inline-flex min-h-control min-w-control items-center justify-center rounded-pill text-color3 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>
        </div>
        <p aria-live="polite" aria-atomic="true" className="sr-only">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </p>
      </header>

      {resultCount > 0 ? (
        <div className="mx-auto grid w-full max-w-content gap-gap lg:max-w-none lg:grid-cols-2 lg:items-start">
          {categoriesByColumn.map(
            (column, index) =>
              column.length > 0 && (
                <div key={index} className="grid content-start gap-gap">
                  {column.map((category) => (
                    <FaqCategoryBlock
                      key={category.id}
                      category={category}
                      open={isCategoryOpen(category)}
                      isQuestionOpen={isQuestionOpen}
                      onCategoryToggle={() => toggleCategory(category)}
                      onQuestionToggle={toggleQuestion}
                    />
                  ))}
                </div>
              ),
          )}
        </div>
      ) : (
        <p className="mx-auto max-w-content text-center text-body text-textdark">
          {contactTextStart === -1 ? (
            noResultsPhrase
          ) : (
            <>
              {noResultsPhrase.slice(0, contactTextStart)}
              <Link
                href="/about#contact"
                className="rounded-small text-color2 underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
              >
                {noResultsPhrase.slice(contactTextStart, contactTextStart + contactText.length)}
              </Link>
              {noResultsPhrase.slice(contactTextStart + contactText.length)}
            </>
          )}
        </p>
      )}
    </div>
  );
}

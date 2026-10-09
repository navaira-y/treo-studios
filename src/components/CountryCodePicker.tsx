import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import {
  CountryCode,
  SORTED_COUNTRY_CODES,
  formatCountryOption,
  formatCountryValue,
  matchesCountryQuery,
} from '../data/countryCodes';

interface CountryCodePickerProps {
  /** ISO 3166-1 alpha-2 code of the currently selected country, e.g. "PK". */
  value: string;
  onChange: (country: CountryCode) => void;
  /** Accessible name for the trigger button. */
  label?: string;
  /** Extra class names for the trigger button. */
  className?: string;
}

export const CountryCodePicker: React.FC<CountryCodePickerProps> = ({
  value,
  onChange,
  label = 'Country calling code',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const reactId = useId();
  const listboxId = `${reactId}-listbox`;
  const inputId = `${reactId}-search`;
  const optionId = (index: number) => `${reactId}-option-${index}`;

  const selectedIndex = useMemo(
    () => SORTED_COUNTRY_CODES.findIndex((country) => country.iso2 === value),
    [value]
  );
  const selected = SORTED_COUNTRY_CODES[selectedIndex] ?? SORTED_COUNTRY_CODES[0];

  const filtered = useMemo(
    () => SORTED_COUNTRY_CODES.filter((country) => matchesCountryQuery(country, query)),
    [query]
  );

  // Keep the highlighted row on the selected country whenever the list opens or
  // the search term narrows the results.
  useEffect(() => {
    if (!open) return;
    const index = filtered.findIndex((country) => country.iso2 === value);
    setActiveIndex(index >= 0 ? index : 0);
  }, [open, query, filtered, value]);

  // Focus the search field as soon as the dropdown opens.
  useEffect(() => {
    if (open) {
      // rAF keeps the focus call after the panel has been painted.
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(frame);
    }
  }, [open]);

  // Dismiss on outside click / touch and on Escape from anywhere.
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [open]);

  // Keep the active option visible while arrowing through the list.
  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(activeIndex))}`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, reactId]);

  const closeAndRefocus = useCallback(() => {
    setOpen(false);
    setQuery('');
    triggerRef.current?.focus();
  }, []);

  const commit = useCallback(
    (country: CountryCode | undefined) => {
      if (country) onChange(country);
      setOpen(false);
      setQuery('');
      triggerRef.current?.focus();
    },
    [onChange]
  );

  const openList = useCallback(
    (startAt?: number) => {
      setOpen(true);
      if (typeof startAt === 'number') setActiveIndex(startAt);
    },
    []
  );

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault();
        openList(selectedIndex >= 0 ? selectedIndex : 0);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => Math.min(filtered.length - 1, index + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => Math.max(0, index - 1));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(Math.max(0, filtered.length - 1));
        break;
      case 'Enter':
        // Never let the surrounding form submit while picking a country.
        event.preventDefault();
        commit(filtered[activeIndex]);
        break;
      case 'Escape':
        event.preventDefault();
        closeAndRefocus();
        break;
      case 'Tab':
        setOpen(false);
        setQuery('');
        break;
      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? closeAndRefocus() : openList(selectedIndex >= 0 ? selectedIndex : 0))}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${listboxId} ${inputId}`}
        aria-label={`${label}: ${selected.name} +${selected.dialCode}. Change country`}
        className={`flex h-[42px] w-full items-center justify-between gap-1 rounded-lg border bg-[#F8FAFC] px-2.5 text-left font-mono text-xs text-slate-900 transition-colors focus:border-petrol focus:bg-white focus:outline-none ${
          open ? 'border-petrol bg-white' : 'border-slate-200'
        } ${className}`}
      >
        <span className="truncate font-semibold" aria-hidden="true">
          {formatCountryValue(selected)}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute left-0 z-40 mt-1.5 w-[min(18rem,calc(100vw-3rem))] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listboxId}
              aria-autocomplete="list"
              aria-label="Search countries by name, code or calling code"
              aria-activedescendant={filtered.length ? optionId(activeIndex) : undefined}
              placeholder="Search country or code"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label={label}
            className="max-h-60 overflow-y-auto overscroll-contain py-1"
          >
            {filtered.length === 0 && (
              <li className="px-3 py-4 text-center text-xs text-slate-500">
                No countries match “{query}”
              </li>
            )}

            {filtered.map((country, index) => {
              const isSelected = country.iso2 === value;
              const isActive = index === activeIndex;
              return (
                <li
                  key={country.iso2}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => commit(country)}
                  className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-xs ${
                    isActive ? 'bg-petrol/10' : ''
                  } ${isSelected ? 'font-semibold text-petrol' : 'text-slate-700'}`}
                >
                  <span className="truncate">{formatCountryOption(country)}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-slate-400">
                    {country.iso2}
                  </span>
                </li>
              );
            })}
          </ul>

          <p aria-live="polite" className="sr-only">
            {filtered.length} {filtered.length === 1 ? 'country' : 'countries'} available. Use the up
            and down arrow keys to review options, then press Enter to select.
          </p>
        </div>
      )}
    </div>
  );
};

export default CountryCodePicker;

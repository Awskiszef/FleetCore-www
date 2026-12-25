"use client";

import { FormEvent, useMemo, useState } from "react";

const faqs = [
  {
    q: "Czy FleetCore musi stać w chmurze?",
    a: "Nie. System wdraża się na własnym serwerze albo VPS w Dockerze. Baza PostgreSQL, zdjęcia z przyjęcia i PDF-y zostają w Twojej infrastrukturze.",
  },
  {
    q: "Czy do faktur potrzebuję konta inFakt?",
    a: "Tak — wystawianie i weryfikacja faktur idą przez integrację z inFakt. Klucz API wpisujesz w ustawieniach; bez niego reszta warsztatu działa, ale faktury zostają poza systemem.",
  },
  {
    q: "Jak rozdzielone są role w warsztacie?",
    a: "Właściciel i Administrator zarządzają zespołem, ustawieniami i audytem. Recepcja prowadzi klientów, wizyty i dokumenty. Mechanik widzi swoje zlecenia i notatki, bez pełnego wglądu w dane osobowe, których nie potrzebuje do naprawy.",
  },
  {
    q: "Czy da się pracować z telefonu?",
    a: "Tak. Interfejs jest responsywny — na iPhonie otworzysz kolejkę zleceń, kalendarz i kartę pojazdu w przeglądarce, bez osobnej aplikacji.",
  },
  {
    q: "Jak wyglądają kopie zapasowe?",
    a: "Na serwerze uruchamiasz skrypt backupu: zrzut bazy i archiwum załączników. Możesz włączyć szyfrowanie archiwów i odtworzyć dane skryptem restore, gdy coś pójdzie nie tak.",
  },
  {
    q: "Czy mogę sprawdzić historię auta po VIN?",
    a: "Tak. Przy pojeździe zapisuje się historia zleceń, a dekoder VIN uzupełnia dane techniczne. Gdy usługa VIN nie odpowie, system korzysta z zapasowych źródeł, w tym danych CEPiK.",
  },
];

type Fields = {
  name: string;
  workshop: string;
  email: string;
  phone: string;
  message: string;
};

const empty: Fields = {
  name: "",
  workshop: "",
  email: "",
  phone: "",
  message: "",
};

function validate(fields: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (fields.name.trim().length < 2) errors.name = "Podaj imię i nazwisko.";
  if (fields.workshop.trim().length < 2) errors.workshop = "Podaj nazwę warsztatu lub firmy.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Podaj poprawny adres e-mail.";
  }
  if (fields.phone.trim() && !/^[+\d][\d\s-]{7,}$/.test(fields.phone.trim())) {
    errors.phone = "Podaj numer telefonu albo zostaw pole puste.";
  }
  if (fields.message.trim().length < 12) {
    errors.message = "Napisz krótko, czego potrzebujesz — minimum 12 znaków.";
  }
  return errors;
}

export function FaqContact() {
  const [openFaq, setOpenFaq] = useState(0);
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`FleetCore — zapytanie od ${fields.workshop || "warsztatu"}`);
    const body = encodeURIComponent(
      [
        `Imię i nazwisko: ${fields.name}`,
        `Warsztat / firma: ${fields.workshop}`,
        `E-mail: ${fields.email}`,
        `Telefon: ${fields.phone || "—"}`,
        "",
        fields.message,
      ].join("\n"),
    );
    return `mailto:kontakt@atlashc.pl?subject=${subject}&body=${body}`;
  }, [fields]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(true);
    window.location.href = mailto;
  }

  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div id="faq">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Pytania, które padają przed wdrożeniem
          </h2>
          <div className="mt-8 divide-y divide-white/8 rounded-2xl border border-white/8 bg-panel">
            {faqs.map((item, index) => {
              const expanded = openFaq === index;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    className="focus-ring flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium text-white"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? -1 : index)}
                  >
                    {item.q}
                    <span className="text-cyan">{expanded ? "–" : "+"}</span>
                  </button>
                  {expanded ? (
                    <p className="px-4 pb-4 text-sm leading-6 text-slate-400">{item.a}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div id="kontakt">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan">Kontakt</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Umów demo</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Napisz, ile stanowisk ma warsztat i czy prowadzisz też flotę. Odpowiemy z{" "}
            <a className="text-cyan underline-offset-2 hover:underline" href="mailto:kontakt@atlashc.pl">
              kontakt@atlashc.pl
            </a>
            .
          </p>

          {sent ? (
            <div className="mt-8 rounded-2xl border border-cyan/30 bg-cyan/10 p-5">
              <h3 className="text-lg font-semibold text-white">Wiadomość jest gotowa do wysłania</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Otworzyliśmy program pocztowy z uzupełnionym zapytaniem. Jeśli nic się nie
                stało, wyślij treść bezpośrednio na kontakt@atlashc.pl.
              </p>
              <a
                href={mailto}
                className="focus-ring mt-4 inline-flex rounded-lg bg-blue px-4 py-2 text-sm font-semibold text-obsidian"
              >
                Otwórz wiadomość ponownie
              </a>
              <button
                type="button"
                className="focus-ring mt-3 block text-sm text-slate-400 hover:text-white"
                onClick={() => {
                  setSent(false);
                  setFields(empty);
                }}
              >
                Wypełnij formularz od nowa
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-4" onSubmit={onSubmit} noValidate>
              <Field
                id="name"
                label="Imię i nazwisko"
                value={fields.name}
                error={errors.name}
                onChange={(value) => setFields((current) => ({ ...current, name: value }))}
              />
              <Field
                id="workshop"
                label="Warsztat lub firma"
                value={fields.workshop}
                error={errors.workshop}
                onChange={(value) => setFields((current) => ({ ...current, workshop: value }))}
              />
              <Field
                id="email"
                label="E-mail"
                type="email"
                value={fields.email}
                error={errors.email}
                onChange={(value) => setFields((current) => ({ ...current, email: value }))}
              />
              <Field
                id="phone"
                label="Telefon (opcjonalnie)"
                type="tel"
                value={fields.phone}
                error={errors.phone}
                onChange={(value) => setFields((current) => ({ ...current, phone: value }))}
              />
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">
                  Wiadomość
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={fields.message}
                  onChange={(event) =>
                    setFields((current) => ({ ...current, message: event.target.value }))
                  }
                  className="focus-ring w-full rounded-lg border border-white/10 bg-obsidian px-3 py-2.5 text-sm text-white"
                />
                {errors.message ? <p className="mt-1 text-xs text-orange-300">{errors.message}</p> : null}
              </div>
              <button
                type="submit"
                className="focus-ring w-full rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan sm:w-auto"
              >
                Wyślij zapytanie
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
}: {
  id: keyof Fields;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-slate-300">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring w-full rounded-lg border border-white/10 bg-obsidian px-3 py-2.5 text-sm text-white"
      />
      {error ? <p className="mt-1 text-xs text-orange-300">{error}</p> : null}
    </div>
  );
}

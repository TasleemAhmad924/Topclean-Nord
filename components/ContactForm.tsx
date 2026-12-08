"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { mailHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Web3Forms (https://web3forms.com) delivers the request by e-mail. The access key is
 * public by design and must be sent from the browser: the free plan rejects server-side
 * calls. Form „TopClean Nord Kontaktformular“; NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY overrides it.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "3e11a7a0-4e3a-4586-add3-08f10d0244ac";

/** Visible label of the chosen option, so the e-mail reads "Treppenhausreinigung", not a slug. */
function selectedLabel(form: HTMLFormElement, name: string) {
  const field = form.elements.namedItem(name);
  if (!(field instanceof HTMLSelectElement) || !field.value) return "";
  return field.selectedOptions[0]?.text ?? field.value;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setErrorMessage("Das Formular ist gerade nicht erreichbar.");
      return;
    }

    const service = selectedLabel(form, "service");
    const name = text("name");
    const payload: Record<string, string | boolean> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Anfrage über die Website: ${service} – ${name}`,
      from_name: "Website topcleannord.de",
      // Web3Forms spam trap: real visitors never tick the hidden box.
      botcheck: data.get("botcheck") === "on",
      name,
      email: text("email"),
      Telefon: text("phone"),
      "Unternehmen / Organisation": text("company"),
      "Gewünschte Leistung": service,
      "Objektart / Kundentyp": selectedLabel(form, "customerType"),
      "Ort / Postleitzahl": text("location"),
      "Anzahl Objekte": selectedLabel(form, "objectCount"),
      Nachricht: text("message"),
      Datenschutz: data.get("consent") === "on" ? "Einwilligung erteilt" : "keine Einwilligung",
    };

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || !body?.success) throw new Error("send failed");
      setStatus("success");
      trackEvent("generate_lead", { form: "kontaktformular" });
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="border border-border bg-background p-8 text-[15px] text-ink">
        Vielen Dank für Ihre Nachricht. Wir melden uns zeitnah bei Ihnen zurück.
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="request-form flex flex-col gap-4"
      aria-busy={status === "submitting"}
    >
      <p className="text-xs text-muted">Pflichtfelder sind mit * markiert.</p>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-ink">
            Gewünschte Leistung *
          </label>
          <select id="service" name="service" required defaultValue="">
            <option value="" disabled>Bitte auswählen</option>
            <optgroup label="Immobilien">
              <option value="treppenhausreinigung">Treppenhausreinigung</option>
              <option value="winterdienst">Winterdienst</option>
              <option value="hausmeisterservice">Hausmeisterservice</option>
              <option value="glasreinigung">Glas- & Fensterreinigung</option>
            </optgroup>
            <optgroup label="Unternehmen & Einrichtungen">
              <option value="gebaeudereinigung">Gebäudereinigung allgemein</option>
              <option value="unterhaltsreinigung">Unterhaltsreinigung</option>
              <option value="bueroreinigung">Büroreinigung</option>
              <option value="praxisreinigung">Praxisreinigung</option>
              <option value="kita-reinigung">Kita-Reinigung</option>
              <option value="schulreinigung">Schulreinigung</option>
              <option value="hotelreinigung">Hotelreinigung</option>
              <option value="fitnessstudio-reinigung">Fitnessstudio-Reinigung</option>
            </optgroup>
            <optgroup label="Sonderreinigung, Privat & Ferien">
              <option value="grundreinigung">Grundreinigung</option>
              <option value="bodenreinigung">Bodenreinigung</option>
              <option value="bauendreinigung">Bauendreinigung</option>
              <option value="privathaushalt-reinigung">Privathaushalt</option>
              <option value="ferienwohnungsreinigung">Ferienwohnungsreinigung</option>
            </optgroup>
            <option value="sonstiges">Sonstiges</option>
          </select>
        </div>
        <div>
          <label htmlFor="customerType" className="mb-1.5 block text-sm font-medium text-ink">
            Objektart / Kundentyp *
          </label>
          <select id="customerType" name="customerType" required defaultValue="">
            <option value="" disabled>Bitte auswählen</option>
            <option value="kita-soziale-einrichtung">Kita / soziale Einrichtung</option>
            <option value="praxis">Praxis</option>
            <option value="buero-gewerbe">Büro / Gewerbe</option>
            <option value="hausverwaltung-weg">Hausverwaltung / WEG</option>
            <option value="wohnungsunternehmen">Wohnungsunternehmen / gewerblicher Vermieter</option>
            <option value="ferienvermietung-agentur">Ferienvermietung / Agentur</option>
            <option value="schule-bildung">Schule / Bildungseinrichtung</option>
            <option value="hotel-gastgewerbe">Hotel / Gastgewerbe</option>
            <option value="fitness-sport">Fitnessstudio / Sport</option>
            <option value="privathaushalt">Privathaushalt</option>
            <option value="sonstiges">Sonstiges</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="location" className="mb-1.5 block text-sm font-medium text-ink">
            Ort / Postleitzahl
          </label>
          <input id="location" name="location" type="text" maxLength={120} autoComplete="postal-code" />
        </div>
        <div>
          <label htmlFor="objectCount" className="mb-1.5 block text-sm font-medium text-ink">
            Anzahl Objekte
          </label>
          <select id="objectCount" name="objectCount" defaultValue="">
            <option value="">Keine Angabe</option>
            <option value="1">1</option>
            <option value="2-5">2–5</option>
            <option value="6-10">6–10</option>
            <option value="11+">11 oder mehr</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-ink">
          Unternehmen / Organisation
        </label>
        <input id="company" name="company" type="text" maxLength={160} autoComplete="organization" />
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
          Ansprechperson *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          autoComplete="name"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            E-Mail *
          </label>
          <input id="email" name="email" type="email" required maxLength={320} autoComplete="email" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
            Telefon
          </label>
          <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Was sollten wir zum Bedarf wissen? (optional)
        </label>
        <textarea id="message" name="message" maxLength={2000} rows={4} />
      </div>

      <label className="flex items-start gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-border text-brand focus-visible:outline-2 focus-visible:outline-brand"
        />
        <span>
          Ich habe die <Link href="/datenschutz" className="underline underline-offset-2">Datenschutzerklärung</Link> gelesen
          und stimme der Verarbeitung meiner Daten zu. *
        </span>
      </label>

      {status === "error" && (
        <p role="alert" aria-live="assertive" className="text-sm text-red-700">
          {errorMessage} <a href={mailHref}>Kontaktieren Sie uns per E-Mail.</a>
        </p>
      )}

      <Button type="submit" disabled={status === "submitting"} className="mt-2 w-full sm:w-auto">
        {status === "submitting" ? "Wird gesendet…" : "Anfrage senden"}
      </Button>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { submitPartnerRequest, type PartnerFormState } from "./actions";
import {
  PARTNER_ORGANIZATION_TYPES,
  PARTNERSHIP_INTERESTS,
  SECTORS,
} from "@/lib/registration-options";

const initialState: PartnerFormState = { success: false, message: "" };

const inputClass =
  "h-12 w-full rounded-md border border-neutral-300 bg-white px-4 text-neutral-950 outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/15";

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-sm font-medium text-brand-red">{message}</p> : null;
}

export function PartnerForm() {
  const [state, formAction, isPending] = useActionState(submitPartnerRequest, initialState);

  if (state.success) {
    return (
      <div className="border border-neutral-200 bg-white p-7 sm:p-10">
        <div className="flex size-12 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-heading text-3xl font-black uppercase">Proposition transmise</h2>
        <p className="mt-4 max-w-xl leading-7 text-neutral-600">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="border border-neutral-200 bg-white p-5 sm:p-8 lg:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-2 block text-sm font-bold">Prénom *</label>
          <input id="firstName" name="firstName" autoComplete="given-name" className={inputClass} />
          <FieldError message={state.errors?.firstName} />
        </div>
        <div>
          <label htmlFor="lastName" className="mb-2 block text-sm font-bold">Nom *</label>
          <input id="lastName" name="lastName" autoComplete="family-name" className={inputClass} />
          <FieldError message={state.errors?.lastName} />
        </div>
        <div>
          <label htmlFor="jobTitle" className="mb-2 block text-sm font-bold">Fonction *</label>
          <input id="jobTitle" name="jobTitle" placeholder="Directeur marketing, responsable RSE..." className={inputClass} />
          <FieldError message={state.errors?.jobTitle} />
        </div>
        <div>
          <label htmlFor="organization" className="mb-2 block text-sm font-bold">Organisation *</label>
          <input id="organization" name="organization" autoComplete="organization" className={inputClass} />
          <FieldError message={state.errors?.organization} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-bold">E-mail professionnel *</label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
          <FieldError message={state.errors?.email} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-bold">Téléphone / WhatsApp *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+243..." className={inputClass} />
          <FieldError message={state.errors?.phone} />
        </div>
        <div>
          <label htmlFor="partnerOrganizationType" className="mb-2 block text-sm font-bold">Type d’organisation *</label>
          <select id="partnerOrganizationType" name="partnerOrganizationType" defaultValue="" className={inputClass}>
            <option value="" disabled>Sélectionner un type</option>
            {PARTNER_ORGANIZATION_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          <FieldError message={state.errors?.partnerOrganizationType} />
        </div>
        <div>
          <label htmlFor="sector" className="mb-2 block text-sm font-bold">Secteur d’activité *</label>
          <select id="sector" name="sector" defaultValue="" className={inputClass}>
            <option value="" disabled>Sélectionner un secteur</option>
            {SECTORS.map((sector) => <option key={sector} value={sector}>{sector}</option>)}
          </select>
          <FieldError message={state.errors?.sector} />
        </div>
        <div>
          <label htmlFor="websiteUrl" className="mb-2 block text-sm font-bold">Site web</label>
          <input id="websiteUrl" name="websiteUrl" type="url" placeholder="https://..." className={inputClass} />
          <FieldError message={state.errors?.websiteUrl} />
        </div>
        <div>
          <label htmlFor="city" className="mb-2 block text-sm font-bold">Ville</label>
          <input id="city" name="city" autoComplete="address-level2" className={inputClass} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-3 text-sm font-bold">Formes de partenariat recherchées *</legend>
          <div className="grid gap-3 border border-neutral-200 bg-neutral-50 p-4 sm:grid-cols-2">
            {PARTNERSHIP_INTERESTS.map((interest) => (
              <label key={interest} className="flex items-start gap-3 text-sm leading-6 text-neutral-700">
                <input name="partnershipInterests" value={interest} type="checkbox" className="mt-1 size-4 accent-brand-red" />
                <span>{interest}</span>
              </label>
            ))}
          </div>
          <FieldError message={state.errors?.partnershipInterests} />
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-bold">Objectifs et proposition *</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Présentez vos objectifs, les ressources que vous souhaitez mobiliser et la forme de collaboration envisagée."
            className="w-full resize-y rounded-md border border-neutral-300 bg-white px-4 py-3 text-neutral-950 outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/15"
          />
          <FieldError message={state.errors?.message} />
        </div>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Votre site</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-neutral-600">
        <input name="consentToContact" type="checkbox" className="mt-1 size-4 accent-brand-red" />
        <span>J’autorise l’équipe du Grand Marché des Soldes à me contacter au sujet de cette proposition.</span>
      </label>
      <FieldError message={state.errors?.consentToContact} />

      {state.message ? (
        <p className="mt-5 border-l-4 border-brand-red bg-red-50 px-4 py-3 text-sm text-brand-red">{state.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-red px-6 font-bold text-white transition hover:bg-brand-red-dark disabled:cursor-wait disabled:opacity-65 sm:w-auto"
      >
        {isPending ? "Envoi en cours..." : "Soumettre la proposition"}
        {!isPending ? <ArrowRight className="size-5" aria-hidden="true" /> : null}
      </button>
    </form>
  );
}

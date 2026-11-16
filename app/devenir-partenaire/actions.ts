"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  isPartnerOrganizationType,
  isPartnershipInterest,
} from "@/lib/registration-options";

export type PartnerFormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

export async function submitPartnerRequest(
  _previousState: PartnerFormState,
  formData: FormData,
): Promise<PartnerFormState> {
  const text = (name: string) => String(formData.get(name) ?? "").trim();
  const firstName = text("firstName");
  const lastName = text("lastName");
  const jobTitle = text("jobTitle");
  const email = text("email").toLowerCase();
  const phone = text("phone");
  const organization = text("organization");
  const partnerOrganizationType = text("partnerOrganizationType");
  const websiteUrl = text("websiteUrl");
  const sector = text("sector");
  const city = text("city");
  const message = text("message");
  const website = text("website");
  const partnershipInterests = formData
    .getAll("partnershipInterests")
    .map(String)
    .filter(isPartnershipInterest);
  const consentToContact = formData.get("consentToContact") === "on";
  const errors: Record<string, string> = {};

  if (website) return { success: true, message: "Votre demande a bien été enregistrée." };
  if (firstName.length < 2) errors.firstName = "Indiquez votre prénom.";
  if (lastName.length < 2) errors.lastName = "Indiquez votre nom.";
  if (jobTitle.length < 2) errors.jobTitle = "Indiquez votre fonction.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Indiquez une adresse e-mail valide.";
  if (phone.replace(/\D/g, "").length < 7) errors.phone = "Indiquez un numéro de téléphone valide.";
  if (organization.length < 2) errors.organization = "Indiquez le nom de votre organisation.";
  if (!isPartnerOrganizationType(partnerOrganizationType)) {
    errors.partnerOrganizationType = "Sélectionnez le type de votre organisation.";
  }
  if (websiteUrl && !/^https?:\/\/.+/i.test(websiteUrl)) {
    errors.websiteUrl = "Utilisez une adresse complète commençant par http:// ou https://.";
  }
  if (!sector) errors.sector = "Sélectionnez votre secteur d’activité.";
  if (partnershipInterests.length === 0) {
    errors.partnershipInterests = "Sélectionnez au moins une forme de partenariat.";
  }
  if (message.length < 20) errors.message = "Présentez vos objectifs en quelques phrases.";
  if (!consentToContact) errors.consentToContact = "Votre accord est nécessaire pour vous recontacter.";

  if (Object.keys(errors).length > 0) {
    return { success: false, message: "Vérifiez les informations indiquées.", errors };
  }

  try {
    await prisma.registration.create({
      data: {
        type: "PARTNER",
        firstName,
        lastName,
        jobTitle,
        email,
        phone,
        organization,
        partnerOrganizationType,
        websiteUrl: websiteUrl || null,
        partnershipInterests: partnershipInterests.join(", "),
        sector,
        city: city || null,
        message,
        consentToContact,
      },
    });
    revalidatePath("/admin");
    return {
      success: true,
      message: "Votre proposition de partenariat a bien été transmise. Notre équipe vous contactera prochainement.",
    };
  } catch {
    return {
      success: false,
      message: "Une erreur est survenue pendant l’enregistrement. Veuillez réessayer.",
    };
  }
}

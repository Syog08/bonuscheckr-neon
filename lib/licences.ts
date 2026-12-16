// Casino licence checks, read from the regulator's own page.
//
// Table casino_licences (public read). One row per casino_slug. Filled by hand from a
// seal click on the casino's own site (Chrome), re-checked monthly by the growth run
// (ops/PLAYBOOK.md "Licence checks"). /api/licence-check re-reads CGA register pages
// weekly and flags changes (needs_review) instead of rewriting the row.
import { supabase } from "./supabase";

export type LicenceStatus = "verified" | "listed" | "not_verified" | "revoked";

export type Licence = {
  casinoSlug: string;
  casinoName: string;
  regulator: string;
  regulatorName: string;
  licenceNumber: string | null;
  licenceHolder: string | null;
  registerStatus: string | null;
  status: LicenceStatus;
  issuedOn: string | null;
  approvedDomains: string[];
  excludedTerritories: string[];
  verifyUrl: string | null;
  note: string | null;
  checkedAt: string;
};

type Row = {
  casino_slug: string; casino_name: string; regulator: string; regulator_name: string;
  licence_number: string | null; licence_holder: string | null; register_status: string | null;
  status: LicenceStatus; issued_on: string | null; approved_domains: string[] | null;
  excluded_territories: string[] | null; verify_url: string | null; note: string | null; checked_at: string;
};

export async function getLicence(casinoSlug: string): Promise<Licence | null> {
  try {
    const { data } = await supabase
      .from("casino_licences")
      .select("casino_slug, casino_name, regulator, regulator_name, licence_number, licence_holder, register_status, status, issued_on, approved_domains, excluded_territories, verify_url, note, checked_at")
      .eq("casino_slug", casinoSlug)
      .maybeSingle();
    const r = data as Row | null;
    if (!r) return null;
    return {
      casinoSlug: r.casino_slug,
      casinoName: r.casino_name,
      regulator: r.regulator,
      regulatorName: r.regulator_name,
      licenceNumber: r.licence_number,
      licenceHolder: r.licence_holder,
      registerStatus: r.register_status,
      status: r.status,
      issuedOn: r.issued_on,
      approvedDomains: r.approved_domains ?? [],
      excludedTerritories: r.excluded_territories ?? [],
      verifyUrl: r.verify_url,
      note: r.note,
      checkedAt: r.checked_at,
    };
  } catch {
    return null; // never break a review page because licence data is missing
  }
}

export const STATUS_LABEL: Record<LicenceStatus, string> = {
  verified: "Confirmed on the regulator's page",
  listed: "Listed, but not fully granted yet",
  not_verified: "We could not confirm it",
  revoked: "Revoked",
};

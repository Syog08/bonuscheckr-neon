import Link from "next/link";
import type { Licence } from "@/lib/licences";
import { STATUS_LABEL } from "@/lib/licences";
import { fmtDate } from "@/lib/bonus-data";

// "Licence check" box on casino review pages. Facts come from the regulator's own
// page (seal click on the casino's site), never from the casino's marketing text alone.
const TONE: Record<Licence["status"], string> = {
  verified: "text-accent",
  listed: "text-warning",
  not_verified: "text-danger",
  revoked: "text-danger",
};

export default function LicenceCheck({ licence }: { licence: Licence }) {
  const a = "text-accent underline-offset-[3px] hover:underline";
  const l = licence;
  return (
    <section
      id="licence-check"
      className="my-5 rounded-md border border-line bg-bg-surface px-[14px] py-[12px] text-[13px] leading-[1.55] text-fg-muted sm:text-[14px]"
    >
      <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-fg-dim sm:text-[11px]">
        Licence check
      </div>
      <div className={`mb-2 font-semibold ${TONE[l.status]}`}>{STATUS_LABEL[l.status]}</div>
      <ul className="flex flex-col gap-[6px]">
        <li>
          <span className="text-fg">Regulator:</span> {l.regulatorName}
        </li>
        {l.licenceNumber && (
          <li>
            <span className="text-fg">Licence:</span> <span className="font-mono">{l.licenceNumber}</span>
            {l.registerStatus && <> (register says: {l.registerStatus})</>}
          </li>
        )}
        {l.licenceHolder && (
          <li>
            <span className="text-fg">Licence holder:</span> {l.licenceHolder}
          </li>
        )}
        {l.approvedDomains.length > 0 && (
          <li>
            <span className="text-fg">Approved website:</span> {l.approvedDomains.join(", ")}
          </li>
        )}
        {l.excludedTerritories.length > 0 && (
          <li>
            <span className="text-fg">Licence not valid in:</span> {l.excludedTerritories.join(", ")}
          </li>
        )}
        {l.note && <li>{l.note}</li>}
        <li>
          <span className="text-fg">Checked:</span> {fmtDate(l.checkedAt)}
          {l.verifyUrl && (
            <>
              {" "}
              (<a href={l.verifyUrl} rel="nofollow noopener noreferrer" target="_blank" className={a}>regulator page</a>)
            </>
          )}
        </li>
      </ul>
      <div className="mt-2 text-[12px] text-fg-dim">
        How we check licences: <Link href="/how-we-test" className={a}>our method</Link>
      </div>
    </section>
  );
}

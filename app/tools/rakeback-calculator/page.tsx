import type { Metadata } from "next";
import { social } from "@/lib/og";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RakebackCalculator from "@/components/RakebackCalculator";
import FAQBlock from "@/components/FAQBlock";

const PAGE_URL = "https://bonuscheckr.com/tools/rakeback-calculator";
const TITLE = "Casino Rakeback Calculator: What Is Rakeback Really Worth?";
const DESC =
  "Free casino rakeback calculator. Enter your wagering, game and rakeback rate to see what you get back, your net expected loss and your real house edge.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  ...social(TITLE, DESC, PAGE_URL),
};

const FAQ = [
  {
    question: "What is rakeback in a casino?",
    answer:
      "Rakeback is a share of the house edge that the casino pays back to you on every bet, win or lose. The usual formula is amount wagered x house edge x rakeback rate. $10,000 on slots with a 3.5% edge and 10% rakeback pays $35.",
  },
  {
    question: "How is rakeback calculated?",
    answer:
      "Most crypto casinos pay a percentage of their expected profit: wagered x house edge x rakeback %. A few pay a flat percentage of everything you wager, whatever the game. The flat model pays the same on low-edge games, so it is worth more on blackjack, dice or crash.",
  },
  {
    question: "Is rakeback wagered?",
    answer:
      "In most crypto casinos rakeback is paid as cash with no wagering. Some pay it as bonus funds with a playthrough. Every 1x of wagering on rakeback costs you about one house edge of its value, so 5x on slots removes around 17% of it.",
  },
  {
    question: "Can you withdraw rakeback?",
    answer:
      "If it is paid as real balance, yes, straight away. If it is paid as bonus money, you must clear its wagering first. Check whether the terms say cash, real balance or bonus funds.",
  },
  {
    question: "What is the difference between rakeback and lossback?",
    answer:
      "Rakeback pays on every bet based on the house edge, so it pays even in a winning week. Lossback (or cashback) pays a percentage of your net losses over a period, so it pays nothing when you win and more in a bad week.",
  },
  {
    question: "Does rakeback make gambling profitable?",
    answer:
      "No. Paid on the house edge, rakeback can only shrink the edge. 10% rakeback on a 3.5% edge game leaves you facing about 3.15%. You still lose over time, just more slowly.",
  },
];

const GAME_ROWS = [
  ["Slots (96.5% RTP)", "3.5%", "$350", "$35", "$10"],
  ["European roulette", "2.7%", "$270", "$27", "$10"],
  ["Dice / crash", "1%", "$100", "$10", "$10"],
  ["Blackjack (basic strategy)", "0.5%", "$50", "$5", "$10"],
];

const th = "border-b border-line px-3 py-2 text-left text-[12px] font-semibold text-fg";
const td = "border-b border-line px-3 py-2 font-mono text-[13px] text-fg-muted";

export default function RakebackCalculatorPage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Casino Rakeback Calculator",
    url: PAGE_URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "BonusCheckr", url: "https://bonuscheckr.com" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <div className="px-4 pt-[18px] sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Rakeback calculator" }]} />
        </div>
      </div>
      <article className="px-4 py-4 pb-10 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <h1 className="mb-3 text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[34px]">
            Casino rakeback calculator
          </h1>
          <p className="mb-6 text-[15px] leading-[1.6] text-fg-muted">
            Rakeback is a share of the house edge paid back to you on every bet, win or lose.{" "}
            <strong className="text-fg">Rakeback = amount wagered x house edge x rakeback rate.</strong> Enter your
            numbers to see what you actually get back and what your real house edge becomes.
          </p>

          <RakebackCalculator />

          <section className="mt-10">
            <h2 className="mb-3 text-[20px] font-bold text-fg">How rakeback is calculated</h2>
            <p className="mb-3 text-[14px] leading-[1.6] text-fg-muted">
              Most crypto casinos pay a percentage of their own expected profit. Worked example: you wager $10,000 on
              slots with a 3.5% house edge and your rakeback rate is 10%.
            </p>
            <ul className="mb-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-fg-muted">
              <li>
                Expected loss: $10,000 x 3.5% = <strong className="text-fg">$350</strong>
              </li>
              <li>
                Rakeback: $350 x 10% = <strong className="text-fg">$35</strong>
              </li>
              <li>
                Net expected loss: $350 minus $35 = <strong className="text-fg">$315</strong>, so your real edge is 3.15%
              </li>
            </ul>
            <p className="text-[14px] leading-[1.6] text-fg-muted">
              You get the $35 whether the session ended up or down. That is what separates rakeback from cashback, which
              only pays on net losses. See{" "}
              <Link href="/guides/rakeback-vs-cashback" className="text-accent hover:underline">
                rakeback vs cashback
              </Link>{" "}
              for the side by side.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-3 text-[20px] font-bold text-fg">House edge model vs flat model</h2>
            <p className="mb-3 text-[14px] leading-[1.6] text-fg-muted">
              Because standard rakeback follows the house edge, it pays less on low-edge games. A few casinos pay a flat
              percentage of everything you wager instead. Same $10,000 wagered:
            </p>
            <div className="mb-3 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse">
                <thead>
                  <tr>
                    <th className={th}>Game</th>
                    <th className={th}>House edge</th>
                    <th className={th}>Expected loss</th>
                    <th className={th}>10% of edge</th>
                    <th className={th}>Flat 0.1% of wagered</th>
                  </tr>
                </thead>
                <tbody>
                  {GAME_ROWS.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={i} className={i === 0 ? `${td} font-sans text-fg` : td}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[14px] leading-[1.6] text-fg-muted">
              On slots the house edge model pays more. On blackjack a flat 0.1% pays double (20% of the expected loss
              instead of 10%). So the right question is never just &quot;what is the rate&quot;, it is &quot;the rate of
              what&quot;.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-3 text-[20px] font-bold text-fg">Is rakeback wagered or withdrawable?</h2>
            <p className="mb-3 text-[14px] leading-[1.6] text-fg-muted">
              In most crypto casinos rakeback lands as cash you can withdraw straight away. Some pay it as bonus funds
              with a playthrough, and that costs you real value. Example: $35 rakeback with 5x wagering on slots.
            </p>
            <ul className="mb-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-fg-muted">
              <li>Turnover to clear: $35 x 5 = $175</li>
              <li>Expected loss while clearing: $175 x 3.5% = about $6.13</li>
              <li>
                Real value: <strong className="text-fg">about $28.88</strong>, so your 10% rakeback is really closer to 8.25%
              </li>
            </ul>
            <p className="text-[14px] leading-[1.6] text-fg-muted">
              Look for the words &quot;real balance&quot; or &quot;cash&quot; in the terms. &quot;Bonus funds&quot; means
              wagering. The same test works for{" "}
              <Link href="/guides/cashback-bonuses" className="text-accent hover:underline">
                cashback offers
              </Link>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-3 text-[20px] font-bold text-fg">Is a higher VIP rakeback tier worth chasing?</h2>
            <p className="mb-3 text-[14px] leading-[1.6] text-fg-muted">
              Rakeback rates usually rise with VIP level. The trap is the extra volume needed to get there. Say you
              normally wager $20,000 a month on slots at 10% rakeback, and the 15% tier needs $70,000 a month.
            </p>
            <div className="mb-3 overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse">
                <thead>
                  <tr>
                    <th className={th}>Monthly play</th>
                    <th className={th}>Expected loss</th>
                    <th className={th}>Rakeback</th>
                    <th className={th}>Net expected loss</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={`${td} font-sans text-fg`}>$20,000 at 10%</td>
                    <td className={td}>$700</td>
                    <td className={td}>$70</td>
                    <td className={td}>$630</td>
                  </tr>
                  <tr>
                    <td className={`${td} font-sans text-fg`}>$70,000 at 15%</td>
                    <td className={td}>$2,450</td>
                    <td className={td}>$367.50</td>
                    <td className={td}>$2,082.50</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[14px] leading-[1.6] text-fg-muted">
              The higher tier pays five times more rakeback and costs you over three times more. Only move up a tier if
              you would play that volume anyway.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="mb-3 text-[20px] font-bold text-fg">Rakeback and bonus wagering</h2>
            <p className="text-[14px] leading-[1.6] text-fg-muted">
              Rakeback is usually paid on bonus turnover too, which softens the cost of clearing a deposit bonus. A $100
              bonus at 35x on slots means $3,500 of bets and about $122.50 of expected loss. 10% rakeback returns about
              $12.25 of that. Run the bonus side in the{" "}
              <Link href="/tools/bonus-calculator" className="text-accent hover:underline">
                casino bonus calculator
              </Link>{" "}
              and read{" "}
              <Link href="/guides/casino-bonus-wagering-requirements" className="text-accent hover:underline">
                how wagering requirements work
              </Link>
              .
            </p>
          </section>

          <p className="mt-8 text-[13px] leading-[1.6] text-fg-dim">
            Rakeback lowers the cost of gambling, it does not make it profitable. Only play with money you can afford to
            lose. 18+.
          </p>

          <FAQBlock items={FAQ} />
        </div>
      </article>
    </>
  );
}

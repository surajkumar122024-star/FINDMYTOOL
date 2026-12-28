import { PRICING_AS_OF, PricingInfo } from "@/data/pricing";

export default function PricingTable({ info, toolName }: { info: PricingInfo; toolName: string }) {
  return (
    <section className="mt-8" aria-labelledby="plans">
      <h2 id="plans" className="text-xl font-bold text-slate-900">Plans and prices</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[320px] text-left text-sm">
          <caption className="sr-only">{toolName} plans and prices</caption>
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Plan</th>
              <th scope="col" className="px-4 py-3 font-semibold">Price (USD)</th>
            </tr>
          </thead>
          <tbody>
            {info.plans.map((p) => (
              <tr key={p.name} className="border-t border-slate-100">
                <th scope="row" className="px-4 py-3 font-medium text-slate-900">{p.name}</th>
                <td className="px-4 py-3 text-slate-700">{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {info.note && <p className="mt-2 text-sm text-slate-600">{info.note}</p>}
      <p className="mt-2 text-xs text-slate-500">
        Prices as of {PRICING_AS_OF}, in US dollars. Taxes, regional pricing and billing period can change what you pay.
        Always confirm on the official website.
      </p>
    </section>
  );
}

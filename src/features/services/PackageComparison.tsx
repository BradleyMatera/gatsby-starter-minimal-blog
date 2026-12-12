import * as React from "react";
import { PACKAGES, PAYMENT_TERMS, type PackageDefinition } from "../../site/legal/business-identity";
import TableScroll from "../demos/TableScroll";

const rows: [string, (plan: PackageDefinition) => string][] = [
  ["Build", plan => `${plan.id === "lead-engine" ? "From " : ""}$${plan.buildPrice.toLocaleString("en-US")}`],
  ["Pages", plan => plan.maxPages],
  ["Build time", plan => plan.buildTime],
  ["Revision rounds", plan => String(plan.revisionRounds)],
  ["Optional monthly care", plan => `${plan.monthlyPlanName} · $${plan.monthlyPrice}/month`],
  ["Included", plan => plan.features.slice(1).join("; ")],
  ["Outside scope", plan => plan.notIncluded.join("; ")],
];

export default function PackageComparison() {
  return (
    <>
      <TableScroll label="Compare website packages">
        <table className="pricing-comparison-table data-table">
          <thead>
            <tr><th scope="col">Package</th>{PACKAGES.map(plan => <th scope="col" key={plan.id}>{plan.name}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(([field, value]) => (
              <tr key={field}>
                <th scope="row">{field}</th>
                {PACKAGES.map(plan => <td key={plan.id} data-label={plan.name}>{value(plan)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </TableScroll>
      <p>{PAYMENT_TERMS.monthlyBillingDescription}</p>
    </>
  );
}

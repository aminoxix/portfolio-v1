import { env } from "~/env";
import Title from "../_components/atoms/title";

interface VulnerabilityAlert {
  node: {
    securityVulnerability: {
      severity: string;
      package: {
        name: string;
      };
      advisory: {
        summary: string;
      };
    };
  };
}

interface Repo {
  name: string;
  url: string;
  vulnerabilityAlerts: {
    totalCount: number;
    edges: VulnerabilityAlert[];
  };
}

interface SecurityResponse {
  data: {
    viewer: {
      repositories: {
        nodes: Repo[];
      };
    };
  };
}

const SEVERITY_ORDER = ["CRITICAL", "HIGH", "MODERATE", "LOW"];

const SEVERITY_STYLES: Record<string, string> = {
  CRITICAL: "bg-red-600 text-white",
  HIGH: "bg-orange-500 text-white",
  MODERATE: "bg-yellow-400 text-black",
  LOW: "bg-gray-400 text-white",
};

async function getVulnerabilityAlerts(): Promise<SecurityResponse> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.NEXT_PUBLIC_GITHUB_TOKEN}`,
    },
    body: JSON.stringify({
      query: `{
        viewer {
          repositories(first: 50, ownerAffiliations: OWNER, orderBy: { field: UPDATED_AT, direction: DESC }) {
            nodes {
              name
              url
              vulnerabilityAlerts(first: 25, states: OPEN) {
                totalCount
                edges {
                  node {
                    securityVulnerability {
                      severity
                      package {
                        name
                      }
                      advisory {
                        summary
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }`,
    }),
  });

  return res.json() as Promise<SecurityResponse>;
}

export default async function SecurityPage() {
  const data = await getVulnerabilityAlerts();
  const repos = data.data.viewer.repositories.nodes.filter(
    (r) => r.vulnerabilityAlerts.totalCount > 0,
  );

  const totalAlerts = repos.reduce(
    (sum, r) => sum + r.vulnerabilityAlerts.totalCount,
    0,
  );

  const criticalCount = repos.reduce(
    (sum, r) =>
      sum +
      r.vulnerabilityAlerts.edges.filter(
        (e) => e.node.securityVulnerability.severity === "CRITICAL",
      ).length,
    0,
  );

  const highCount = repos.reduce(
    (sum, r) =>
      sum +
      r.vulnerabilityAlerts.edges.filter(
        (e) => e.node.securityVulnerability.severity === "HIGH",
      ).length,
    0,
  );

  return (
    <main className="flex flex-col gap-10 text-white">
      <div className="flex flex-col gap-2">
        <Title text="security overview" />
        <p className="text-sm text-gray-400">
          open Dependabot alerts across all repos
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          {
            label: "Repos affected",
            value: repos.length,
            style: "border-gray-600",
          },
          {
            label: "Total alerts",
            value: totalAlerts,
            style: "border-gray-600",
          },
          { label: "Critical", value: criticalCount, style: "border-red-600" },
          { label: "High", value: highCount, style: "border-orange-500" },
        ].map(({ label, value, style }) => (
          <div
            key={label}
            className={`flex flex-col gap-1 rounded-lg border ${style} bg-white/5 p-4`}
          >
            <span className="text-3xl font-bold">{value}</span>
            <span className="text-xs text-gray-400">{label}</span>
          </div>
        ))}
      </div>

      {/* Repo list */}
      <div className="flex flex-col gap-4">
        {repos.map((repo) => {
          const bySeverity = SEVERITY_ORDER.map((sev) => ({
            sev,
            alerts: repo.vulnerabilityAlerts.edges.filter(
              (e) => e.node.securityVulnerability.severity === sev,
            ),
          })).filter(({ alerts }) => alerts.length > 0);

          return (
            <div
              key={repo.name}
              className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center justify-between">
                <a
                  href={`${repo.url}/security/dependabot`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-lg font-semibold hover:underline"
                >
                  {repo.name}
                </a>
                <span className="rounded-full bg-white/10 px-3 py-0.5 text-sm">
                  {repo.vulnerabilityAlerts.totalCount} open
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {bySeverity.map(({ sev, alerts }) => (
                  <div key={sev} className="flex flex-col gap-1">
                    <span
                      className={`w-fit rounded px-2 py-0.5 text-xs font-bold ${SEVERITY_STYLES[sev]}`}
                    >
                      {sev}
                    </span>
                    <ul className="flex flex-col gap-1 pl-2">
                      {alerts.map((alert, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-gray-300"
                        >
                          <span className="mt-0.5 font-mono text-xs text-gray-500">
                            {alert.node.securityVulnerability.package.name}
                          </span>
                          <span className="text-gray-400">—</span>
                          <span>
                            {alert.node.securityVulnerability.advisory.summary}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {repos.length === 0 && (
          <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-6 text-center text-green-400">
            🎉 No open vulnerabilities across all repos!
          </div>
        )}
      </div>
    </main>
  );
}

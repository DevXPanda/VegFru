import { DeliveryTopbar } from "@/components/DeliveryTopbar";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { deliveries } from "@/data/mock";

function statusTone(status: string) {
  if (status === "assigned") return { tone: "green" as const, label: "Assigned" };
  if (status === "picked_up") return { tone: "amber" as const, label: "Picked up" };
  if (status === "delivered") return { tone: "green" as const, label: "Delivered" };
  return { tone: "red" as const, label: "Failed" };
}

export default function DashboardPage() {
  const assigned = deliveries.filter((d) => d.status === "assigned").length;
  const picked = deliveries.filter((d) => d.status === "picked_up").length;
  const delivered = deliveries.filter((d) => d.status === "delivered").length;
  const cod = deliveries.filter((d) => d.paymentMode === "cod").reduce((s, d) => s + d.amount, 0);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <DeliveryTopbar title="Dashboard" />

      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Card className="card-hover">
            <CardHeader>
              <CardTitle>Assigned</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-slate-900">{assigned}</p>
              <p className="mt-1 text-sm text-slate-600">Waiting for pickup</p>
            </CardContent>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <CardTitle>Picked up</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-slate-900">{picked}</p>
              <p className="mt-1 text-sm text-slate-600">On the way</p>
            </CardContent>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <CardTitle>Delivered</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-slate-900">{delivered}</p>
              <p className="mt-1 text-sm text-slate-600">Completed today</p>
            </CardContent>
          </Card>
          <Card className="card-hover">
            <CardHeader>
              <CardTitle>COD to collect</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-slate-900">₹ {cod}</p>
              <p className="mt-1 text-sm text-slate-600">Cash pending</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Current deliveries</CardTitle>
            <p className="mt-1 text-sm text-slate-600">Quick view of active tasks</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-600">
                    <th className="py-2.5 pr-3">ID</th>
                    <th className="py-2.5 pr-3">Customer</th>
                    <th className="py-2.5 pr-3">Address</th>
                    <th className="py-2.5 pr-3">Amount</th>
                    <th className="py-2.5 pr-3">Payment</th>
                    <th className="py-2.5 pr-3">Status</th>
                    <th className="py-2.5 pr-3">ETA</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveries.map((d) => {
                    const s = statusTone(d.status);
                    return (
                      <tr key={d.id} className="border-b border-slate-100 last:border-b-0">
                        <td className="py-3 pr-3 font-semibold text-slate-900">{d.id}</td>
                        <td className="py-3 pr-3 text-slate-700">{d.customerName}</td>
                        <td className="py-3 pr-3 text-slate-700">{d.address}</td>
                        <td className="py-3 pr-3 text-slate-700">₹ {d.amount}</td>
                        <td className="py-3 pr-3 text-slate-700">{d.paymentMode.toUpperCase()}</td>
                        <td className="py-3 pr-3">
                          <Badge tone={s.tone}>{s.label}</Badge>
                        </td>
                        <td className="py-3 pr-3 text-slate-700">{d.eta}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


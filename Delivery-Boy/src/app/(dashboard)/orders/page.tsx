import { DeliveryTopbar } from "@/components/DeliveryTopbar";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

const orders = [
  { id: "ORD-8841", items: 5, total: 349, status: "Out for delivery" },
  { id: "ORD-8842", items: 3, total: 219, status: "Delivered" },
  { id: "ORD-8843", items: 6, total: 499, status: "Picked up" },
];

function orderTone(status: string) {
  if (status === "Delivered") return { tone: "green" as const, label: status };
  if (status === "Picked up") return { tone: "amber" as const, label: status };
  return { tone: "green" as const, label: status };
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <DeliveryTopbar title="Orders" />

      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle>Order list</CardTitle>
            <p className="mt-1 text-sm text-slate-600">
              Snapshot view for delivery partners.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-600">
                    <th className="py-2.5 pr-3">Order</th>
                    <th className="py-2.5 pr-3">Items</th>
                    <th className="py-2.5 pr-3">Total</th>
                    <th className="py-2.5 pr-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => {
                    const s = orderTone(o.status);
                    return (
                      <tr key={o.id} className="border-b border-slate-100 last:border-b-0">
                        <td className="py-3 pr-3 font-semibold text-slate-900">{o.id}</td>
                        <td className="py-3 pr-3 text-slate-700">{o.items}</td>
                        <td className="py-3 pr-3 text-slate-700">₹ {o.total}</td>
                        <td className="py-3 pr-3">
                          <Badge tone={s.tone}>{s.label}</Badge>
                        </td>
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


import { DeliveryTopbar } from "@/components/DeliveryTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { deliveries } from "@/data/mock";

function tone(status: string) {
  if (status === "assigned") return { tone: "green" as const, label: "Assigned" };
  if (status === "picked_up") return { tone: "amber" as const, label: "Picked up" };
  if (status === "delivered") return { tone: "green" as const, label: "Delivered" };
  return { tone: "red" as const, label: "Failed" };
}

export default function DeliveriesPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <DeliveryTopbar title="Deliveries" />

      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle>All deliveries</CardTitle>
                <p className="mt-1 text-sm text-slate-600">
                  Mark pickup/delivery (UI demo only).
                </p>
              </div>
              <Button variant="secondary">Refresh</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {deliveries.map((d) => {
              const s = tone(d.status);
              return (
                <div
                  key={d.id}
                  className="card-hover rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-[240px]">
                      <p className="text-sm font-semibold text-slate-900">
                        {d.id} • {d.customerName}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{d.address}</p>
                      <p className="mt-2 text-sm text-slate-700">
                        ₹ {d.amount} • {d.paymentMode.toUpperCase()} • ETA: {d.eta}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge tone={s.tone}>{s.label}</Badge>
                      <Button variant="secondary" size="sm">
                        Mark picked
                      </Button>
                      <Button size="sm">Mark delivered</Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


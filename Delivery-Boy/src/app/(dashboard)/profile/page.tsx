import { DeliveryTopbar } from "@/components/DeliveryTopbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <DeliveryTopbar title="Profile" />

      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Personal details</CardTitle>
              <p className="mt-1 text-sm text-slate-600">
                Update your info (demo UI).
              </p>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input label="Full name" defaultValue="Delivery Boy" />
              <Input label="Mobile number" defaultValue="9876543210" />
              <Input label="Vehicle number" defaultValue="UP 14 AB 1234" />
              <Input label="City" defaultValue="Noida" />
              <div className="md:col-span-2">
                <Input label="Address" defaultValue="Sector 18, Noida" />
              </div>
              <div className="md:col-span-2">
                <Button>Save changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <p className="mt-1 text-sm text-slate-600">Quick actions</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="secondary" className="w-full">
                Change password
              </Button>
              <Button variant="danger" className="w-full">
                Logout
              </Button>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-xs font-medium text-slate-600">KYC status</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">Verified</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


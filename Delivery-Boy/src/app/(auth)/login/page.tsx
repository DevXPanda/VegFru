import Link from "next/link";
import { Bike } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center px-4 py-10">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="hidden lg:block">
            <div className="glass rounded-3xl p-7">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-green-500 text-white shadow-sm">
                  <Bike className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Delivery-Boy Panel
                  </p>
                  <p className="text-sm text-slate-600">
                    Pickup → deliver → earn. Simple.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="card-hover rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-medium text-slate-600">Today’s target</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    10 deliveries
                  </p>
                </div>
                <div className="card-hover rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-medium text-slate-600">Expected earning</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">₹ 650</p>
                </div>
                <div className="card-hover rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-medium text-slate-600">On-time rate</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">96%</p>
                </div>
                <div className="card-hover rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-medium text-slate-600">Support</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    24×7
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="mx-auto w-full max-w-md">
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <p className="mt-1 text-sm text-slate-600">
                Use mobile number to continue.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Mobile number" placeholder="e.g. 9876543210" />
              <Input label="Password" type="password" placeholder="••••••••" />
              <Button className="w-full">Login</Button>

              <div className="text-center text-sm text-slate-600">
                Don’t have an account?{" "}
                <Link href="/" className="font-semibold text-green-600 hover:underline">
                  Contact admin
                </Link>
              </div>

              <Link
                href="/dashboard"
                className="block rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700 hover:bg-green-100"
              >
                Continue to demo dashboard
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


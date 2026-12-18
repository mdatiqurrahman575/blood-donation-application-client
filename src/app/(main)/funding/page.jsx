"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  HeartHandshake,
  Wallet,
  Calendar,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import axiosInstance from "@/lib/axios";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

function FundingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, sessionUser, loading: authLoading } = useAuth();

  const [fundings, setFundings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [paying, setPaying] = useState(false);

  const isLoggedIn = Boolean(sessionUser || user);

  // Protect Private Route
  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.replace("/login");
    }
  }, [authLoading, isLoggedIn, router]);

  // Show toast on SSLCommerz redirect callback
  useEffect(() => {
    const status = searchParams.get("status");
    if (status === "success") {
      toast.success("Thank you! Your generous fund donation was successful.");
    } else if (status === "failed") {
      toast.error("Payment failed! Please try again.");
    } else if (status === "canceled") {
      toast.warning("Payment was canceled.");
    }
  }, [searchParams]);

  // Fetch all paid fundings
  useEffect(() => {
    if (!isLoggedIn) return;
    const fetchFundings = async () => {
      try {
        const res = await axiosInstance.get("/funding");
        if (res.data?.success) {
          setFundings(res.data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch funding list:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFundings();
  }, [isLoggedIn]);

  const handleGiveFund = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) < 10) {
      return toast.error("Minimum donation amount is 10 BDT.");
    }

    try {
      setPaying(true);
      const res = await axiosInstance.post("/funding/init", {
        donorName: user?.name || sessionUser?.name || "Anonymous Donor",
        donorEmail: user?.email || sessionUser?.email,
        amount: Number(amount),
      });

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        throw new Error("Payment gateway URL not received");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Could not start SSLCommerz payment session.",
      );
      setPaying(false);
    }
  };
  if (authLoading || loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50/60 py-12">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl space-y-8">
        {/* Top Header & Give Fund Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-2xl border border-rose-100 shadow-sm">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <HeartHandshake className="h-8 w-8 text-rose-600" />
              Organization <span className="text-rose-600">Funding</span>
            </h1>
            <p className="text-sm text-slate-600">
              Your financial contribution helps us organize blood donation camps
              and emergency transport.
            </p>
          </div>

          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-md shrink-0"
              >
                <Wallet className="mr-2 h-5 w-5" />
                Give Fund
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Contribute to PulseDrop Fund</DialogTitle>
                <DialogDescription>
                  Enter the amount in BDT you wish to donate via SSLCommerz
                  secure payment gateway.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleGiveFund} className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Donor Name</Label>
                  <Input
                    readOnly
                    value={user?.name || sessionUser?.name || ""}
                    className="bg-slate-100"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fundAmount">Amount (BDT)</Label>
                  <Input
                    id="fundAmount"
                    type="number"
                    min="10"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 500"
                  />
                  <div className="flex gap-2 pt-1">
                    {["100", "500", "1000", "2000"].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(preset)}
                        className="rounded-md border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        ৳{preset}
                      </button>
                    ))}
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={paying}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold"
                >
                  {paying ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" /> Redirecting
                      to SSLCommerz...
                    </span>
                  ) : (
                    "Proceed to Pay"
                  )}
                </Button>
                <p className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />{" "}
                  Secured by SSLCommerz Sandbox
                </p>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Funding History Table */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-lg font-bold text-slate-900">
              Recent Contributions ({fundings.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-16 text-center">#</TableHead>
                  <TableHead>Contributor Name</TableHead>
                  <TableHead>Fund Amount</TableHead>
                  <TableHead>Funding Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fundings.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-10 text-slate-500"
                    >
                      No funds recorded yet. Be the first to contribute!
                    </TableCell>
                  </TableRow>
                ) : (
                  fundings.map((item, index) => (
                    <TableRow key={item._id}>
                      <TableCell className="text-center font-medium text-slate-500">
                        {index + 1}
                      </TableCell>
                      <TableCell className="font-semibold text-slate-900">
                        {item.donorName}
                      </TableCell>
                      <TableCell className="font-bold text-emerald-600">
                        ৳ {item.amount.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-slate-600 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {new Date(item.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function FundingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
        </div>
      }
    >
      <FundingContent />
    </Suspense>
  );
}

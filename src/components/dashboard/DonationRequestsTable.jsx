"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  Pencil,
  Trash2,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import axiosInstance from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export default function DonationRequestsTable({
  requests = [],
  meta = { page: 1, totalPage: 1 },
  statusFilter = "all",
  onStatusFilterChange,
  onPageChange,
  onRefresh,
  showControls = true,
  canEditDelete = true,
}) {
  const [deleteId, setDeleteId] = useState(null);
  const [processing, setProcessing] = useState(false);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setProcessing(true);
      const res = await axiosInstance.patch(`/donation-requests/status/${id}`, {
        donationStatus: newStatus,
      });
      if (res.data?.success) {
        toast.success(`Request marked as ${newStatus}!`);
        onRefresh?.();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update status.");
    } finally {
      setProcessing(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    try {
      setProcessing(true);
      const res = await axiosInstance.delete(`/donation-requests/${deleteId}`);
      if (res.data?.success) {
        toast.success("Donation request deleted successfully!");
        setDeleteId(null);
        onRefresh?.();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to delete request.",
      );
    } finally {
      setProcessing(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      inprogress: "bg-blue-50 text-blue-700 border-blue-200",
      done: "bg-emerald-50 text-emerald-700 border-emerald-200",
      canceled: "bg-red-50 text-red-700 border-red-200",
    };
    return (
      <Badge
        variant="outline"
        className={`capitalize font-semibold ${styles[status] || ""}`}
      >
        {status}
      </Badge>
    );
  };
  return (
    <div className="space-y-4">
      {showControls && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="w-full sm:w-52">
            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="inprogress">In Progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
                <SelectItem value="canceled">Canceled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Recipient</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Blood</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Donor Info</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-10 text-slate-500"
                >
                  No donation requests found.
                </TableCell>
              </TableRow>
            ) : (
              requests.map((req) => (
                <TableRow key={req._id}>
                  <TableCell className="font-semibold text-slate-900">
                    {req.recipientName}
                  </TableCell>
                  <TableCell className="text-slate-600 text-xs">
                    {req.recipientUpazila}, {req.recipientDistrict}
                  </TableCell>
                  <TableCell className="text-slate-600 text-xs">
                    <div>{req.donationDate}</div>
                    <div className="text-slate-400">{req.donationTime}</div>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex rounded-md bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                      {req.bloodGroup}
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(req.donationStatus)}</TableCell>
                  <TableCell className="text-xs">
                    {req.donationStatus === "inprogress" && req.donorName ? (
                      <div>
                        <p className="font-semibold text-slate-800">
                          {req.donorName}
                        </p>
                        <p className="text-slate-500">{req.donorEmail}</p>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5 flex-wrap">
                      {req.donationStatus === "inprogress" && (
                        <>
                          <Button
                            size="sm"
                            disabled={processing}
                            onClick={() => handleStatusChange(req._id, "done")}
                            className="h-7 px-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                          >
                            <CheckCircle className="mr-1 h-3.5 w-3.5" /> Done
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            disabled={processing}
                            onClick={() =>
                              handleStatusChange(req._id, "canceled")
                            }
                            className="h-7 px-2 text-xs"
                          >
                            <XCircle className="mr-1 h-3.5 w-3.5" /> Cancel
                          </Button>
                        </>
                      )}

                      <Button
                        asChild
                        size="icon"
                        variant="outline"
                        className="h-8 w-8"
                        title="View Details"
                      >
                        <Link href={`/donation-requests/${req._id}`}>
                          <Eye className="h-4 w-4 text-slate-700" />
                        </Link>
                      </Button>

                      {canEditDelete && (
                        <>
                          <Button
                            asChild
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            title="Edit Request"
                          >
                            <Link
                              href={`/dashboard/update-donation-request/${req._id}`}
                            >
                              <Pencil className="h-4 w-4 text-blue-600" />
                            </Link>
                          </Button>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setDeleteId(req._id)}
                            className="h-8 w-8 border-red-200 hover:bg-red-50"
                            title="Delete Request"
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {showControls && meta.totalPage > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">
            Page {meta.page} of {meta.totalPage}
          </p>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={meta.page <= 1}
              onClick={() => onPageChange?.(meta.page - 1)}
            >
              <ChevronLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={meta.page >= meta.totalPage}
              onClick={() => onPageChange?.(meta.page + 1)}
            >
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Dialog
        open={Boolean(deleteId)}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Donation Request?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. Are you sure you want to permanently
              delete this blood donation request?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={processing}
              onClick={handleConfirmDelete}
            >
              {processing ? "Deleting..." : "Confirm Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

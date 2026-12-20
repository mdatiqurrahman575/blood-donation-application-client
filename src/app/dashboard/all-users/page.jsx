// "use client";

// import React, { useEffect, useState, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import {
//   Users,
//   MoreVertical,
//   ShieldBan,
//   ShieldCheck,
//   UserCog,
//   Crown,
//   Loader2,
// } from "lucide-react";
// import axiosInstance from "@/lib/axios";
// import { useAuth } from "@/providers/AuthProvider";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { toast } from "sonner";

// export default function AllUsersPage() {
//   const { role, loading: authLoading } = useAuth();
//   const router = useRouter();

//   const [users, setUsers] = useState([]);
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!authLoading && role !== "admin") {
//       router.replace("/dashboard");
//     }
//   }, [authLoading, role, router]);

//   const fetchUsers = useCallback(async () => {
//     if (role !== "admin") return;
//     try {
//       setLoading(true);
//       const query = statusFilter !== "all" ? `?status=${statusFilter}` : "";
//       const res = await axiosInstance.get(`/users${query}`);
//       if (res.data?.success) {
//         setUsers(res.data.data || []);
//       }
//     } catch (error) {
//       toast.error("Failed to load users list.");
//     } finally {
//       setLoading(false);
//     }
//   }, [role, statusFilter]);

//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   const handleUpdateUser = async (userId, payload, successMessage) => {
//     try {
//       const res = await axiosInstance.patch(`/users/admin/${userId}`, payload);
//       if (res.data?.success) {
//         toast.success(successMessage);
//         fetchUsers();
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Failed to update user.");
//     }
//   };
//   if (authLoading || role !== "admin") {
//     return (
//       <div className="flex justify-center py-20">
//         <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
//             <Users className="h-7 w-7 text-rose-600" />
//             Manage All Users
//           </h1>
//           <p className="text-sm text-slate-600 mt-1">
//             Control user access status (Active/Blocked) and assign Volunteer or
//             Admin roles.
//           </p>
//         </div>

//         {/* Status Filter */}
//         <div className="w-full sm:w-48">
//           <Select value={statusFilter} onValueChange={setStatusFilter}>
//             <SelectTrigger className="bg-white">
//               <SelectValue placeholder="Filter by Status" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Users</SelectItem>
//               <SelectItem value="active">Active Only</SelectItem>
//               <SelectItem value="blocked">Blocked Only</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       {loading ? (
//         <div className="flex justify-center py-16">
//           <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
//         </div>
//       ) : (
//         <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto shadow-sm">
//           <Table>
//             <TableHeader className="bg-slate-50">
//               <TableRow>
//                 <TableHead>User</TableHead>
//                 <TableHead>Email</TableHead>
//                 <TableHead>Role</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead className="text-right">Actions</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {users.length === 0 ? (
//                 <TableRow>
//                   <TableCell
//                     colSpan={5}
//                     className="text-center py-10 text-slate-500"
//                   >
//                     No users found for this filter.
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 users.map((u) => (
//                   <TableRow key={u._id}>
//                     <TableCell>
//                       <div className="flex items-center gap-3">
//                         <Avatar className="h-9 w-9 border border-rose-100">
//                           <AvatarImage src={u.avatar} alt={u.name} />
//                           <AvatarFallback className="bg-rose-600 text-white text-xs font-bold">
//                             {u.name?.charAt(0)?.toUpperCase()}
//                           </AvatarFallback>
//                         </Avatar>
//                         <span className="font-semibold text-slate-900">
//                           {u.name}
//                         </span>
//                       </div>
//                     </TableCell>
//                     <TableCell className="text-slate-600 text-sm">
//                       {u.email}
//                     </TableCell>
//                     <TableCell>
//                       <Badge
//                         variant="outline"
//                         className={`capitalize font-semibold ${
//                           u.role === "admin"
//                             ? "bg-purple-50 text-purple-700 border-purple-200"
//                             : u.role === "volunteer"
//                               ? "bg-blue-50 text-blue-700 border-blue-200"
//                               : "bg-slate-100 text-slate-700"
//                         }`}
//                       >
//                         {u.role}
//                       </Badge>
//                     </TableCell>
//                     <TableCell>
//                       <Badge
//                         variant="outline"
//                         className={`capitalize font-semibold ${
//                           u.status === "active"
//                             ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//                             : "bg-red-50 text-red-700 border-red-200"
//                         }`}
//                       >
//                         {u.status}
//                       </Badge>
//                     </TableCell>
//                     <TableCell className="text-right">
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8"
//                           >
//                             <MoreVertical className="h-4 w-4 text-slate-600" />
//                           </Button>
//                         </DropdownMenuTrigger>
//                         <DropdownMenuContent align="end" className="w-48">
//                           <DropdownMenuLabel>Manage User</DropdownMenuLabel>
//                           <DropdownMenuSeparator />

//                           {u.status === "active" ? (
//                             <DropdownMenuItem
//                               onClick={() =>
//                                 handleUpdateUser(
//                                   u._id,
//                                   { status: "blocked" },
//                                   `${u.name} has been blocked.`,
//                                 )
//                               }
//                               className="text-red-600 focus:text-red-600 cursor-pointer"
//                             >
//                               <ShieldBan className="mr-2 h-4 w-4" /> Block User
//                             </DropdownMenuItem>
//                           ) : (
//                             <DropdownMenuItem
//                               onClick={() =>
//                                 handleUpdateUser(
//                                   u._id,
//                                   { status: "active" },
//                                   `${u.name} has been unblocked.`,
//                                 )
//                               }
//                               className="text-emerald-600 focus:text-emerald-600 cursor-pointer"
//                             >
//                               <ShieldCheck className="mr-2 h-4 w-4" /> Unblock
//                               User
//                             </DropdownMenuItem>
//                           )}

//                           {u.role === "donor" && (
//                             <DropdownMenuItem
//                               onClick={() =>
//                                 handleUpdateUser(
//                                   u._id,
//                                   { role: "volunteer" },
//                                   `${u.name} is now a Volunteer!`,
//                                 )
//                               }
//                               className="cursor-pointer"
//                             >
//                               <UserCog className="mr-2 h-4 w-4 text-blue-600" />{" "}
//                               Make Volunteer
//                             </DropdownMenuItem>
//                           )}

//                           {u.role !== "admin" && (
//                             <DropdownMenuItem
//                               onClick={() =>
//                                 handleUpdateUser(
//                                   u._id,
//                                   { role: "admin" },
//                                   `${u.name} is now an Admin!`,
//                                 )
//                               }
//                               className="cursor-pointer"
//                             >
//                               <Crown className="mr-2 h-4 w-4 text-purple-600" />{" "}
//                               Make Admin
//                             </DropdownMenuItem>
//                           )}
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  MoreVertical,
  ShieldBan,
  ShieldCheck,
  UserCog,
  Crown,
  UserMinus,
  Trash2,
  Loader2,
} from "lucide-react";
import axiosInstance from "@/lib/axios";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

export default function AllUsersPage() {
  const { user: currentUser, role, loading: authLoading } = useAuth();
  const router = useRouter();

  const [users, setUsers] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && role !== "admin") {
      router.replace("/dashboard");
    }
  }, [authLoading, role, router]);

  const fetchUsers = useCallback(async () => {
    if (role !== "admin") return;
    try {
      setLoading(true);
      const query = statusFilter !== "all" ? `?status=${statusFilter}` : "";
      const res = await axiosInstance.get(`/users${query}`);
      if (res.data?.success) {
        setUsers(res.data.data || []);
      }
    } catch (error) {
      toast.error("Failed to load users list.");
    } finally {
      setLoading(false);
    }
  }, [role, statusFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleUpdateUser = async (userId, payload, successMessage) => {
    try {
      const res = await axiosInstance.patch(`/users/admin/${userId}`, payload);
      if (res.data?.success) {
        toast.success(successMessage);
        fetchUsers();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update user.");
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${userName}?`,
    );
    if (!confirmed) return;

    try {
      const res = await axiosInstance.delete(`/users/admin/${userId}`);
      if (res.data?.success) {
        toast.success(`${userName} has been deleted permanently.`);
        fetchUsers();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete user.");
    }
  };

  if (authLoading || role !== "admin") {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="h-7 w-7 text-rose-600" />
            Manage All Users
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Control user access status (Active/Blocked) and assign Volunteer or
            Admin roles.
          </p>
        </div>

        {/* Status Filter */}
        <div className="w-full sm:w-48">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              <SelectItem value="active">Active Only</SelectItem>
              <SelectItem value="blocked">Blocked Only</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-10 text-slate-500"
                  >
                    No users found for this filter.
                  </TableCell>
                </TableRow>
              ) : (
                users.map((u) => {
                  const isSelf = currentUser?.email === u.email;
                  return (
                    <TableRow key={u._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9 border border-rose-100">
                            <AvatarImage src={u.avatar} alt={u.name} />
                            <AvatarFallback className="bg-rose-600 text-white text-xs font-bold">
                              {u.name?.charAt(0)?.toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-semibold text-slate-900">
                            {u.name}{" "}
                            {isSelf && (
                              <span className="text-xs font-normal text-slate-400">
                                (You)
                              </span>
                            )}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600 text-sm">
                        {u.email}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`capitalize font-semibold ${
                            u.role === "admin"
                              ? "bg-purple-50 text-purple-700 border-purple-200"
                              : u.role === "volunteer"
                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {u.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`capitalize font-semibold ${
                            u.status === "active"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          {u.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {isSelf ? (
                          <span className="text-xs text-slate-400 italic">
                            Current Admin
                          </span>
                        ) : (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                              >
                                <MoreVertical className="h-4 w-4 text-slate-600" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-52">
                              <DropdownMenuLabel>Manage User</DropdownMenuLabel>
                              <DropdownMenuSeparator />

                              {u.status === "active" ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateUser(
                                      u._id,
                                      { status: "blocked" },
                                      `${u.name} has been blocked.`,
                                    )
                                  }
                                  className="text-amber-600 focus:text-amber-600 cursor-pointer"
                                >
                                  <ShieldBan className="mr-2 h-4 w-4" /> Block
                                  User
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateUser(
                                      u._id,
                                      { status: "active" },
                                      `${u.name} has been unblocked.`,
                                    )
                                  }
                                  className="text-emerald-600 focus:text-emerald-600 cursor-pointer"
                                >
                                  <ShieldCheck className="mr-2 h-4 w-4" />{" "}
                                  Unblock User
                                </DropdownMenuItem>
                              )}

                              {u.role === "donor" && (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateUser(
                                      u._id,
                                      { role: "volunteer" },
                                      `${u.name} is now a Volunteer!`,
                                    )
                                  }
                                  className="cursor-pointer"
                                >
                                  <UserCog className="mr-2 h-4 w-4 text-blue-600" />{" "}
                                  Make Volunteer
                                </DropdownMenuItem>
                              )}

                              {u.role === "volunteer" && (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateUser(
                                      u._id,
                                      { role: "donor" },
                                      `${u.name} removed from Volunteer role.`,
                                    )
                                  }
                                  className="cursor-pointer"
                                >
                                  <UserMinus className="mr-2 h-4 w-4 text-slate-600" />{" "}
                                  Remove Volunteer
                                </DropdownMenuItem>
                              )}

                              {u.role !== "admin" ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateUser(
                                      u._id,
                                      { role: "admin" },
                                      `${u.name} is now an Admin!`,
                                    )
                                  }
                                  className="cursor-pointer"
                                >
                                  <Crown className="mr-2 h-4 w-4 text-purple-600" />{" "}
                                  Make Admin
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleUpdateUser(
                                      u._id,
                                      { role: "donor" },
                                      `${u.name} removed from Admin role.`,
                                    )
                                  }
                                  className="cursor-pointer"
                                >
                                  <UserMinus className="mr-2 h-4 w-4 text-purple-600" />{" "}
                                  Remove Admin
                                </DropdownMenuItem>
                              )}

                              <DropdownMenuSeparator />

                              <DropdownMenuItem
                                onClick={() => handleDeleteUser(u._id, u.name)}
                                className="text-red-600 focus:text-red-600 cursor-pointer font-medium"
                              >
                                <Trash2 className="mr-2 h-4 w-4" /> Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

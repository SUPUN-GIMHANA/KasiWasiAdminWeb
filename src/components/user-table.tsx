"use client";

import React, { useState, useMemo, ReactNode } from "react"
import { useRouter } from "next/navigation"
import UserProfile from "@/components/user-profile"
import { Input } from "@/components/ui/input"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from "@tabler/icons-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { MoreHorizontal } from "lucide-react"

export type User = {
  status: string;
  role: string;
  id: number
  firstName: string
  lastName: string
  dob: string
  email: string
  phoneCountryCode: string
  phoneNumber: string
  profilePic: string
  emailVerified: boolean
  phoneVerified: boolean
  createdAt: string
  updatedAt: string
}

interface UserTableProps {
  users: User[]
}

export default function UserTable({ users }: UserTableProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [editUser, setEditUser] = useState<User>()
  const [editOpen, setEditOpen] = useState(false)
  const [modalKey, setModalKey] = useState(0)

  function handleView(user: User) {
    alert(`View user: ${user.firstName} ${user.lastName}`);
  }
  function handleEdit(user: User) {
    setEditUser(user)
    setModalKey(prev => prev + 1)
    setEditOpen(true)
  }
  function handleDelete(user: User) {
    alert(`Delete user: ${user.firstName} ${user.lastName}`);
  }

  const filteredUsers = useMemo(() => {
    const search = searchTerm.toLowerCase()
    return users.filter((user) => {
      const firstName = user.firstName?.toLowerCase() || ""
      const lastName = user.lastName?.toLowerCase() || ""
      const fullName = `${firstName} ${lastName}`.trim()
      const id = user.id.toString()
      const phone = user.phoneNumber

      return (
        id.includes(search) ||
        firstName.includes(search) ||
        lastName.includes(search) ||
        fullName.includes(search) ||
        phone.includes(search)
      )
    })
  }, [users, searchTerm])

  const pageCount = Math.ceil(filteredUsers.length / pageSize)
  const currentPageUsers = filteredUsers.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)

  return (
    <div className="p-4">
      <Input
        placeholder="Search by ID, Name, or Phone Number"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value)
          setPageIndex(0)
        }}
        className="mb-4 w-full max-w-md"
      />

      <div className="overflow-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16 px-4 py-3 text-left">Profile</TableHead>
              <TableHead className="px-4 py-3 text-center">ID</TableHead>
              <TableHead className="px-4 py-3 text-center">First Name</TableHead>
              <TableHead className="px-4 py-3 text-center">Last Name</TableHead>
              <TableHead className="px-4 py-3 text-center">Phone</TableHead>
              <TableHead className="px-4 py-3 text-center">Email</TableHead>
              <TableHead className="px-4 py-3 text-center">Role</TableHead>
              <TableHead className="px-4 py-3 text-center">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {currentPageUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              currentPageUsers.map((user, index) => (
                <TableRow
                  key={`${user.id}-${index}`}
                  className="align-middle"
                >
                  <TableCell className="w-16 px-4 py-3 align-middle">
                    <img src={user.profilePic} alt={user.firstName} className="w-10 h-10 rounded-full mx-auto" />
                  </TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.id}</TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.firstName}</TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.lastName}</TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.phoneNumber}</TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.email}</TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.role}</TableCell>
                  <TableCell className="px-4 py-3 align-middle text-center">{user.status}</TableCell>
                  
                  <TableCell className="px-4 py-3 align-middle text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-40 rounded-lg border border-gray-200 bg-white shadow-lg"
                      >
                        <DropdownMenuItem
                          className="hover:bg-blue-50 cursor-pointer"
                          onClick={e => { e.stopPropagation(); handleView(user); }}
                        >
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="hover:bg-green-50 cursor-pointer"
                          onClick={e => { e.stopPropagation(); handleEdit(user); }}
                        >
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="hover:bg-red-50 text-red-600 cursor-pointer"
                          onClick={e => { e.stopPropagation(); handleDelete(user); }}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-muted-foreground">
          {filteredUsers.length === 0
            ? "No users"
            : `${pageIndex * pageSize + 1}-${Math.min((pageIndex + 1) * pageSize, filteredUsers.length)} of ${filteredUsers.length} users`}
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2">
            <Label htmlFor="rows-per-page" className="text-sm font-medium">
              Rows per page
            </Label>
            <Select
              value={pageSize.toString()}
              onValueChange={(value) => {
                setPageSize(Number(value))
                setPageIndex(0)
              }}
            >
              <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                <SelectValue placeholder={pageSize} />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 50].map((size) => (
                  <SelectItem key={size} value={size.toString()}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPageIndex(0)}
              disabled={pageIndex === 0}
            >
              <IconChevronsLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
              disabled={pageIndex === 0}
            >
              <IconChevronLeft />
            </Button>
            <span className="text-sm">
              {pageIndex + 1} of {pageCount || 1}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPageIndex((prev) => Math.min(prev + 1, pageCount - 1))}
              disabled={pageIndex >= pageCount - 1}
            >
              <IconChevronRight />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPageIndex(pageCount - 1)}
              disabled={pageIndex >= pageCount - 1}
            >
              <IconChevronsRight />
            </Button>
          </div>
        </div>
      </div>
      {editUser && (
        <UserProfile
          key={modalKey}
          user={editUser}
          isOpen={editOpen}
          onOpenChange={(open) => {
            setProfileOpen(open)
            if (!open) setSelectedUser(null)
          }}
        />
      )}
    </div>
  )
}

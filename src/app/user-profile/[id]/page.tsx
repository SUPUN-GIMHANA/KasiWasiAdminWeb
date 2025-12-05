"use client"

import { useParams } from "next/navigation"
import UserProfile, { User } from "@/components/user-profile"
import { mockUsers } from "../../customer-management/mock-users"

export default function ProfilePage() {
  const params = useParams()
  const userId = Number(params?.id)

  const user: User | undefined = mockUsers.find((u) => u.id === userId)

  if (!user) {
    return <p className="p-6">User not found.</p>
  }

  return <UserProfile user={user} />
}

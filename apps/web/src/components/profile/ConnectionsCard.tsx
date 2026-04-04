'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { IUserSummary } from '@beatwave/types'

export default function ConnectionsCard({
  title,
  users,
  emptyText,
}: {
  title: string
  users: IUserSummary[]
  emptyText: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-black text-[var(--text-primary)]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {users.length === 0 ? (
          <p className="text-[var(--text-secondary)] leading-relaxed">{emptyText}</p>
        ) : (
          <div className="space-y-3">
            {users.map((entry) => {
              const content = (
                <>
                  <Avatar className="h-11 w-11 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]">
                    <AvatarImage src={entry.image ?? ''} className="object-cover" />
                    <AvatarFallback className="bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold">
                      {entry.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[var(--text-primary)]">{entry.name}</p>
                    <p className="truncate text-sm text-[var(--text-secondary)]">
                      {entry.username ? `@${entry.username}` : 'perfil sem username'}
                    </p>
                  </div>
                </>
              )

              if (!entry.username) {
                return (
                  <div
                    key={entry.id}
                    className="flex items-center gap-3 border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-3"
                  >
                    {content}
                  </div>
                )
              }

              return (
                <Link
                  key={entry.id}
                  href={`/profile/${entry.username}`}
                  className="flex items-center gap-3 border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-3 transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-page)]"
                >
                  {content}
                </Link>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

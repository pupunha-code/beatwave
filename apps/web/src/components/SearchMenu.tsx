"use client"

import { Search, LoaderIcon } from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import type { ISearchResponse } from "@beatwave/types"
import { Button } from "./ui/button"
import { useEffect, useMemo, useRef, useState } from 'react'
import api from "@/services/Api"
import { useMutation } from "@tanstack/react-query"
import Image from "next/image"
import _ from 'lodash'
import { useRouter } from "next/navigation"
import { ENDPOINTS_SEARCH } from "@/Utils/enpoints"

type SearchMutationResponse = ISearchResponse & {
  requestId: number
}

export function SearchMenu() {
  const [open, setOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [results, setResults] = useState<ISearchResponse>({ users: [], albums: [] })
  const router = useRouter()
  const trimmedQuery = searchValue.trim()
  const isUserLookup = trimmedQuery.startsWith('@')
  const searchTerm = isUserLookup ? trimmedQuery.replace(/^@+/, '').trim() : trimmedQuery
  const latestRequestIdRef = useRef(0)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((currentOpen) => !currentOpen)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const { mutate, isPending, reset } = useMutation({
    mutationFn: async ({ query, requestId }: { query: string; requestId: number }) => {
      const trimmedValue = query.trim()
      const userLookup = trimmedValue.startsWith('@')

      const response = await api.get(ENDPOINTS_SEARCH.search, {
        params: {
          q: trimmedValue,
          type: userLookup ? 'users' : 'all',
        },
      })

      const data = response.data as ISearchResponse

      return {
        users: data.users,
        albums: data.albums,
        requestId,
      } satisfies SearchMutationResponse
    },
    onSuccess: (response) => {
      if (response.requestId !== latestRequestIdRef.current) {
        return
      }

      setResults({
        users: response.users,
        albums: response.albums,
      })
    },
  })

  const debouncedMutate = useMemo(() => _.debounce(mutate, 350), [mutate])

  useEffect(() => {
    return () => {
      debouncedMutate.cancel()
    }
  }, [debouncedMutate])

  function handleGotoAlbum({ album, artist, id }: { album: string, artist: string, id: string }) {
    const query = new URLSearchParams({ album, artist }).toString()
    handleOpenChange(false)
    router.push(`/album/${id}?${query}`)
  }

  function handleGotoProfile(username: string) {
    handleOpenChange(false)
    router.push(`/profile/${username}`)
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)

    if (!nextOpen) {
      latestRequestIdRef.current += 1
      setSearchValue('')
      setResults({ users: [], albums: [] })
      reset()
      debouncedMutate.cancel()
    }
  }

  function handleSearchValueChange(value: string) {
    setSearchValue(value)

    const nextTrimmedQuery = value.trim()
    const nextIsUserLookup = nextTrimmedQuery.startsWith('@')
    const nextSearchTerm = nextIsUserLookup
      ? nextTrimmedQuery.replace(/^@+/, '').trim()
      : nextTrimmedQuery

    latestRequestIdRef.current += 1
    const requestId = latestRequestIdRef.current

    if (nextSearchTerm.length < 2) {
      setResults({ users: [], albums: [] })
      reset()
      debouncedMutate.cancel()
      return
    }

    debouncedMutate({ query: value, requestId })
  }

  const albums = searchTerm.length >= 2 ? results.albums : []
  const users = searchTerm.length >= 2 ? results.users : []
  const showInitialState = trimmedQuery.length === 0
  const showMinCharsState = trimmedQuery.length > 0 && searchTerm.length < 2
  const hasNoResults = searchTerm.length >= 2 && !isPending && albums.length === 0 && users.length === 0

  return (
    <>
      <div className="hidden md:block">
        <Button
          onClick={() => setOpen((currentOpen) => !currentOpen)}
          className="flex items-center gap-2 bg-[--bg-surface] hover:bg-(--bg-elevated) font-semibold border-2 border-(--border-strong) w-[20rem] shadow-[3px_3px_0px_0px_var(--border-strong)] text-[var(--text-secondary)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
        >
          Procurar álbuns ou @usuários...
          <Search className="w-5 h-5 text-[var(--accent-blue)]" />
        </Button>
      </div>

      <div className="md:hidden">
        <Button
          onClick={() => setOpen((currentOpen) => !currentOpen)}
          className="bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] font-semibold border-2 border-[var(--border-strong)] shadow-[3px_3px_0px_0px_var(--border-strong)] text-[var(--text-secondary)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
        >
          <Search className="text-[var(--accent-blue)]" />
        </Button>
      </div>

      <CommandDialog open={open} onOpenChange={handleOpenChange}>
        <div className="bg-[var(--bg-surface)]">
          <CommandInput
            value={searchValue}
            onValueChange={handleSearchValueChange}
            placeholder="Digite o nome de um álbum ou @username..."
            className="font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />
          <CommandList className="bg-[var(--bg-surface)]">
            {showInitialState && (
              <div className="p-4 border-b-2 border-[var(--border-strong)] bg-[var(--bg-surface)]">
                <div className="flex flex-col gap-3">
                  <div className="border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <p className="font-bold text-[var(--text-primary)]">Busque por álbuns</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      Exemplo: <span className="font-semibold text-[var(--text-primary)]">Blonde</span> ou <span className="font-semibold text-[var(--text-primary)]">In Rainbows</span>
                    </p>
                  </div>
                  <div className="border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <p className="font-bold text-[var(--text-primary)]">Busque por usuários</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      Use <span className="font-semibold text-[var(--text-primary)]">@username</span> para focar perfis
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-blue)]">
                  Atalho: Ctrl/Cmd + J
                </p>
              </div>
            )}

            {showMinCharsState && (
              <div className="m-2 border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-sm font-semibold text-[var(--text-secondary)]">
                Digite pelo menos 2 caracteres para buscar.
              </div>
            )}

            {hasNoResults ? (
              <CommandEmpty className="bg-[var(--bg-elevated)] p-4 border-2 border-[var(--border-subtle)] m-2 font-semibold text-center text-[var(--text-secondary)]">
                {isUserLookup ? 'Nenhum usuário foi encontrado' : 'Nenhum resultado foi encontrado'}
              </CommandEmpty>
            ) : null}

            {isPending && (
              <CommandItem className="bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] m-1 font-semibold text-[var(--text-primary)]">
                <LoaderIcon className="animate-spin text-[var(--accent-blue)]" />
                <span className="text-[var(--text-primary)]">Carregando...</span>
              </CommandItem>
            )}

            {users.length > 0 && (
              <CommandGroup heading={`Usuários (${users.length})`} className="font-bold text-[var(--accent-blue)]">
                {users.map((entry) => (
                  <CommandItem
                    key={entry.id}
                    onSelect={() => entry.username && handleGotoProfile(entry.username)}
                    value={`${entry.name} @${entry.username ?? ''} ${entry.username ?? ''}`}
                    className="hover:bg-[var(--bg-elevated)] m-1 p-3 cursor-pointer transition-all duration-200"
                  >
                    <Image
                      src={entry.image || '/beatwave-logo.svg'}
                      alt={entry.name}
                      width={40}
                      height={40}
                      className="border-2 border-[var(--border-strong)] object-cover"
                    />
                    <div className="ml-3 min-w-0">
                      <h1 className="truncate font-bold text-[var(--text-primary)]">{entry.name}</h1>
                      <p className="truncate text-sm text-[var(--text-secondary)] font-medium">(@{entry.username})</p>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}

            {!isUserLookup && users.length > 0 && albums.length > 0 && <CommandSeparator />}

            {!isUserLookup && albums.length > 0 && (
              <CommandGroup heading={`Álbuns (${albums.length})`} className="font-bold text-[var(--accent-blue)]">
                {albums.map((album, index) => (
                  <CommandItem
                    key={`${album.id_spotify}-${index}`}
                    onSelect={() => handleGotoAlbum({
                      album: album.name,
                      artist: album.artist,
                      id: album.id_spotify,
                    })}
                    value={`${album.name} ${album.artist}`}
                    className="hover:bg-[var(--bg-elevated)] m-1 p-3 cursor-pointer transition-all duration-200"
                  >
                    <Image
                      src={!album.cover ? '/beatwave-logo.svg' : album.cover}
                      alt={album.name}
                      width={40}
                      height={40}
                      className="border-2 border-[var(--border-strong)]"
                    />
                    <div className="ml-3 min-w-0">
                      <h1 className="truncate font-bold text-[var(--text-primary)]">{album.name}</h1>
                      <p className="truncate text-sm text-[var(--text-secondary)] font-medium">{album.artist}</p>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </div>
      </CommandDialog>
    </>
  )
}

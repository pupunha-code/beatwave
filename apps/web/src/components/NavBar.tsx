'use client'
import Image from "next/image";
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { User, Home, LogOut } from 'lucide-react'
import { SearchMenu } from "./SearchMenu";

export default function NavBar() {
  const { user, logout } = useAuth()
  const avatarFallback = user?.name.slice(0, 2).toUpperCase() || 'BW'
  return (
    <nav className="bg-[--bg-surface] border-2 border-[--border-strong] shadow-[3px_3px_0px_0px_var(--border-strong)] p-4">
      <div className="flex justify-between items-center">
        <Link href="/" className="group">
          <Image
            src="/beatwave-logo.svg"
            alt="beatwave logo"
            width={60}
            height={60}
            className="w-11.25 h-11.25 md:w-16.25 md:h-16.25 transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        <div className="flex md:gap-8 gap-5 items-center">
          <SearchMenu />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="cursor-pointer">
                <Avatar className="size-11 border-2 border-[--border-strong] transition-shadow duration-200 hover:shadow-[2px_2px_0px_0px_var(--border-strong)]">
                  <AvatarImage src={user?.avatars.photo_url} className="object-cover" />
                  <AvatarFallback className="bg-[--bg-elevated] text-[--text-primary] font-bold">
                    {avatarFallback}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[--bg-surface] border-2 border-[--border-strong] shadow-[3px_3px_0px_0px_var(--border-strong)] mt-2">
                <DropdownMenuItem className="hover:bg-[--bg-elevated] transition-colors duration-200">
                  <Link href="/" className="flex gap-2 font-semibold">
                    <Home className="text-[--accent-blue]" />
                    <span className="text-[--text-primary]">Home</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-[--bg-elevated] transition-colors duration-200">
                  <Link href="/profile" className="flex gap-2 font-semibold">
                    <User className="text-[--accent-blue]" />
                    <span className="text-[--text-primary]">Perfil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={logout}
                  className="hover:bg-red-50 transition-colors duration-200"
                >
                  <div className="flex gap-2 font-semibold">
                    <LogOut className="text-red-500" />
                    <span className="text-red-500">Sair</span>
                  </div>  
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href={"/login"}
              className="bg-[--cta-bg] hover:bg-[--cta-hover] text-white font-bold text-sm md:text-base px-5 py-2.5 md:px-6 md:py-3 border-2 border-[--border-strong] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0px_0px_var(--border-strong)]"
            >
              Entrar
            </Link>   
          )}
        </div>
      </div>
    </nav>
  )
}

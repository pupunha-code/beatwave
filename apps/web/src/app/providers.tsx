import { AuthProvider } from "@/contexts/AuthContext"
import CompleteUsernameModal from "@/components/CompleteUsernameModal"
import TanstackProvider from "./providers/TanStackProvider"
import { Toaster } from "@/components/ui/sonner"

export function Providers({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <TanstackProvider>
        {children}
        <CompleteUsernameModal />
        <Toaster richColors theme="light" position="bottom-center" />
      </TanstackProvider>
    </AuthProvider>
  )
}

import { RegisterForm } from "@/components/register-form"

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-[400px] animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-primary-foreground"
            >
              <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-balance">Créer un compte</h1>
          <p className="text-sm text-muted-foreground mt-2 text-center">
            Inscrivez-vous pour commencer à utiliser notre plateforme
          </p>
        </div>

        <RegisterForm />

        <p className="text-center text-sm text-muted-foreground mt-8">
          Déjà un compte ?{" "}
          <a href="/login" className="font-medium text-foreground hover:underline transition-all">
            Connectez-vous
          </a>
        </p>
      </div>
    </main>
  )
}
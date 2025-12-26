"use client"

import type React from "react"
import { useState } from "react"
import { signIn } from "next-auth/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setIsLoading(true)
    setError(null)

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,  
    })

    setIsLoading(false)

    if (res?.error) {
      setError("Email ou mot de passe incorrect")
    } else {
      window.location.href = "/dashboard"
    }
  }

  return (
    <div className="grid gap-6">
      {/* LOGIN CREDENTIALS */}
      <form onSubmit={onSubmit}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="nom@exemple.com"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              className="h-11 bg-card border-border/50 focus:border-primary transition-colors"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-medium">
                Mot de passe
              </Label>
              <a
                href="#"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Oublié ?
              </a>
            </div>
            <Input
              id="password"
              type="password"
              disabled={isLoading}
              className="h-11 bg-card border-border/50 focus:border-primary transition-colors"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 animate-in fade-in">
              {error}
            </p>
          )}

          <Button
            disabled={isLoading}
            className="w-full h-11 text-sm font-medium shadow-sm active:scale-[0.98] transition-all duration-200"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Connexion...
              </span>
            ) : (
              "Se connecter"
            )}
          </Button>
        </div>
      </form>

      {/* SEPARATOR */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Ou continuer avec
          </span>
        </div>
      </div>

      {/* OAUTH */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          variant="outline"
          className="h-11 border-border/50 hover:bg-secondary hover:text-secondary-foreground transition-all duration-200 active:scale-[0.98] bg-transparent"
          disabled={isLoading}
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
        >
          Google
        </Button>

        <Button
          variant="outline"
          className="h-11 border-border/50 hover:bg-secondary hover:text-secondary-foreground transition-all duration-200 active:scale-[0.98] bg-transparent"
          disabled={isLoading}
          onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
        >
          GitHub
        </Button>
      </div>
    </div>
  )
}

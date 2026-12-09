import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Button } from "@/components/ui/button"

export default function LoginPage() {
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4 py-10 text-center">
            <h1 className="text-3xl font-bold sm:text-4xl">Premium dental clinic</h1>
            <Button asChild>
                <LoginLink
  postLoginRedirectURL="/tickets"
  authUrlParams={{ prompt: "login" }}
>
  Sign In
</LoginLink>
            </Button>
        </main>
    )
}

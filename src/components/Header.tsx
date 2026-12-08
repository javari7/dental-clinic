import { HomeIcon, File, UsersRound, LogOut } from 'lucide-react';
import Link from 'next/link';
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components';

import { Button } from '@/components/ui/button';
import { NavButton } from '@/components/NavButton';
import { ModeToggle } from '@/components/ModeToggle';
import { NavButtonMenu } from './NavButtonMenu';

export function Header() {
    return (
        <header className="animate-slide sticky top-0 z-20 min-h-12 border-b bg-background px-2 py-1.5 sm:px-3">

            <div className="flex min-h-9 w-full items-center justify-between gap-1">

                <div className="flex min-w-0 items-center gap-1 sm:gap-2">
                    <NavButton href="/tickets" label="Home" icon={HomeIcon} />

                    <Link href="/tickets" className="flex justify-center items-center gap-2 ml-0" title="Home">
                        <h1 className="hidden sm:block text-xl font-bold m-0 mt-1">
                            Premium dental clinic
                        </h1>
                    </Link>
                </div>

                <nav aria-label="Main navigation" className="flex shrink-0 items-center">

                    <NavButton href="/tickets" label="Tickets" icon={File} />

                    <NavButtonMenu
                        icon={UsersRound}
                        label="Customers Menu"
                        choices={[
                            { title: "Search Customers", href: "/customers" },
                            { title: "New Customer", href: "/customers/form" }
                        ]}
                    />

                    <ModeToggle />

                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="LogOut"
                        title="LogOut"
                        className="h-11 w-11 rounded-full"
                        asChild
                    >
                        <LogoutLink>
                            <LogOut />
                        </LogoutLink>
                    </Button>

                </nav>

            </div>

        </header>
    )
}

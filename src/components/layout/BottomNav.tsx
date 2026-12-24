"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, ShoppingCart, User } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const navItems = [
	{ href: "/", label: "Accueil", icon: Home },
	{ href: "/recettes", label: "Recettes", icon: BookOpen },
	{ href: "/courses", label: "Courses", icon: ShoppingCart },
	{ href: "/profil", label: "Profil", icon: User },
];

export function BottomNav() {
	const pathname = usePathname();

	return (
		<nav className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-32px)] max-w-lg -translate-x-1/2 rounded-[28px] border border-border bg-white/82 shadow-rose backdrop-blur-xl pb-safe dark:bg-surface/85">
			<div className="mx-auto max-w-lg flex items-center justify-around h-16 px-1">
				{navItems.map(({ href, label, icon: Icon }) => {
					const isActive =
						href === "/" ? pathname === "/" : pathname.startsWith(href);
					return (
						<Link
							key={href}
							href={href}
							className={cn(
								"relative flex min-h-11 flex-col items-center justify-center gap-0.5 flex-1 rounded-full py-1.5 transition-colors duration-200",
								isActive
									? "bg-accent-soft text-accent"
									: "text-muted active:text-foreground"
							)}
						>
							<Icon
								className={cn(
									"w-5 h-5 transition-transform duration-200",
									isActive && "scale-110"
								)}
								strokeWidth={isActive ? 2.5 : 2}
							/>
							<span
								className={cn(
									"text-[11px] leading-[14px]",
									isActive ? "font-semibold" : "font-medium"
								)}
							>
								{label}
							</span>
						</Link>
					);
				})}
			</div>
		</nav>
	);
}

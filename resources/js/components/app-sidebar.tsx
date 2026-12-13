import { Link, usePage } from '@inertiajs/react';
import {
    LayoutGrid,
    Monitor,
    Moon,
    NotebookPen,
    Settings,
    Sun,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { TeamSwitcher } from '@/components/team-switcher';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { useAppearance } from '@/hooks/use-appearance';
import { dashboard } from '@/routes';
import { index as notesIndex } from '@/routes/notes';
import { edit as profileEdit } from '@/routes/profile';
import type { NavItem } from '@/types';

const themes = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
] as const;

function SidebarAppearance() {
    const { appearance, updateAppearance } = useAppearance();
    const Icon =
        themes.find((theme) => theme.value === appearance)?.icon ?? Monitor;

    return (
        <SidebarMenu className="border-b pb-2">
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            className="min-h-11"
                            aria-label="Appearance"
                            tooltip="Appearance"
                        >
                            <Icon aria-hidden="true" />
                            <span>Appearance</span>
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        side="top"
                        align="start"
                        className="min-w-40"
                    >
                        <DropdownMenuLabel>Color theme</DropdownMenuLabel>
                        <DropdownMenuRadioGroup value={appearance}>
                            {themes.map((theme) => (
                                <DropdownMenuRadioItem
                                    key={theme.value}
                                    value={theme.value}
                                    onSelect={() =>
                                        updateAppearance(theme.value)
                                    }
                                    className="min-h-10"
                                >
                                    <theme.icon
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                    {theme.label}
                                </DropdownMenuRadioItem>
                            ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}

export function AppSidebar() {
    const { currentTeam } = usePage().props;
    const { setOpenMobile } = useSidebar();

    const items: NavItem[] = [
        {
            title: 'Dashboard',
            href: currentTeam ? dashboard(currentTeam.slug) : '/',
            icon: LayoutGrid,
        },
        { title: 'My Notes', href: notesIndex(), icon: NotebookPen },
        { title: 'Settings', href: profileEdit(), icon: Settings },
    ];

    return (
        <Sidebar collapsible="icon" variant="sidebar">
            <SidebarHeader className="gap-3 px-3 pt-3 group-data-[collapsible=icon]:px-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            tooltip="Notes App"
                        >
                            <Link
                                href={notesIndex()}
                                aria-label="Notes App"
                                prefetch
                                onClick={() => setOpenMobile(false)}
                            >
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <TeamSwitcher />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <nav aria-label="Workspace">
                    <NavMain items={items} />
                </nav>
            </SidebarContent>
            <SidebarFooter className="px-3 pb-3 group-data-[collapsible=icon]:px-2">
                <SidebarAppearance />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRightIcon } from "@phosphor-icons/react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  isNavItemActive,
  isNavPathActive,
  type DashboardNavGroup,
  type DashboardNavItem,
} from "@/lib/dashboard/nav";
import { cn } from "@/lib/utils";

const iconCollapsedButtonClass =
  "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:[&>span:last-child]:hidden group-data-[collapsible=icon]:[&>svg:last-child]:hidden";

const iconCollapsedItemClass =
  "group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center";

function NavLinkItem({ item }: { item: DashboardNavItem }) {
  const pathname = usePathname();
  const Icon = item.icon;
  const isActive = item.href ? isNavPathActive(pathname, item.href) : false;

  return (
    <SidebarMenuItem className={iconCollapsedItemClass}>
      <SidebarMenuButton
        isActive={isActive}
        tooltip={item.title}
        className={iconCollapsedButtonClass}
        render={<Link href={item.href!} />}
      >
        <Icon className="size-4" weight="duotone" />
        <span>{item.title}</span>
      </SidebarMenuButton>
      {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
    </SidebarMenuItem>
  );
}

function NavCollapsedSubmenu({ item }: { item: DashboardNavItem }) {
  const pathname = usePathname();
  const Icon = item.icon;
  const isActive = isNavItemActive(pathname, item);
  const subItems = item.items ?? [];

  return (
    <HoverCard>
      <SidebarMenuItem className={iconCollapsedItemClass}>
        <HoverCardTrigger
          delay={0}
          closeDelay={120}
          render={
            <SidebarMenuButton
              isActive={isActive}
              className={iconCollapsedButtonClass}
            />
          }
        >
          <Icon className="size-4" weight="duotone" />
          <span className="sr-only">{item.title}</span>
        </HoverCardTrigger>
        {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
        <HoverCardContent
          side="right"
          align="start"
          sideOffset={8}
          className="w-44 p-1"
        >
          <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
            {item.title}
          </p>
          <div className="flex flex-col gap-0.5">
            {subItems.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className={cn(
                  "rounded-sm px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                  isNavPathActive(pathname, sub.href) &&
                    "bg-accent font-medium text-accent-foreground",
                )}
              >
                {sub.title}
              </Link>
            ))}
          </div>
        </HoverCardContent>
      </SidebarMenuItem>
    </HoverCard>
  );
}

function NavCollapsibleItem({ item }: { item: DashboardNavItem }) {
  const pathname = usePathname();
  const { state } = useSidebar();
  const Icon = item.icon;
  const isActive = isNavItemActive(pathname, item);
  const defaultOpen = isActive;
  const subItems = item.items ?? [];

  if (state === "collapsed") {
    return <NavCollapsedSubmenu item={item} />;
  }

  return (
    <Collapsible defaultOpen={defaultOpen} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger
          render={<SidebarMenuButton isActive={isActive} tooltip={item.title} />}
        >
          <Icon className="size-4" weight="duotone" />
          <span className="flex-1 truncate">{item.title}</span>
          {item.badge ? (
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md bg-sidebar-accent px-1.5 text-xs font-medium tabular-nums text-sidebar-foreground">
              {item.badge}
            </span>
          ) : null}
          <CaretRightIcon
            className="size-4 shrink-0 transition-transform in-data-panel-open:rotate-90"
            weight="bold"
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {subItems.map((sub) => (
              <SidebarMenuSubItem key={sub.href}>
                <SidebarMenuSubButton
                  isActive={isNavPathActive(pathname, sub.href)}
                  render={<Link href={sub.href} />}
                >
                  <span>{sub.title}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

function NavMenuItem({ item }: { item: DashboardNavItem }) {
  if (item.items?.length) {
    return <NavCollapsibleItem item={item} />;
  }
  if (item.href) {
    return <NavLinkItem item={item} />;
  }
  return null;
}

export function SidebarNavMenu({ groups }: { groups: DashboardNavGroup[] }) {
  return (
    <>
      {groups.map((group, index) => (
        <SidebarMenu
          key={group.label ?? `nav-group-${index}`}
          className={cn(
            group.label && "mt-0",
            "group-data-[collapsible=icon]:items-center",
          )}
        >
          {group.items.map((item) => (
            <NavMenuItem key={item.title} item={item} />
          ))}
        </SidebarMenu>
      ))}
    </>
  );
}

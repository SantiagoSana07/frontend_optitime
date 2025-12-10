"use client"

import * as React from "react"
import {
  Flag,
  Command,
  ListCheck,
  List,
  Clipboard,
  NotebookText,
  LogOut,
  User,
  CalendarCheck2
} from "lucide-react"

import { NavMain } from "@/components/nav-main"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  navMain: [
    {
      title: "Mis tareas",
      url: "/inicio",
      icon: ListCheck,
      isActive: true,
    },
    {
      title: "Categorias",
      url: "/categorias/inicio",
      icon: List,
      isActive: true,
    },
    {
      title: "Tareas",
      url: "/tareas/inicio",
      icon: Clipboard,
    },
    {
      title: "Rutina Diaria",
      url: "/rutina-diaria/inicio",
      icon: NotebookText,
    },
    {
      title: "Reporte Semanal",
      url: "/reporte-semanal/inicio",
      icon: CalendarCheck2,
    },
    {
      title: "Excepciones",
      url: "/excepciones/inicio",
      icon: Flag,
    },
    {
      title: "Usuarios",
      url: "/usuarios/inicio",
      icon: User,
    },
        {
      title: "Salir",
      url: "/",
      icon: LogOut,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">OptiTime</span>
                  <span className="truncate text-xs">Sistema Personal</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
    </Sidebar>
  )
}

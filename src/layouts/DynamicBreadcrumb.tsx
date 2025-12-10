"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link, useLocation } from "react-router-dom";

export default function DynamicBreadcrumb() {
  const location = useLocation();

  // 👉 path: /ruta/otra/ejemplo
  const pathname = location.pathname;

  const segments = pathname.split("/").filter(Boolean); 
  // ["ruta", "otra", "ejemplo"]

  // Rutas acumulativas
  const paths = segments.map((segment, index) => ({
    name: segment.charAt(0).toUpperCase() + segment.slice(1),
    href: "/" + segments.slice(0, index + 1).join("/")
  }));

  return (
    <Breadcrumb>
      <BreadcrumbList>
        
        {/* HOME */}
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {segments.length > 0 && <BreadcrumbSeparator className="mx-2 transform translate-y-0.5" />}

        {/* Items dinámicos */}
        {paths.map((item, index) => (
          <BreadcrumbItem key={index}>
            {index !== paths.length - 1 ? (
              <>
                <BreadcrumbLink asChild>
                  <Link to={item.href}>{item.name}</Link>
                </BreadcrumbLink>
                <BreadcrumbSeparator className="mx-2 transform translate-y-0.5" />
              </>
            ) : (
              <BreadcrumbPage>{item.name}</BreadcrumbPage>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import type { Menu as MenuType } from 'primereact/menu';
// Dynamically import components that use browser APIs
const NotificationDropdown = dynamic(
  () => import("@/components/NotificationDropdown"),
  { ssr: false }
);
const StartTracker = dynamic(
  () => import("@/components/StartTracker"),
  { ssr: false }
);

// Dynamically import PrimeReact components
const Menu = dynamic(
  () => import("primereact/menu").then((mod) => mod.Menu),
  { ssr: false }
);
const Avatar = dynamic(
  () => import("primereact/avatar").then((mod) => mod.Avatar),
  { ssr: false }
);
const Ripple = dynamic(
  () => import("primereact/ripple").then((mod) => mod.Ripple),
  { ssr: false }
);

export default function Header() {
  const [username, setUsername] = useState<string>("Loading...");
  const router = useRouter();
const menu = useRef<MenuType>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      fetch("http://127.0.0.1:8000/api/auth/whoami/", {
        headers: { Authorization: `Token ${localStorage.getItem("token")}` },
      })
        .then((res) => res.json())
        .then((data) => setUsername(data.username))
        .catch(() => setUsername("Unknown User"));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/user-login");
  };

  const items = [
    {
      label: "Profile",
      icon: "pi pi-user",
      command: () => router.push("/profile"),
    },
    {
      label: "Settings",
      icon: "pi pi-cog",
      command: () => router.push("/settings"),
    },
    {
      label: "Notifications",
      icon: "pi pi-bell",
      command: () => router.push("/notifications"),
    },
    { separator: true },
    {
      label: "Logout",
      icon: "pi pi-sign-out",
      command: () => handleLogout(),
    },
  ];

  return (
    <header id="header" className="header d-flex align-items-center">
      <div className="header-inner">
        <div className="welcome-wrapper-main d-flex align-items-center gap-2">
          <StartTracker />
          <div className="d-flex align-items-center gap-2 d-none">
            {/* ... existing user icon code ... */}
          </div>
        </div>

        <nav className="header-nav ms-auto">
          <ul className="d-flex align-items-center list-unstyled m-0">
            <NotificationDropdown />
            
            {/* Messages Dropdown */}
            <li className="nav-item dropdown ms-3">
              {/* ... existing messages dropdown code ... */}
            </li>

            {/* Profile Dropdown */}
            <li className="nav-item dropdown ms-3">
              <div className="nav-profile-wrapper">
                <Menu model={items} popup  />
                <div
                  onClick={(event) => menu.current?.toggle(event)}
                  className="flex align-items-center gap-2 cursor-pointer nav-profile"
                >
                  <Avatar
                    image="/assets/images/profile-img.jpg"
                    size="large"
                    shape="circle"
                  />
                  <span className="font-medium text-900">{username}</span>
                  <i className="pi pi-angle-down text-600 text-sm"></i>
                  <Ripple />
                </div>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
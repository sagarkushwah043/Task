// // // app/layout.jsx or your dashboard layout file
// // "use client";

// // import { useState, useEffect } from "react";
// // import { 
// //   Menu, X, ListTodo, Settings, User, LogOut, ChevronLeft, ChevronRight
// // } from "lucide-react";
// // import Link from "next/link";
// // import { usePathname, useRouter } from "next/navigation";

// // export default function DashboardLayout({ children }) {
// //   const [open, setOpen] = useState(true);
// //   const [mobileOpen, setMobileOpen] = useState(false);
// //   const pathname = usePathname();
// //   const router = useRouter();
// //   const [username, setUsername] = useState("");
// //   const [userInitials, setUserInitials] = useState("U");

// //   // Fetch username from localStorage
// //   useEffect(() => {
// //     const name = localStorage.getItem("username") || "User";
// //     setUsername(name);
    
// //     // Generate initials
// //     const initials = name
// //       .split(' ')
// //       .map(n => n[0])
// //       .join('')
// //       .toUpperCase()
// //       .slice(0, 2);
// //     setUserInitials(initials);
// //   }, [pathname]); // Re-check when pathname changes (e.g., after profile update)

// //   // Logout function
// //   const handleLogout = () => {
// //     const confirmed = window.confirm("Are you sure you want to logout?");
// //     if (!confirmed) return;
    
// //     // Clear all localStorage data
// //     localStorage.clear();
    
// //     // Redirect to login page
// //     router.push("/login");
// //   };

// //   return (
// //     <div className="flex h-screen bg-background overflow-hidden">

// //       {/* Desktop Sidebar */}
// //       <aside
// //         className={`border-r border-border bg-card transition-all duration-300 hidden md:flex flex-col
// //         ${open ? "w-64" : "w-20"}`}
// //       >
// //         {/* Logo Section */}
// //         <div className="flex items-center justify-between px-4 h-16 border-b border-border">
// //           <div className="flex items-center gap-3 overflow-hidden">
// //             <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
// //               {open ? "TM" : "T"}
// //             </div>
// //             {open && (
// //               <span className="font-semibold text-lg whitespace-nowrap">Task Manager</span>
// //             )}
// //           </div>
// //           {open && (
// //             <button
// //               onClick={() => setOpen(false)}
// //               className="p-1.5 hover:bg-muted rounded-md transition"
// //             >
// //               <ChevronLeft size={18} />
// //             </button>
// //           )}
// //         </div>

// //         {/* User Profile Section */}
// //         {open && (
// //           <div className="px-4 py-4 border-b border-border">
// //             <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
// //               <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold flex-shrink-0">
// //                 {userInitials}
// //               </div>
// //               <div className="flex-1 min-w-0">
// //                 <p className="font-medium text-sm truncate">{username}</p>
// //                 <p className="text-xs text-muted-foreground">Active</p>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {/* Navigation Menu */}
// //         <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
// //           <SidebarItem 
// //             href="/tasks" 
// //             icon={<ListTodo size={20} />} 
// //             label="Tasks" 
// //             open={open} 
// //             active={pathname === "/" || pathname === "/tasks"} 
// //           />
// //           <SidebarItem 
// //             href="/profile" 
// //             icon={<User size={20} />} 
// //             label="Profile" 
// //             open={open} 
// //             active={pathname === "/profile"} 
// //           />
// //           <SidebarItem 
// //             href="/settings" 
// //             icon={<Settings size={20} />} 
// //             label="Settings" 
// //             open={open} 
// //             active={pathname === "/settings"} 
// //           />
// //         </nav>

// //         {/* Collapse Button (when closed) */}
// //         {!open && (
// //           <button
// //             onClick={() => setOpen(true)}
// //             className="mx-auto mb-4 p-2 hover:bg-muted rounded-md transition"
// //           >
// //             <ChevronRight size={20} />
// //           </button>
// //         )}

// //         {/* Logout Button */}
// //         <button 
// //           onClick={handleLogout}
// //           className={`m-3 p-3 flex items-center gap-3 hover:bg-destructive/10 text-destructive rounded-lg transition font-medium
// //           ${!open ? 'justify-center' : ''}`}
// //           title="Logout"
// //         >
// //           <LogOut size={20} />
// //           {open && <span>Logout</span>}
// //         </button>
// //       </aside>

// //       {/* Mobile Header */}
// //       <header className="md:hidden fixed w-full h-16 bg-card border-b border-border flex items-center justify-between px-4 z-40">
// //         <button 
// //           onClick={() => setMobileOpen(true)}
// //           className="p-2 hover:bg-muted rounded-md transition"
// //         >
// //           <Menu size={24} />
// //         </button>
// //         <h1 className="text-lg font-semibold">Task Manager</h1>
// //         <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
// //           {userInitials}
// //         </div>
// //       </header>

// //       {/* Mobile Sidebar Drawer */}
// //       {mobileOpen && (
// //         <MobileSidebar 
// //           close={() => setMobileOpen(false)} 
// //           pathname={pathname}
// //           username={username}
// //           userInitials={userInitials}
// //           handleLogout={handleLogout}
// //         />
// //       )}

// //       {/* Main Content Area */}
// //       <div className="flex-1 flex flex-col overflow-hidden">
// //         {/* Desktop Header */}
// //         <header className="hidden md:flex h-16 items-center border-b border-border px-6 bg-card justify-between">
// //           <div className="flex items-center gap-4">
// //             <h1 className="text-xl font-semibold">Dashboard</h1>
// //           </div>

// //           {/* Welcome User Section */}
// //           <div className="flex items-center gap-3">
// //             <div className="text-right">
// //               <p className="text-sm text-muted-foreground">Welcome back,</p>
// //               <p className="font-semibold">{username}</p>
// //             </div>
// //             <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
// //               {userInitials}
// //             </div>
// //           </div>
// //         </header>

// //         {/* Page Content */}
// //         <main className="flex-1 overflow-y-auto p-6 pt-20 md:pt-6">
// //           {children}
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // /* Sidebar Item Component */
// // function SidebarItem({ href, icon, label, open, active }) {
// //   return (
// //     <Link
// //       href={href}
// //       className={`flex items-center gap-3 p-3 rounded-lg transition-all font-medium
// //         ${active 
// //           ? "bg-primary text-primary-foreground shadow-sm" 
// //           : "hover:bg-muted text-muted-foreground hover:text-foreground"
// //         }
// //         ${!open ? 'justify-center' : ''}
// //       `}
// //       title={!open ? label : ''}
// //     >
// //       {icon}
// //       {open && <span>{label}</span>}
// //     </Link>
// //   );
// // }

// // /* Mobile Sidebar */
// // function MobileSidebar({ close, pathname, username, userInitials, handleLogout }) {
// //   return (
// //     <div className="fixed inset-0 z-50 md:hidden">
// //       {/* Backdrop */}
// //       <div 
// //         className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
// //         onClick={close} 
// //       />

// //       {/* Sidebar */}
// //       <div className="absolute left-0 top-0 bg-card w-72 h-full shadow-2xl flex flex-col">
// //         {/* Header */}
// //         <div className="flex items-center justify-between p-4 border-b border-border">
// //           <h2 className="font-bold text-lg">Menu</h2>
// //           <button 
// //             onClick={close}
// //             className="p-2 hover:bg-muted rounded-md transition"
// //           >
// //             <X size={20} />
// //           </button>
// //         </div>

// //         {/* User Profile */}
// //         <div className="p-4 border-b border-border">
// //           <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
// //             <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
// //               {userInitials}
// //             </div>
// //             <div>
// //               <p className="font-medium">{username}</p>
// //               <p className="text-sm text-muted-foreground">Active</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Navigation */}
// //         <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
// //           <MobileLink close={close} href="/" active={pathname === "/"}>
// //             <ListTodo size={20} />
// //             <span>Tasks</span>
// //           </MobileLink>
// //           <MobileLink close={close} href="/profile" active={pathname === "/profile"}>
// //             <User size={20} />
// //             <span>Profile</span>
// //           </MobileLink>
// //           <MobileLink close={close} href="/settings" active={pathname === "/settings"}>
// //             <Settings size={20} />
// //             <span>Settings</span>
// //           </MobileLink>
// //         </nav>

// //         {/* Logout Button */}
// //         <div className="p-4 border-t border-border">
// //           <button
// //             onClick={() => {
// //               close();
// //               handleLogout();
// //             }}
// //             className="w-full flex items-center justify-center gap-3 p-3 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition font-medium"
// //           >
// //             <LogOut size={20} />
// //             <span>Logout</span>
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* Mobile Link Component */
// // function MobileLink({ href, children, close, active }) {
// //   return (
// //     <Link
// //       href={href}
// //       onClick={close}
// //       className={`flex items-center gap-3 p-3 rounded-lg transition font-medium
// //         ${active 
// //           ? "bg-primary text-primary-foreground shadow-sm" 
// //           : "hover:bg-muted text-muted-foreground hover:text-foreground"
// //         }
// //       `}
// //     >
// //       {children}
// //     </Link>
// //   );
// // }

// // app/layout.jsx or your dashboard layout file
// "use client";

// import { useState, useEffect } from "react";
// import { 
//   Menu, X, Home, ListTodo, Settings, User, LogOut, ChevronLeft, ChevronRight
// } from "lucide-react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";

// export default function DashboardLayout({ children }) {
//   const [open, setOpen] = useState(true);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const pathname = usePathname();
//   const router = useRouter();
//   const [username, setUsername] = useState("");
//   const [userInitials, setUserInitials] = useState("U");

//   // Fetch username from localStorage
//   useEffect(() => {
//     const name = localStorage.getItem("username") || "User";
//     setUsername(name);
    
//     // Generate initials
//     const initials = name
//       .split(' ')
//       .map(n => n[0])
//       .join('')
//       .toUpperCase()
//       .slice(0, 2);
//     setUserInitials(initials);
//   }, [pathname]); // Re-check when pathname changes (e.g., after profile update)

//   // Logout function
//   const handleLogout = () => {
//     const confirmed = window.confirm("Are you sure you want to logout?");
//     if (!confirmed) return;
    
//     // Clear all localStorage data
//     localStorage.clear();
    
//     // Redirect to login page
//     router.push("/login");
//   };

//   return (
//     <div className="flex h-screen bg-background overflow-hidden">

//       {/* Desktop Sidebar */}
//       <aside
//         className={`border-r border-border bg-card transition-all duration-300 hidden md:flex flex-col
//         ${open ? "w-64" : "w-20"}`}
//       >
//         {/* Logo Section */}
//         <div className="flex items-center justify-between px-4 h-16 border-b border-border">
//           <div className="flex items-center gap-3 overflow-hidden">
//             <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
//               {open ? "TM" : "T"}
//             </div>
//             {open && (
//               <span className="font-semibold text-lg whitespace-nowrap">Task Manager</span>
//             )}
//           </div>
//           {open && (
//             <button
//               onClick={() => setOpen(false)}
//               className="p-1.5 hover:bg-muted rounded-md transition"
//             >
//               <ChevronLeft size={18} />
//             </button>
//           )}
//         </div>

//         {/* User Profile Section */}
//         {open && (
//           <div className="px-4 py-4 border-b border-border">
//             <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
//               <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold flex-shrink-0">
//                 {userInitials}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="font-medium text-sm truncate">{username}</p>
//                 <p className="text-xs text-muted-foreground">Active</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Navigation Menu */}
//         <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
//           <SidebarItem 
//             href="/" 
//             icon={<Home size={20} />} 
//             label="Home" 
//             open={open} 
//             active={pathname === "/"} 
//           />
//           <SidebarItem 
//             href="/tasks" 
//             icon={<ListTodo size={20} />} 
//             label="Tasks" 
//             open={open} 
//             active={pathname === "/tasks"} 
//           />
//           <SidebarItem 
//             href="/profile" 
//             icon={<User size={20} />} 
//             label="Profile" 
//             open={open} 
//             active={pathname === "/profile"} 
//           />
//           <SidebarItem 
//             href="/settings" 
//             icon={<Settings size={20} />} 
//             label="Settings" 
//             open={open} 
//             active={pathname === "/settings"} 
//           />
//         </nav>

//         {/* Collapse Button (when closed) */}
//         {!open && (
//           <button
//             onClick={() => setOpen(true)}
//             className="mx-auto mb-4 p-2 hover:bg-muted rounded-md transition"
//           >
//             <ChevronRight size={20} />
//           </button>
//         )}

//         {/* Logout Button */}
//         <button 
//           onClick={handleLogout}
//           className={`m-3 p-3 flex items-center gap-3 hover:bg-destructive/10 text-destructive rounded-lg transition font-medium
//           ${!open ? 'justify-center' : ''}`}
//           title="Logout"
//         >
//           <LogOut size={20} />
//           {open && <span>Logout</span>}
//         </button>
//       </aside>

//       {/* Mobile Header */}
//       <header className="md:hidden fixed w-full h-16 bg-card border-b border-border flex items-center justify-between px-4 z-40">
//         <button 
//           onClick={() => setMobileOpen(true)}
//           className="p-2 hover:bg-muted rounded-md transition"
//         >
//           <Menu size={24} />
//         </button>
//         <h1 className="text-lg font-semibold">Task Manager</h1>
//         <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
//           {userInitials}
//         </div>
//       </header>

//       {/* Mobile Sidebar Drawer */}
//       {mobileOpen && (
//         <MobileSidebar 
//           close={() => setMobileOpen(false)} 
//           pathname={pathname}
//           username={username}
//           userInitials={userInitials}
//           handleLogout={handleLogout}
//         />
//       )}

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Desktop Header */}
//         <header className="hidden md:flex h-16 items-center border-b border-border px-6 bg-card justify-between">
//           <div className="flex items-center gap-4">
//             <h1 className="text-xl font-semibold">Dashboard</h1>
//           </div>

//           {/* Welcome User Section */}
//           <div className="flex items-center gap-3">
//             <div className="text-right">
//               <p className="text-sm text-muted-foreground">Welcome back,</p>
//               <p className="font-semibold">{username}</p>
//             </div>
//             <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
//               {userInitials}
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 overflow-y-auto p-6 pt-20 md:pt-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }

// /* Sidebar Item Component */
// function SidebarItem({ href, icon, label, open, active }) {
//   return (
//     <Link
//       href={href}
//       className={`flex items-center gap-3 p-3 rounded-lg transition-all font-medium
//         ${active 
//           ? "bg-primary text-primary-foreground shadow-sm" 
//           : "hover:bg-muted text-muted-foreground hover:text-foreground"
//         }
//         ${!open ? 'justify-center' : ''}
//       `}
//       title={!open ? label : ''}
//     >
//       {icon}
//       {open && <span>{label}</span>}
//     </Link>
//   );
// }

// /* Mobile Sidebar */
// function MobileSidebar({ close, pathname, username, userInitials, handleLogout }) {
//   return (
//     <div className="fixed inset-0 z-50 md:hidden">
//       {/* Backdrop */}
//       <div 
//         className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
//         onClick={close} 
//       />

//       {/* Sidebar */}
//       <div className="absolute left-0 top-0 bg-card w-72 h-full shadow-2xl flex flex-col">
//         {/* Header */}
//         <div className="flex items-center justify-between p-4 border-b border-border">
//           <h2 className="font-bold text-lg">Menu</h2>
//           <button 
//             onClick={close}
//             className="p-2 hover:bg-muted rounded-md transition"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* User Profile */}
//         <div className="p-4 border-b border-border">
//           <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
//             <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
//               {userInitials}
//             </div>
//             <div>
//               <p className="font-medium">{username}</p>
//               <p className="text-sm text-muted-foreground">Active</p>
//             </div>
//           </div>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
//           <MobileLink close={close} href="/" active={pathname === "/"}>
//             <Home size={20} />
//             <span>Home</span>
//           </MobileLink>
//           <MobileLink close={close} href="/tasks" active={pathname === "/tasks"}>
//             <ListTodo size={20} />
//             <span>Tasks</span>
//           </MobileLink>
//           <MobileLink close={close} href="/profile" active={pathname === "/profile"}>
//             <User size={20} />
//             <span>Profile</span>
//           </MobileLink>
//           <MobileLink close={close} href="/settings" active={pathname === "/settings"}>
//             <Settings size={20} />
//             <span>Settings</span>
//           </MobileLink>
//         </nav>

//         {/* Logout Button */}
//         <div className="p-4 border-t border-border">
//           <button
//             onClick={() => {
//               close();
//               handleLogout();
//             }}
//             className="w-full flex items-center justify-center gap-3 p-3 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition font-medium"
//           >
//             <LogOut size={20} />
//             <span>Logout</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* Mobile Link Component */
// function MobileLink({ href, children, close, active }) {
//   return (
//     <Link
//       href={href}
//       onClick={close}
//       className={`flex items-center gap-3 p-3 rounded-lg transition font-medium
//         ${active 
//           ? "bg-primary text-primary-foreground shadow-sm" 
//           : "hover:bg-muted text-muted-foreground hover:text-foreground"
//         }
//       `}
//     >
//       {children}
//     </Link>
//   );
// }

// app/components/layouts/Dashboard.jsx
"use client";

import { useState, useEffect } from "react";
import { 
  Menu, X, Home, ListTodo, Settings, User, LogOut, ChevronLeft, ChevronRight, Sun, Moon
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [userInitials, setUserInitials] = useState("U");
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Check authentication and fetch user data
  useEffect(() => {
    setMounted(true);
    
    // Check if user data exists
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        const name = user.name || user.username || user.email || "User";
        setUsername(name);
        
        // Generate initials
        const initials = name
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);
        setUserInitials(initials);
      } catch (error) {
        console.error("Error parsing user data:", error);
        setUsername("User");
        setUserInitials("U");
      }
    } else {
      // Fallback if user data doesn't exist
      setUsername("User");
      setUserInitials("U");
    }
  }, [pathname]);

  // Logout function
  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (!confirmed) return;
    
    // Clear all localStorage data
    localStorage.clear();
    
    // Navigate to login page
    router.push("/login");
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Prevent flash of content before auth check
  if (!mounted) {
    return null;
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">

      {/* Desktop Sidebar */}
      <aside
        className={`border-r border-border bg-card transition-all duration-300 hidden md:flex flex-col
        ${open ? "w-64" : "w-20"}`}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-border">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
              {open ? "TM" : "T"}
            </div>
            {open && (
              <span className="font-semibold text-lg whitespace-nowrap">Task Manager</span>
            )}
          </div>
          {open && (
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 hover:bg-muted rounded-md transition"
            >
              <ChevronLeft size={18} />
            </button>
          )}
        </div>

       

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <SidebarItem 
            href="/" 
            icon={<Home size={20} />} 
            label="Home" 
            open={open} 
            active={pathname === "/"} 
          />
          <SidebarItem 
            href="/tasks" 
            icon={<ListTodo size={20} />} 
            label="Tasks" 
            open={open} 
            active={pathname === "/tasks"} 
          />
         
        </nav>

        {/* Collapse Button (when closed) */}
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="mx-auto mb-4 p-2 hover:bg-muted rounded-md transition"
          >
            <ChevronRight size={20} />
          </button>
        )}

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          className={`m-3 p-3 flex items-center gap-3 hover:bg-destructive/10 text-destructive rounded-lg transition font-medium
          ${!open ? 'justify-center' : ''}`}
          title="Logout"
        >
          <LogOut size={20} />
          {open && <span>Logout</span>}
        </button>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden fixed w-full h-16 bg-card border-b border-border flex items-center justify-between px-4 z-40">
        <button 
          onClick={() => setMobileOpen(true)}
          className="p-2 hover:bg-muted rounded-md transition"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-lg font-semibold">Task Manager</h1>
        <div className="flex items-center gap-2">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-muted rounded-md transition"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
            {userInitials}
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <MobileSidebar 
          close={() => setMobileOpen(false)} 
          pathname={pathname}
          username={username}
          userInitials={userInitials}
          handleLogout={handleLogout}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Desktop Header */}
        <header className="hidden md:flex h-16 items-center border-b border-border px-6 bg-card justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>

          {/* Welcome User Section with Theme Toggle */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              title="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>

            {/* User Info */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Welcome back,</p>
                <p className="font-semibold">{username}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {userInitials}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 pt-20 md:pt-6">
          {children}
        </main>
      </div>
    </div>
  );
}

/* Sidebar Item Component */
function SidebarItem({ href, icon, label, open, active }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 p-3 rounded-lg transition-all font-medium
        ${active 
          ? "bg-primary text-primary-foreground shadow-sm" 
          : "hover:bg-muted text-muted-foreground hover:text-foreground"
        }
        ${!open ? 'justify-center' : ''}
      `}
      title={!open ? label : ''}
    >
      {icon}
      {open && <span>{label}</span>}
    </Link>
  );
}

/* Mobile Sidebar */
function MobileSidebar({ close, pathname, username, userInitials, handleLogout }) {
  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={close} 
      />

      {/* Sidebar */}
      <div className="absolute left-0 top-0 bg-card w-72 h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-bold text-lg">Menu</h2>
          <button 
            onClick={close}
            className="p-2 hover:bg-muted rounded-md transition"
          >
            <X size={20} />
          </button>
        </div>

       

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <MobileLink close={close} href="/" active={pathname === "/"}>
            <Home size={20} />
            <span>Home</span>
          </MobileLink>
          <MobileLink close={close} href="/tasks" active={pathname === "/tasks"}>
            <ListTodo size={20} />
            <span>Tasks</span>
          </MobileLink>
          
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-border">
          <button
            onClick={() => {
              close();
              handleLogout();
            }}
            className="w-full flex items-center justify-center gap-3 p-3 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition font-medium"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* Mobile Link Component */
function MobileLink({ href, children, close, active }) {
  return (
    <Link
      href={href}
      onClick={close}
      className={`flex items-center gap-3 p-3 rounded-lg transition font-medium
        ${active 
          ? "bg-primary text-primary-foreground shadow-sm" 
          : "hover:bg-muted text-muted-foreground hover:text-foreground"
        }
      `}
    >
      {children}
    </Link>
  );
}
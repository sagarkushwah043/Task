// // import "./globals.css";
// // import { Providers } from "./components/providers";
// // import ClientWrapper from "./components/ClientWrapper";
// // import DashboardLayout from "./components/layouts/Dashboard";

// // export const metadata = {
// //   title: "Dark Mode Example",
// // };

// // export default function RootLayout({ children }) {
// //   return (
// //     <html lang="en" suppressHydrationWarning>
// //       <body>
// //         <Providers>
// //           <ClientWrapper>
// //             <DashboardLayout>{children}</DashboardLayout>
// //           </ClientWrapper>
// //         </Providers>
// //       </body>
// //     </html>
// //   );
// // }
// import "./globals.css";
// import { Providers } from "./components/providers";
// import ClientWrapper from "./components/ClientWrapper";
// import DashboardLayout from "./components/layouts/Dashboard";
// import ReduxProvider from "./components/ReduxProvider";

// export const metadata = {
//   title: "Task Manager",
//   description: "Manage your tasks efficiently",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body>
//         <ReduxProvider>
//           <Providers>
//             <ClientWrapper>
//               <DashboardLayout>{children}</DashboardLayout>
//             </ClientWrapper>
//           </Providers>
//         </ReduxProvider>
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import AllProviders from "./components/AllProviders";
import DashboardLayout from "./components/layouts/Dashboard";
import LayoutWrapper from "./components/LayoutWrapper";

export const metadata = {
  title: "Task Manager",
  description: "Manage your tasks efficiently",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AllProviders>
          <LayoutWrapper>{children}</LayoutWrapper>
        </AllProviders>
      </body>
    </html>
  );
}
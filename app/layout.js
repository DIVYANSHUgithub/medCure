import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Toaster } from "sonner";


const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CureMeet - Doctors Appointment App",
  description: "Connect with doctors anytime, anywhere",
};

export default function RootLayout({ children }) {
  return (

    // dekho ye main hai yaha par jo bhi aayega wahi  finally webpage par show hoga
    <ClerkProvider appearance={{
      baseTheme: dark,
    }}>
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.className} `}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* yaha maine header component imponent kiya hai jo bhi maine waha par banaya hai
            wo show hoga */}
            <Header />

           {/*  yaha par children ne app/page.js wala cheez store kiya hai  */}
            <main className="min-h-screen">{children}</main>
            
            <Toaster richColors />



            {/* yaha footer wala part hai maine kahi se import nhi kiya hai */}
            <footer className="bg-muted/50 py-12">
              <div className="container mx-auto px-4 text-center text-gray-200">
                <p>Made with ❤️ by Kaushal Sikriwal</p>
              </div>
            </footer></ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

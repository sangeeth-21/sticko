import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "./login-form";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default async function LoginPage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const cookieStore = await cookies();
  if (cookieStore.get("auth")) {
    redirect("/admin");
  }
  
  const searchParams = props.searchParams ? await props.searchParams : {};
  const callbackUrl = typeof searchParams.callbackUrl === 'string' ? searchParams.callbackUrl : "/admin";

  return (
    <div className="relative min-h-screen bg-[#F4F4F5] dark:bg-[#0A0A0A] flex flex-col justify-center py-12 sm:px-6 lg:px-8 text-gray-900 dark:text-gray-100 selection:bg-[#F26522] selection:text-white transition-colors duration-200">
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
        <ThemeSwitcher />
      </div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <a href="/" className="text-[2.5rem] font-black tracking-tight text-[#F26522] hover:text-[#d95a1c] transition-colors logo-text">
            Stiqr
          </a>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Welcome back
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          Sign in to access your Stiqr admin portal
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-[#111111] py-8 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-gray-100 dark:border-gray-800 sm:rounded-3xl sm:px-10 overflow-hidden relative">
          {/* Decorative background glow */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none rounded-3xl">
            <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-b from-[#F26522]/5 to-transparent rounded-full blur-3xl opacity-50 dark:opacity-20" />
          </div>
          
          <div className="relative z-10">
            <LoginForm callbackUrl={callbackUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign in | Sri Jayasakthi Edible Oils",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="pb-[var(--section-y)] pt-[calc(var(--nav-h)+48px)]">
      <div className="wrap grid items-stretch gap-10 lg:grid-cols-2">
        <div className="card flex items-center justify-center p-8 md:p-12">
          <div className="w-full max-w-sm">
            <LoginForm />
          </div>
        </div>
        <div className="photo relative hidden min-h-[520px] lg:block">
          <Image
            src="/media/factory.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

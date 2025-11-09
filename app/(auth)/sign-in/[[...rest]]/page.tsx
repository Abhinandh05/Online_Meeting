import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <main className="flex justify-center items-center h-screen bg-dark-2">
            <SignIn
                path="/sign-in"
                routing="path"
                signUpUrl="/sign-up"
                afterSignInUrl="/"
            />
        </main>
    );
}

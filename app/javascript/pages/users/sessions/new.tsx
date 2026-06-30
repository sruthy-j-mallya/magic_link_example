import { Head, Form } from '@inertiajs/react'

const SignIn = () => {
  return (
    <>
      <Head title="Sign in to Magic Link Example" />
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-50 to-slate-200 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl sm:p-12">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Sign in
          </h1>
          <p className="mt-3 text-base text-slate-500 sm:text-lg">
            Enter your email to receive a magic link
          </p>
          <Form
            action="/users/sign_in"
            method="post"
            disableWhileProcessing
            className="mt-7 inert:pointer-events-none inert:opacity-50"
          >
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              name="user.email"
              id="email"
              type="email"
              required
              placeholder="name@email.com"
              className="w-full rounded-2xl bg-slate-100 px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus-visible:ring-2 focus-visible:ring-slate-400/50" />
            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 text-base font-semibold text-white transition hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-900/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:translate-y-px"
            >
              Send magic link
            </button>
          </Form>
        </div>
      </div>
    </>
  );
}

export default SignIn;

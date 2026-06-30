import { Head } from '@inertiajs/react'

const MagicLinkSent = ({ email }: { email: string }) => {
  return (
    <>
      <Head title="Magic link sent" />
      <div className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
        <div className="w-full max-w-2xl text-center">
          <h2 className="text-4xl font-bold text-black">
            Check your email
          </h2>
          <p className="mt-6 text-lg text-black">
            We've sent a magic link to{' '}
            <span className="font-bold">{email}</span>. Follow the
            link in that email to sign in.
          </p>
        </div>
      </div>
    </>
  );
}

export default MagicLinkSent;

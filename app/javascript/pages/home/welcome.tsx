const Home = ({ email } : { email : string}) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-50 to-slate-200 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl sm:p-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Welcome
        </h1>
        <p className="mt-3 wrap-break-word text-base text-slate-500 sm:text-lg">
          {email}
        </p>
      </div>
    </div>
  )
}

export default Home;

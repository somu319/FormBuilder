export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md">
      <form className="card space-y-4">
        <h1 className="text-2xl font-semibold">Login</h1>
        <input className="input" type="email" placeholder="Email" />
        <input className="input" type="password" placeholder="Password" />
        <button className="button" type="submit">
          Sign in
        </button>
        <div className="text-sm text-slate-400">OAuth provider buttons get wired once credentials are set.</div>
      </form>
    </main>
  );
}

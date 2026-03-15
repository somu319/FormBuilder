export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md">
      <form className="card space-y-4">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <input className="input" type="text" placeholder="Name" />
        <input className="input" type="email" placeholder="Email" />
        <input className="input" type="password" placeholder="Password" />
        <button className="button" type="submit">
          Create account
        </button>
      </form>
    </main>
  );
}

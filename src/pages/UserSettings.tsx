const FIELD =
  'w-full rounded-lg border border-gray px-6 placeholder:text-gray focus-visible:outline-2 focus-visible:outline-brand';
const INPUT = `${FIELD} h-12`;

export default function UserSettings() {
  return (
    <div className="mx-auto max-w-lg px-4 pt-12 pb-12 sm:pt-26">
      <h1 className="font-heading mb-4 text-center text-[46px] leading-10 font-bold">
        Your Settings
      </h1>

      <form className="flex flex-col gap-4">
        <div>
          <label htmlFor="username" className="sr-only">
            Username
          </label>
          <input
            type="text"
            id="username"
            placeholder="Username"
            autoComplete="username"
            className={INPUT}
          />
        </div>

        <div>
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            type="email"
            id="email"
            placeholder="Email Address"
            autoComplete="email"
            className={INPUT}
          />
        </div>

        <div>
          <label htmlFor="bio" className="sr-only">
            Bio
          </label>
          <textarea
            id="bio"
            placeholder="Input your bio"
            className={`${FIELD} block h-25.5 py-4`}
          />
        </div>

        <div>
          <label htmlFor="image" className="sr-only">
            Avatar image URL
          </label>
          <input
            type="url"
            id="image"
            placeholder="Avatar image (URL)"
            className={INPUT}
          />
        </div>

        <div>
          <label htmlFor="password" className="sr-only">
            New password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Password"
            autoComplete="new-password"
            className={INPUT}
          />
        </div>

        <button
          type="button"
          className="bg-brand h-11 w-36 cursor-pointer self-end rounded-lg text-lg leading-5.75 text-white"
        >
          Update Settings
        </button>
      </form>

      <button
        type="button"
        className="mt-4 h-8 cursor-pointer rounded-md border border-warning px-4 text-xs text-warning"
      >
        Or click here to logout
      </button>
    </div>
  );
}

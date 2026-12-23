
<script lang="ts">
  import Input from '#lib/components/Input.svelte';
  import Button from '#lib/components/Button.svelte';

  let email = $state('');
  let password = $state('');

  function handleLogin(event: SubmitEvent) {
    event.preventDefault();

    console.log({ email, password });
  }
</script>

<div class="flex min-h-[80vh] items-center justify-center p-6">
  <div class="w-full max-w-md rounded-xl border border-base-300 bg-base-100 p-8">

    <h1 class="text-2xl font-bold">Welcome back</h1>

    <p class="mt-2 text-sm text-base-content/60">
      Sign in to your NitroStack account.
    </p>

    <form class="mt-8 space-y-5" onsubmit={handleLogin}>

      <Input
        label="Email address"
        name="email"
        type="email"
        placeholder="Enter your email"
        helperText="Use your registered email address."
        bind:value={email}
        required
      />

      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="Enter your password"
        bind:value={password}
        required
      />

      <div class="flex justify-end">
        <a href="/forgot-password" class="text-sm link link-primary">
          Forgot password?
        </a>
      </div>

      <Button type="submit" variant="primary">
        Sign in
      </Button>

    </form>

    <p class="mt-6 text-center text-sm text-base-content/60">
      Don't have an account?
      <a href="/signup" class="link link-primary">Sign up</a>
    </p>

  </div>
</div>

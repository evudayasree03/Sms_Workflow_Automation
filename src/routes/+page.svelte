<script lang="ts">
  import Button from '#lib/components/Button.svelte';
  import BrandLogo from '#lib/components/BrandLogo.svelte';

  let theme = $state('dark');

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );
  }
</script>
<Button variant="ghost" onclick={toggleTheme}>
  Toggle theme
</Button>

<div class="min-h-screen bg-base-100 text-base-content p-8">

    <h1 class="text-3xl font-bold">
        <BrandLogo size="large" />
    </h1>

    <div class="mt-6 flex gap-4">
        <Button variant="primary">
            Primary
        </Button>

        <Button variant="accent">
            Ignition
        </Button>

        <Button variant="secondary">
            Secondary
        </Button>
    </div>

    <div class="card bg-base-200 p-6 mt-8">
        <h2 class="text-xl font-semibold">
            Theme Test
        </h2>

        <p class="text-base-content">
            NitroStack dark theme is working.
        </p>
    </div>

</div>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

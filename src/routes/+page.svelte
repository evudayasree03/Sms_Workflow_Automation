<script lang="ts">
  let theme = $state('dark');

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );
  }
</script>
<button class="btn btn-ghost" onclick={toggleTheme}>
  Toggle theme
</button>

<div class="min-h-screen bg-base-100 text-base-content p-8">

    <h1 class="text-3xl font-bold">
        NitroStack
    </h1>

    <div class="mt-6 flex gap-4">
        <button class="btn btn-primary">
            Primary
        </button>

        <button class="btn btn-accent">
            Ignition
        </button>

        <button class="btn btn-secondary">
            Secondary
        </button>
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

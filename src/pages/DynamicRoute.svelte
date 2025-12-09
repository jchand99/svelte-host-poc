<script lang="ts">
    import { loadRemote, registerRemotes } from "@module-federation/enhanced/runtime";
    import { type Component } from "svelte";

    let { name, basePath, entry } = $props();
    let RemoteComponent: Component | null = $state(null);

    $effect(() => {
        try {
            registerRemotes([
                {
                    name: `${name}-remote`,
                    entry: entry,
                },
            ]);

            loadRemote( `${name}-remote/App`).then((mod: any) => {
                if (!mod || !mod?.default) {
                    throw new Error("Remote module missing default component");
                }

                RemoteComponent = mod.default;
            });
        } catch (err) {
            console.log(err);
        }
    });
</script>

{#if RemoteComponent}
    <RemoteComponent {basePath} />
{/if}

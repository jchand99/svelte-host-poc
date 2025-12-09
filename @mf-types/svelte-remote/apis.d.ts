
    export type RemoteKeys = 'svelte-remote/App';
    type PackageType<T> = T extends 'svelte-remote/App' ? typeof import('svelte-remote/App') :any;
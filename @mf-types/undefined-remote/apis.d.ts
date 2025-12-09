
    export type RemoteKeys = 'undefined-remote/App';
    type PackageType<T> = T extends 'undefined-remote/App' ? typeof import('undefined-remote/App') :any;
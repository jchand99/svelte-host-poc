<script lang="ts">
    import Navbar from './components/navbar.svelte';
    import { Router, Route, Fallback, RouterTrace } from '@svelte-router/core';
    import Home from './pages/Home.svelte';
    import Documents from './pages/Documents.svelte';
    import DynamicRoute from './pages/DynamicRoute.svelte';
</script>

<main>
    <div class="content">
        <h1>Rsbuild with Svelte</h1>
        <p>Start building amazing things with Rsbuild.</p>
        <Router id="host-router">
            <Navbar />
            <Route key="root" path="/">
                <div>root</div>
            </Route>
            <Route key="home" path="/home">
                <Home />
            </Route>
            <Route key="documents" path="/documents">
                <Documents />
            </Route>
            <Route key="svelte" path="/svelte/*">
                <!-- Control spacing in the host app, not the remote component. -->
                <div class="dyn-container">
                    <DynamicRoute name="svelte" basePath="/svelte" entry="http://localhost:3001/mf-manifest.json" />
                </div>
            </Route>
            <Fallback>
                <div>fallback</div>
            </Fallback>
            <RouterTrace />
        </Router>
    </div>
</main>

<style>
    .content {
        display: flex;
        min-height: 100vh;
        line-height: 1.1;
        text-align: center;
        flex-direction: column;
        justify-content: center;
    }

    .content h1 {
        font-size: 3.6rem;
        font-weight: 700;
    }

    .content p {
        font-size: 1.2rem;
        font-weight: 400;
        opacity: 0.5;
    }

    .dyn-container {
        padding: 1.5rem;
        margin: 1rem;
        border: 2px dashed black;
    }
</style>

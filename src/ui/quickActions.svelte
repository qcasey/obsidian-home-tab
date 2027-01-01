<script lang="ts">
    import { Notice, setIcon, type App } from "obsidian";
    import type { QuickAction } from "src/settings";

    export let app: App
    export let actions: QuickAction[]

    const FALLBACK_ICON = 'terminal'

    $: buttons = actions.map((action) => {
        const command = app.commands.commands[action.commandId]
        return {
            commandId: action.commandId,
            name: command?.name ?? action.commandId,
            icon: action.icon || command?.icon || FALLBACK_ICON,
            available: !!command,
        }
    })

    function icon(node: HTMLElement, iconId: string){
        const draw = (id: string) => {
            setIcon(node, id)
            // An unknown icon id draws nothing
            if(!node.firstChild) setIcon(node, FALLBACK_ICON)
        }
        draw(iconId)
        return { update: draw }
    }

    function run(commandId: string, name: string): void{
        const command = app.commands.commands[commandId]
        if(!command){
            new Notice(`Command not available: ${name}`)
            return
        }
        // executeCommandById reports success even when a command has nothing to act on,
        // such as an editor command with no note open, so ask the command first
        if(command.checkCallback && !command.checkCallback(true)){
            new Notice(`"${name}" can't run from a Home tab.`)
            return
        }
        app.commands.executeCommandById(commandId)
    }
</script>

<div class="home-tab-quick-actions">
    {#each buttons as button}
        <!-- A div, not a button: Obsidian's mobile button styles add padding that squeezes the icon -->
        <div class="home-tab-quick-action" class:is-unavailable={!button.available}
            role="button" tabindex="0"
            aria-label={button.available ? button.name : `${button.name} (not available)`}
            use:icon={button.icon}
            on:click={() => run(button.commandId, button.name)}
            on:keydown={(e) => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); run(button.commandId, button.name) } }}></div>
    {/each}
</div>

<style>
    .home-tab-quick-actions{
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 14px;
        width: 50%;
        min-width: 250px;
        max-width: 700px;
        margin: 0 auto;
        padding-bottom: 24px;
    }

    @media(max-width: 700px){
        .home-tab-quick-actions{
            width: 90%;
        }
    }

    .home-tab-quick-action{
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        padding: 0;
        /* Same fill and outline as the search field, so the row matches it in any theme */
        border: var(--input-border-width) solid var(--background-modifier-border);
        border-radius: 50%;
        box-shadow: none;
        background-color: var(--background-modifier-form-field);
        color: var(--text-muted);
        cursor: pointer;
    }
    .home-tab-quick-action:hover{
        background-color: var(--background-modifier-hover);
        color: var(--text-normal);
    }
    .home-tab-quick-action.is-unavailable{
        opacity: 0.4;
    }
    .home-tab-quick-action :global(svg){
        flex: none;
        width: 22px;
        height: 22px;
    }
</style>

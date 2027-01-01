<script lang="ts">
    import { type TFile, Keymap, type PaneType, App, Menu, setIcon } from 'obsidian';
    import { getFileTypeFromExtension } from 'src/utils/getFileTypeUtils';
	import type { HomeTabSettings } from 'src/settings';
	import { createEventDispatcher } from 'svelte';

    export let app: App
    export let file: TFile
    export let pluginSettings: HomeTabSettings
    export let contextualMenu: Menu
    export let customIcon: string | undefined = undefined
    export let listMode: boolean = false

    // Trim filename if too long
    // const filename = file.basename.length > 38 ? file.basename.slice(0,35) + '...' : file.basename
    const filename = file.basename
    const fileType = getFileTypeFromExtension(file.extension)
    const fileTypeIcons: Record<string, string> = {
        markdown: 'file-text', image: 'file-image', video: 'file-video', audio: 'file-audio', pdf: 'file-pie-chart',
    }

    function icon(node: HTMLElement, iconId: string){
        setIcon(node, iconId)
        return { update(newIconId: string){ setIcon(node, newIconId) } }
    }

    const dispatch = createEventDispatcher<{itemMenu:{file: TFile}}>()

    function handleFileOpening(file: TFile, newTab?: boolean | PaneType){
        const leaf = app.workspace.getLeaf(newTab)
        leaf.openFile(file)
    }

    function handleMouseClick(e: MouseEvent, file: TFile): void{
        if ((e.target as HTMLElement).closest('.home-tab-file-item-remove_btn')) return
        else if(e.button != 2){
            handleFileOpening(file, Keymap.isModEvent(e))
        }
    }
</script>

<div class="home-tab-file-item" class:use-accent-color="{pluginSettings.selectionHighlight === 'accentColor'}" class:list-mode={listMode}
    on:mousedown|preventDefault="{e => handleMouseClick(e, file)}">

    <!-- svelte-ignore a11y-click-events-have-key-events -->
    <div class="home-tab-file-item-remove_btn" aria-label="File options" use:icon={'more-horizontal'}
        on:click={(e) => {
            contextualMenu.showAtMouseEvent(e)
            dispatch('itemMenu', {file: file})
            }}>
    </div>

    {#if !listMode}
        <div class="home-tab-file-item-preview-icon" use:icon={customIcon ?? (fileType && fileTypeIcons[fileType]) ?? 'file'}></div>
    {/if}
    <div class="home-tab-file-item-name">
        {filename}
    </div>
</div>

<style>
    .home-tab-file-item{
        margin: 5px;
        padding: 5px;
        border-radius: var(--radius-m);
        /* height: 100px; */
        min-width: 75px;
        max-width: 125px;

        position: relative;
    }

    .home-tab-file-item:hover{
        background-color: var(--background-modifier-hover);
    }
    .home-tab-file-item.use-accent-color:hover{
        color: white;
        background: var(--interactive-accent);
    }
    .home-tab-file-item-preview-icon{
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--size-2-3);
    }

    .home-tab-file-item-name{
        /* padding: var(--size-2-3); */
        text-align: center;
        font-size: var(--font-ui-small);

        /* Text trimming */
        display: -webkit-box;
        overflow: hidden;
        text-overflow: ellipsis;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
    }

    .home-tab-file-item-remove_btn{
        opacity: 0;
        position: absolute;
        top: 4px;
        right: 4px;
    }

    .home-tab-file-item-remove_btn:hover{
        opacity: 1;
    }

    .home-tab-file-item.list-mode{
        min-width: unset;
        max-width: unset;
        width: 100%;
        margin: 1px 0;
        padding: 8px 0;
    }

    .home-tab-file-item.list-mode .home-tab-file-item-name{
        text-align: left;
        -webkit-line-clamp: 1;
    }
</style>
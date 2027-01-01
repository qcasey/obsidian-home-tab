import { AbstractInputSuggest, getIcon, getIconIds, prepareFuzzySearch, setIcon, type App, type Command, type TFile } from 'obsidian'

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'svg', 'gif', 'bmp', 'webp', 'avif']
const MAX_SUGGESTIONS = 30

/** Icon ids as stored in settings: lucide ids without the "lucide-" prefix. */
export function getIconNames(): string[]{
    return getIconIds().map((id) => id.replace(/^lucide-/, ''))
}

export function isValidIcon(iconId: string): boolean{
    return !!iconId && getIcon(iconId) !== null
}

function fuzzyFilter<T>(items: T[], query: string, getText: (item: T) => string): T[]{
    if(!query.trim()) return items.slice(0, MAX_SUGGESTIONS)
    const search = prepareFuzzySearch(query)
    return items
        .map((item) => ({ item, match: search(getText(item)) }))
        .filter((result) => result.match)
        .sort((a, b) => b.match!.score - a.match!.score)
        .slice(0, MAX_SUGGESTIONS)
        .map((result) => result.item)
}

abstract class InputSuggest<T> extends AbstractInputSuggest<T>{
    protected inputEl: HTMLInputElement

    constructor(app: App, inputEl: HTMLInputElement){
        super(app, inputEl)
        this.inputEl = inputEl
    }

    protected abstract toValue(item: T): string

    selectSuggestion(item: T): void{
        this.setValue(this.toValue(item))
        // Let the setting's onChange handler validate and store the value
        this.inputEl.dispatchEvent(new Event('input'))
        this.close()
    }
}

export class IconSuggest extends InputSuggest<string>{
    private icons: string[] = getIconNames()

    protected getSuggestions(query: string): string[]{
        return fuzzyFilter(this.icons, query, (icon) => icon)
    }

    renderSuggestion(icon: string, el: HTMLElement): void{
        el.addClass('home-tab-icon-suggestion')
        setIcon(el.createSpan({ cls: 'home-tab-icon-suggestion-icon' }), icon)
        el.createSpan({ text: icon })
    }

    protected toValue(icon: string): string{
        return icon
    }
}

export class ImageFileSuggest extends InputSuggest<TFile>{
    protected getSuggestions(query: string): TFile[]{
        const images = this.app.vault.getFiles().filter((file) => IMAGE_EXTENSIONS.includes(file.extension.toLowerCase()))
        return fuzzyFilter(images, query, (file) => file.path)
    }

    renderSuggestion(file: TFile, el: HTMLElement): void{
        el.setText(file.path)
    }

    protected toValue(file: TFile): string{
        return file.path
    }
}

/** Picks a command. Does not write into the input: use onSelect to receive the choice. */
export class CommandSuggest extends AbstractInputSuggest<Command>{
    protected getSuggestions(query: string): Command[]{
        // listCommands() leaves out commands that cannot run right now (for example from the settings window)
        return fuzzyFilter(Object.values(this.app.commands.commands), query, (command) => command.name)
    }

    renderSuggestion(command: Command, el: HTMLElement): void{
        el.addClass('home-tab-icon-suggestion')
        setIcon(el.createSpan({ cls: 'home-tab-icon-suggestion-icon' }), command.icon ?? 'terminal')
        el.createSpan({ text: command.name })
    }
}

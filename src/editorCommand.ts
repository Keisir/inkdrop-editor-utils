import type { EditorView } from '@codemirror/view'
import type { Environment } from '@inkdropapp/types'

export abstract class EditorCommand {
  constructor(readonly name: string) {}

  abstract run(editor: EditorView): boolean

  register(env: Environment) {
    return env.commands.add(document.body, 'editor-utils:' + this.name, () => {
      const editor = env.getActiveEditor()
      if (!editor) {
        console.error('No active editor found. Please focus on an editor window and try again.')
        return
      }
      this.run(editor)
    })
  }
}

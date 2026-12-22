import type { Environment, IInkdropPlugin } from '@inkdropapp/types'
import { CompositeDisposable } from 'event-kit'

import { commands } from './commands'
import { MultiCursorPasteHandler } from './multiCursorPaste'

class InkdropPlugin implements IInkdropPlugin {
  private disposables: CompositeDisposable | null = null
  private multiCursorPasteHandler = new MultiCursorPasteHandler()

  activate(env: Environment) {
    // A disposed CompositeDisposable ignores new disposables, so create a new one each time the
    // plugin is activated.
    this.disposables = new CompositeDisposable(...commands.map(command => command.register(env)))
    this.multiCursorPasteHandler.activate(env)
  }

  deactivate() {
    this.disposables?.dispose()
    this.disposables = null
    this.multiCursorPasteHandler.deactivate()
  }
}

export default new InkdropPlugin()

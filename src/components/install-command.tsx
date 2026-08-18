import { CopyButton } from './copy-button'

const INSTALL_COMMAND = 'npm install fc-react-dnd'

export const InstallCommand = () => (
  <div className="flex w-fit items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
    <span className="select-none font-mono text-sm text-zinc-400 dark:text-zinc-600">$</span>
    <code className="font-mono text-sm text-zinc-900 dark:text-zinc-100">{INSTALL_COMMAND}</code>
    <CopyButton code={INSTALL_COMMAND} />
  </div>
)

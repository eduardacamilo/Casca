import { usePreviewPath } from '@/annotations/preview'
import { ScreenStateSelect } from '@/components/wf/screen-state-select'

export function PreviewStateSelect({ path, profile, onSelect }: { path: string; profile: string; onSelect: (path: string) => void }) {
  const currentPath = usePreviewPath()
  return <ScreenStateSelect path={currentPath || path} profile={profile} onSelect={onSelect} contentClassName="dark" />
}

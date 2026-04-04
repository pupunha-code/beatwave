import type { Track } from '@beatwave/types'
import { Dispatch, SetStateAction, CSSProperties } from 'react'
import { DndContext, useSensor, useSensors, closestCorners, DragEndEvent, MouseSensor, TouchSensor } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import {
  restrictToVerticalAxis,
  restrictToWindowEdges
} from '@dnd-kit/modifiers'
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { handleCalculateDuration } from '@/app/Utils/Utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import api from '@/services/Api'
import { ENDPOINTS_TRACKS } from '@/Utils/enpoints'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

export default function TableTrackList({ tracks, setTracks, id_album }: { tracks: Track[], setTracks: Dispatch<SetStateAction<Track[]>>, id_album: string }) {
  const { user } = useAuth()
  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 },
    })
  )
  const queryClient = useQueryClient()

  const updateTrackOrderMutation = useMutation({
    mutationFn: async (updatedTracks: Track[]) => {
      await api.put(`${ENDPOINTS_TRACKS.updateOrder}/${id_album}`, {
        id_tracks: updatedTracks.map((track) => track.id),
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['albumTracklistOrder', id_album] })
    },
  })

  const SortableRow = ({ track }: { track: Track }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging
    } = useSortable({ id: track.id })

    const styleRow: CSSProperties = {
      transform: CSS.Transform.toString(transform),
      transition,
      cursor: isDragging ? 'grabbing' : 'grab',
      userSelect: isDragging ? 'none' : 'all',
      touchAction: 'none'
    }

    return (
      <TableRow
        {...attributes}
        {...listeners}
        ref={setNodeRef}
        style={styleRow}
        className={isDragging ? 'bg-[var(--bg-elevated)]' : ''}
      >
        <TableCell className="w-[70px] font-semibold text-[var(--text-secondary)]">
          {track.position_original}
        </TableCell>
        <TableCell className="break-words whitespace-break-spaces">
          <div className="flex flex-col gap-1">
            <span className="break-words whitespace-break-spaces font-semibold text-[var(--text-primary)]">
              {track.name}
            </span>
            <small className="text-[var(--text-secondary)]">
              {track.artists.join(', ')}
            </small>
          </div>
        </TableCell>
        <TableCell className="font-semibold text-[var(--text-secondary)]">
          {handleCalculateDuration(track.duration)}
        </TableCell>
      </TableRow>
    )
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      if (!user) {
        toast.warning('Você precisa estar logado para reordenar as faixas.')
        return
      }
      const oldIndex = tracks.findIndex((track) => track.id === active.id)
      const newIndex = tracks.findIndex((track) => track.id === over.id)

      const tracksUpdated = arrayMove(tracks, oldIndex, newIndex)

      setTracks(tracksUpdated)
      updateTrackOrderMutation.mutate(tracksUpdated)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[70px]">#</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Duração</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <SortableContext
            items={tracks.map((track) => track.id)}
            strategy={verticalListSortingStrategy}
          >
            {tracks.map((track) => (
              <SortableRow key={track.id} track={track} />
            ))}
          </SortableContext>
        </TableBody>
      </Table>
    </DndContext>
  )
}

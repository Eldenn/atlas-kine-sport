// The price grids of the services outside reimbursed care (src/content/fees.ts). Plain information,
// no highlighted offer: the code of ethics forbids promoting them.
import {
  type Fee,
  groupSessions,
  programmeOptions,
  sessionDurations,
  supervisedSessions,
  trainingProgrammes,
} from '@/content/fees'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

/** A group title inside a price section. */
export function FeeGroupTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3
      id={id}
      className="m-0 mb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-muted-foreground uppercase"
    >
      {children}
    </h3>
  )
}

/** Label, optional detail, price: one line each. */
export function FeeList({ fees, className }: { fees: Fee[]; className?: string }) {
  return (
    <dl className={cn('m-0', className)}>
      {fees.map((fee) => (
        <div
          key={fee.label + (fee.detail ?? '')}
          className="flex items-baseline justify-between gap-6 border-b border-border-subtle py-3 last:border-b-0"
        >
          <dt className="text-[15px] leading-[1.5] text-fg-secondary">
            <span className="text-foreground">{fee.label}</span>
            {fee.detail && <span className="block text-[13.5px]">{fee.detail}</span>}
          </dt>
          <dd className="m-0 text-[15px] whitespace-nowrap text-foreground tabular-nums">
            {fee.price}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Tighter cells on a phone, so every column fits without scrolling. */
const cell = 'px-2.5 sm:px-4'
const num = `${cell} text-right tabular-nums whitespace-nowrap`
/** A row's label: plain text, not the table's small caps. */
const rowHead =
  'px-2.5 sm:px-4 font-sans text-[14.5px] font-normal tracking-normal normal-case text-foreground'

/** One person, by supervised length: one session, a card of 5, a card of 10. */
export function SessionTable({ caption }: { caption: string }) {
  return (
    <Table className="text-[14.5px]">
      <caption className="sr-only">{caption}</caption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col" className={cell}>
            Séances
          </TableHead>
          {sessionDurations.map((d) => (
            <TableHead key={d} scope="col" className={`${cell} text-right`}>
              {d}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {supervisedSessions.map((row) => (
          <TableRow key={row.label}>
            <TableHead scope="row" className={rowHead}>
              {row.label}
            </TableHead>
            {row.prices.map((price, i) => (
              <TableCell key={sessionDurations[i]} className={num}>
                {price}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Small groups, per person. */
export function GroupTable({ caption }: { caption: string }) {
  return (
    <Table className="text-[14.5px]">
      <caption className="sr-only">{caption}</caption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col" className={cell}>
            Groupe
          </TableHead>
          <TableHead scope="col" className={`${cell} text-right`}>
            Unité
          </TableHead>
          <TableHead scope="col" className={`${cell} text-right`}>
            Carte 5
          </TableHead>
          <TableHead scope="col" className={`${cell} text-right`}>
            Carte 10
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {groupSessions.map((row) => (
          <TableRow key={row.size}>
            <TableHead scope="row" className={rowHead}>
              {row.size}
            </TableHead>
            <TableCell className={num}>{row.single}</TableCell>
            <TableCell className={num}>{row.card5}</TableCell>
            <TableCell className={num}>{row.card10}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** The bundled programmes, side by side, then their options. */
export function ProgrammeList() {
  return (
    <div>
      <ul className="m-0 grid list-none gap-x-8 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {trainingProgrammes.map((p) => (
          <li key={p.name} className="border-t border-border-subtle pt-5">
            <h4 className="m-0 font-display text-[22px]">{p.name}</h4>
            <p className="mt-1 mb-0 text-[14px] text-fg-secondary">{p.length}</p>
            <p className="mt-4 mb-0 text-[17px] text-foreground tabular-nums">
              {p.price}
              {p.perMonth && (
                <span className="ml-2 text-[14px] text-fg-secondary">soit {p.perMonth}</span>
              )}
            </p>
            <ul className="m-0 mt-4 grid list-none gap-1.5 p-0 text-[14px] leading-[1.55] text-fg-secondary">
              {p.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <ul className="m-0 mt-8 grid list-none gap-1 p-0 text-[13.5px] leading-[1.6] text-fg-secondary">
        {programmeOptions.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

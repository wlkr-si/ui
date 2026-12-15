"use client"

import * as React from "react"
import Link from "next/link"
import {
  Activity, ArrowRight, ArrowUp, AudioLines, BarChart3, Bell, BookOpen, CalendarDays, ChevronDown, ChevronRight, CircleHelp, CreditCard,
  Disc3, FileMusic, Globe, HardDriveDownload, KeyRound, ListMusic, Mail, Mic, Palette,
  Radio, Receipt, RefreshCw, Search, Shield, Upload, User, Users,
} from "lucide-react"
import { Badge } from "@/registry/wlkr/badge"
import { BarChart } from "@/registry/wlkr/bar-chart"
import { Button } from "@/registry/wlkr/button"
import { Card, CardCaption, CardContent, CardFooter, CardHeader, CardTitle, CardTools } from "@/registry/wlkr/card"
import { Checkbox } from "@/registry/wlkr/checkbox"
import { Checklist } from "@/registry/wlkr/checklist"
import { Crumbs, type CrumbItem, type CrumbLinkProps } from "@/registry/wlkr/crumbs"
import { DataList, DataListItem } from "@/registry/wlkr/data-list"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"
import { Feed } from "@/registry/wlkr/feed"
import { Field } from "@/registry/wlkr/field"
import { IconButton } from "@/registry/wlkr/icon-button"
import { Input } from "@/registry/wlkr/input"
import { Menu } from "@/registry/wlkr/menu"
import { QrCode } from "@/registry/wlkr/qr-code"
import { Progress } from "@/registry/wlkr/progress"
import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"
import { SecretField } from "@/registry/wlkr/secret-field"
import { Select } from "@/registry/wlkr/select"
import { Sidebar, type SidebarGroup } from "@/registry/wlkr/sidebar"
import { Slider } from "@/registry/wlkr/slider"
import { Sparkline } from "@/registry/wlkr/sparkline"
import { Switch } from "@/registry/wlkr/switch"
import { Textarea } from "@/registry/wlkr/textarea"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"
import s from "./home.module.css"

const navCards: { title: string; current?: string; groups: SidebarGroup[] }[] = [
  { title: "Library", groups: [{ id: "library", items: [
    { id: "recordings", label: "Recordings", icon: <Disc3 /> },
    { id: "sessions", label: "Sessions", icon: <Mic /> },
    { id: "scores", label: "Scores", icon: <FileMusic /> },
    { id: "artists", label: "Artists", icon: <Users /> },
    { id: "calendar", label: "Calendar", icon: <CalendarDays /> },
  ] }] },
  { title: "Help", groups: [{ id: "help", items: [
    { id: "guides", label: "Guides", icon: <CircleHelp /> },
    { id: "docs", label: "Docs", icon: <BookOpen /> },
    { id: "contact", label: "Contact", icon: <Mail /> },
    { id: "status", label: "Status", icon: <Activity /> },
    { id: "community", label: "Community", icon: <Globe /> },
  ] }] },
  { title: "Overview", current: "plays", groups: [{ id: "overview", items: [
    { id: "plays", label: "Plays", icon: <BarChart3 /> },
    { id: "releases", label: "Releases", icon: <Radio /> },
    { id: "royalties", label: "Royalties", icon: <Receipt /> },
    { id: "playlists", label: "Playlists", icon: <ListMusic /> },
    { id: "masters", label: "Masters", icon: <AudioLines /> },
  ] }] },
  { title: "Account", current: "billing", groups: [{ id: "account", items: [
    { id: "profile", label: "Profile", icon: <User /> },
    { id: "billing", label: "Billing", icon: <CreditCard /> },
    { id: "alerts", label: "Alerts", icon: <Bell /> },
    { id: "security", label: "Security", icon: <Shield /> },
    { id: "appearance", label: "Appearance", icon: <Palette /> },
  ] }] },
]

function NavCard({ title, current: initial, groups }: (typeof navCards)[number]) {
  const [current, setCurrent] = React.useState(initial)
  return <Card className={s.navCard}><Sidebar title={title} groups={groups} current={current} onSelect={setCurrent} /></Card>
}

const sessions = [
  { label: "Aug", value: 14 }, { label: "Sep", value: 22 }, { label: "Oct", value: 17 }, { label: "Nov", value: 24 }, { label: "Dec", value: 9 },
]

const goals = [
  { name: "Goldberg Variations", value: 8190, max: 12600 },
  { name: "Cello Suites", value: 2720, max: 8500 },
  { name: "Brandenburg Concertos", value: 940, max: 8500 },
]
const count = new Intl.NumberFormat("en-US")

const plays = [
  { name: "Goldberg Variations", note: "32 tracks", data: [40, 44, 43, 51, 58, 66, 72, 85] },
  { name: "Cello Suites", note: "36 tracks", data: [61, 58, 64, 70, 69, 77, 74, 80] },
  { name: "Well-Tempered Clavier", note: "48 tracks", data: [30, 34, 31, 29, 38, 47, 52, 49] },
  { name: "Brandenburg Concertos", note: "19 tracks", data: [22, 25, 31, 30, 36, 35, 44, 51] },
]

const tasks = [
  { id: "levels", label: "Check loudness on every track", done: true },
  { id: "credits", label: "Confirm the credits", done: true },
  { id: "artwork", label: "Upload the artwork", done: false },
  { id: "notes", label: "Write the liner notes", done: false },
  { id: "approve", label: "Get the artist's approval", done: false },
]

const trail: CrumbItem[] = [
  { label: "Studio", href: "/" }, { label: "Projects", href: "/" }, { label: "Goldberg", href: "/" }, { label: "Delivery" },
]
const crumbLink = (_item: CrumbItem, props: CrumbLinkProps) => <a {...props} onClick={event => event.preventDefault()} />

const deliveries = [
  { icon: <HardDriveDownload />, title: "Export stems", text: "Bounce every track to its own file." },
  { icon: <CalendarDays />, title: "Schedule a session", text: "Book a room and an engineer." },
  { icon: <RefreshCw />, title: "Recurring backups", text: "Copy each project to cold storage nightly." },
  { icon: <Upload />, title: "Send to distributor", text: "Deliver the masters and the artwork." },
]

const lufs = (value: number) => value + " LUFS"
const still: React.CSSProperties = { resize: "none" }

function Wall() {
  const [list, setList] = React.useState(tasks)
  return <TooltipProvider>
    <div className={s.wall}>
      <div className={s.columns}>
        <div className={s.column}>
          <Card>
            <CardContent className={s.stack}>
              <div className={s.row}>
                <Button>Button<ArrowRight aria-hidden="true" /></Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <Input className="w-full" aria-label="Name" placeholder="Name" icon={<Search />} />
              <Textarea className="w-full" style={still} aria-label="Message" placeholder="Message" rows={2} />
              <div className={s.rowSpread}>
                <span className={s.row}><Badge tone="brand">Badge</Badge><Badge>Neutral</Badge></span>
                <span className={s.row}>
                  <RadioGroup aria-label="Choice" defaultValue="a" orientation="horizontal"><RadioGroupItem value="a" aria-label="First" /><RadioGroupItem value="b" aria-label="Second" /></RadioGroup>
                  <Checkbox defaultChecked aria-label="Checkbox" />
                  <Switch defaultChecked aria-label="Switch" />
                </span>
              </div>
              <div className={s.rowSpread}>
                <Dialog
                  trigger={<Button variant="secondary">Dialog</Button>}
                  title="Archive this recording?"
                  description="It leaves the catalogue and stays in storage. You can restore it at any time."
                  footer={<>
                    <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
                    <DialogClose asChild><Button>Archive</Button></DialogClose>
                  </>}
                />
                <span className={s.split}>
                  <Button variant="secondary">Menu</Button>
                  <Menu label="More actions" trigger={<Button variant="secondary" size="icon" aria-label="More actions"><ChevronDown aria-hidden="true" /></Button>} items={[
                    { id: "duplicate", label: "Duplicate" }, { id: "rename", label: "Rename" }, { id: "sep", type: "separator" }, { id: "archive", label: "Archive" },
                  ]} />
                </span>
              </div>
            </CardContent>
          </Card>
          <div className={s.navGrid}>{navCards.map(card => <NavCard key={card.title} {...card} />)}</div>
          <Card>
            <CardHeader><CardTitle>Release goals</CardTitle></CardHeader>
            <CardCaption>Pre-orders for the 2027 catalogue.</CardCaption>
            <CardContent className={s.stack}>
              {goals.map(goal => <Progress key={goal.name} label={goal.name} value={goal.value} max={goal.max} valueText={count.format(goal.value) + " of " + count.format(goal.max)} />)}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
            <CardContent>
              <Feed aria-label="Recent activity" events={[
                { id: "master", avatar: { name: "Mina Chen" }, text: "Mina Chen approved the Goldberg master", dateTime: "2026-12-15T15:28:00Z", relativeTime: "2 min ago", unread: true },
                { id: "session", avatar: { name: "Sam Lee" }, text: "Sam Lee booked Studio B for 14 Jan", dateTime: "2026-12-15T14:30:00Z", relativeTime: "1 hour ago" },
                { id: "statement", icon: <Receipt />, text: "The fourth quarter statement was issued", dateTime: "2026-12-14T09:00:00Z", relativeTime: "Yesterday" },
              ]} />
            </CardContent>
          </Card>
        </div>

        <div className={s.column} data-col="2">
          <Card>
            <CardHeader><CardTitle>Sessions recorded</CardTitle></CardHeader>
            <CardCaption>The last five months of studio time.</CardCaption>
            <CardContent className={s.stack}>
              <BarChart label="Sessions recorded each month" data={sessions} height={180} />
              <DataList size="sm" className={s.ledger}>
                <DataListItem label="Next session">14 Jan, Studio B</DataListItem>
                <DataListItem label="Engineer">Mina Chen</DataListItem>
              </DataList>
            </CardContent>
            <CardFooter className={s.actions}><Button variant="secondary">View schedule</Button></CardFooter>
          </Card>
          <Card>
            <div className={s.lead}>
              <CardCaption>Royalties due</CardCaption>
              <p className={s.figure}>$2,184.60</p>
            </div>
            <CardContent>
              <DataList size="sm" className={s.ledger}>
                <DataListItem label="Streaming" tabular>$1,902.15</DataListItem>
                <DataListItem label="Licensing" tabular>$410.00</DataListItem>
                <DataListItem label="Distribution fee" tabular>-$127.55</DataListItem>
                <DataListItem label="Status"><Badge>Awaiting statement</Badge></DataListItem>
              </DataList>
            </CardContent>
            <CardCaption>Statements close at the end of each quarter and pay out within two weeks.</CardCaption>
          </Card>
          <Card>
            <CardHeader><CardTitle>Plays by recording</CardTitle></CardHeader>
            <CardCaption>Weekly plays over the last eight weeks.</CardCaption>
            <CardContent>
              <ul className={s.rows}>
                {plays.map(row => <li key={row.name} className={s.line}>
                  <span className={s.lineText}><strong>{row.name}</strong><span>{row.note}</span></span>
                  <Sparkline data={row.data} label={row.name} width={88} height={28} />
                </li>)}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className={s.column} data-col="3">
          <Card>
            <CardHeader><CardTitle>New recording</CardTitle></CardHeader>
            <CardCaption>Name the work and set a release date.</CardCaption>
            <CardContent className={s.stack}>
              <Field label="Title"><Input className="w-full" placeholder="Such as Partita No. 2" /></Field>
              <div className={s.pair}>
                <Field label="Catalogue no."><Input className="w-full" defaultValue="BWV 1004" /></Field>
                <Field label="Release"><Input className="w-full" defaultValue="Mar 2027" /></Field>
              </div>
            </CardContent>
            <CardFooter className={s.actions}>
              <Button variant="ghost">Cancel</Button>
              <Button>Create recording</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader><CardTitle>Loudness target</CardTitle></CardHeader>
            <CardCaption>Masters are checked against this level before delivery.</CardCaption>
            <CardContent className={s.stack}>
              <Field label="Delivery format">
                <Select className="w-full" defaultValue="stream">
                  <option value="stream">Streaming, 24-bit 48 kHz</option>
                  <option value="cd">Disc, 16-bit 44.1 kHz</option>
                  <option value="vinyl">Vinyl pre-master</option>
                </Select>
              </Field>
              <Slider label="Integrated level" defaultValue={-14} min={-24} max={-6} format={lufs} showValue />
              <Field label="Notes"><Textarea className="w-full" style={still} placeholder="Anything the mastering engineer should know" rows={3} /></Field>
            </CardContent>
            <CardFooter className={s.actions}><Button>Save target</Button></CardFooter>
          </Card>
          <Card>
            <CardHeader><CardTitle>API access</CardTitle></CardHeader>
            <CardCaption>Keys for the delivery service.</CardCaption>
            <CardContent className={s.stack}>
              <Field label="Contact email"><Input className="w-full" type="email" defaultValue="studio@example.com" /></Field>
              <SecretField label="Secret key" value="sk_test_wlkr_0000_example_do_not_use_9c1e" />
            </CardContent>
            <CardFooter className={s.actions}><Button variant="secondary"><KeyRound aria-hidden="true" />Rotate key</Button></CardFooter>
          </Card>
          <Card>
            <CardHeader><CardTitle>Before delivery</CardTitle></CardHeader>
            <CardContent>
              <Checklist progressLabel="Delivery tasks" items={list.map(item => ({
                ...item,
                onCheckedChange: (done: boolean) => setList(current => current.map(task => task.id === item.id ? { ...task, done } : task)),
              }))} />
            </CardContent>
          </Card>
        </div>

        <div className={s.column} data-col="4">
          <Card>
            <QrCode value="https://ui.wlkr.si" size={144} label="Open wlkr/ui on your phone" />
            <div className={s.lead}>
              <CardTitle>Take it with you</CardTitle>
              <CardCaption>Point a phone at the code to open ui.wlkr.si.</CardCaption>
            </div>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Assistant</CardTitle>
              <CardTools><Tooltip label="Start over"><IconButton variant="plain" size="sm" aria-label="Start over"><RefreshCw aria-hidden="true" /></IconButton></Tooltip></CardTools>
            </CardHeader>
            <CardCaption>Ask about a session, a master or a statement.</CardCaption>
            <div className={s.composer}>
              <Textarea className="w-full" style={still} aria-label="Question" rows={2} defaultValue="Which masters still miss the loudness target?" />
              <Button size="icon" aria-label="Send"><ArrowUp aria-hidden="true" /></Button>
            </div>
          </Card>
          <Card>
            <Crumbs className={s.crumbs} items={trail} max={3} caret={false} renderLink={crumbLink} />
            <CardContent>
              <ul className={s.rows}>
                {deliveries.map(item => <li key={item.title}>
                  <button type="button" className={s.action}>
                    <span className={s.actionIcon}>{item.icon}</span>
                    <span className={s.lineText}><strong>{item.title}</strong><span>{item.text}</span></span>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </li>)}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className={s.fade} aria-hidden="true" />
    </div>
  </TooltipProvider>
}

/** The home page: the headline, then the library at work with nothing drawn around it. */
export function Home({ count }: { count: number }) {
  return <main id="home" className={s.page}>
    <section className={s.hero}>
      <Link className={s.announce} href="/components" prefetch={false}>{count} components, installed as source <ArrowRight aria-hidden="true" /></Link>
      <h1>Interfaces, reduced.</h1>
      <p>React components you install as source. Keep the tokens and change whatever you like.</p>
      <div className={s.heroActions}>
        <Button asChild size="lg"><Link href="/installation" prefetch={false}>Get started</Link></Button>
        <Button asChild size="lg" variant="ghost"><Link href="/components" prefetch={false}>Browse components</Link></Button>
      </div>
    </section>
    <Wall />
  </main>
}

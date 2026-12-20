import { ArrowUpRight } from 'lucide-react'
import { BANNER, LINKEDIN_PAGE_SPEC_URL, LINKEDIN_SPEC_URL, REPO_URL } from '@/lib/constants'
import { PAGE_META } from '@/lib/seo'
import { H1, H2, H3, link, P, UL } from './prose'
import { PageLink, StartButton } from './shared'

/** The day every LinkedIn page below was last read. Read them all again before changing it. */
const CHECKED = PAGE_META['image-sizes'].updated
const UPDATED = new Date(`${CHECKED}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

const HELP = 'https://www.linkedin.com/help/linkedin/answer'
/** LinkedIn's help for advertisers, where the ad specifications are. */
const ADS_HELP = 'https://www.linkedin.com/help/lms/answer'

/** A LinkedIn page a figure was read from. `label` is the link's text in the table; `title` is the page's own title. */
interface Source {
  url: string
  label: string
  title: string
}

/** Every LinkedIn page this guide takes a figure from. Nothing on the page comes from anywhere else. */
const SOURCES = {
  profilePhoto: { url: `${HELP}/a549049`, label: 'Photo upload help', title: "Photo won't upload to your profile" },
  profileCover: { url: LINKEDIN_SPEC_URL, label: 'Profile cover image', title: 'Add or change the cover image on your profile' },
  page: { url: LINKEDIN_PAGE_SPEC_URL, label: 'Page image specifications', title: 'Image specifications for your LinkedIn Pages and Career Pages' },
  photos: { url: `${HELP}/a527229`, label: 'Share photos', title: 'Share photos on LinkedIn' },
  linkPreview: { url: `${HELP}/a521928`, label: 'Website sharing', title: 'Make your website shareable on LinkedIn' },
  pagePostPreview: { url: `${HELP}/a566445`, label: 'Page post preview', title: 'Customize the image and title of a LinkedIn Page post preview' },
  documents: { url: `${HELP}/a518909`, label: 'Share documents', title: 'Upload and share documents on LinkedIn' },
  video: { url: `${HELP}/a548372`, label: 'Video sharing', title: 'Video sharing troubleshooting' },
  pageVideo: { url: `${HELP}/a1311816`, label: 'Page video specifications', title: 'Video specifications for your LinkedIn Pages and Career Pages' },
  articles: { url: `${HELP}/a521719`, label: 'Article images', title: 'Add and edit images or videos, cover images, and other rich media to your article' },
  publishingFaq: { url: `${HELP}/a522463`, label: 'Publishing FAQ', title: 'LinkedIn Publishing Platform FAQ' },
  newsletters: { url: `${HELP}/a517940`, label: 'Newsletters', title: 'LinkedIn Newsletters best practices' },
  events: { url: `${HELP}/a16712160`, label: 'Event specifications', title: 'LinkedIn Event specifications' },
  groups: { url: `${HELP}/a544662`, label: 'Group cover image', title: 'Add or edit a group cover image' },
  singleImageAd: { url: `${ADS_HELP}/a426534`, label: 'Single image ads', title: 'Single image ads advertising specifications' },
  carouselAd: { url: `${ADS_HELP}/a427022`, label: 'Carousel ads', title: 'Carousel Ads advertising specifications' },
  videoAd: { url: `${ADS_HELP}/a424737`, label: 'Video ads', title: 'Video ads advertising specifications' },
  documentAd: { url: `${ADS_HELP}/a493903`, label: 'Document ads', title: 'Document ads advertising specifications' },
} satisfies Record<string, Source>

/** A size in pixels, kept on one line. */
const px = (width: number, height: number) => `${width}\u00a0×\u00a0${height}`

/** What a cell says when the LinkedIn page for that row gives no figure. */
const NOT_STATED = 'Not stated'
const NO_SIZE = 'No size published'
/** Marks a ratio LinkedIn does not state, worked out from the size it does. */
const fromSize = (ratio: string) => `${ratio}, from the size`

interface Row {
  image: string
  /** The figure to design to, or that LinkedIn publishes none. */
  size: string
  /** What kind of figure it is (recommended, minimum), and any other figure LinkedIn gives. One short line each. */
  detail: string[]
  ratio: string
  file: string
  source: Source
}

const PAGE_FILE = 'PNG or JPEG, 3 MB at most'
const SINGLE_AD_FILE = 'JPG, PNG or GIF, 5 MB at most'
const DOCUMENT_FILE = 'PDF, PPT, PPTX, DOC or DOCX, 100 MB and 300 pages at most'

/** The summary table, in the order of the sections below it. Each figure is as LinkedIn's page gave it on `CHECKED`. */
const GROUPS: { title: string; section: string; rows: Row[] }[] = [
  {
    title: 'Profile',
    section: 'profile',
    rows: [
      { image: 'Profile photo', size: `${px(400, 400)} to ${px(7680, 4320)}`, detail: ['Smallest and largest accepted'], ratio: NOT_STATED, file: 'PNG or JPG, 8 MB at most', source: SOURCES.profilePhoto },
      { image: 'Cover image (banner)', size: px(BANNER.width, BANNER.height), detail: ['Recommended'], ratio: fromSize('4:1'), file: 'JPG or PNG, under 8 MB', source: SOURCES.profileCover },
    ],
  },
  {
    title: 'Company page',
    section: 'company-page',
    rows: [
      { image: 'Logo', size: px(400, 400), detail: ['Recommended', `At least ${px(268, 268)}`], ratio: fromSize('1:1'), file: PAGE_FILE, source: SOURCES.page },
      { image: 'Cover image', size: px(1512, 256), detail: ['Minimum and recommended'], ratio: fromSize('About 5.9:1'), file: PAGE_FILE, source: SOURCES.page },
      { image: 'Life tab main image', size: px(1128, 376), detail: ['Minimum and recommended'], ratio: fromSize('3:1'), file: PAGE_FILE, source: SOURCES.page },
      { image: 'Life tab custom modules', size: px(502, 282), detail: ['Minimum and recommended'], ratio: fromSize('About 16:9'), file: PAGE_FILE, source: SOURCES.page },
      { image: 'Life tab company photos', size: px(900, 600), detail: ['Recommended', `At least ${px(264, 176)}`], ratio: fromSize('3:2'), file: PAGE_FILE, source: SOURCES.page },
    ],
  },
  {
    title: 'Posts',
    section: 'posts',
    rows: [
      { image: 'One image in a post', size: `At least ${px(552, 276)}`, detail: ['1080 wide recommended'], ratio: '3:1 to 4:5', file: '5 MB at most. File types not stated', source: SOURCES.photos },
      { image: 'Several images in a post', size: NO_SIZE, detail: [`LinkedIn's example is ${px(640, 800)}`], ratio: '4:5 at the tallest', file: 'Up to 20 images', source: SOURCES.photos },
      { image: 'Link preview image', size: px(1200, 627), detail: ['Minimum'], ratio: '1.91:1 recommended', file: '5 MB at most. File types not stated', source: SOURCES.linkPreview },
      { image: 'Document (carousel) post', size: NO_SIZE, detail: ['Every page of a PDF must be the same size'], ratio: NOT_STATED, file: DOCUMENT_FILE, source: SOURCES.documents },
      { image: 'Video', size: `${px(256, 144)} to ${px(4096, 2304)}`, detail: ['Smallest and largest accepted'], ratio: '1:2.4 to 2.4:1', file: '75 KB to 5 GB, 15 minutes at most', source: SOURCES.video },
    ],
  },
  {
    title: 'Articles and newsletters',
    section: 'articles',
    rows: [
      { image: 'Article cover image', size: px(1920, 1080), detail: ['The size LinkedIn calls optimal'], ratio: '16:9', file: 'JPEG, JPG, PNG or WEBP. Size limit not stated', source: SOURCES.articles },
      { image: 'Newsletter logo', size: px(300, 300), detail: ['Recommended'], ratio: fromSize('1:1'), file: NOT_STATED, source: SOURCES.newsletters },
    ],
  },
  {
    title: 'Events and groups',
    section: 'events-groups',
    rows: [
      { image: 'Event cover image', size: `${px(480, 270)} or ${px(1280, 720)}`, detail: ['At least 480 wide'], ratio: '16:9', file: NOT_STATED, source: SOURCES.events },
      { image: 'Group cover image', size: px(1776, 444), detail: ['Recommended'], ratio: fromSize('4:1'), file: 'JPEG or PNG. Size limit not stated', source: SOURCES.groups },
    ],
  },
  {
    title: 'Ads',
    section: 'ads',
    rows: [
      { image: 'Single image ad, horizontal', size: px(1200, 628), detail: ['Recommended', `At least ${px(640, 360)}`, `At most ${px(7680, 4320)}`], ratio: '1.91:1', file: SINGLE_AD_FILE, source: SOURCES.singleImageAd },
      { image: 'Single image ad, square', size: px(1200, 1200), detail: ['Recommended', `At least ${px(360, 360)}`, `At most ${px(4320, 4320)}`], ratio: '1:1', file: SINGLE_AD_FILE, source: SOURCES.singleImageAd },
      { image: 'Single image ad, vertical', size: px(720, 900), detail: ['Recommended', `At least ${px(360, 640)}`, `At most ${px(2430, 4320)}`], ratio: '4:5', file: SINGLE_AD_FILE, source: SOURCES.singleImageAd },
      { image: 'Carousel ad card', size: px(1080, 1080), detail: ['Recommended', `At most ${px(4320, 4320)}`], ratio: '1:1', file: 'JPG, PNG or still GIF, 10 MB at most', source: SOURCES.carouselAd },
      { image: 'Video ad', size: `${px(1920, 1080)}, ${px(720, 900)} or ${px(720, 1280)}`, detail: ['Recommended at 16:9, 4:5 and 9:16'], ratio: '16:9, 1:1, 4:5 or 9:16', file: 'MP4, 75 KB to 500 MB', source: SOURCES.videoAd },
      { image: 'Document ad', size: NO_SIZE, detail: ['Every page of a PDF must be the same size'], ratio: NOT_STATED, file: DOCUMENT_FILE, source: SOURCES.documentAd },
    ],
  },
]

const primary =
  'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#111] px-5 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-[background-color,transform] duration-150 hover:bg-[#2b2b2b] active:scale-[0.98]'

/** A link to one of LinkedIn's pages, named by the page's own title unless given other words. */
function Cite({ to, children }: { to: Source; children?: string }) {
  return (
    <a className={link} href={to.url} target="_blank" rel="noreferrer">
      {children ?? to.title}
    </a>
  )
}

const cell = 'px-4 py-3 align-top'

/**
 * Every size in one table. It is wider than a phone, so it scrolls sideways
 * inside its own box and the page around it stays put.
 */
function SizeTable() {
  return (
    <>
      <p className="mt-6 text-sm text-subtle md:hidden">The table is wider than this screen. Scroll it sideways to see every column.</p>
      <div
        role="region"
        aria-label="LinkedIn image sizes table"
        tabIndex={0}
        className="mt-3 overflow-x-auto rounded-2xl md:mt-8 border border-black/[0.08] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-select"
      >
        <table className="w-full min-w-[44rem] border-collapse text-left text-[14px] leading-[1.45]">
          <caption className="sr-only">LinkedIn image sizes, each with the LinkedIn page it was read from on {UPDATED}</caption>
          <thead className="text-[13px] text-muted">
            <tr>
              <th scope="col" className={`${cell} w-[20%] font-medium`}>Image</th>
              <th scope="col" className={`${cell} w-[27%] font-medium`}>Size in pixels</th>
              <th scope="col" className={`${cell} w-[15%] font-medium`}>Aspect ratio</th>
              <th scope="col" className={`${cell} w-[22%] font-medium`}>File types and limit</th>
              <th scope="col" className={`${cell} w-[16%] font-medium`}>Source</th>
            </tr>
          </thead>
          {GROUPS.map((group) => (
            <tbody key={group.section}>
              <tr className="border-t border-black/[0.08] bg-black/[0.03]">
                <th scope="colgroup" colSpan={5} className="px-4 py-2 text-[13px] font-semibold">
                  <a className="hover:underline" href={`#${group.section}`}>
                    {group.title}
                  </a>
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.image} className="border-t border-black/[0.06]">
                  <th scope="row" className={`${cell} font-semibold`}>
                    {row.image}
                  </th>
                  <td className={cell}>
                    <span className={row.size === NO_SIZE ? 'text-muted' : 'font-semibold'}>{row.size}</span>
                    {row.detail.map((line) => (
                      <span key={line} className="mt-0.5 block text-[13px] text-muted">
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className={`${cell} text-[#3d3c39]`}>{row.ratio}</td>
                  <td className={`${cell} text-[#3d3c39]`}>{row.file}</td>
                  <td className={`${cell} text-[13px]`}>
                    <a className={link} href={row.source.url} target="_blank" rel="noreferrer" title={row.source.title}>
                      {row.source.label}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-subtle">
        "{NO_SIZE}" and "{NOT_STATED}" mean the LinkedIn page linked in that row gives no figure. A ratio marked "from the size" is arithmetic on LinkedIn's
        figures, not something LinkedIn states.
      </p>
    </>
  )
}

/** The LinkedIn image sizes guide, at /linkedin-image-sizes: one table of sizes, each read from LinkedIn's own pages, then notes on each group. */
export function ImageSizes() {
  return (
    <article className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <p className="mb-5 text-sm font-medium text-subtle">
        <PageLink to="home" className="transition-colors hover:text-fg">
          Openbanner
        </PageLink>{' '}
        / Guide
      </p>
      <H1>LinkedIn image sizes, read from LinkedIn's own pages</H1>
      <p className="mt-6 text-[19px] leading-[1.6] text-pretty text-[#2f2e2b]">
        The LinkedIn image sizes for a profile, a company page, posts, articles, events, groups and ads, in one table. Every figure was read from LinkedIn's own
        help pages on <time dateTime={CHECKED}>{UPDATED}</time>, and each row links to the page it came from.
      </p>

      <SizeTable />

      <nav aria-label="On this page" className="mt-8 rounded-2xl bg-black/[0.03] px-5 py-4 text-[15px]">
        <p className="font-semibold">On this page</p>
        <ul className="mt-2 grid gap-1.5 text-muted">
          <li><a className="hover:text-fg" href="#profile">LinkedIn profile picture and banner size</a></li>
          <li><a className="hover:text-fg" href="#company-page">LinkedIn company page image sizes</a></li>
          <li><a className="hover:text-fg" href="#posts">LinkedIn post image size</a></li>
          <li><a className="hover:text-fg" href="#articles">LinkedIn article cover image size</a></li>
          <li><a className="hover:text-fg" href="#events-groups">Event and group cover images</a></li>
          <li><a className="hover:text-fg" href="#ads">LinkedIn ad sizes</a></li>
          <li><a className="hover:text-fg" href="#why-guides-disagree">Why other guides disagree</a></li>
          <li><a className="hover:text-fg" href="#check-a-size">How to check a size yourself</a></li>
        </ul>
      </nav>

      <H2 id="profile">LinkedIn profile picture and banner size</H2>
      <P>
        LinkedIn accepts a profile photo between <strong>{px(400, 400)}</strong> and {px(7680, 4320)} pixels, as a PNG or JPG file of 8 MB at most. GIFs are not
        supported. It gives no recommended size and no shape, only the advice to add "a photo that won't require much cropping", and you can adjust the crop
        after uploading.
      </P>
      <P>
        Those figures are on LinkedIn's page for a photo that will not upload, <Cite to={SOURCES.profilePhoto} />. Its main page about adding a profile photo
        gives no size at all.
      </P>
      <P>
        The cover image behind the photo, which most people call the banner or the cover photo, is{' '}
        <strong>{px(BANNER.width, BANNER.height)} pixels</strong> recommended, in a JPG or PNG file under 8 MB. That is four times as wide as it is tall. The
        source is <Cite to={SOURCES.profileCover} />.
      </P>

      <H2 id="company-page">LinkedIn company page image sizes</H2>
      <P>
        A company page's logo is <strong>{px(400, 400)} pixels</strong> recommended and {px(268, 268)} at least. Its cover image is{' '}
        <strong>{px(1512, 256)} pixels</strong>, which LinkedIn gives as both the minimum and the recommended size. Every page image must be a PNG or JPEG file of 3
        MB at most. All of this is from <Cite to={SOURCES.page} />.
      </P>
      <P>The same page gives advice that matters more than the numbers:</P>
      <UL>
        <li>
          The cover image "might be adjusted to fit the screen, which might trim the image horizontally or vertically". LinkedIn says to keep key details away
          from the edges, "especially in the lower-right corner", and to use little text.
        </li>
        <li>The logo is shown on both light and dark backgrounds. A transparent logo is shown on white.</li>
        <li>For the sharpest result, LinkedIn suggests the recommended dimensions and "a high-resolution JPEG instead of a PNG file".</li>
      </UL>
      <P>
        The three Life tab images in the table only apply to a page that has Career Pages. A personal banner will not fit a company page without cropping: one
        is 4:1 and the other is close to 6:1.
      </P>

      <H2 id="posts">LinkedIn post image size</H2>
      <P>
        LinkedIn does not publish one size for an image in a post. It publishes a minimum, a recommended width and a range of shapes: the photo must be at least{' '}
        {px(552, 276)} pixels, LinkedIn recommends <strong>1080 pixels wide</strong>, and the aspect ratio can be anything from 3:1 to 4:5 (width to height). An
        image outside that range is centred and cropped to fit. The upload limit is 5 MB. The source is <Cite to={SOURCES.photos} />, which lists no file types.
      </P>
      <P>
        At 1080 pixels wide, that range runs from {px(1080, 360)} at the widest to {px(1080, 1350)} at the tallest, with a {px(1080, 1080)} square in between.
        Those three sizes are arithmetic on LinkedIn's ratios, not sizes LinkedIn lists.
      </P>

      <H3>Several images in one post</H3>
      <P>
        You can add up to 20 images to one post. LinkedIn publishes no size for them, only that they are shown no taller than 4:5, with {px(640, 800)} pixels as
        its example. Two images sit side by side and keep their shapes. With three or more, the first image decides the layout: a landscape first image goes
        across the top with the others in a row below it, and a portrait or square first image goes on the left with the others stacked to its right.
      </P>

      <H3>LinkedIn carousel size</H3>
      <P>
        LinkedIn Help has no size for a carousel post. The name is usually given to a document post, where you upload a PDF or a slide file, and for those
        LinkedIn publishes limits instead of pixels: 100 MB and 300 pages at most, in PDF, PPT, PPTX, DOC or DOCX. Its only rule about page size is that every
        page of a PDF must be the same size. The source is <Cite to={SOURCES.documents} />.
      </P>
      <P>
        The one carousel with a published size is the carousel ad, at {px(1080, 1080)} pixels a card. It is under <a className={link} href="#ads">ad sizes</a>.
      </P>

      <H3>Link preview images</H3>
      <P>
        When a post shares a web address, LinkedIn takes the picture from that web page. For the page's owner, LinkedIn asks for an image of at least{' '}
        <strong>{px(1200, 627)} pixels</strong>, recommends a 1.91:1 ratio and sets a 5 MB limit (<Cite to={SOURCES.linkPreview} />). A company page admin can
        replace the picture on a page's post, and LinkedIn gives the same {px(1200, 627)} for that. It must be more than 200 pixels wide, or it is shown as a
        small thumbnail beside the post (<Cite to={SOURCES.pagePostPreview} />).
      </P>

      <H3>Video in a post</H3>
      <P>
        A video can be from {px(256, 144)} to {px(4096, 2304)} pixels, in any shape from 1:2.4 to 2.4:1, between 75 KB and 5 GB, and up to 15 minutes long. The
        source is <Cite to={SOURCES.video} />. LinkedIn's page on article images repeats these figures and adds that the limit is 10 minutes from the mobile app.
      </P>

      <H2 id="articles">LinkedIn article cover image size</H2>
      <P>
        The cover image of an article is <strong>{px(1920, 1080)} pixels</strong>, which LinkedIn calls the optimal size, and it is cropped to 16:9. It can be a
        JPEG, JPG, PNG or WEBP file. A GIF cannot be used as a cover. The page gives no file size limit and no pixel size for images inside the article, which can
        also be GIFs. The source is <Cite to={SOURCES.articles} />.
      </P>
      <P>
        A newsletter uses the same {px(1920, 1080)} cover for each article, and LinkedIn recommends a {px(300, 300)} pixel logo for the newsletter itself (
        <Cite to={SOURCES.newsletters} />
        ).
      </P>

      <H2 id="events-groups">Event and group cover images</H2>
      <P>
        An event's cover image must be 16:9 and at least 480 pixels wide. LinkedIn names {px(480, 270)} and {px(1280, 720)} pixels as supported sizes, and says
        the image has to be uploaded from your device (<Cite to={SOURCES.events} />).
      </P>
      <P>
        A group's cover image is {px(1776, 444)} pixels recommended, in JPEG or PNG (<Cite to={SOURCES.groups} />). That is the same 4:1 shape as a profile
        banner. LinkedIn's page gives no size for a group's logo.
      </P>

      <H2 id="ads">LinkedIn ad sizes</H2>
      <P>
        A single image ad comes in three shapes, each with a recommended size: <strong>{px(1200, 628)}</strong> horizontal (1.91:1),{' '}
        <strong>{px(1200, 1200)}</strong> square and <strong>{px(720, 900)}</strong> vertical (4:5). The file can be a JPG, PNG or GIF of 5 MB at most, and an
        animated GIF can have no more than 250 frames. An image under 401 pixels wide is shown as a thumbnail. LinkedIn recommends vertical images but notes that
        "paid vertical assets will only serve on mobile devices". The source is <Cite to={SOURCES.singleImageAd} />.
      </P>
      <P>
        A carousel ad has between two and ten cards. Each is <strong>{px(1080, 1080)} pixels</strong> recommended, square, {px(4320, 4320)} at most, and a JPG,
        PNG or still GIF of up to 10 MB (<Cite to={SOURCES.carouselAd} />).
      </P>
      <P>
        A video ad must be an MP4 file between 75 KB and 500 MB, from three seconds to 30 minutes long. LinkedIn gives these sizes (
        <Cite to={SOURCES.videoAd} />
        ):
      </P>
      <UL>
        <li>
          <strong>Horizontal, 16:9:</strong> {px(1920, 1080)} or {px(1200, 675)} recommended, {px(640, 360)} at least.
        </li>
        <li>
          <strong>Square, 1:1:</strong> no recommended size, from {px(360, 360)} to {px(1920, 1920)}.
        </li>
        <li>
          <strong>Vertical, 4:5:</strong> {px(720, 900)} recommended, from {px(360, 450)} to {px(1080, 1350)}. This is the ratio LinkedIn recommends.
        </li>
        <li>
          <strong>Vertical, 9:16:</strong> {px(720, 1280)} recommended, from {px(360, 640)} to {px(1080, 1920)}.
        </li>
      </UL>
      <P>A video ad's thumbnail is optional. It must be a JPG or PNG of 2 MB at most, and should match the video's shape and resolution.</P>
      <P>
        A document ad has no pixel size. Like a document post, it is limited to 100 MB and 300 pages (<Cite to={SOURCES.documentAd} />
        ). Text ads, message ads, conversation ads and connected TV ads are not covered here, because their specifications were not read for this page.
      </P>

      <H2 id="why-guides-disagree">Why other guides disagree</H2>
      <P>
        Search for the size of a company page cover image and the guides on the first page of results give {px(1128, 191)}, {px(1536, 768)}, {px(4200, 700)} and{' '}
        {px(1512, 256)}. <Cite to={SOURCES.page}>LinkedIn's own page</Cite> lists only the last. There are plain reasons for the spread:
      </P>
      <UL>
        <li>
          <strong>Sizes change and pages are not re-read.</strong> LinkedIn has the same problem. Its <Cite to={SOURCES.publishingFaq}>Publishing Platform FAQ</Cite> still gives{' '}
          {px(2000, 600)} pixels for an article cover, while its more recently updated <Cite to={SOURCES.articles}>page on article images</Cite> gives{' '}
          {px(1920, 1080)}.
        </li>
        <li>
          <strong>One image has several figures.</strong> LinkedIn often gives a minimum, a recommended size and a maximum. A guide that quotes one without saying
          which will seem to contradict a guide that quotes another.
        </li>
        <li>
          <strong>A copied size has no source.</strong> Without a link and a date, nobody reading it can tell where a number came from or whether it is still
          true.
        </li>
      </UL>
      <P>
        Where two LinkedIn pages disagree, this guide uses the page written for that image. For a single image ad, LinkedIn's ad specifications give a vertical
        maximum of {px(2430, 4320)}, while its page on website sharing quotes {px(2340, 4320)}. For video, its page for members allows 15 minutes, while{' '}
        <Cite to={SOURCES.pageVideo}>its video page for company pages</Cite> says 10.
      </P>

      <H2 id="check-a-size">How to check a size yourself</H2>
      <UL>
        <li>Open the source link in that row of the table. LinkedIn's help pages can be read without signing in.</li>
        <li>
          Find the figure on the page, and look at the "Last updated" line under the page's title. It tells you roughly how long ago LinkedIn last changed the
          page.
        </li>
        <li>
          For an image that is not in the table, search{' '}
          <a className={link} href="https://www.linkedin.com/help/linkedin" target="_blank" rel="noreferrer">
            LinkedIn Help
          </a>{' '}
          for its name and the word "specifications". Ad sizes are in the{' '}
          <a className={link} href="https://www.linkedin.com/help/lms" target="_blank" rel="noreferrer">
            Marketing Solutions part of LinkedIn Help
          </a>
          .
        </li>
        <li>
          If a figure here no longer matches LinkedIn's page, LinkedIn's page is right. Please{' '}
          <a className={link} href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">
            open an issue
          </a>{' '}
          so it can be corrected.
        </li>
      </UL>

      <H2 id="banner">The profile banner needs more than a size</H2>
      <P>
        Your profile photo sits on top of the banner's bottom-left corner, and covers more of it on a phone than on a laptop, so a banner at the right size can
        still hide your name. The{' '}
        <PageLink to="guide" className={link}>
          LinkedIn banner size guide
        </PageLink>{' '}
        shows where the photo sits and which parts of the banner are safe for text. Openbanner's{' '}
        <PageLink to="templates" className={link}>
          free banner templates
        </PageLink>{' '}
        are already laid out to keep clear of it.
      </P>

      <section aria-labelledby="image-sizes-cta" className="mt-16 rounded-3xl bg-tint-blue px-6 py-9 sm:px-9">
        <h2 id="image-sizes-cta" className="text-[clamp(22px,2.6vw,28px)] leading-[1.2] font-extrabold tracking-[-0.025em]">
          Make a banner at {px(BANNER.width, BANNER.height)}
        </h2>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[#3a4752]">
          Openbanner is a free LinkedIn banner maker. It shows your design on a preview of a profile, on desktop and on mobile, and exports it at{' '}
          {px(BANNER.width, BANNER.height)} pixels. No account, no watermark.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <StartButton className={primary} />
          <PageLink
            to="templates"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white px-5 text-[15px] font-semibold text-fg shadow-[0_0_0_1px_rgb(0_0_0/0.12)] transition-colors hover:bg-white/80"
          >
            Browse templates
          </PageLink>
        </div>
      </section>

      <p className="mt-10 text-sm leading-relaxed text-subtle">
        Sources: every size on this page is from{' '}
        <a className="underline underline-offset-2 hover:text-fg" href="https://www.linkedin.com/help/linkedin" target="_blank" rel="noreferrer">
          LinkedIn Help <ArrowUpRight className="inline size-3" />
        </a>
        , read on {UPDATED}. Openbanner is not affiliated with LinkedIn.
      </p>
    </article>
  )
}

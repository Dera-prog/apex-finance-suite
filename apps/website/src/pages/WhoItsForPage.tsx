import { BadgeCheck, Bike, CircleAlert, Landmark, LineChart, Scissors, Sparkles, Store, Target, Warehouse } from 'lucide-react';
import { PageCta, PageHero, SectionHead, CheckList } from './common';

const groups = [
  {
    icon: <Bike size={20} />,
    trades: ['Salary earners', 'Tricycle (keke) riders', 'Motorcycle (okada) riders', 'Market men and women', 'Fish sellers', 'Pepper sellers', 'Mechanics'],
    needs: [
      'Put money aside on pay day, before the week spends it',
      'Keep a repair fund so a breakdown does not become a loan',
      'Restock or refuel without touching rent money',
      'Start a share position with money they can leave alone',
    ],
  },
  {
    icon: <Store size={20} />,
    trades: ['Mallams running small shops', 'Provision shop owners', 'Hair dressers', 'Tailors', 'Poultry farm sellers'],
    needs: [
      'Keep stock money apart from profit and house money',
      'See progress toward restock day instead of guessing',
      'Let rent money sit somewhere it cannot be spent',
      'Grow a small reserve they can reach in a slow week',
    ],
  },
];

const jobs = [
  { title: 'Set money aside', copy: 'A small, regular amount — weekly from market days, monthly from salary — moved before it disappears.' },
  { title: 'Restock the business', copy: 'A separate pot for the next order, so trade continues even when the week is slow.' },
  { title: 'Cover school fees', copy: 'A target with a date, moving on its own, so the term does not arrive as a shock.' },
  { title: 'Fix what earns', copy: 'A repair fund for the bike, the freezer or the sewing machine before it fails.' },
  { title: 'Own a share', copy: 'A small position in a Nigerian or US company they know, bought in an amount they can afford.' },
];

const answers = [
  {
    icon: <Target size={18} />,
    title: 'Open a plan from ₦500',
    copy: 'The starting amount moves from the wallet. Small enough to begin this week, not next year.',
  },
  {
    icon: <Landmark size={18} />,
    title: 'Top up from ₦1,000 to ₦500,000 and above',
    copy: 'Every top-up from ₦1,000 upward is accepted — there is no ceiling. Each one gets a receipt with a reference.',
  },
  {
    icon: <Warehouse size={18} />,
    title: 'Goals that match the work',
    copy: 'The create-plan sheet starts from market restock, keke repair, shop rent, school fees, tailoring materials or poultry feed — then you adjust the amounts.',
  },
  {
    icon: <LineChart size={18} />,
    title: 'Shares in small amounts',
    copy: 'NGX and US shares with the fee, the price timestamp and the risk shown before you confirm the order.',
  },
];

const stages = [
  {
    icon: <BadgeCheck size={16} />,
    title: 'First top-up',
    copy: 'A receipt with a reference you can show someone.',
  },
  {
    icon: <Target size={16} />,
    title: 'First plan',
    copy: 'The rate and the early-access rule stated before you open it.',
  },
  {
    icon: <LineChart size={16} />,
    title: 'First share',
    copy: 'An order preview with the total cost and a delayed-price label.',
  },
  {
    icon: <Scissors size={16} />,
    title: 'First statement',
    copy: 'A year of activity, filterable and exportable on desktop.',
  },
];

export default function WhoItsForPage() {
  return (
    <>
      <PageHero
        eyebrow="Who it's for"
        title={
          <>
            Built for the people who keep Nigeria <em>moving.</em>
          </>
        }
        lede="Thrift Savings is designed for two kinds of everyday earners: individuals with a pay day or a daily hustle, and the shop owners doing business from the roadside. The goal is the same for both — save money, invest in Nigerian and US shares, and build the confidence to do it again next month."
        chips={[
          { value: '2', label: 'groups of users' },
          { value: '₦500', label: 'to open a plan' },
          { value: 'NGX + US', label: 'share markets' },
        ]}
        nav={[
          { href: '#individuals', label: 'Individuals' },
          { href: '#shops', label: 'Shops' },
          { href: '#jobs', label: 'Jobs' },
          { href: '#answers', label: 'Answers' },
          { href: '#confidence', label: 'Confidence' },
        ]}
      />

      <section className="page-section" id="individuals">
        <div className="wrap">
          <div className="page-split">
            <div>
              <SectionHead
                eyebrow="01 — Individuals"
                title={
                  <>
                    A pay day, or a <em>daily hustle.</em>
                  </>
                }
                copy="Salary earners, keke and okada riders, market men and women — including fish sellers and pepper sellers — and mechanics. The money arrives in different rhythms, but the question is the same: how do I keep some of it?"
              />
              <CheckList items={groups[0].needs} />
            </div>
            <div className="page-card audience-panel">
              <span className="audience-icon blue">{groups[0].icon}</span>
              <h3>Who this covers</h3>
              <div className="trade-chips">
                {groups[0].trades.map((trade) => (
                  <span key={trade}>{trade}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section alt" id="shops">
        <div className="wrap">
          <div className="page-split reverse">
            <div>
              <SectionHead
                eyebrow="02 — Roadside shop owners"
                title={
                  <>
                    Stock, rent and fees <em>apart.</em>
                  </>
                }
                copy="Mallams and abokis running small shops, provision shop owners, hair dressers, tailors and poultry farm sellers. One pocket holds everything, so the first win is separation — then progress you can see."
              />
              <CheckList items={groups[1].needs} />
            </div>
            <div className="page-card audience-panel">
              <span className="audience-icon purple">{groups[1].icon}</span>
              <h3>Who this covers</h3>
              <div className="trade-chips">
                {groups[1].trades.map((trade) => (
                  <span key={trade}>{trade}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" id="jobs">
        <div className="wrap">
          <SectionHead
            eyebrow="What the money has to do"
            title={
              <>
                Five jobs. <em>One account.</em>
              </>
            }
            copy="These are the reasons the two groups open the app. Every one of them has a place in Thrift Savings — a plan, a target, or a share position."
          />
          <div className="page-grid three">
            {jobs.map((job) => (
              <article className="mini-panel" key={job.title}>
                <Sparkles size={16} />
                <h3>{job.title}</h3>
                <p>{job.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section alt" id="answers">
        <div className="wrap">
          <SectionHead
            eyebrow="How Thrift Savings answers"
            title={
              <>
                Small amounts <em>welcome.</em>
              </>
            }
            copy="The rules are set for real starting points, not for people who already have a portfolio. Every number below is enforced by the working build."
          />
          <div className="page-grid two">
            {answers.map((answer) => (
              <article className="page-card answer-card" key={answer.title}>
                <span className="timeline-icon">{answer.icon}</span>
                <h3>{answer.title}</h3>
                <p>{answer.copy}</p>
              </article>
            ))}
          </div>
          <p className="page-note" style={{ marginTop: 26 }}>
            <CircleAlert size={13} /> Balances, prices and rates in this concept are sample data. A live product
            would confirm final limits, fees and protections with its licensed partners before accepting deposits.
          </p>
        </div>
      </section>

      <section className="page-section" id="confidence">
        <div className="wrap">
          <SectionHead
            eyebrow="Confidence, stage by stage"
            title={
              <>
                Trust is built by <em>repetition.</em>
              </>
            }
            copy="Nobody becomes confident about money in one screen. Thrift Savings repeats the same handful of signals until they are boring — and boring is the point."
          />
          <div className="page-grid four">
            {stages.map((stage) => (
              <article className="mini-panel" key={stage.title}>
                {stage.icon}
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
              </article>
            ))}
          </div>
          <div className="quote-band">
            <p>
              <Sparkles size={18} /> Saving is not a season. It is a habit that has to survive a slow week, a
              broken bike and a school term that arrives early.
            </p>
          </div>
        </div>
      </section>

      <PageCta current="/who-its-for" title={<>Now see what they use <em>inside.</em></>} />
    </>
  );
}

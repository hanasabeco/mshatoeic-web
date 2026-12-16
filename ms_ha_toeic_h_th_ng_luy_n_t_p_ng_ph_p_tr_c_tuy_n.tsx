import React, { useState, useMemo, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  onSnapshot
} from 'firebase/firestore';
import {
  CheckCircle2,
  XCircle,
  BookOpen,
  Award,
  RotateCcw,
  Lock,
  Unlock,
  ChevronRight,
  ChevronLeft,
  Filter,
  ListChecks,
  HelpCircle,
  Sparkles,
  ArrowUp,
  Home,
  FileText,
  Layers,
  GraduationCap,
  Check,
  Mail,
  User,
  LogOut,
  Users,
  Download,
  ExternalLink,
  Copy,
  CheckCheck,
  Settings,
  BarChart3,
  Clock
} from 'lucide-react';

// ============================================================================
// FIREBASE INITIALIZATION (MANDATORY PATTERN)
// ============================================================================
const firebaseConfig = JSON.parse(__firebase_config);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// ============================================================================
// CUSTOM SVG LOGO COMPONENT (Ms Ha TOEIC - English Language Center)
// ============================================================================
const MsHaToeicLogo = ({ onClick, compact = false }) => {
  const arms = 12;
  const dotsPerArm = 5;
  const spiralDots = [];

  for (let a = 0; a < arms; a++) {
    const baseAngle = (a * 360) / arms;
    for (let d = 0; d < dotsPerArm; d++) {
      const radius = 11 + d * 3.8;
      const angleDeg = baseAngle + d * 11;
      const angleRad = (angleDeg * Math.PI) / 180;
      const cx = 32 + radius * Math.cos(angleRad);
      const cy = 32 + radius * Math.sin(angleRad);
      const r = 1.15 + d * 0.28;
      spiralDots.push(
        <circle
          key={`${a}-${d}`}
          cx={cx.toFixed(2)}
          cy={cy.toFixed(2)}
          r={r.toFixed(2)}
          fill="#F58220"
        />
      );
    }
  }

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 text-left group focus:outline-none select-none"
      title="Về trang chủ Ms Ha TOEIC"
    >
      <div className="relative flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl shadow-sm border border-orange-100 flex items-center justify-center group-hover:scale-105 transition-transform">
        <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-11 sm:h-11">
          {spiralDots}
        </svg>
      </div>
      <div className="flex flex-col">
        <div className="flex items-baseline tracking-tight leading-none">
          <span className="text-xl sm:text-2xl font-medium text-[#5B2C83]">
            Ms Ha{' '}
          </span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#6A2C91] ml-1">
            TOEIC
          </span>
        </div>
        {!compact && (
          <span className="text-[11px] sm:text-xs font-semibold tracking-wide bg-gradient-to-r from-[#D92B2B] via-[#E85D1A] to-[#F59E0B] bg-clip-text text-transparent mt-0.5">
            English Language Center
          </span>
        )}
      </div>
    </button>
  );
};

// ============================================================================
// COMPLETE VERIFIED TOEIC GRAMMAR QUESTION BANK (ALL 5 PDFs)
// ============================================================================
const GRAMMAR_TOPICS = [
  {
    id: 'tense-passive',
    code: 'Chủ điểm 1',
    title: 'Tense & Passive Voice',
    viTitle: 'Thì & Câu bị động',
    description: 'Luyện tập chia động từ theo thì, sự hòa hợp chủ ngữ - động từ, câu điều kiện và cấu trúc câu bị động chuẩn format TOEIC Part 5.',
    color: 'from-[#5B2C83] to-[#7E3AF2]',
    badgeBg: 'bg-purple-100 text-[#5B2C83]',
    questions: [
      { id: 'tp-101', num: 101, section: 'Phần 1', q: 'I look forward to hearing from you as soon as you ------- from your vacation.', o: ['had returned', 'return', 'returned', 'will return'], a: 1 },
      { id: 'tp-102', num: 102, section: 'Phần 1', q: 'Anisk Pharmaceuticals makes every effort ------- the confidentiality of all participants in the clinical study.', o: ['to maintain', 'maintains', 'will maintain', 'is maintaining'], a: 0 },
      { id: 'tp-103', num: 103, section: 'Phần 1', q: 'The Domino line of ergonomic chairs, ------- exclusively by ACN Office Furniture, is of unsurpassed quality.', o: ['manufacture', 'manufactured', 'are manufactured', 'to be manufacturing'], a: 1 },
      { id: 'tp-104', num: 104, section: 'Phần 1', q: 'Jean Perets has been singled out as the ideal choice ------- Azoulay Pharmaceuticals once CEO Raviv Dayag retires in December.', o: ['will lead', 'to have led', 'to lead', 'having led'], a: 2 },
      { id: 'tp-105', num: 105, section: 'Phần 1', q: 'Caley-Hibernia management asks that cameras and mobile phones ------- at the security desk before the tour of the facility commences.', o: ['left', 'were left', 'will be leaving', 'be left'], a: 3 },
      { id: 'tp-106', num: 106, section: 'Phần 1', q: 'During the busy tourist season, you should ------- hotel reservations several weeks ahead of time.', o: ['make', 'makes', 'making', 'made'], a: 0 },
      { id: 'tp-107', num: 107, section: 'Phần 1', q: 'Adequate storage space is very important to companies ------- large quantities of materials.', o: ['produced', 'produces', 'produce', 'producing'], a: 3 },
      { id: 'tp-108', num: 108, section: 'Phần 1', q: 'Unless she is in a meeting and cannot be interrupted, the director would like to ------- when an important client arrives.', o: ['notifying', 'have notified', 'notify', 'be notified'], a: 3 },
      { id: 'tp-109', num: 109, section: 'Phần 1', q: 'Last year, the Hansford Automobile catalog ------- air-conditioning and digital radios as standard features in all automobiles.', o: ['listed', 'list', 'listing', 'to list'], a: 0 },
      { id: 'tp-110', num: 110, section: 'Phần 1', q: 'After ------- their travel reservations online, airline passengers should arrive at the airport at least an hour before departure.', o: ['confirmation', 'confirmed', 'confirming', 'have confirmed'], a: 2 },
      { id: 'tp-111', num: 111, section: 'Phần 1', q: 'The Hong Kong office of Huang Associates will be closed temporarily while renovations -------.', o: ['will be complete', 'are completed', 'being completed', 'completing'], a: 1 },
      { id: 'tp-112', num: 112, section: 'Phần 1', q: 'By recycling the wood shavings ------- by its paper-making process, Paperwide saves thousands of dollars each year.', o: ['generate', 'generates', 'have generated', 'generated'], a: 3 },
      { id: 'tp-113', num: 113, section: 'Phần 1', q: 'Library patrons who fail to return an item by the due date ------- a fee.', o: ['charge', 'will be charged', 'have charged', 'are charging'], a: 1 },
      { id: 'tp-114', num: 114, section: 'Phần 1', q: 'The company-sponsored five-kilometer run will be held on October 15, and all employees ------- to participate.', o: ['to invite', 'invite', 'inviting', 'are invited'], a: 3 },
      { id: 'tp-115', num: 115, section: 'Phần 1', q: "By the time Clear Blaze Technology's word processing program goes on the market, software engineers ------- its remaining flaws.", o: ['will have corrected', 'had been correcting', 'are correcting', 'will correct'], a: 0 },
      { id: 'tp-116', num: 116, section: 'Phần 1', q: "Taiwan Knitwear Corporation's board of directors ------- for two hours yesterday to review the annual report.", o: ['met', 'meet', 'meets', 'meeting'], a: 0 },
      { id: 'tp-117', num: 117, section: 'Phần 1', q: "Maria Vega's keynote address at next month's Entrepreneurs Symposium in Singapore ------- by a short video.", o: ['was preceded', 'will be preceded', 'would precede', 'were to precede'], a: 1 },
      { id: 'tp-118', num: 118, section: 'Phần 1', q: 'Mr. Jung ------- his position as Chief Executive of Cosmic Gaming Company had the merger with Starzan Enterprises succeeded.', o: ['is being relinquished', 'would have relinquished', 'has been relinquishing', 'will be relinquished'], a: 1 },
      { id: 'tp-119', num: 119, section: 'Phần 1', q: "The airport shuttle ------- every hour from the hotel's front entrance.", o: ['depart', 'was departed', 'are departing', 'departs'], a: 3 },
      { id: 'tp-120', num: 120, section: 'Phần 1', q: 'Perhaps Ms. Hernandez would not ------- with such criticism if she had made her plans for the company clearer to its stockholders.', o: ['having confronted', 'have been confronted', 'have confronted', 'had been confronted'], a: 1 },
      { id: 'tp-121', num: 121, section: 'Phần 1', q: 'The Globe Lighting Supply handbook ------- a list of important company telephone numbers.', o: ['contain', 'containing', 'is contained', 'contains'], a: 3 },
      { id: 'tp-122', num: 122, section: 'Phần 1', q: 'Trains for Gruyville ------- at 9:00 A.M. Monday through Friday.', o: ['depart', 'is departed', 'departs', 'is departing'], a: 0 },
      { id: 'tp-123', num: 123, section: 'Phần 1', q: 'The Watertown South bus station is ------- for repairs until May 16.', o: ['close', 'closes', 'closed', 'closings'], a: 2 },
      { id: 'tp-124', num: 124, section: 'Phần 1', q: 'The manufacturer ------- the warranty on its latest camera models by twelve months.', o: ['extend', 'was extended', 'extending', 'has extended'], a: 3 },
      { id: 'tp-125', num: 125, section: 'Phần 1', q: "------- by the product demonstration last week, the operations manager has decided to order several of Handimaid's appliances.", o: ['Impressed', 'Impressive', 'Impressing', 'Impression'], a: 0 },
      { id: 'tp-126', num: 126, section: 'Phần 1', q: 'Stormy weather in Lorraine led to power outages last night, ------- some residents without electricity.', o: ['will leave', 'leaving', 'have left', 'leaves'], a: 1 },
      { id: 'tp-127', num: 127, section: 'Phần 1', q: 'Guitarist Carlos Roldan ------- his newest music at a fund-raising concert in Madrid last month.', o: ['performed', 'performs', 'performing', 'will perform'], a: 0 },
      { id: 'tp-128', num: 128, section: 'Phần 1', q: 'Inclement weather and a reduced workforce ------- the greatest challenges to the renovation of the Kern Science Center.', o: ['have posed', 'is posing', 'does pose', 'will have been posed'], a: 0 },
      { id: 'tp-129', num: 129, section: 'Phần 1', q: "By the time Ms. Valspar retires as president of Movene Technologies, she ------- to increase the company's market share significantly.", o: ['manages', 'will have managed', 'managed', 'has been managing'], a: 1 },
      { id: 'tp-130', num: 130, section: 'Phần 1', q: 'The engineers had only begun analyzing the problem when a new discovery ------- their working model obsolete.', o: ['rendering', 'rendered', 'renders', 'will render'], a: 1 },
      { id: 'tp-131', num: 131, section: 'Phần 1', q: 'Rebuilt Ltd. pledges that all appliances will be properly ------- the first time.', o: ['repair', 'repairs', 'repaired', 'repairing'], a: 2 },
      { id: 'tp-132', num: 132, section: 'Phần 1', q: 'According to the Harton Fashion Chronicle, many designers ------- green and brown fabrics for their autumn collections this year.', o: ['to use', 'are using', 'had been used', 'are used'], a: 1 },
      { id: 'tp-133', num: 133, section: 'Phần 1', q: 'For a full refund, please ------- the product in its original packaging.', o: ['returns', 'returned', 'return', 'returning'], a: 2 },
      { id: 'tp-134', num: 134, section: 'Phần 1', q: 'The Silvau Division is now ------- a full line of steel products at a new modern facility just outside the city.', o: ['manufacturer', 'being manufactured', 'manufactured', 'manufacturing'], a: 3 },
      { id: 'tp-135', num: 135, section: 'Phần 1', q: 'Keyomon restaurants can be ------- in a wide variety of locations, from urban centers to coastal towns.', o: ['finding', 'found', 'having found', 'find'], a: 1 },
      { id: 'tp-136', num: 136, section: 'Phần 1', q: 'The use of flash photography is ------- in this building.', o: ['prohibited', 'to have prohibited', 'been prohibiting', 'to prohibit'], a: 0 },
      { id: 'tp-137', num: 137, section: 'Phần 1', q: "Cancellations must be made in accordance with the policy that is ------- on the Skovronski Hotel's Web site.", o: ['outline', 'outlining', 'outlines', 'outlined'], a: 3 },
      { id: 'tp-138', num: 138, section: 'Phần 1', q: "To receive discounts at Hillson's Department Store, ------- your Hillson's Awards card to the cashier.", o: ['present', 'presenting', 'presented', 'presents'], a: 0 },
      { id: 'tp-139', num: 139, section: 'Phần 1', q: 'Ms. Yakamoto has ------- that the department meeting be postponed until everyone returns from vacation.', o: ['suggest', 'suggestion', 'suggested', 'suggesting'], a: 2 },
      { id: 'tp-140', num: 140, section: 'Phần 1', q: 'Mr. Osaki would like the entire staff ------- together and complete the task by the deadline.', o: ['works', 'be working', 'to work', 'will work'], a: 2 },
      { id: 'tp-141', num: 141, section: 'Phần 1', q: "Mr. Lee's conciliatory comments appear to have been ------- by some of his readers.", o: ['misinterpret', 'misinterpreted', 'misinterpretation', 'misinterpreting'], a: 1 },
      { id: 'tp-142', num: 142, section: 'Phần 1', q: "The plant supervisor, Mr. Lee, recently ------- a tour of the company's main production facility for our clients.", o: ['conduct', 'conducted', 'to conduct', 'will conduct'], a: 1 },
      { id: 'tp-143', num: 143, section: 'Phần 1', q: 'After the current model year, the automobile manufacturer CFG ------- three older models and introduce two new ones.', o: ['to discontinue', 'will discontinue', 'discontinued', 'have discontinued'], a: 1 },
      { id: 'tp-144', num: 144, section: 'Phần 1', q: 'All orders for office supplies must be ------- to Ms. Reaton by Thursday at noon.', o: ['submitting', 'submit', 'submitted', 'submission'], a: 2 },
      { id: 'tp-145', num: 145, section: 'Phần 1', q: 'The advertisement said that 20 percent would be ------- from the regular price at the time of purchase.', o: ['deduct', 'deducted', 'deduction', 'deducting'], a: 1 },
      { id: 'tp-146', num: 146, section: 'Phần 1', q: 'Our office secretary had made a backup of the computer files, so the information was ------- successfully after the power failure.', o: ['recovered', 'recover', 'recovering', 'recovery'], a: 0 },
      { id: 'tp-147', num: 147, section: 'Phần 1', q: 'We are pleased to announce that Ms. Vieri ------- her new position as market analyst on September 30.', o: ['has been starting', 'will be starting', 'was started', 'is being started'], a: 1 },
      { id: 'tp-148', num: 148, section: 'Phần 1', q: 'After thoroughly reviewing all of the résumés, we will ------- which candidates to interview.', o: ['determine', 'determines', 'determining', 'determination'], a: 0 },
      { id: 'tp-149', num: 149, section: 'Phần 1', q: "Mr. Biden asked his supervisor ------- the deadline for this month's expense reports.", o: ['extend', 'will extend', 'had extended', 'to extend'], a: 3 },
      { id: 'tp-150', num: 150, section: 'Phần 1', q: 'All Bousquet Garments products, including accessories, ------- by us using priority post.', o: ['shipped', 'being shipped', 'are shipped', 'shipping'], a: 2 },
      { id: 'tp-151', num: 151, section: 'Phần 1', q: 'In addition to being ------- to division supervisor, Mr. Smalling will also receive a company car.', o: ['promoting', 'promoted', 'promotion', 'promote'], a: 1 },
      { id: 'tp-152', num: 152, section: 'Phần 1', q: 'The contract ------- by the representatives after a few hours of negotiations.', o: ['sign', 'was signed', 'was signing', 'signed'], a: 1 },
      { id: 'tp-153', num: 153, section: 'Phần 1', q: 'Ms. Salem ------- her first design job for a fashion magazine three months ago.', o: ['started', 'starts', 'will start', 'starting'], a: 0 },
      { id: 'tp-154', num: 154, section: 'Phần 1', q: 'If managers ------- employees to work on weekends, they should pay them overtime.', o: ['asking', 'to ask', 'ask', 'were asked'], a: 2 },
      { id: 'tp-155', num: 155, section: 'Phần 1', q: "The clients ------- with the architect's final sketches and would like to begin construction as soon as possible.", o: ['were satisfying', 'satisfied', 'were satisfied', 'had satisfied'], a: 2 },
      { id: 'tp-156', num: 156, section: 'Phần 1', q: 'Sudip Banerjee ------- to a new post in India where he is expected to grow our business network.', o: ['assigned', 'will assign', 'has assigned', 'has been assigned'], a: 3 },
      { id: 'tp-157', num: 157, section: 'Phần 1', q: 'Comments for the store management may ------- at any checkout counter or given directly to your cashier.', o: ['leaving', 'be left', 'to leave', 'be leaving'], a: 1 },
      { id: 'tp-158', num: 158, section: 'Phần 1', q: 'The adoption of FaverQuick technology ------- processing speed at the Farmingham plant by nearly 9% over the last year.', o: ['increasing', 'will increase', 'increased', 'increases'], a: 2 },
      { id: 'tp-159', num: 159, section: 'Phần 1', q: 'The last train to Laketown ------- from the city center at 11:17 P.M. yesterday.', o: ['left', 'leaves', 'is leaving', 'will be leaving'], a: 0 },
      { id: 'tp-160', num: 160, section: 'Phần 1', q: 'Ms. Gomez ------- the finance team next month after spending nine years as a senior analyst at Willoughby Financials in London.', o: ['joined', 'will be joined', 'was joining', 'will be joining'], a: 3 },
      { id: 'tp-161', num: 161, section: 'Phần 1', q: 'The county courthouse ------- at 2:00 P.M. tomorrow due to road closures for the Historic Homes festival.', o: ['closed', 'will close', 'was closing', 'had been closed'], a: 1 },
      { id: 'tp-162', num: 162, section: 'Phần 1', q: "The first 100 visitors to Maynald's Furniture will ------- a Maynald coffee mug.", o: ['receive', 'received', 'receiver', 'receives'], a: 0 },
      { id: 'tp-163', num: 163, section: 'Phần 1', q: 'International shipping is available at multiple price points ------- by weight, speed of delivery, and insurance amount.', o: ['determine', 'determines', 'determined', 'determination'], a: 2 },
      { id: 'tp-164', num: 164, section: 'Phần 1', q: 'Duluth Electronics hopes ------- a spike in new clients after the outsourcing of their production facilities to overseas.', o: ['seen', 'sees', 'to see', 'seeing'], a: 2 },
      { id: 'tp-165', num: 165, section: 'Phần 1', q: "In order to provide better insulation, the single-pane glass ------- with a double pane in next year's models.", o: ['will replace', 'has replaced', 'will be replaced', 'has been replaced'], a: 2 },
      { id: 'tp-166', num: 166, section: 'Phần 1', q: 'Mr. Cooper fixed the computer problem that ------- down transactions all last weekend.', o: ['slows', 'will be slowing', 'had slowed', 'will slow'], a: 2 },
      { id: 'tp-167', num: 167, section: 'Phần 1', q: 'An expert on childhood diseases gave a moving speech at the fundraiser ------- by the Charleston Pediatric Clinic.', o: ['organizer', 'organizing', 'was organized', 'organized'], a: 3 },
      { id: 'tp-168', num: 168, section: 'Phần 1', q: "A great deal of interest ------- in the film after the director's comments on social media last week.", o: ['generated', 'was generated', 'will generate', 'to be generated'], a: 1 },
      { id: 'tp-169', num: 169, section: 'Phần 1', q: 'The Fort Myers Garden Club ------- a monthly newsletter to its members to keep them informed.', o: ['circulates', 'was circulated', 'to circulate', 'has been circulated'], a: 0 },
      { id: 'tp-170', num: 170, section: 'Phần 1', q: 'Marlexia Shipping Co. will not ------- freight between trucks and trains any longer.', o: ['transferred', 'transfer', 'transferring', 'transfers'], a: 1 },
      { id: 'tp-171', num: 171, section: 'Phần 1', q: "All throughout last month, Abla-Marc Ltd.'s operating profits ------- analysts' expectations.", o: ['will be surpassing', 'are being surpassed', 'would have been surpassed', 'have been surpassing'], a: 3 },
      { id: 'tp-172', num: 172, section: 'Phần 1', q: 'Set to open on Friday, the new Hagoya Shopping Mall ------- a variety of architectural styles and details.', o: ['incorporations', 'incorporating', 'incorporation', 'incorporates'], a: 3 },
      { id: 'tp-173', num: 173, section: 'Phần 1', q: 'The Sales Team ------- in the all-employee meeting last month, but most of its members were away on business trips.', o: ['have been participating', 'would have participated', 'can participate', 'will be participating'], a: 1 },
      { id: 'tp-174', num: 174, section: 'Phần 1', q: "The airline's ticketing agent should ------- your luggage on the scale at the time of check-in.", o: ['weighing', 'have weighed', 'be weighed', 'have been weighed'], a: 1 },
      { id: 'tp-175', num: 175, section: 'Phần 1', q: 'The new law will not affect homeowners whose property has been ------- at less than $80,000 in value.', o: ['assess', 'assessed', 'assessor', 'assessment'], a: 1 },
      { id: 'tp-176', num: 176, section: 'Phần 1', q: "Clothing sales revenues are ------- even though the store's home goods remain popular.", o: ['declining', 'declines', 'declined', 'decline'], a: 0 },
      { id: 'tp-177', num: 177, section: 'Phần 1', q: 'A company that is ------- for its corporate values will have greater success in attracting qualified job candidates.', o: ['respecting', 'respects', 'respect', 'respected'], a: 3 },
      { id: 'tp-178', num: 178, section: 'Phần 1', q: 'Tours of select apartments ------- now that construction on the complex has been completed.', o: ['are allowing', 'to allow', 'have allowed', 'will be allowed'], a: 3 },
      { id: 'tp-179', num: 179, section: 'Phần 1', q: 'Upon examination, Ms. Seo discovered that the figures her department ------- last week were incorrect.', o: ['has calculated', 'calculates', 'will calculate', 'calculated'], a: 3 },
      { id: 'tp-180', num: 180, section: 'Phần 1', q: 'An extensive construction project on Highway 17 has ------- the exit ramps to improve motorist safety.', o: ['broad', 'broaden', 'broadly', 'broadened'], a: 3 },
      { id: 'tp-181', num: 181, section: 'Phần 1', q: 'Driven by demand for ways to share information quickly, a number of new social media sites ------- in the past year alone.', o: ['to emerge', 'are emerged', 'have emerged', 'will emerge'], a: 2 },
      { id: 'tp-182', num: 182, section: 'Phần 1', q: 'When she concludes her assignment overseas on June 30, Ms. Adrian ------- over one hundred production facilities.', o: ['would inspect', 'will be inspected', 'is inspecting', 'will have inspected'], a: 3 },
      { id: 'tp-183', num: 183, section: 'Phần 1', q: 'Executives at the Cedal Corporation ------- negotiations for the acquisition of Nevix Industries two months ago.', o: ['begins', 'began', 'beginning', 'will begin'], a: 1 },
      { id: 'tp-184', num: 184, section: 'Phần 1', q: "The natural history museum's VIP members are ------- to enter the workshop and see the curators in action.", o: ['permitted', 'permitting', 'permits', 'permit'], a: 0 },
      { id: 'tp-185', num: 185, section: 'Phần 1', q: 'The owner of Hedley Tower may ------- the building if it does not pass the upcoming safety inspection.', o: ['demolish', 'demolishing', 'demolished', 'demolishes'], a: 0 }
    ]
  },
  {
    id: 'gerunds-participles',
    code: 'Chủ điểm 2',
    title: 'Gerunds & Participles',
    viTitle: 'Danh động từ & Phân từ',
    description: 'Nắm vững cách dùng V-ing (Danh động từ & Hiện tại phân từ) và V-ed/V3 (Quá khứ phân từ) làm tính từ, rút gọn mệnh đề và sau giới từ/động từ.',
    color: 'from-[#F58220] to-[#EA580C]',
    badgeBg: 'bg-orange-100 text-orange-800',
    questions: [
      { id: 'gp-101', num: 101, section: 'Phần 1', q: 'Our banquet rooms are capable of ------- events of all types and sizes.', o: ['accommodate', 'accommodated', 'accommodating', 'accommodation'], a: 2 },
      { id: 'gp-102', num: 102, section: 'Phần 1', q: 'Many problems with locks ------- by a simple repair or adjustment.', o: ['solved', 'could solve', 'can solve', 'can be solved'], a: 3 },
      { id: 'gp-103', num: 103, section: 'Phần 1', q: 'With the shipment already running late, the truck driver did not stop until ------- his destination, nearly a thousand miles away from where he started in Nevada.', o: ['reach', 'reaches', 'reaching', 'reached'], a: 2 },
      { id: 'gp-104', num: 104, section: 'Phần 1', q: 'Author Sylvia Feldman ------- for a Publishers Guild Award for her best-selling nonfiction novel, 21 Ravens.', o: ['nominates', 'was nominated', 'was nominating', 'has nominated'], a: 1 },
      { id: 'gp-105', num: 105, section: 'Phần 1', q: 'The next work of art for sale ------- one of the finest paintings ever exhibited at the Cole Morton Museum.', o: ['has considered', 'is considered', 'is considering', 'considered'], a: 1 },
      { id: 'gp-106', num: 106, section: 'Phần 1', q: 'Speed-Ex Electronics was asked to make certain that all equipment for the new branch ------- by the end of June.', o: ['will deliver', 'is delivered', 'delivering', 'deliver'], a: 1 },
      { id: 'gp-107', num: 107, section: 'Phần 1', q: "Based on the ------- number of advance ticket sales, we expect to see record attendance levels at this year's festival in Donegal.", o: ['overwhelm', 'overwhelms', 'overwhelming', 'overwhelmingly'], a: 2 },
      { id: 'gp-108', num: 108, section: 'Phần 1', q: 'Please note that this establishment implements a time limit of 14 days for non-defective and unopened ------- purchases.', o: ['return', 'returning', 'returns', 'returned'], a: 3 },
      { id: 'gp-109', num: 109, section: 'Phần 1', q: 'After ------- to build a new home in Victoria, Mr. Redmond hired an interior designer to assist him with decorating the house.', o: ['decide', 'decides', 'decided', 'deciding'], a: 3 },
      { id: 'gp-110', num: 110, section: 'Phần 1', q: 'Because the boardroom is being painted, the meeting this afternoon will ------- in the conference room on the fourth floor.', o: ['have held', 'be holding', 'hold', 'be held'], a: 3 },
      { id: 'gp-111', num: 111, section: 'Phần 1', q: 'Audience members ------- to switch off all electronic devices if they attend any of the presentations scheduled throughout the conference.', o: ['to remind', 'are reminded', 'will be reminding', 'reminding'], a: 1 },
      { id: 'gp-112', num: 112, section: 'Phần 1', q: 'Those wishing to participate in the sales ------- that will be held in the coming month must sign up by noon on Wednesday.', o: ['training', 'trained', 'trainer', 'trains'], a: 0 },
      { id: 'gp-113', num: 113, section: 'Phần 1', q: 'Customers are asked to acknowledge receipt of their orders by ------- their names on a delivery form.', o: ['sign', 'signing', 'signs', 'signed'], a: 1 },
      { id: 'gp-114', num: 114, section: 'Phần 1', q: 'The advertisement said that 20 percent would be ------- from the regular price at the time of purchase.', o: ['deduct', 'deducted', 'deduction', 'deducting'], a: 1 },
      { id: 'gp-115', num: 115, section: 'Phần 1', q: 'Mr. Riyadh, a successful local businessman, made his fortune by ------- in real estate.', o: ['invests', 'investing', 'invested', 'invest'], a: 1 },
      { id: 'gp-116', num: 116, section: 'Phần 1', q: "The building's new tenants ------- in the next couple of days, so the staff is getting everything ready.", o: ['to arrive', 'have arrived', 'are arriving', 'arrival'], a: 2 },
      { id: 'gp-117', num: 117, section: 'Phần 1', q: "The lineup of speakers ------- by organizers to appear at this month's lecture series has been modified.", o: ['inviting', 'invited', 'will invite', 'has been invited'], a: 1 },
      { id: 'gp-118', num: 118, section: 'Phần 1', q: 'It is ------- to hear that our sales department has started to pursue overseas markets aggressively.', o: ['encourage', 'encourages', 'encouraged', 'encouraging'], a: 3 },
      { id: 'gp-119', num: 119, section: 'Phần 1', q: 'The management of Eurosan Enterprises is in the process of ------- a new set of guidelines for customer service.', o: ['establish', 'establishes', 'established', 'establishing'], a: 3 },
      { id: 'gp-120', num: 120, section: 'Phần 1', q: 'All orders for office supplies must be ------- to Ms. Reaton by Thursday at noon.', o: ['submitting', 'submit', 'submitted', 'submission'], a: 2 },
      { id: 'gp-121', num: 121, section: 'Phần 1', q: 'Ms. Baxter would like to meet with all members of the hiring committee again after ------- candidates.', o: ['interview', 'interviews', 'interviewing', 'interviewed'], a: 2 },
      { id: 'gp-122', num: 122, section: 'Phần 1', q: 'Sylvia Cho ------- her training at Frio County Animal Hospital last week and will begin working as a veterinary technician.', o: ['will conclude', 'to conclude', 'concludes', 'concluded'], a: 3 },
      { id: 'gp-123', num: 123, section: 'Phần 1', q: 'Our office secretary had made a backup of the computer files, so the information was ------- successfully after the power failure.', o: ['recovered', 'recover', 'recovering', 'recovery'], a: 0 },
      { id: 'gp-124', num: 124, section: 'Phần 1', q: 'Please accept the ------- coupon book as thanks for opening your personal savings account with South Branch Bank.', o: ['enclose', 'enclosed', 'enclosing', 'enclosure'], a: 1 },
      { id: 'gp-125', num: 125, section: 'Phần 1', q: 'After closely inspecting the antique cabinet alongside the reproduction, the dealer could identify the ------- characteristics of each.', o: ['distinguished', 'distinguishing', 'distinguishes', 'distinguish'], a: 1 },
      { id: 'gp-126', num: 126, section: 'Phần 1', q: 'After ------- their travel reservations online, airline passengers should arrive at the airport at least an hour before departure.', o: ['confirmation', 'confirmed', 'confirming', 'have confirmed'], a: 2 },
      { id: 'gp-127', num: 127, section: 'Phần 1', q: 'Due to new restrictions on international travelers, certain types of plants cannot ------- into most countries without a permit.', o: ['bring', 'be brought', 'brought', 'bringing'], a: 1 },
      { id: 'gp-128', num: 128, section: 'Phần 1', q: 'The Hong Kong office of Huang Associates will be closed temporarily while renovations -------.', o: ['will be complete', 'are completed', 'being completed', 'completing'], a: 1 },
      { id: 'gp-129', num: 129, section: 'Phần 1', q: 'Mr. Garcia called earlier today for ------- that the package he sent on Monday had been received.', o: ['confirm', 'confirming', 'confirmation', 'confirmed'], a: 2 },
      { id: 'gp-130', num: 130, section: 'Phần 1', q: "------- spoken with several focus groups, Electro Corp. managers wanted to make some important changes to the company's services.", o: ['Have', 'Had', 'Having', 'To have'], a: 2 },
      { id: 'gp-131', num: 131, section: 'Phần 1', q: 'Had negotiations not broken down at the last minute, Laureano, Inc., ------- with its main competitor, Trevino-Martin.', o: ['has merged', 'would have merged', 'had merged', 'will have merged'], a: 1 },
      { id: 'gp-132', num: 132, section: 'Phần 1', q: 'Caley-Hibernia management asks that cameras and mobile phones ------- at the security desk before the tour of the facility commences.', o: ['left', 'were left', 'will be leaving', 'be left'], a: 3 },
      { id: 'gp-133', num: 133, section: 'Phần 1', q: 'The supervisor halted work on the ------- line yesterday afternoon so that the maintenance crew could inspect the malfunctioning machinery.', o: ['assemble', 'assembling', 'assembled', 'assembly'], a: 3 },
      { id: 'gp-134', num: 134, section: 'Phần 1', q: "Taiwan Knitwear Corporation's board of directors ------- for two hours yesterday to review the annual report.", o: ['met', 'meet', 'meets', 'meeting'], a: 0 },
      { id: 'gp-135', num: 135, section: 'Phần 1', q: 'Guitarist Carlos Roldan ------- his newest music at a fund-raising concert in Madrid last month.', o: ['performed', 'performs', 'performing', 'will perform'], a: 0 },
      { id: 'gp-136', num: 136, section: 'Phần 1', q: 'Trans Atlantic Inc. tour guides are ------- to be the most knowledgeable and friendly in the tourist industry.', o: ['consider', 'considered', 'considering', 'considerable'], a: 1 },
      { id: 'gp-137', num: 137, section: 'Phần 1', q: 'In March, the Grand Symphony Orchestra will present an ------- opera by talented newcomer Maria Cruz.', o: ['excite', 'excites', 'excited', 'exciting'], a: 3 },
      { id: 'gp-138', num: 138, section: 'Phần 1', q: "Everyone at the concert was ------- by Ms. Vincenzi's outstanding performance.", o: ['impressive', 'impressionist', 'impressed', 'impressing'], a: 2 },
      { id: 'gp-139', num: 139, section: 'Phần 1', q: 'Having studied South America for several decades, Professor Hartley ------- the pre-eminent authority on its civilizations.', o: ['is considered', 'considering', 'consideration', 'considers'], a: 0 },
      { id: 'gp-140', num: 140, section: 'Phần 1', q: 'Rebuilt Ltd. pledges that all appliances will be properly ------- the first time.', o: ['repair', 'repairs', 'repaired', 'repairing'], a: 2 },
      { id: 'gp-141', num: 141, section: 'Phần 1', q: 'Since the report had not yet been -------, Ms. Pantel had time to correct an error she had found.', o: ['distributes', 'distributing', 'distributed', 'distribution'], a: 2 },
      { id: 'gp-142', num: 142, section: 'Phần 1', q: 'The finance team ------- a new automated system for handling all accounting and payroll duties.', o: ['has installed', 'is installed', 'installing', 'to install'], a: 0 },
      { id: 'gp-143', num: 143, section: 'Phần 1', q: 'After ------- to build a new home in Victoria, Mr. Redmond hired an interior designer to assist him with decorating the house.', o: ['decide', 'decides', 'decided', 'deciding'], a: 3 },
      { id: 'gp-144', num: 144, section: 'Phần 1', q: 'Bob Walker told the supervisor that he would not mind ------- a 12-hour shift on the production line next Sunday.', o: ['work', 'worked', 'having worked', 'working'], a: 3 },
      { id: 'gp-145', num: 145, section: 'Phần 1', q: 'The Franklin Health Clinic is ------- to offer extended weekend hours to accommodate the needs of all patients.', o: ['please', 'pleasure', 'pleased', 'pleasing'], a: 2 },
      { id: 'gp-146', num: 146, section: 'Phần 1', q: 'Mr. Henry gave his staff additional training on the new office policy, but several of them were still -------.', o: ['confusing', 'confused', 'confuse', 'confusion'], a: 1 },
      { id: 'gp-147', num: 147, section: 'Phần 1', q: 'The supervisor at the construction site is ------- of hiring more temporary workers to help with the project.', o: ['think', 'thinking', 'thought', 'have thought'], a: 1 },
      { id: 'gp-148', num: 148, section: 'Phần 1', q: 'The company-sponsored five-kilometer run will be held on October 15, and all employees ------- to participate.', o: ['to invite', 'invite', 'inviting', 'are invited'], a: 3 },
      { id: 'gp-149', num: 149, section: 'Phần 1', q: 'The Watertown South bus station is ------- for repairs until May 16.', o: ['close', 'closes', 'closed', 'closings'], a: 2 },
      { id: 'gp-150', num: 150, section: 'Phần 1', q: 'Visitors to the Sydney Orgo Lab facilities must ------- by an employee at all times.', o: ['be accompanied', 'accompany', 'to accompany', 'accompanying'], a: 0 },
      { id: 'gp-151', num: 151, section: 'Phần 1', q: 'The world-famous Romanian National Orchestra will be ------- at the Hudson City Hall on the evening of Saturday, January 30.', o: ['perform', 'performed', 'performing', 'performance'], a: 2 },
      { id: 'gp-152', num: 152, section: 'Phần 1', q: 'The members of the tour group were ------- to gather together at the front entrance of the museum.', o: ['instruct', 'instructed', 'instructing', 'instructs'], a: 1 },
      { id: 'gp-153', num: 153, section: 'Phần 1', q: "Consumers can help Ridley's serve an even better selection of foods and beverages by ------- out a customer questionnaire.", o: ['fill', 'filled', 'filling', 'filler'], a: 2 },
      { id: 'gp-154', num: 154, section: 'Phần 1', q: 'Payment is ------- at the time you check out of the conference center.', o: ['expect', 'expecting', 'expected', 'expectation'], a: 2 },
      { id: 'gp-155', num: 155, section: 'Phần 1', q: 'Our chief operating officer was very ------- by the latest sales figures.', o: ['impress', 'impressing', 'impressed', 'impressive'], a: 2 },
      { id: 'gp-156', num: 156, section: 'Phần 1', q: "------- by the product demonstration last week, the operations manager has decided to order several of Handimaid's appliances.", o: ['Impressed', 'Impressive', 'Impressing', 'Impression'], a: 0 },
      { id: 'gp-157', num: 157, section: 'Phần 1', q: 'By the time Ms. Okada ------- in Incheon for the sales meeting, she had already completed preliminary negotiations by telephone.', o: ['arrives', 'arrived', 'has arrived', 'will arrive'], a: 1 },
      { id: 'gp-158', num: 158, section: 'Phần 1', q: 'To remain competitive in the industry, the corporation must stop ------- its marketing efforts on a single region.', o: ['focused', 'focuses', 'to focus', 'focusing'], a: 3 },
      { id: 'gp-159', num: 159, section: 'Phần 1', q: 'Library patrons who fail to return an item by the due date ------- a fee.', o: ['charge', 'will be charged', 'have charged', 'are charging'], a: 1 },
      { id: 'gp-160', num: 160, section: 'Phần 1', q: 'Payment should be ------- to the accounting department at Shole Human Resources Consulting by September 22 at the latest.', o: ['remit', 'remitting', 'remitted', 'to remit'], a: 2 },
      { id: 'gp-161', num: 161, section: 'Phần 1', q: 'Unless she is in a meeting and cannot be interrupted, the director would like to ------- when an important client arrives.', o: ['notifying', 'have notified', 'notify', 'be notified'], a: 3 },
      { id: 'gp-162', num: 162, section: 'Phần 1', q: 'The singer Arthur Fischman ------- his recital with a short Japanese piece that was unusual for the end of a concert.', o: ['is concluding', 'was concluded', 'to conclude', 'concluded'], a: 3 },
      { id: 'gp-163', num: 163, section: 'Phần 1', q: '------- a degree in accounting, Ms. Sakai is considered one of the top candidates for the management position.', o: ['Having earned', 'Earned', 'Being earned', 'Earn'], a: 0 },
      { id: 'gp-164', num: 164, section: 'Phần 1', q: 'After ------- your order via our website, you will receive an email confirmation within a few minutes.', o: ['placed', 'place', 'placement', 'placing'], a: 3 },
      { id: 'gp-165', num: 165, section: 'Phần 1', q: 'Civil engineer Lorenzo Raspalio ------- as the guest speaker at the fifth annual Bridge Conservation Colloquium next month.', o: ['to confirm', 'to be confirmed', 'has been confirmed', 'having been confirmed'], a: 2 },
      { id: 'gp-166', num: 166, section: 'Phần 1', q: 'Keyomon restaurants can be ------- in a wide variety of locations, from urban centers to coastal towns.', o: ['finding', 'found', 'having found', 'find'], a: 1 },
      { id: 'gp-167', num: 167, section: 'Phần 1', q: 'Visitors are asked to turn off their electronic devices when ------- the laboratory.', o: ['enters', 'entering', 'enter', 'entered'], a: 1 },
      { id: 'gp-168', num: 168, section: 'Phần 1', q: 'Home sales for the past three months have been ------- low due to the economic recession.', o: ['worrying', 'worried', 'worryingly', 'worry'], a: 2 },
      { id: 'gp-169', num: 169, section: 'Phần 1', q: '------- the range of articles in our publication has undoubtedly helped attract new readers.', o: ['Diversity', 'Diversifying', 'Diversify', 'Diversification'], a: 1 },
      { id: 'gp-170', num: 170, section: 'Phần 1', q: 'Ever since Mr. Derrick joined the staff, Mr. Zapata and Ms. Coleman have ------- the marketing team for its excellent results.', o: ['to be praised', 'praise', 'been praising', 'been praised'], a: 2 },
      { id: 'gp-171', num: 171, section: 'Phần 1', q: 'You will find the manual very helpful ------- any problems you encounter when you first use the software.', o: ['must solve', 'be solved', 'will solve', 'in solving'], a: 3 },
      { id: 'gp-172', num: 172, section: 'Phần 1', q: '------- attended the sales conference on behalf of the company, Mr. Rogers presented a summary of his findings to the executive board.', o: ['Having', 'Had', 'Has', 'Have'], a: 0 },
      { id: 'gp-173', num: 173, section: 'Phần 1', q: "By the time Ms. Valspar retires as president of Movene Technologies, she ------- to increase the company's market share significantly.", o: ['manages', 'will have managed', 'managed', 'has been managing'], a: 1 },
      { id: 'gp-174', num: 174, section: 'Phần 1', q: '------- named "the Employee of the Month" for four consecutive times, Barbara Hudson finally gained a promotion.', o: ['Having', 'Had been', 'Having been', 'Been'], a: 2 },
      { id: 'gp-175', num: 175, section: 'Phần 1', q: "Enclosed is the latest listing of the ------- companies and institutions that use our firm's specialized consulting services.", o: ['distinguishably', 'distinguishability', 'distinguished', 'distinguish'], a: 2 },
      { id: 'gp-176', num: 176, section: 'Phần 1', q: 'Mr. Kim would like ------- a meeting about the Jasper account as soon as possible.', o: ['to arrange', 'arranging', 'having arranged', 'arrangement'], a: 0 },
      { id: 'gp-177', num: 177, section: 'Phần 1', q: 'Customers are ------- to retain their receipts for the life of the warranty.', o: ['advise', 'advises', 'advising', 'advised'], a: 3 },
      { id: 'gp-178', num: 178, section: 'Phần 1', q: 'The best way to handle a ------- client is to apologize and assure them that you will take prompt action to resolve the issue.', o: ['disappoint', 'disappointed', 'disappointingly', 'disappointment'], a: 1 },
      { id: 'gp-179', num: 179, section: 'Phần 1', q: 'If we leave the office at noon, we ------- at the station in plenty of time to catch the train to Chicago.', o: ['would have arrived', 'arrived', 'will arrive', 'arriving'], a: 2 },
      { id: 'gp-180', num: 180, section: 'Phần 1', q: 'Health benefits, vacation time, and bonus payments ------- employees to work hard and stay with the company.', o: ['encourages', 'encouraging', 'are encouraged', 'encourage'], a: 3 },
      { id: 'gp-181', num: 181, section: 'Phần 1', q: "Buffalo Aquarium has closed its popular sea lion habitat to renovate it in keeping with the Wildlife Council's ------- recommendations.", o: ['revise', 'revised', 'to revise', 'revises'], a: 1 },
      { id: 'gp-182', num: 182, section: 'Phần 1', q: "Hometown athlete Maurice Vickers ------- Troy's new community activity center for a ribbon-cutting ceremony when it opens.", o: ['has visited', 'visited', 'will visit', 'had visited'], a: 2 },
      { id: 'gp-183', num: 183, section: 'Phần 1', q: 'Mr. Zhu has a busy schedule, so all appointments and inquiries must be ------- through his assistant.', o: ['route', 'routing', 'router', 'routed'], a: 3 },
      { id: 'gp-184', num: 184, section: 'Phần 1', q: 'According to the survey results, area residents are ------- that more care was not taken to protect the neighboring forest from pollution.', o: ['disappoint', 'disappointing', 'disappointed', 'disappointment'], a: 2 },
      { id: 'gp-185', num: 185, section: 'Phần 1', q: 'Only ------- technical problems with unknown causes should be reported to the IT department.', o: ['reoccur', 'being reoccurred', 'to be reoccurred', 'reoccurring'], a: 3 },
      { id: 'gp-186', num: 186, section: 'Phần 1', q: 'Kemper Industries is delighted to ------- that it will open a new branch in Shanghai.', o: ['announce', 'announcing', 'announced', 'announces'], a: 0 },
      { id: 'gp-187', num: 187, section: 'Phần 1', q: 'The dental clinic has added features to its Web site so that customers can make or change ------- online.', o: ['appointed', 'appointments', 'appointing', 'appointment'], a: 1 },
      { id: 'gp-188', num: 188, section: 'Phần 1', q: 'Darablatt Ltd. ------- its earnings figures at its board meeting next Tuesday.', o: ['being released', 'was releasing', 'will release', 'released'], a: 2 },
      { id: 'gp-189', num: 189, section: 'Phần 1', q: 'The creators of the product claim that if you spray it evenly on carpeting or curtains, any odor ------- within a few minutes.', o: ['to eliminate', 'to be eliminated', 'will eliminate', 'will be eliminated'], a: 3 },
      { id: 'gp-190', num: 190, section: 'Phần 1', q: "Thanks to Ms. Perry's tireless campaigning, education ------- as the central issue of the city council election.", o: ['emerging', 'will be emerged', 'is emerging', 'has been emerged'], a: 2 },
      { id: 'gp-191', num: 191, section: 'Phần 1', q: '------- the construction permit application took longer than the contractor had anticipated.', o: ['Prepare', 'Preparing', 'Preparation', 'Prepared'], a: 1 },
      { id: 'gp-192', num: 192, section: 'Phần 1', q: "Seasonal sporting equipment and other infrequently used items ------- in the apartment complex's basement.", o: ['can be stored', 'should store', 'are storing', 'stored'], a: 0 },
      { id: 'gp-193', num: 193, section: 'Phần 1', q: 'Just a few weeks after ------- responsibility for factory operations, Ms. Jennings began making changes to increase efficiency.', o: ['assumes', 'assuming', 'assumed', 'assume'], a: 1 },
      { id: 'gp-194', num: 194, section: 'Phần 1', q: 'Jeralt, Inc., employees appreciate that telecommuting is ------- and very easy to arrange via an online scheduling system.', o: ['permit', 'permitting', 'permission', 'permitted'], a: 3 },
      { id: 'gp-195', num: 195, section: 'Phần 1', q: 'One of the duties of the stock clerk is to ensure that all of the merchandise ------- in the store is placed on the right shelves.', o: ['are selling', 'will sell', 'being sold', 'have sold'], a: 2 }
    ]
  },
  {
    id: 'conj-prep-pron',
    code: 'Chủ điểm 3',
    title: 'Conjunction - Preposition - Pronoun',
    viTitle: 'Liên từ - Giới từ - Đại từ',
    description: 'Tổng hợp đầy đủ 3 bài luyện tập (Exercise 1, Exercise 2, Exercise 3) về liên từ kết hợp, liên từ phụ thuộc, giới từ và đại từ nhân xưng/sở hữu/phản thân.',
    color: 'from-[#0D9488] to-[#0284C7]',
    badgeBg: 'bg-teal-100 text-teal-800',
    hasExercises: true,
    questions: [
      // EXERCISE 1 (101 - 140)
      { id: 'cpp-e1-101', num: 101, section: 'Exercise 1', q: 'Author Ken Yabuki wrote a magazine article based on ------- recent visit to Iceland.', o: ['he', 'his', 'him', 'himself'], a: 1 },
      { id: 'cpp-e1-102', num: 102, section: 'Exercise 1', q: 'Tickets to ------- the variety show and the comedy show can now be purchased at special group rates.', o: ['what', 'both', 'and', 'with'], a: 1 },
      { id: 'cpp-e1-103', num: 103, section: 'Exercise 1', q: 'The ink cartridge is designed for the SZ2000 laser printer ------- should not be used with any other model.', o: ['while', 'and', 'or', 'also'], a: 1 },
      { id: 'cpp-e1-104', num: 104, section: 'Exercise 1', q: "Mr. Fullham's investments in small start-up companies have doubled ------- value in just over five years.", o: ['they', 'their', 'them', 'themselves'], a: 1 },
      { id: 'cpp-e1-105', num: 105, section: 'Exercise 1', q: 'We hope to send ------- tax documents to you by the end of the week.', o: ['you', 'your', 'yours', 'yourself'], a: 1 },
      { id: 'cpp-e1-106', num: 106, section: 'Exercise 1', q: '------- graduating from Laccord University, Jing Xiong worked for Osiris Financial Service.', o: ['During', 'After', 'Next', 'Above'], a: 1 },
      { id: 'cpp-e1-107', num: 107, section: 'Exercise 1', q: 'Payment of monthly parking vouchers can be made either by personal check ------- by automatic withdrawal from a bank account.', o: ['but', 'and', 'or', 'if'], a: 2 },
      { id: 'cpp-e1-108', num: 108, section: 'Exercise 1', q: "The Milltown Cinema's outdoor café will be closed ------- the winter months.", o: ['about', 'out of', 'next to', 'during'], a: 3 },
      { id: 'cpp-e1-109', num: 109, section: 'Exercise 1', q: 'Ms. Vialobos has reported that the new mobile telephones are the lightest ------- to be purchased by the department.', o: ['ever', 'before', 'quite', 'well'], a: 0 },
      { id: 'cpp-e1-110', num: 110, section: 'Exercise 1', q: 'Telephone-conferencing equipment is ------- available in every meeting room in the Judson Building.', o: ['once', 'now', 'right', 'far'], a: 1 },
      { id: 'cpp-e1-111', num: 111, section: 'Exercise 1', q: "The company's establishment of an on-site child care center is intended ------- encourage new parents to return to work.", o: ['which', 'that', 'for', 'to'], a: 3 },
      { id: 'cpp-e1-112', num: 112, section: 'Exercise 1', q: 'Tanner Publications is currently seeking a copy editor with previous experience ------- excellent communication skills.', o: ['such', 'but', 'and', 'unless'], a: 2 },
      { id: 'cpp-e1-113', num: 113, section: 'Exercise 1', q: 'The rear seats in the new Omaha Motors family car can be folded -------.', o: ['before', 'forward', 'nearly', 'only'], a: 1 },
      { id: 'cpp-e1-114', num: 114, section: 'Exercise 1', q: 'The Estes Museum explores the life and work of artist Mariella Estes and is located just ------- of Valparaiso, Chile.', o: ['outside', 'through', 'next', 'beyond'], a: 0 },
      { id: 'cpp-e1-115', num: 115, section: 'Exercise 1', q: 'Because of ------- extremely focused customer bases, small business owners can often respond quickly to new economic trends.', o: ['they', 'their', 'theirs', 'them'], a: 1 },
      { id: 'cpp-e1-116', num: 116, section: 'Exercise 1', q: 'Before leaving the Hakodate assembly facility, each unit is carefully checked ------- imperfections.', o: ['like', 'for', 'to', 'among'], a: 1 },
      { id: 'cpp-e1-117', num: 117, section: 'Exercise 1', q: 'Remove all items from your desk in preparation for the office reorganization, but do not attempt to move heavy furniture by -------.', o: ['yourself', 'yours', 'your', 'you'], a: 0 },
      { id: 'cpp-e1-118', num: 118, section: 'Exercise 1', q: 'The community swimming pool is not to be used at any time ------- a trained lifeguard is on duty.', o: ['in fact', 'unless', 'in case', 'otherwise'], a: 1 },
      { id: 'cpp-e1-119', num: 119, section: 'Exercise 1', q: 'The leadership conference will be held in Lanesville, which is about 50 miles from downtown Seattle and easily accessible ------- car or train.', o: ['in', 'by', 'on', 'at'], a: 1 },
      { id: 'cpp-e1-120', num: 120, section: 'Exercise 1', q: '------- the terms of the contract, Mulz Janitorial Service will clean all offices in the Lundquist Building daily.', o: ['As long as', 'Because', 'According to', 'In order that'], a: 2 },
      { id: 'cpp-e1-121', num: 121, section: 'Exercise 1', q: 'The cost of round-trip air transportation is included ------- the nine-day cruise package.', o: ['by', 'in', 'at', 'to'], a: 1 },
      { id: 'cpp-e1-122', num: 122, section: 'Exercise 1', q: 'Despite several setbacks, the restoration of the Pratt Theater will be completed ------- of schedule.', o: ['soon', 'front', 'early', 'ahead'], a: 3 },
      { id: 'cpp-e1-123', num: 123, section: 'Exercise 1', q: 'Mr. Hernández is not available at the time the work crew is scheduled to arrive, and ------- is Ms. Hakkonen.', o: ['so', 'also', 'neither', 'yet'], a: 2 },
      { id: 'cpp-e1-124', num: 124, section: 'Exercise 1', q: 'The advertising campaign for the new Cool Fizz soft drink will feature flavor ------- price.', o: ['rather than', 'in the event of', 'except for', 'as for'], a: 0 },
      { id: 'cpp-e1-125', num: 125, section: 'Exercise 1', q: 'Please note that products ordered from Herb Emporium Online will not be shipped ------- full payment is received.', o: ['within', 'until', 'during', 'inside'], a: 1 },
      { id: 'cpp-e1-126', num: 126, section: 'Exercise 1', q: "Any furniture purchased at Marty's Superstore throughout February will be delivered ------- five business days.", o: ['since', 'between', 'within', 'above'], a: 2 },
      { id: 'cpp-e1-127', num: 127, section: 'Exercise 1', q: 'Mr. Winthrop is a dynamic, determined, and articulate person who will succeed in sales ------- he has limited experience in this area of the business.', o: ['already', 'perhaps', 'as far as', 'even though'], a: 3 },
      { id: 'cpp-e1-128', num: 128, section: 'Exercise 1', q: '------- inexpensive, most batteries available today will last much longer than those produced a decade ago.', o: ['Nevertheless', 'However', 'Anyway', 'Yet'], a: 1 },
      { id: 'cpp-e1-129', num: 129, section: 'Exercise 1', q: 'Manager Tony Lopez is in charge of unloading the merchandise ------- the supply trucks arrive at the supermarket.', o: ['when', 'hardly', 'just', 'soon'], a: 0 },
      { id: 'cpp-e1-130', num: 130, section: 'Exercise 1', q: 'Jorge was hired as an assistant manager five months ago, and ------- is now in line for a promotion.', o: ['himself', 'him', 'his', 'he'], a: 3 },
      { id: 'cpp-e1-131', num: 131, section: 'Exercise 1', q: 'Mr. Takei attended one business conference in April and plans to attend two more conferences ------- in the year.', o: ['then', 'later', 'long', 'ever'], a: 1 },
      { id: 'cpp-e1-132', num: 132, section: 'Exercise 1', q: 'In order for you to receive the early registration rate, your application form must be postmarked ------- Friday, October 28.', o: ['in advance', 'beforehand', 'previously', 'no later than'], a: 3 },
      { id: 'cpp-e1-133', num: 133, section: 'Exercise 1', q: "Ms. Yao's final performance marks ------- only the end of an extraordinary career, but also her twentieth anniversary with the Rebelo Dance Company.", o: ['not', 'none', 'neither', 'nothing'], a: 0 },
      { id: 'cpp-e1-134', num: 134, section: 'Exercise 1', q: '------- the search committee offers Doctor Rao the position of Professor of Sociology will depend on a vote of its members.', o: ['Whether', 'After', 'Although', 'Until'], a: 0 },
      { id: 'cpp-e1-135', num: 135, section: 'Exercise 1', q: 'Patrons who arrive at the theater ------- the show has begun will not be seated until the intermission.', o: ['wherever', 'into', 'along', 'after'], a: 3 },
      { id: 'cpp-e1-136', num: 136, section: 'Exercise 1', q: "Choosing ------- two very qualified candidates was not easy, but the board has asked Mr. Diego to be the international school's next director.", o: ['between', 'within', 'about', 'along'], a: 0 },
      { id: 'cpp-e1-137', num: 137, section: 'Exercise 1', q: '------- interested in purchasing group tickets for a Clovett Theater production should contact Miriam Miller.', o: ['Whoever', 'Another', 'Anyone', 'Either'], a: 2 },
      { id: 'cpp-e1-138', num: 138, section: 'Exercise 1', q: 'In order to make room for new inventory, stores that ------- would not offer promotional discounts might advertise a limited-time sale.', o: ['solely', 'further', 'otherwise', 'fully'], a: 2 },
      { id: 'cpp-e1-139', num: 139, section: 'Exercise 1', q: 'The minimum term of your contract with us will be ------- a period of two years, with the option to renew.', o: ['for', 'of', 'past', 'when'], a: 0 },
      { id: 'cpp-e1-140', num: 140, section: 'Exercise 1', q: 'Insurance specialists at Datweiler & Associates receive three months of intensive training ------- they begin working with clients.', o: ['rather', 'whereas', 'before', 'nearly'], a: 2 },

      // EXERCISE 2 (101 - 139)
      { id: 'cpp-e2-101', num: 101, section: 'Exercise 2', q: 'Please make a note ------- your customer and receipt numbers in case you need to contact us about your order.', o: ['for', 'from', 'of', 'off'], a: 2 },
      { id: 'cpp-e2-102', num: 102, section: 'Exercise 2', q: "The Bernier Company's financial reports are typically published in ------- English and French.", o: ['neither', 'yet', 'so', 'both'], a: 3 },
      { id: 'cpp-e2-103', num: 103, section: 'Exercise 2', q: 'Dr. Vargas will soon retire, ending ------- distinguished 30-year career as a research scientist with Gillan Laboratories.', o: ['she', 'hers', 'her', 'herself'], a: 2 },
      { id: 'cpp-e2-104', num: 104, section: 'Exercise 2', q: 'The Sineville Bridge will be closed ------- the week of June 5.', o: ['during', 'between', 'depending on', 'out of'], a: 0 },
      { id: 'cpp-e2-105', num: 105, section: 'Exercise 2', q: 'Printer cartridges can be found in the supply cabinet ------- the file folders.', o: ['at', 'from', 'with', 'along'], a: 2 },
      { id: 'cpp-e2-106', num: 106, section: 'Exercise 2', q: 'Effective publicity helps a company keep a high profile by reminding the public of ------- most successful or innovative products.', o: ['they', 'them', 'its', 'it'], a: 2 },
      { id: 'cpp-e2-107', num: 107, section: 'Exercise 2', q: 'Most residents of Vilica rely ------- agriculture for their livelihood.', o: ['on', 'from', 'into', 'of'], a: 0 },
      { id: 'cpp-e2-108', num: 108, section: 'Exercise 2', q: 'Traveling by train to Tokyo takes approximately one hour less ------- traveling by car.', o: ['for', 'with', 'as', 'than'], a: 3 },
      { id: 'cpp-e2-109', num: 109, section: 'Exercise 2', q: 'The Hotel Nagar in Mumbai requests that you confirm your room reservation ------- May 4.', o: ['now that', 'greatly', 'very much', 'no later than'], a: 3 },
      { id: 'cpp-e2-110', num: 110, section: 'Exercise 2', q: 'Fewer than ten accounting firms in the country have received the Barstow Award ------- excellence in customer service.', o: ['to', 'for', 'at', 'with'], a: 1 },
      { id: 'cpp-e2-111', num: 111, section: 'Exercise 2', q: '------- there had not been slight delays in the bus service to the airport, Ms. Suzuki would have caught her scheduled flight to Brussels.', o: ['If', 'Whereas', 'Unless', 'Even'], a: 0 },
      { id: 'cpp-e2-112', num: 112, section: 'Exercise 2', q: "The sales representative from Correct Copies, Ltd., returned Mr. Yoshida's call while he was -------.", o: ['through', 'along', 'out', 'aside'], a: 2 },
      { id: 'cpp-e2-113', num: 113, section: 'Exercise 2', q: 'Customers who submit payments ------- March 10 will be charged a late fee.', o: ['after', 'behind', 'quite', 'almost'], a: 0 },
      { id: 'cpp-e2-114', num: 114, section: 'Exercise 2', q: 'The department-wide changes suggested ------- Ms. Juntasa received unanimous approval from company management.', o: ['in', 'of', 'by', 'as'], a: 2 },
      { id: 'cpp-e2-115', num: 115, section: 'Exercise 2', q: 'Job seekers are advised to avoid discussing confidential business knowledge acquired ------- working for former employers.', o: ['even', 'beside', 'while', 'throughout'], a: 2 },
      { id: 'cpp-e2-116', num: 116, section: 'Exercise 2', q: 'Alicia Torres will be taking over as vice president of operations ------- Brad DiMarco retires next month.', o: ['such as', 'soon', 'rather than', 'after'], a: 3 },
      { id: 'cpp-e2-117', num: 117, section: 'Exercise 2', q: '------- the new computers are arriving next week, no plans have been made to dispose of the old ones.', o: ['Despite', 'When', 'Although', 'Whereby'], a: 2 },
      { id: 'cpp-e2-118', num: 118, section: 'Exercise 2', q: 'After several unforeseen delays, the manuscript will be ready for publication -------.', o: ['else', 'already', 'often', 'soon'], a: 3 },
      { id: 'cpp-e2-119', num: 119, section: 'Exercise 2', q: 'The apartments on the lower floors cost less because they are more exposed ------- dust and the noise of traffic.', o: ['to', 'without', 'from', 'against'], a: 0 },
      { id: 'cpp-e2-120', num: 120, section: 'Exercise 2', q: 'Frequent changes in the market make it hard for stereo equipment producers to anticipate demand with much confidence ------- precision.', o: ['nor', 'than', 'or', 'but'], a: 2 },
      { id: 'cpp-e2-121', num: 121, section: 'Exercise 2', q: 'Speaking ------- behalf of the vice president, Alan Lee thanked the employees for their contributions to the fund-raising project.', o: ['at', 'on', 'by', 'for'], a: 1 },
      { id: 'cpp-e2-122', num: 122, section: 'Exercise 2', q: 'Province Bank customers are requested to update annually the passwords ------- use for online banking.', o: ['they', 'them', 'their', 'themselves'], a: 0 },
      { id: 'cpp-e2-123', num: 123, section: 'Exercise 2', q: 'A hotel shuttle will be available, but you are also welcome to arrange for your ------- transportation to the conference.', o: ['any', 'own', 'besides', 'directly'], a: 1 },
      { id: 'cpp-e2-124', num: 124, section: 'Exercise 2', q: '------- the proposal for the Southside Library garden was incomplete and had an unclear timetable, it was rejected.', o: ['Until', 'Because', 'While', 'Unless'], a: 1 },
      { id: 'cpp-e2-125', num: 125, section: 'Exercise 2', q: 'Please refer to the employee handbook for further instructions relating ------- requests for vacation and personal leave.', o: ['toward', 'about', 'with', 'to'], a: 3 },
      { id: 'cpp-e2-126', num: 126, section: 'Exercise 2', q: 'Customers who purchase concert tickets will be charged a service fee ------- they pay by cash or by credit card.', o: ['whether', 'either', 'even', 'despite'], a: 0 },
      { id: 'cpp-e2-127', num: 127, section: 'Exercise 2', q: 'Training for our new processors will take place ------- a three-day period in July.', o: ['among', 'over', 'beyond', 'behind'], a: 1 },
      { id: 'cpp-e2-128', num: 128, section: 'Exercise 2', q: '------- budget constraints, all full-time employees will receive a 3 percent salary increase.', o: ['Despite', 'When', 'Even if', 'Besides'], a: 0 },
      { id: 'cpp-e2-129', num: 129, section: 'Exercise 2', q: 'Most reports suggest that Hahm Plastic Corporation is currently deciding ------- to open new offices in Jeju City.', o: ['whether', 'since', 'whereas', 'if'], a: 0 },
      { id: 'cpp-e2-131', num: 131, section: 'Exercise 2', q: 'Commuters can help reduce pollution by occasionally leaving ------- cars at home and using public transportation.', o: ['them', 'their', 'theirs', 'they'], a: 1 },
      { id: 'cpp-e2-132', num: 132, section: 'Exercise 2', q: "This afternoon's flights to Barcelona, London, and Rome have all been delayed ------- inclement weather in the destination cities.", o: ['as for', 'due to', 'now that', 'only if'], a: 1 },
      { id: 'cpp-e2-133', num: 133, section: 'Exercise 2', q: '------- severe winter weather, affected bus routes may be either redirected or temporarily suspended until the roads are cleared.', o: ['According to', 'In the event of', 'Of the following', 'Out of support for'], a: 1 },
      { id: 'cpp-e2-134', num: 134, section: 'Exercise 2', q: 'Avoid placing the digital scale ------- a source of excessive heat, as this may damage sensitive electronic components.', o: ['between', 'through', 'despite', 'near'], a: 3 },
      { id: 'cpp-e2-135', num: 135, section: 'Exercise 2', q: '------- the advice of the board of directors, Mr. Longman did not vote to support the merger.', o: ['Amid', 'Against', 'Besides', 'Except'], a: 1 },
      { id: 'cpp-e2-136', num: 136, section: 'Exercise 2', q: '------- all the candidates applying for the job, Mr. Wang appears to be the most promising.', o: ['On', 'Between', 'Through', 'Of'], a: 3 },
      { id: 'cpp-e2-137', num: 137, section: 'Exercise 2', q: "Daily expenses that exceed Westrelin Corporation's expense guidelines are not eligible for reimbursement ------- authorization is obtained from a manager.", o: ['without', 'regardless', 'except', 'unless'], a: 3 },

      // EXERCISE 3 (101 - 200)
      { id: 'cpp-e3-101', num: 101, section: 'Exercise 3', q: 'To apply for the Web designer position, send us an e-mail ------- the appropriate job vacancy code in the subject line.', o: ['with', 'from', 'where', 'in'], a: 0 },
      { id: 'cpp-e3-102', num: 102, section: 'Exercise 3', q: 'Please make sure that you submit all of the requested documents to our personnel department ------- May 31.', o: ['toward', 'over', 'at', 'by'], a: 3 },
      { id: 'cpp-e3-103', num: 103, section: 'Exercise 3', q: "Aquatastic Water Park will be offering discounts on children's day passes ------- the month of June.", o: ['apart', 'down', 'between', 'during'], a: 3 },
      { id: 'cpp-e3-104', num: 104, section: 'Exercise 3', q: 'The registration form needs to be filled out ------- black or blue ink and signed at the bottom.', o: ['on', 'along', 'between', 'with'], a: 3 },
      { id: 'cpp-e3-105', num: 105, section: 'Exercise 3', q: '------- manufacturing costs have not significantly decreased, Matrox Chemicals has noted a sharp fall in its monthly expenditures.', o: ['Although', 'In addition', 'However', 'Only'], a: 0 },
      { id: 'cpp-e3-106', num: 106, section: 'Exercise 3', q: 'Please place the badge in the box by the door ------- the museum exit.', o: ['as regards', 'due to', 'next to', 'in between'], a: 2 },
      { id: 'cpp-e3-107', num: 107, section: 'Exercise 3', q: 'When workers arrive at the factory, they must put on their safety gear ------- report to the production line supervisor.', o: ['and', 'both', 'so', 'as'], a: 0 },
      { id: 'cpp-e3-108', num: 108, section: 'Exercise 3', q: 'In the event ------- inclement weather, the Stovington Charity Golf Tournament will be postponed until next weekend.', o: ['still', 'of', 'from', 'at'], a: 1 },
      { id: 'cpp-e3-109', num: 109, section: 'Exercise 3', q: 'Ms. Dennings was unable to finish her proposal ------- schedule due to an unexpected increase in her workload.', o: ['ahead of', 'in time', 'except for', 'aside from'], a: 0 },
      { id: 'cpp-e3-110', num: 110, section: 'Exercise 3', q: 'Due to the renovation of the reception area, staff must access the building through the east wing entrance ------- the main entrance.', o: ['as per', 'in case of', 'as opposed to', 'in response to'], a: 2 },
      { id: 'cpp-e3-111', num: 111, section: 'Exercise 3', q: 'At the weekly meeting, Ms. Jacobson described the advertising campaign that ------- created in an effort to target younger consumers.', o: ['hers', 'her', 'herself', 'she'], a: 3 },
      { id: 'cpp-e3-112', num: 112, section: 'Exercise 3', q: 'Mr. Mercer had to pull over so ------- overheated engine could cool off.', o: ['his', 'him', 'he', 'himself'], a: 0 },
      { id: 'cpp-e3-113', num: 113, section: 'Exercise 3', q: 'Do not turn off the printer ------- the final page of the report is still printing.', o: ['there', 'then', 'if', 'ahead'], a: 2 },
      { id: 'cpp-e3-114', num: 114, section: 'Exercise 3', q: "Because the sales director's presentation ran so long, attendees could not bring ------- other topics during the meeting.", o: ['up', 'over', 'off', 'around'], a: 0 },
      { id: 'cpp-e3-115', num: 115, section: 'Exercise 3', q: 'As the IT office was already closed, Ms. Goldstein had to make the repairs to the copy machine -------.', o: ['she', 'herself', 'hers', 'her'], a: 1 },
      { id: 'cpp-e3-116', num: 116, section: 'Exercise 3', q: "------- ten o'clock this morning, the polls were favoring senatorial candidate Natasha Horne to win by 6%.", o: ['Instead of', 'As of', 'Such as', 'According to'], a: 1 },
      { id: 'cpp-e3-117', num: 117, section: 'Exercise 3', q: 'Should the alarm fail to turn off when the authorization code is entered, contact ------- as soon as possible.', o: ['us', 'our', 'ours', 'we'], a: 0 },
      { id: 'cpp-e3-118', num: 118, section: 'Exercise 3', q: "------- the misspelling of the interviewee's name was discovered, the article had already gone to print.", o: ['Suddenly', 'By the time', 'Meanwhile', 'Now that'], a: 1 },
      { id: 'cpp-e3-119', num: 119, section: 'Exercise 3', q: 'Ms. Willis opened a small bakery with ------- own savings last year.', o: ['she', 'her', 'hers', 'herself'], a: 1 },
      { id: 'cpp-e3-120', num: 120, section: 'Exercise 3', q: '------- mail the contract to us or send a scanned copy by next Tuesday at the latest.', o: ['Neither', 'As', 'Either', 'Yet'], a: 2 },
      { id: 'cpp-e3-121', num: 121, section: 'Exercise 3', q: 'Northland Rail sells hot drinks and sandwiches ------- most of its trains.', o: ['into', 'down', 'on', 'out'], a: 2 },
      { id: 'cpp-e3-122', num: 122, section: 'Exercise 3', q: 'The coupon can be used for any merchandise at Crestview Housewares ------- custom-made items.', o: ['upon', 'except', 'next', 'by'], a: 1 },
      { id: 'cpp-e3-123', num: 123, section: 'Exercise 3', q: 'Updated contracts will be available in the shared folders on Tuesday, ------- a schedule for the software seminar.', o: ['along with', 'notwithstanding', 'by means of', 'other than'], a: 0 },
      { id: 'cpp-e3-124', num: 124, section: 'Exercise 3', q: '------- the confidential nature of the experiments being performed there, it is no surprise that Blackwell Labs has tight security.', o: ['Given', 'By means of', 'Moreover', 'In case'], a: 0 },
      { id: 'cpp-e3-125', num: 125, section: 'Exercise 3', q: '------- the food at Garden Bistro is delicious, its small portion sizes do not justify the high prices.', o: ['In spite of', 'While', 'In order that', 'Otherwise'], a: 1 },
      { id: 'cpp-e3-126', num: 126, section: 'Exercise 3', q: 'The survey showed that managers would choose to open stores earlier in the morning ------- close them later at night.', o: ['rather than', 'in spite of', 'regarding', 'whereas'], a: 0 },
      { id: 'cpp-e3-127', num: 127, section: 'Exercise 3', q: 'Before opening ------- doors to the public, Orange Sun Café held a soft opening for friends and family.', o: ['its', 'hers', 'theirs', 'his'], a: 0 },
      { id: 'cpp-e3-128', num: 128, section: 'Exercise 3', q: 'We will wait ------- the Board of Directors returns from New York before we schedule the event.', o: ['against', 'to', 'until', 'with'], a: 2 },
      { id: 'cpp-e3-129', num: 129, section: 'Exercise 3', q: 'Consumer spending is on the rise ------- the Internet makes it easy to do comparison shopping of products and prices.', o: ['due to', 'because', 'except', 'rather than'], a: 1 },
      { id: 'cpp-e3-130', num: 130, section: 'Exercise 3', q: "------- you are not attending the conference, the manager would still like you to assist your team with the preparations for your department's presentation.", o: ['Whether', 'Even if', 'Before', 'As soon as'], a: 1 },
      { id: 'cpp-e3-131', num: 131, section: 'Exercise 3', q: 'Hot liquids should be carried in special containers and disposed of in the drain ------- the store.', o: ['out', 'next', 'about', 'behind'], a: 3 },
      { id: 'cpp-e3-132', num: 132, section: 'Exercise 3', q: '------- most senior directors, Mr. Nguyen started his career in research.', o: ['Although', 'Until', 'Contrary', 'Unlike'], a: 3 },
      { id: 'cpp-e3-133', num: 133, section: 'Exercise 3', q: "The company's tenth anniversary will be held outside at Hutchinson Gardens ------- the weather becomes inclement.", o: ['than', 'despite', 'unless', 'because'], a: 2 },
      { id: 'cpp-e3-134', num: 134, section: 'Exercise 3', q: 'Light snacks and beverages will be provided to all participants ------- the seminar today.', o: ['as to', 'throughout', 'such as', 'among'], a: 1 },
      { id: 'cpp-e3-135', num: 135, section: 'Exercise 3', q: '------- the letter of request, North Ridge Suites is pleased to offer use of the main ballroom at a reduced rate to the Iduwe Society.', o: ['So as to', 'In response to', 'As an expression of', 'In an attempt to'], a: 1 },
      { id: 'cpp-e3-136', num: 136, section: 'Exercise 3', q: 'To receive a copy of ------- score report, please submit a request in writing by Friday, June 11.', o: ['yourself', 'yours', 'you', 'your'], a: 3 },
      { id: 'cpp-e3-137', num: 137, section: 'Exercise 3', q: '------- keep up with demand, Ailanthus Design Co. will be hiring an interior design professional at the beginning of next year.', o: ['Because of', 'In order to', 'As soon as', 'In line with'], a: 1 },
      { id: 'cpp-e3-138', num: 138, section: 'Exercise 3', q: '------- you receive the fabric samples, it will be too late to register for a booth at the Conway Textile Show.', o: ['In order that', 'Consequently', 'By the time', 'No later than'], a: 2 },
      { id: 'cpp-e3-139', num: 139, section: 'Exercise 3', q: '------- a ten-year absence, Elmore Woodward will return as CEO of Woodward, Inc., the company he founded.', o: ['After', 'Versus', 'Throughout', 'Along'], a: 0 },
      { id: 'cpp-e3-140', num: 140, section: 'Exercise 3', q: 'When Mr. Jeffries moves ------- the east office, there will be room for all of the accountants to work on the same floor.', o: ['during', 'without', 'into', 'of'], a: 2 },
      { id: 'cpp-e3-141', num: 141, section: 'Exercise 3', q: "Mr. Yi has expressed concern ------- Norus, Inc.'s use of single-serving coffee pods, citing both environmental and budgetary costs.", o: ['regarding', 'according to', 'except', 'throughout'], a: 0 },
      { id: 'cpp-e3-142', num: 142, section: 'Exercise 3', q: 'If the VIP seats in the front row are already occupied, some valued guests may have to sit -------.', o: ['otherwise', 'instead', 'elsewhere', 'even'], a: 2 },
      { id: 'cpp-e3-143', num: 143, section: 'Exercise 3', q: "Ms. Parkinson will not be able to attend the managers' meeting on Thursday ------- a medical appointment.", o: ['if', 'because', 'due to', 'since'], a: 2 },
      { id: 'cpp-e3-144', num: 144, section: 'Exercise 3', q: '------- the electricians are coming this morning to fix a switch in the lobby, the receptionist is working in the conference room.', o: ['Including', 'Since', 'However', 'As if'], a: 1 },
      { id: 'cpp-e3-145', num: 145, section: 'Exercise 3', q: 'All Elk Club members are entitled to bring one guest ------- month to the fitness center.', o: ['with', 'except', 'per', 'as'], a: 2 },
      { id: 'cpp-e3-146', num: 146, section: 'Exercise 3', q: "There is some debate as to ------- we should revise the budget now or wait for Ms. Cox's report.", o: ['even', 'despite', 'since', 'whether'], a: 3 },
      { id: 'cpp-e3-147', num: 147, section: 'Exercise 3', q: 'In order to be well-prepared for ------- interview, Ms. Adams did some research on the firm.', o: ['hers', 'her', 'herself', 'she'], a: 1 },
      { id: 'cpp-e3-148', num: 148, section: 'Exercise 3', q: 'Apartment construction has continued to increase throughout Kastar City ------- the efforts of urban planners to create more public park space.', o: ['as soon as', 'in case', 'even still', 'despite'], a: 3 },
      { id: 'cpp-e3-149', num: 149, section: 'Exercise 3', q: 'Please remember to check under your seat ------- in the overhead compartment for any belongings you may have forgotten.', o: ['and', 'but', 'because', 'so'], a: 0 },
      { id: 'cpp-e3-150', num: 150, section: 'Exercise 3', q: 'The orientation for new employees will be held Sunday, April 26 in the office ------- from the break room.', o: ['inside', 'above', 'beside', 'across'], a: 3 },
      { id: 'cpp-e3-151', num: 151, section: 'Exercise 3', q: 'The performance summary reports a sales performance that is ------- the most optimistic predictions.', o: ['accustomed to', 'in line with', 'in order to', 'on account of'], a: 1 },
      { id: 'cpp-e3-152', num: 152, section: 'Exercise 3', q: "Local businesses can benefit ------- the city's investment in the tourism industry.", o: ['on', 'from', 'by', 'at'], a: 1 },
      { id: 'cpp-e3-153', num: 153, section: 'Exercise 3', q: "The magazine's popularity is declining even though ------- writers are talented.", o: ['we', 'ours', 'our', 'ourselves'], a: 2 },
      { id: 'cpp-e3-154', num: 154, section: 'Exercise 3', q: 'The presenter indicated that he would need both a projector ------- a video screen for his talk.', o: ['or', 'yet', 'for', 'and'], a: 3 },
      { id: 'cpp-e3-155', num: 155, section: 'Exercise 3', q: "Packages that are not addressed with a specific employee's name will be taken ------- the mail room.", o: ['of', 'as', 'on', 'to'], a: 3 },
      { id: 'cpp-e3-156', num: 156, section: 'Exercise 3', q: 'The event coordinator made a few announcements ------- the break between the two sessions.', o: ['because', 'during', 'while', 'than'], a: 1 },
      { id: 'cpp-e3-157', num: 157, section: 'Exercise 3', q: '------- the snow had been cleared from the roadways, they were still very icy on the surface.', o: ['Before', 'So that', 'Although', 'In case'], a: 2 },
      { id: 'cpp-e3-158', num: 158, section: 'Exercise 3', q: 'Sorgan latex paint should be used only ------- a coat of Sorgan-brand primer has been applied to the bare surface.', o: ['as much as', 'after', 'over', 'in case'], a: 1 },
      { id: 'cpp-e3-159', num: 159, section: 'Exercise 3', q: 'Sales representatives at Bigor Communications earn a flat commission ------- $100 for each cable package sold.', o: ['about', 'of', 'over', 'toward'], a: 1 },
      { id: 'cpp-e3-160', num: 160, section: 'Exercise 3', q: 'The laboratory may have been contaminated with a hazardous chemical substance and has ------- been sterilized.', o: ['since', 'so', 'yet', 'enough'], a: 0 },
      { id: 'cpp-e3-161', num: 161, section: 'Exercise 3', q: '------- more graduates would apply for its specialist positions, Colep Farms agreed to host field trips for university agricultural classes.', o: ['If', 'Even', 'So that', 'As soon as'], a: 2 },
      { id: 'cpp-e3-162', num: 162, section: 'Exercise 3', q: 'All entries must be signed and submitted on or ------- February 11 to be considered.', o: ['within', 'until', 'before', 'from'], a: 2 },
      { id: 'cpp-e3-163', num: 163, section: 'Exercise 3', q: '------- the initial prototype and the final model of the keyboard featured customizable media keys.', o: ['None', 'Either', 'Both', 'That'], a: 2 },
      { id: 'cpp-e3-164', num: 164, section: 'Exercise 3', q: 'Our associates searched the file cabinet for nearly an hour and finally found the missing receipts ------- some travel documents.', o: ['at', 'onto', 'during', 'among'], a: 3 },
      { id: 'cpp-e3-165', num: 165, section: 'Exercise 3', q: 'Roonelot Manufacturing installed solar panels on its rooftops ------- it could generate some of its own energy on site.', o: ['such as', 'regardless of', 'no matter what', 'so that'], a: 3 },
      { id: 'cpp-e3-166', num: 166, section: 'Exercise 3', q: 'More than half of older adults still have a landline phone in their home, ------- younger consumers depend solely on mobile technology.', o: ['whereas', 'instead of', 'before', 'so as to'], a: 0 },
      { id: 'cpp-e3-167', num: 167, section: 'Exercise 3', q: 'Tourism in Palm Valley has declined steadily ------- the past few years due to the rising cost of flights.', o: ['over', 'of', 'beneath', 'then'], a: 0 },
      { id: 'cpp-e3-168', num: 168, section: 'Exercise 3', q: 'Most of the patient files are stored ------- secure cabinets on the fourth floor, which has a high level of security.', o: ['as', 'to', 'in', 'down'], a: 2 },
      { id: 'cpp-e3-169', num: 169, section: 'Exercise 3', q: '------- the expansion to the Phoenix Building be approved, construction will begin at the beginning of March.', o: ['Should', 'Since', 'Did', 'While'], a: 0 },
      { id: 'cpp-e3-170', num: 170, section: 'Exercise 3', q: "The ticket allows you to visit all sections of the museum's permanent gallery ------- not its special exhibits.", o: ['or', 'but', 'so', 'as'], a: 1 },
      { id: 'cpp-e3-171', num: 171, section: 'Exercise 3', q: "The office manager held a last-minute meeting ------- the sudden resignation of the company's president.", o: ['concerning', 'whereas', 'until', 'within'], a: 0 },
      { id: 'cpp-e3-172', num: 172, section: 'Exercise 3', q: '------- its positive effect on the environment, the recycling program will generate extra income for the city.', o: ['Besides', 'Among', 'Instead', 'Toward'], a: 0 },
      { id: 'cpp-e3-173', num: 173, section: 'Exercise 3', q: 'Applicants must be at least eighteen years old ------- participate in the amateur photography contest.', o: ['even though', 'in order to', 'on behalf of', 'so that'], a: 1 },
      { id: 'cpp-e3-174', num: 174, section: 'Exercise 3', q: 'Ms. Kingston decided to reserve transportation to the meeting venue ------- the clients.', o: ['but', 'off', 'for', 'down'], a: 2 },
      { id: 'cpp-e3-175', num: 175, section: 'Exercise 3', q: 'The employees were able to choose among a list of industrial machinery ------- the headquarters.', o: ['from', 'after', 'into', 'up'], a: 0 },
      { id: 'cpp-e3-176', num: 176, section: 'Exercise 3', q: 'Dalamet Publishing asks interviewees to send in salary requirements ------- their availability.', o: ['also', 'as well', 'along with', 'furthermore'], a: 2 },
      { id: 'cpp-e3-177', num: 177, section: 'Exercise 3', q: 'Agricultural drones can survey vast areas of farmland ------- a limited time frame.', o: ['within', 'toward', 'about', 'onto'], a: 0 },
      { id: 'cpp-e3-178', num: 178, section: 'Exercise 3', q: 'The first day of the Pinesville community festival is ------- the antiques flea market is held each year.', o: ['any', 'to', 'since', 'when'], a: 3 },
      { id: 'cpp-e3-179', num: 179, section: 'Exercise 3', q: 'Make sure to keep the loading area clear ------- forklift drivers can maneuver without difficulty.', o: ['whether', 'in view of', 'due to', 'so that'], a: 3 },
      { id: 'cpp-e3-180', num: 180, section: 'Exercise 3', q: 'Guests at the international conference can request an interpreter if ------- do not understand spoken English.', o: ['them', 'they', 'theirs', 'their'], a: 1 },
      { id: 'cpp-e3-181', num: 181, section: 'Exercise 3', q: '------- Ms. Lester nor her partner could find the updated contact details for the client.', o: ['Both', 'Not', 'Neither', 'Only'], a: 2 },
      { id: 'cpp-e3-182', num: 182, section: 'Exercise 3', q: "Unfortunately, just ten percent of the charity's fundraising goal has been collected -------.", o: ['in brief', 'so far', 'even so', 'at last'], a: 1 },
      { id: 'cpp-e3-183', num: 183, section: 'Exercise 3', q: 'The fastest way to the Holt Shopping Center is to take Bus 409 from the stop ------- the pharmacy.', o: ['since', 'through', 'opposite', 'against'], a: 2 },
      { id: 'cpp-e3-184', num: 184, section: 'Exercise 3', q: 'There was some discussion ------- the shareholders as to whether the CEO was competently operating the business.', o: ['inside', 'at', 'onto', 'among'], a: 3 },
      { id: 'cpp-e3-185', num: 185, section: 'Exercise 3', q: 'During the interview, the job candidate described how he overcame a number of challenges ------- his career.', o: ['aboard', 'throughout', 'between', 'than'], a: 1 },
      { id: 'cpp-e3-186', num: 186, section: 'Exercise 3', q: 'Before entering the production area, it is our responsibility to caution ------- that industrial machinery may be in use.', o: ['you', 'yours', 'your', 'yourself'], a: 0 },
      { id: 'cpp-e3-187', num: 187, section: 'Exercise 3', q: 'Employees attending the Annual Engineering Trade Expo are welcome to travel to the event site ------- they choose.', o: ['however', 'afterward', 'where', 'once'], a: 0 },
      { id: 'cpp-e3-188', num: 188, section: 'Exercise 3', q: 'Mr. Asano was not offered the financial consultant position ------- his extensive experience in the field and broad professional network.', o: ['in spite of', 'not to mention', 'as much as', 'on behalf of'], a: 0 },
      { id: 'cpp-e3-189', num: 189, section: 'Exercise 3', q: 'Most of the product photographs were taken by either the manufacturer ------- a freelance photographer.', o: ['nor', 'as', 'and', 'or'], a: 3 },
      { id: 'cpp-e3-190', num: 190, section: 'Exercise 3', q: 'Girmus Airlines suspended several flights yesterday ------- issues with its aircraft.', o: ['due to', 'except for', 'whereas', 'although'], a: 0 },
      { id: 'cpp-e3-191', num: 191, section: 'Exercise 3', q: 'The film Greenmeadow Memories has received warm praise ------- audiences and critics alike.', o: ['from', 'away', 'during', 'into'], a: 0 },
      { id: 'cpp-e3-192', num: 192, section: 'Exercise 3', q: 'In one of the prize-winning posters currently on exhibition, a bicycle is shown leaning ------- a large oak tree.', o: ['until', 'between', 'contrary', 'against'], a: 3 },
      { id: 'cpp-e3-193', num: 193, section: 'Exercise 3', q: 'The Product Support Department is on hand to assist customers ------- questions arise concerning warranty conditions.', o: ['whenever', 'rather than', 'such as', 'so that'], a: 0 },
      { id: 'cpp-e3-194', num: 194, section: 'Exercise 3', q: 'The city expects that the language classes will help newly-arrived international residents ------- their neighbors.', o: ['apply for', 'reach out', 'interact with', 'belong to'], a: 2 },
      { id: 'cpp-e3-195', num: 195, section: 'Exercise 3', q: 'The new beverage from the Elmhurst Corporation can be described ------- a nutritional energy drink.', o: ['for', 'by', 'as', 'to'], a: 2 },
      { id: 'cpp-e3-196', num: 196, section: 'Exercise 3', q: "The originality of Ms. Lanham's entry could not be denied, ------- she did not make it to the final round of the art competition.", o: ['for', 'by', 'as', 'to'], a: 0 },
      { id: 'cpp-e3-197', num: 197, section: 'Exercise 3', q: 'Staff members at this company are expected to give as much notice as possible whenever ------- need time off work for a vacation.', o: ['ourselves', 'we', 'our', 'ours'], a: 1 },
      { id: 'cpp-e3-198', num: 198, section: 'Exercise 3', q: 'The emphasis placed ------- teamwork helps Espinoza International’s employees feel supported.', o: ['on', 'to', 'of', 'among'], a: 0 },
      { id: 'cpp-e3-199', num: 199, section: 'Exercise 3', q: 'Surprisingly, Mr. Saraf can ------- arrive faster by train because traveling by air requires a long security procedure.', o: ['whether', 'both', 'still', 'despite'], a: 2 },
      { id: 'cpp-e3-200', num: 200, section: 'Exercise 3', q: 'Most tenants agree that the landlord made the right decision ------- the addition of motion-sensor lights near the side entrances.', o: ['since', 'regarding', 'into', 'underneath'], a: 1 }
    ]
  },
  {
    id: 'relative-clause',
    code: 'Chủ điểm 4',
    title: 'Relative Clause',
    viTitle: 'Mệnh đề quan hệ',
    description: 'Chinh phục toàn bộ đại từ quan hệ (who, whom, whose, which, that), trạng từ quan hệ (where, when, why), đại từ quan hệ ghép (whoever, whichever, whatever) và rút gọn mệnh đề quan hệ.',
    color: 'from-[#2563EB] to-[#4F46E5]',
    badgeBg: 'bg-blue-100 text-blue-800',
    questions: [
      { id: 'rc-101', num: 101, section: 'Phần 1', q: 'Travelers ------- the local airport in Hopkins complain that there is an urgent need for more parking.', o: ['use', 'using', 'used', 'will use'], a: 1 },
      { id: 'rc-102', num: 102, section: 'Phần 1', q: 'There is now increased competition among motor-vehicle manufacturers ------- has resulted in better cars at lower prices.', o: ['those', 'what', 'that', 'where'], a: 2 },
      { id: 'rc-103', num: 103, section: 'Phần 1', q: 'Danika Incorporated has promised substantial bonuses to employees who ------- in a minimum of 100 new customers this year.', o: ['bring', 'brings', 'bringing', 'to bring'], a: 0 },
      { id: 'rc-104', num: 104, section: 'Phần 1', q: 'Management may offer permanent positions to some of the employees ------- as temporary staff on the last project.', o: ['hire', 'hires', 'hired', 'hiring'], a: 2 },
      { id: 'rc-105', num: 105, section: 'Phần 1', q: 'Kevin Jennings and Vili Dilisau, who ------- for Gener-X Inc., will not join the seminar until after the lunch break.', o: ['work', 'works', 'working', 'to work'], a: 0 },
      { id: 'rc-106', num: 106, section: 'Phần 1', q: 'Customers will receive points for every purchase they make, ------- they can use to buy other products sold in the store.', o: ['what', 'which', 'these', 'who'], a: 1 },
      { id: 'rc-107', num: 107, section: 'Phần 1', q: 'Orders ------- the weight limit are subject to additional shipping fees.', o: ['exceed', 'exceeded', 'exceeding', 'excessive'], a: 2 },
      { id: 'rc-108', num: 108, section: 'Phần 1', q: 'The contestant ------- name is selected at random will receive a lifetime supply of nutritious beverages.', o: ['who', 'which', 'whose', 'that'], a: 2 },
      { id: 'rc-109', num: 109, section: 'Phần 1', q: "Saturday's clearance sale will reduce old stock and make room for next season's products, ------- will arrive very soon.", o: ['when', 'what', 'where', 'which'], a: 3 },
      { id: 'rc-110', num: 110, section: 'Phần 1', q: 'Friends and relatives of those ------- work at one of our hotels are eligible for a discounted stay anywhere in the country.', o: ['what', 'whose', 'who', 'which'], a: 2 },
      { id: 'rc-111', num: 111, section: 'Phần 1', q: 'The menu at Minara Café changes weekly ------- on the availability of seasonal ingredients.', o: ['depend', 'depends', 'depended', 'depending'], a: 3 },
      { id: 'rc-112', num: 112, section: 'Phần 1', q: 'New employees ------- wish to receive benefits should complete the necessary forms before the 10:00 A.M. orientation session.', o: ['whose', 'whom', 'who', 'which'], a: 2 },
      { id: 'rc-113', num: 113, section: 'Phần 1', q: 'Ms. Reston and Mr. Parnthong were two of the senior partners ------- visited the clients last week.', o: ['who', 'when', 'what', 'whose'], a: 0 },
      { id: 'rc-114', num: 114, section: 'Phần 1', q: 'Jenkins Business Review has asked thousands of people in a wide range of professions to describe ------- their jobs entail.', o: ['what', 'how', 'when', 'which'], a: 0 },
      { id: 'rc-115', num: 115, section: 'Phần 1', q: 'A fine of $200 will be imposed upon any drivers ------- park illegally downtown during the holiday parade.', o: ['which', 'whose', 'whom', 'who'], a: 3 },
      { id: 'rc-116', num: 116, section: 'Phần 1', q: "Employees ------- in joining the company's sports teams should contact Meredith Lo by May 1.", o: ['interesting', 'interests', 'interest', 'interested'], a: 3 },
      { id: 'rc-117', num: 117, section: 'Phần 1', q: '------- has time at the end of the day should make sure that all of the file cabinets are locked.', o: ['Whom', 'Who', 'Whoever', 'Whose'], a: 2 },
      { id: 'rc-118', num: 118, section: 'Phần 1', q: "The head of the IT department called a meeting ------- the company's new electronic security guidelines.", o: ['introducing', 'introduce', 'introduced', 'introduces'], a: 0 },
      { id: 'rc-119', num: 119, section: 'Phần 1', q: "Most of the people ------- attended yesterday's workshop have already submitted their feedback.", o: ['who', 'those', 'whose', 'some'], a: 0 },
      { id: 'rc-120', num: 120, section: 'Phần 1', q: 'Hemlin Corporation is looking for a sales representative ------- primary role will be expanding business in the northwest region.', o: ['that', 'whose', 'who', 'which'], a: 1 },
      { id: 'rc-121', num: 121, section: 'Phần 1', q: 'Managers formerly ------- the software engineering groups for the development project will now be in charge of much larger teams.', o: ['supervise', 'supervised', 'supervising', 'supervisor'], a: 2 },
      { id: 'rc-122', num: 122, section: 'Phần 1', q: 'A thunderstorm ------- by gusty winds is expected to arrive in the northeast region by late afternoon.', o: ['will accompany', 'accompanying', 'to accompany', 'accompanied'], a: 3 },
      { id: 'rc-123', num: 123, section: 'Phần 1', q: 'The second training session is for employees ------- responsibilities include processing payroll forms.', o: ['whose', 'which', 'what', 'who'], a: 0 },
      { id: 'rc-124', num: 124, section: 'Phần 1', q: 'Dr. Johnson is offering a three-hour workshop during ------- she will share some perspectives on effective time management.', o: ['whose', 'while', 'whatever', 'which'], a: 3 },
      { id: 'rc-125', num: 125, section: 'Phần 1', q: 'Zypo Properties has just signed a lease agreement with the law firm ------- offices are on the third floor.', o: ['how', 'what', 'whose', 'wherever'], a: 2 },
      { id: 'rc-126', num: 126, section: 'Phần 1', q: '------- pleased the clients most was the effective customer service Moradon Bank provided.', o: ['Who', 'That', 'What', 'This'], a: 2 },
      { id: 'rc-127', num: 127, section: 'Phần 1', q: 'The Yunof brand of teas, ------- entered the market in Norway only three years ago, is already among the top five best-selling brands.', o: ['when', 'who', 'where', 'which'], a: 3 },
      { id: 'rc-128', num: 128, section: 'Phần 1', q: 'The names of the department heads to ------- the monthly reports should be sent are located on the last page of the manual.', o: ['whoever', 'whom', 'what', 'where'], a: 1 },
      { id: 'rc-129', num: 129, section: 'Phần 1', q: 'The manufacturer guarantees that its cosmetic products are good for three years or until the expiration date on the package, ------- is sooner.', o: ['what', 'when', 'that', 'whichever'], a: 3 },
      { id: 'rc-130', num: 130, section: 'Phần 1', q: "Kirsten Gerhart, who ------- the company's branch office in Washington, had a lunch meeting with the CEO yesterday.", o: ['run', 'runs', 'running', 'were running'], a: 1 },
      { id: 'rc-131', num: 131, section: 'Phần 1', q: 'Mr. Astle, who runs groceries in several areas, ------- a member of the London Society Club for over 30 years.', o: ['is', 'was being', 'has been', 'is being'], a: 2 },
      { id: 'rc-132', num: 132, section: 'Phần 1', q: 'Two of the instructors who normally ------- the training course have asked not to participate this year.', o: ['holds', 'holding', 'hold', 'to hold'], a: 2 },
      { id: 'rc-133', num: 133, section: 'Phần 1', q: 'Issues ------- billing and repayment account for over half the total number of complaints that the customer service team receives.', o: ['regarding', 'regard', 'regardless', 'regarded'], a: 0 },
      { id: 'rc-134', num: 134, section: 'Phần 1', q: "The chairperson's main job is to make sure that the topics ------- in the meeting agenda are all discussed adequately.", o: ['list', 'listing', 'listed', 'lists'], a: 2 },
      { id: 'rc-135', num: 135, section: 'Phần 1', q: 'The two accounting firms are equally well-respected, so we can be confident that our finances will be in good hands ------- we choose.', o: ['that', 'which', 'whichever', 'whose'], a: 2 },
      { id: 'rc-136', num: 136, section: 'Phần 1', q: "Of all the truck models available today, it can be difficult to figure out ------- would best suit your company's needs.", o: ['when', 'why', 'which', 'where'], a: 2 },
      { id: 'rc-137', num: 137, section: 'Phần 1', q: 'The construction team ------- 60 hours a week for the past two months in order to finish the project on time.', o: ['is working', 'will have worked', 'has been working', 'works'], a: 2 },
      { id: 'rc-138', num: 138, section: 'Phần 1', q: 'Passengers ------- cannot find their belongings at the baggage claim area should visit the Lost Property desk.', o: ['who', 'what', 'whose', 'which'], a: 0 },
      { id: 'rc-139', num: 139, section: 'Phần 1', q: 'The Bolden School now offers courses for those ------- in learning a variety of pottery production methods.', o: ['interesting', 'interest', 'interested', 'interestingly'], a: 2 },
      { id: 'rc-140', num: 140, section: 'Phần 1', q: 'Ella Portofino, ------- is known for her motivational speeches, will be the guest speaker at ORIL Leadership Conference in June.', o: ['each', 'which', 'who', 'this'], a: 2 },
      { id: 'rc-141', num: 141, section: 'Phần 1', q: 'The HR department is issuing employees new identification cards, ------- they must wear at all times in the office.', o: ['who', 'which', 'what', 'that'], a: 1 },
      { id: 'rc-142', num: 142, section: 'Phần 1', q: 'Sports commentators have been guessing ------- of the weaker teams in the league will still be eligible to participate.', o: ['what', 'which', 'that', 'whose'], a: 1 },
      { id: 'rc-143', num: 143, section: 'Phần 1', q: "An extra customer service training session will be held before work tomorrow morning for ------- who were absent from Friday's seminar.", o: ['them', 'those', 'these', 'this'], a: 1 },
      { id: 'rc-144', num: 144, section: 'Phần 1', q: 'The speaker will be available to answer questions after the presentation for ------- who are able to stay.', o: ['their', 'those', 'them', 'which'], a: 1 },
      { id: 'rc-145', num: 145, section: 'Phần 1', q: 'A special recognition award was presented to Dane Evans, ------- him for his many years of service on the police force.', o: ['honorable', 'honored', 'honors', 'honoring'], a: 3 },
      { id: 'rc-146', num: 146, section: 'Phần 1', q: 'With the financial crisis over and banks eager to provide loans, it has never been easy for the average person ------- own a home.', o: ['which', 'this', 'some', 'who'], a: 3 },
      { id: 'rc-147', num: 147, section: 'Phần 1', q: "Tyson Products manufactures thousands of children's toys, many of ------- are top sellers in their markets.", o: ['that', 'whom', 'what', 'which'], a: 3 },
      { id: 'rc-148', num: 148, section: 'Phần 1', q: "The CEO still hasn't explained the reason ------- he rejected the proposal to purchase additional production facilities.", o: ['when', 'for', 'why', 'throughout'], a: 2 },
      { id: 'rc-149', num: 149, section: 'Phần 1', q: "Prizes, ------- free sports attire and equipment, will be distributed at Henderson Athletics' massive annual sale.", o: ['includes', 'included', 'including', 'inclusion'], a: 2 },
      { id: 'rc-150', num: 150, section: 'Phần 1', q: 'The library at the Kane-Clark Institute contains numerous items ------- the history of the renowned philanthropic organization.', o: ['document', 'documents', 'documentary', 'documenting'], a: 3 },
      { id: 'rc-151', num: 151, section: 'Phần 1', q: "Concordia Bank may fill the vice-president's position with an executive ------- works for one of its competitors.", o: ['whose', 'whoever', 'whom', 'who'], a: 3 },
      { id: 'rc-152', num: 152, section: 'Phần 1', q: 'Applicants ------- a form for a new license should make certain that it is completely filled out.', o: ['submits', 'submitted', 'submit', 'submitting'], a: 3 },
      { id: 'rc-153', num: 153, section: 'Phần 1', q: 'Our main competitor in the American market is Yachvili Espresso, a large coffee producer ------- is based in Georgetown, Guyana.', o: ['who', 'whose', 'whom', 'which'], a: 3 },
      { id: 'rc-154', num: 154, section: 'Phần 1', q: 'You may return for full credit any merchandise with ------- you are not satisfied.', o: ['who', 'what', 'which', 'whose'], a: 2 },
      { id: 'rc-155', num: 155, section: 'Phần 1', q: 'Mr. Chang asked the other board members to think about ------- they would like to nominate as the next chairperson.', o: ['whom', 'which', 'that', 'whose'], a: 0 },
      { id: 'rc-156', num: 156, section: 'Phần 1', q: 'Adequate storage space is very important to companies ------- large quantities of materials.', o: ['produced', 'produces', 'produce', 'producing'], a: 3 },
      { id: 'rc-157', num: 157, section: 'Phần 1', q: 'According to his supervisor, Mr. Zeland is ------- to be transferred overseas next month.', o: ['go', 'goes', 'going', 'gone'], a: 2 },
      { id: 'rc-158', num: 158, section: 'Phần 1', q: 'Supervisors ------- have questions about the new expense report process should contact the budget office for assistance.', o: ['what', 'whose', 'which', 'who'], a: 3 },
      { id: 'rc-159', num: 159, section: 'Phần 1', q: 'The Domino line of ergonomic chairs, ------- exclusively by ACN Office Furniture, is of unsurpassed quality.', o: ['manufacture', 'manufactured', 'are manufactured', 'to be manufacturing'], a: 1 },
      { id: 'rc-160', num: 160, section: 'Phần 1', q: "Journalists ------- are registered for next Monday's press conference will receive an admission pass upon registration.", o: ['whichever', 'whoever', 'who', 'whose'], a: 2 },
      { id: 'rc-161', num: 161, section: 'Phần 1', q: 'At an early press conference this morning, the president delivered a short speech ------- the state of the economy.', o: ['concern', 'concerning', 'concerns', 'concerned'], a: 1 },
      { id: 'rc-162', num: 162, section: 'Phần 1', q: '------- responding to the restaurant survey will receive a $10 gift certificate to the Rangely Café.', o: ['Whoever', 'Whose', 'Someone', 'Everyone'], a: 3 },
      { id: 'rc-163', num: 163, section: 'Phần 1', q: 'Located near the east coast, Mobeki is the small rural village in ------- President Kiwato was brought up.', o: ['that', 'where', 'what', 'which'], a: 3 },
      { id: 'rc-164', num: 164, section: 'Phần 1', q: 'Library patrons who lose borrowed materials ------- accountable for paying the cost of replacing them.', o: ['were holding', 'has held', 'are held', 'will be holding'], a: 2 },
      { id: 'rc-165', num: 165, section: 'Phần 1', q: 'All personnel at the factory, ------- those under contract with an outside firm, get paid time off on national holidays.', o: ['excludes', 'exclusive', 'excluding', 'exclusively'], a: 2 },
      { id: 'rc-166', num: 166, section: 'Phần 1', q: "The expert ------- spoke at last month's seminar on environmental awareness has been nominated for a Flagler Prize.", o: ['whoever', 'when', 'wherever', 'who'], a: 3 },
      { id: 'rc-167', num: 167, section: 'Phần 1', q: 'The opening remarks by Judge Yamamoto, ------- were devoted to international trade law, were the highlight of the conference.', o: ['who', 'which', 'what', 'whose'], a: 1 },
      { id: 'rc-168', num: 168, section: 'Phần 1', q: 'Staff attending the picnic can bring ------- food they would like to share with the group besides burgers, which will be provided.', o: ['whenever', 'whomever', 'whatever', 'wherever'], a: 2 },
      { id: 'rc-169', num: 169, section: 'Phần 1', q: 'Be aware that candidates ------- applications are incomplete will not be considered for an interview.', o: ['who', 'whose', 'their', 'they'], a: 1 },
      { id: 'rc-170', num: 170, section: 'Phần 1', q: 'There is coffee in the break room for anyone who ------- a cup before the meeting.', o: ['want', 'wants', 'wanting', 'to want'], a: 1 },
      { id: 'rc-171', num: 171, section: 'Phần 1', q: "------- this afternoon's business seminar ends, Mr. Kane will have his staff clean the conference hall.", o: ['Who', 'When', 'Why', 'Which'], a: 1 },
      { id: 'rc-172', num: 172, section: 'Phần 1', q: '------- volunteers to clean the staff break room during the lunch break will be allowed to go home one hour earlier than usual.', o: ['Whatever', 'Another', 'Whoever', 'Someone'], a: 2 },
      { id: 'rc-173', num: 173, section: 'Phần 1', q: 'With regret, those who ------- Nairn Manufacturing within the past month will not be eligible for the Employee of the Quarter Award.', o: ['are joined', 'will be joining', 'have joined', 'would join'], a: 2 },
      { id: 'rc-174', num: 174, section: 'Phần 1', q: 'One of the technicians proved that ------- the project would be the best decision for the company in the long run.', o: ['abandons', 'abandon', 'abandoning', 'abandoned'], a: 2 },
      { id: 'rc-175', num: 175, section: 'Phần 1', q: 'Entegech is investing 300 million dollars to build a wind turbine plant on the south side docks in Manchester, ------- it is headquartered.', o: ['why', 'what', 'that', 'where'], a: 3 },
      { id: 'rc-176', num: 176, section: 'Phần 1', q: 'Employees ------- wish to schedule vacation time must contact Human Resources at least two weeks before the proposed time off.', o: ['who', 'these', 'those', 'which'], a: 0 },
      { id: 'rc-177', num: 177, section: 'Phần 1', q: 'The marketing director, Ms. Park, launched a new social media campaign ------- nearly tripled online engagement.', o: ['where', 'what', 'that', 'who'], a: 2 },
      { id: 'rc-178', num: 178, section: 'Phần 1', q: 'The cafeteria, ------- provides inexpensive lunch and dinner options for employees, is located on the second floor.', o: ['who', 'when', 'where', 'which'], a: 3 },
      { id: 'rc-179', num: 179, section: 'Phần 1', q: 'The first topic in the safety training covered ------- it is necessary to contact emergency medical personnel.', o: ['when', 'who', 'what', 'which'], a: 0 },
      { id: 'rc-180', num: 180, section: 'Phần 1', q: 'The red buses now in operation, ------- carry passengers to and from the city, are free for airline employees.', o: ['which', 'whose', 'they', 'their'], a: 0 },
      { id: 'rc-181', num: 181, section: 'Phần 1', q: 'After inspecting the artwork, please share your assessment of ------- authenticity and value.', o: ['what', 'whose', 'there', 'its'], a: 3 },
      { id: 'rc-182', num: 182, section: 'Phần 1', q: '------- wishes to upgrade a standard class ticket to first class may do so at the station or on board.', o: ['Anything', 'Every', 'Whoever', 'Those'], a: 2 },
      { id: 'rc-183', num: 183, section: 'Phần 1', q: '------- draws readers to the Willard Daily News is our commitment to fair and honest reporting.', o: ['Something', 'What', 'Whom', 'Whoever'], a: 1 },
      { id: 'rc-184', num: 184, section: 'Phần 1', q: 'Luigi Mancini, ------- achievements as a player included winning a "Most Valuable Player" award, has been hired to coach the Ardshire Ravens.', o: ['whichever', 'whose', 'who', 'his'], a: 1 },
      { id: 'rc-185', num: 185, section: 'Phần 1', q: 'One of the duties of the stock clerk is to ensure that all of the merchandise ------- in the store is placed on the right shelves.', o: ['are selling', 'will sell', 'being sold', 'have sold'], a: 2 },
      { id: 'rc-186', num: 186, section: 'Phần 1', q: 'According to the janitor, ------- has been leaving unwashed dishes in the break room sink.', o: ['who', 'whoever', 'someone', 'one another'], a: 2 },
      { id: 'rc-187', num: 187, section: 'Phần 1', q: 'The emergency exit row seats are the only ------- equipped with a fold-out table that is stored in the armrest.', o: ['some', 'these', 'whose', 'ones'], a: 3 },
      { id: 'rc-188', num: 188, section: 'Phần 1', q: 'All employees ------- for any reason must submit an official letter to Human Resources for recordkeeping purposes.', o: ['resign', 'resigned', 'resigning', 'resignation'], a: 2 },
      { id: 'rc-189', num: 189, section: 'Phần 1', q: 'The studio reluctantly allowed the director to cast Mel Frazier, ------- is better known for his television work, as the star of her film.', o: ['someone', 'whoever', 'who', 'that'], a: 2 }
    ]
  },
  {
    id: 'word-form',
    code: 'Chủ điểm 5',
    title: 'Word Form',
    viTitle: 'Từ loại (Danh - Động - Tính - Trạng)',
    description: 'Nhận diện nhanh vị trí và chức năng của Danh từ, Động từ, Tính từ và Trạng từ trong câu TOEIC Part 5 qua Exercise 1, Exercise 2 và Exercise 3.',
    color: 'from-[#D97706] to-[#DC2626]',
    badgeBg: 'bg-amber-100 text-amber-800',
    hasExercises: true,
    questions: [
      // EXERCISE 1 (101 - 220)
      { id: 'wf-e1-101', num: 101, section: 'Exercise 1', q: 'The Rio Blue jacket comes with a specially shaped pocket that prevents loose coins from ------- out.', o: ['drop', 'drops', 'dropped', 'dropping'], a: 3 },
      { id: 'wf-e1-102', num: 102, section: 'Exercise 1', q: 'This letter serves as ------- that we have received and processed your credit-card cancellation request.', o: ['confirm', 'confirmed', 'confirmable', 'confirmation'], a: 3 },
      { id: 'wf-e1-103', num: 103, section: 'Exercise 1', q: 'Toucan Database System is designed to perform a detailed financial analysis -------.', o: ['automate', 'automatic', 'automated', 'automatically'], a: 3 },
      { id: 'wf-e1-104', num: 104, section: 'Exercise 1', q: 'The director has requested a ------- of the costs of short- and long-term rental agreements.', o: ['comparable', 'comparison', 'compared', 'comparative'], a: 1 },
      { id: 'wf-e1-105', num: 105, section: 'Exercise 1', q: 'Roxy Koenig is ------- seeking a new venue for her summer concert since the Hazelton Music Hall is being renovated.', o: ['actively', 'activity', 'active', 'activate'], a: 0 },
      { id: 'wf-e1-106', num: 106, section: 'Exercise 1', q: "Remember to check the spelling of Mr. Kamashi's name when ------- the document.", o: ['revising', 'revises', 'revised', 'revise'], a: 0 },
      { id: 'wf-e1-107', num: 107, section: 'Exercise 1', q: 'The Science Career Fair is an exciting opportunity for job seekers to meet with ------- from major companies in the field.', o: ['recruit', 'recruiting', 'recruitments', 'recruiters'], a: 3 },
      { id: 'wf-e1-108', num: 108, section: 'Exercise 1', q: 'The research indicates that ------- in Chestnut Valley has remained stable over the past two years.', o: ['tourists', 'tours', 'tourism', 'toured'], a: 2 },
      { id: 'wf-e1-109', num: 109, section: 'Exercise 1', q: "Professor Reginald Layke's proposal for an additional course in business management was approved in a ------- short time.", o: ['surprised', 'surprise', 'surprisingly', 'surprising'], a: 2 },
      { id: 'wf-e1-110', num: 110, section: 'Exercise 1', q: 'Thank you for your ------- in the Foxdale Apartments community enhancement survey.', o: ['participant', 'participation', 'participate', 'participated'], a: 1 },
      { id: 'wf-e1-111', num: 111, section: 'Exercise 1', q: 'A reception will be held to introduce the newly ------- director of marketing to the employees of Kaulana Industries.', o: ['appoint', 'appoints', 'appointed', 'appointing'], a: 2 },
      { id: 'wf-e1-112', num: 112, section: 'Exercise 1', q: "Judging by ticket sales, Fen Jiang's first attempt at directing a film was a ------- success.", o: ['clear', 'clearly', 'clearer', 'clearing'], a: 0 },
      { id: 'wf-e1-113', num: 113, section: 'Exercise 1', q: "Based on the ------- number of advance ticket sales, we expect to see record attendance levels at this year's festival in Donegal.", o: ['overwhelm', 'overwhelms', 'overwhelming', 'overwhelmingly'], a: 2 },
      { id: 'wf-e1-114', num: 114, section: 'Exercise 1', q: 'The library at the Kane-Clark Institute contains numerous items ------- the history of the renowned philanthropic organization.', o: ['document', 'documents', 'documentary', 'documenting'], a: 3 },
      { id: 'wf-e1-115', num: 115, section: 'Exercise 1', q: 'Visitors to the library are asked to speak ------- and keep conversations brief when in the main reading room.', o: ['quiet', 'quietly', 'quietest', 'quietness'], a: 1 },
      { id: 'wf-e1-116', num: 116, section: 'Exercise 1', q: 'After Massey Corporation acquired Brawley, Ltd., the ------- of its stock rose twenty percent.', o: ['valuable', 'valuate', 'valued', 'value'], a: 3 },
      { id: 'wf-e1-117', num: 117, section: 'Exercise 1', q: 'In March, the Grand Symphony Orchestra will present an ------- opera by talented newcomer Maria Cruz.', o: ['excite', 'excites', 'excited', 'exciting'], a: 3 },
      { id: 'wf-e1-118', num: 118, section: 'Exercise 1', q: 'Daily guided tours of the warehouse ------- at 10:00 A.M. in the reception area on the first floor.', o: ['begin', 'begins', 'to begin', 'beginning'], a: 0 },
      { id: 'wf-e1-119', num: 119, section: 'Exercise 1', q: 'The Merrick Travel Agency organizes tours of national monuments and other ------- sites in the St. Petersburg area.', o: ['historian', 'historic', 'historically', 'histories'], a: 1 },
      { id: 'wf-e1-120', num: 120, section: 'Exercise 1', q: "In Mr. Brothet's performance review, the department supervisor wrote that he worked extremely ------- and always finished his assignments on time.", o: ['diligently', 'diligence', 'diligent', 'most diligent'], a: 0 },
      { id: 'wf-e1-121', num: 121, section: 'Exercise 1', q: 'The board of trustees will ------- vote on the revised proposal at its meeting later this month.', o: ['define', 'definite', 'definitive', 'definitely'], a: 3 },
      { id: 'wf-e1-122', num: 122, section: 'Exercise 1', q: 'Please note that this brochure is intended as information only and does not replace or ------- the product warranty.', o: ['supplement', 'supplements', 'supplemented', 'supplementing'], a: 0 },
      { id: 'wf-e1-123', num: 123, section: 'Exercise 1', q: "Crown Corporation has been the nation's ------- commercial supplier of fabric dyes for over 25 years.", o: ['leads', 'leader', 'to lead', 'leading'], a: 3 },
      { id: 'wf-e1-124', num: 124, section: 'Exercise 1', q: 'The Parks and Recreation Department is meeting to discuss what ------- the extensive sewer work will have for the outdoor summer concert series in Evergreen Park.', o: ['implicated', 'implicate', 'implications', 'implicating'], a: 2 },
      { id: 'wf-e1-125', num: 125, section: 'Exercise 1', q: 'The vice chancellor confirmed that the individual points should be presented in ------- of relative priority.', o: ['order', 'orderly', 'ordering', 'ordered'], a: 0 },
      { id: 'wf-e1-126', num: 126, section: 'Exercise 1', q: "Dr. Chan's groundbreaking research on hospital services has effectively redefined the basic ------- of patient care.", o: ['conceptualize', 'conceptually', 'concept', 'conceptual'], a: 2 },
      { id: 'wf-e1-127', num: 127, section: 'Exercise 1', q: 'Working so many hours of overtime to meet the deadline has left the design staff feeling -------.', o: ['exhaust', 'exhausted', 'exhausting', 'exhaustive'], a: 1 },
      { id: 'wf-e1-128', num: 128, section: 'Exercise 1', q: "Whitcomb Hospital's new efficiency program aims to reduce the workload of hospital employees while improving patient -------.", o: ['care', 'cared', 'careful', 'carefully'], a: 0 },
      { id: 'wf-e1-129', num: 129, section: 'Exercise 1', q: 'Researchers at Gasnite Company have developed an improved method of ------- fuel from industrial waste materials.', o: ['extraction', 'extracts', 'extracted', 'extracting'], a: 3 },
      { id: 'wf-e1-130', num: 130, section: 'Exercise 1', q: 'Although Dr. Obetz is qualified in several areas, nutritional health is one of her -------.', o: ['specials', 'specializes', 'specialties', 'specialists'], a: 2 },
      { id: 'wf-e1-131', num: 131, section: 'Exercise 1', q: "------- in the late 1800's, many of the coastline's lighthouses remain standing today, having withstood the forces of nature for decades.", o: ['Built', 'Building', 'Been built', 'Having built'], a: 0 },
      { id: 'wf-e1-132', num: 132, section: 'Exercise 1', q: 'In addition to fine dining, the elegant Ipswich Inn provides every amenity ------- for small or large business meetings.', o: ['necessity', 'necessitate', 'necessary', 'necessarily'], a: 2 },
      { id: 'wf-e1-133', num: 133, section: 'Exercise 1', q: 'The forethought and planning ------- at each step of writing a proposal will have a direct impact on the chances of its acceptance.', o: ['invest', 'invested', 'investor', 'investing'], a: 1 },
      { id: 'wf-e1-134', num: 134, section: 'Exercise 1', q: 'It is widely believed by medical practitioners that a nutritious, well-balanced diet increases energy and -------.', o: ['alert', 'alerts', 'alerted', 'alertness'], a: 3 },
      { id: 'wf-e1-135', num: 135, section: 'Exercise 1', q: "If you're injured while in contact with ------- water, contact your physician regarding vaccinations that may be necessary to prevent infection.", o: ['pollution', 'polluted', 'pollute', 'pollutes'], a: 1 },
      { id: 'wf-e1-136', num: 136, section: 'Exercise 1', q: 'The familiar beauty therapy package is augmented with ------- aimed at giving women an insight into themselves.', o: ['guided', 'guided with', 'guidance', 'guide'], a: 2 },
      { id: 'wf-e1-137', num: 137, section: 'Exercise 1', q: 'Even well-established publishing firms frequently experience an unexpected ------- in publication especially during the busy holiday seasons.', o: ['delays', 'delayed', 'delaying', 'delay'], a: 3 },
      { id: 'wf-e1-138', num: 138, section: 'Exercise 1', q: 'Although previously predicted otherwise by many experts, Smithklime & Beecham has profited from investing in ------- markets.', o: ['expand', 'expanse', 'expanding', 'expansively'], a: 2 },
      { id: 'wf-e1-139', num: 139, section: 'Exercise 1', q: 'Proposals for the building ------- include a new staff lounge, a fitness facility and a state-of-the-art daycare center for single mothers.', o: ['expands', 'expansive', 'expanding', 'expansion'], a: 3 },
      { id: 'wf-e1-140', num: 140, section: 'Exercise 1', q: 'The real estate agent was ------- recruiting new tenants for the newly built office building to no success.', o: ['actively', 'active', 'activate', 'activity'], a: 0 },
      { id: 'wf-e1-141', num: 141, section: 'Exercise 1', q: 'The US government remains ------- to provide further assistance to the earthquake victims as more detailed assessments of the damage are available.', o: ['ready', 'readier', 'readily', 'readiness'], a: 0 },
      { id: 'wf-e1-142', num: 142, section: 'Exercise 1', q: 'Mr. Ben referred me to the prestigious British medical journal "The Lancet", where the research ------- were published last week.', o: ['result', 'resulting', 'resulted', 'results'], a: 3 },
      { id: 'wf-e1-143', num: 143, section: 'Exercise 1', q: 'Engineers may require ------- excavation to ensure a firm foundation for the pipe.', o: ['addition', 'additioning', 'additive', 'additional'], a: 3 },
      { id: 'wf-e1-144', num: 144, section: 'Exercise 1', q: 'Please ensure that any additional sheet is attached ------- to your application form.', o: ['secure', 'securely', 'security', 'securable'], a: 1 },
      { id: 'wf-e1-145', num: 145, section: 'Exercise 1', q: "Department store managers should always keep in mind that the way ------- insignificant details are handled will influence the customer's purchasing decisions.", o: ['seems', 'seem', 'seemed', 'seemingly'], a: 3 },
      { id: 'wf-e1-146', num: 146, section: 'Exercise 1', q: 'The company management is planning to unveil its new plan to help increase ------- and generate more profits in the upcoming year.', o: ['produces', 'producers', 'productivity', 'productively'], a: 2 },
      { id: 'wf-e1-147', num: 147, section: 'Exercise 1', q: "The City of Somerville Police Department's bicycle registration form requires bicycle owners to fill in the model name of their bicycles and other ------- details.", o: ['identifies', 'identifiers', 'identify', 'identifying'], a: 3 },
      { id: 'wf-e1-148', num: 148, section: 'Exercise 1', q: 'Originally intended for notebook computers, this flash memory card is now widely used in many cellular phones and smart cards because of its ------- to climate changes.', o: ['resisted', 'resistant', 'resisting', 'resistance'], a: 3 },
      { id: 'wf-e1-149', num: 149, section: 'Exercise 1', q: 'Nutriform Foods is dedicated to providing its customers with ------- and more nutritious dietary products than ever before.', o: ['health', 'healthier', 'healthily', 'healthiest'], a: 1 },
      { id: 'wf-e1-150', num: 150, section: 'Exercise 1', q: 'Realto restaurant warned that it would reconsider doing business with its suppliers if they do not adhere to the terms and conditions ------- agreed upon.', o: ['origin', 'original', 'origins', 'originally'], a: 3 },
      { id: 'wf-e1-151', num: 151, section: 'Exercise 1', q: 'The architectural firm is considering ------- the entire layout of the planned shopping complex to meet the new building codes as well as to appeal to a wider public.', o: ['redesign', 'redesigned', 'redesigning', 'redesigns'], a: 2 },
      { id: 'wf-e1-152', num: 152, section: 'Exercise 1', q: "When I moved to the States for the first time in the early 80's, I had to endure the inconvenience of being ------- mistaken for a Chinese or a Japanese.", o: ['frequently', 'frequency', 'frequented', 'frequent'], a: 0 },
      { id: 'wf-e1-153', num: 153, section: 'Exercise 1', q: 'BIOSIS company provides the ------- collection of scientific findings and industry news ever to be made.', o: ['wide', 'widest', 'widely', 'more widely'], a: 1 },
      { id: 'wf-e1-154', num: 154, section: 'Exercise 1', q: 'The new online delivery service at Stop & Shop Supermarket has turned out to be ------- attractive to those who are too busy to shop for groceries on a regular basis.', o: ['extremely', 'extreme', 'extremes', 'extremity'], a: 0 },
      { id: 'wf-e1-155', num: 155, section: 'Exercise 1', q: "As the floor manager, some of your most ------- tasks include ensuring the workers' safety and promoting a positive work atmosphere.", o: ['importance', 'import', 'important', 'importantly'], a: 2 },
      { id: 'wf-e1-156', num: 156, section: 'Exercise 1', q: "Applicants must have a valid driver's license and have dependable -------.", o: ['transporting', 'transporter', 'transported', 'transportation'], a: 3 },
      { id: 'wf-e1-157', num: 157, section: 'Exercise 1', q: 'The scope of work included a complete ------- of the existing facility, including completely new electrical work and installation of Y2K compliant equipment.', o: ['renovation', 'renovate', 'renovated', 'renovates'], a: 0 },
      { id: 'wf-e1-158', num: 158, section: 'Exercise 1', q: 'Please make sure that your seat belts are ------- fastened and your seat backs are all the way forward for take-off.', o: ['securely', 'security', 'secure', 'secured'], a: 0 },
      { id: 'wf-e1-159', num: 159, section: 'Exercise 1', q: 'While no analyst can ------- the market, it is clear that Asians will face a vastly different consumer market in the future.', o: ['predict', 'to predict', 'predicting', 'predicted'], a: 0 },
      { id: 'wf-e1-160', num: 160, section: 'Exercise 1', q: 'While Sheila Price will be retiring as vice president of marketing, she is still open to the possibility of remaining as a creative -------.', o: ['consulted', 'consultation', 'consult', 'consultant'], a: 3 },
      { id: 'wf-e1-161', num: 161, section: 'Exercise 1', q: 'Sign up for direct deposit and your payroll, government, pension or dividend funds will be ------- deposited into your City Bank account and will be available immediately.', o: ['automate', 'automatic', 'automated', 'automatically'], a: 3 },
      { id: 'wf-e1-162', num: 162, section: 'Exercise 1', q: 'For security reasons, please make sure that your internet passwords are not those that are ------- found in the company handbook.', o: ['ease', 'easy', 'easily', 'easier'], a: 2 },
      { id: 'wf-e1-163', num: 163, section: 'Exercise 1', q: 'Although working from home allows people to spend more time with their family, it can be difficult unless time is ------- effectively.', o: ['manage', 'manageable', 'manager', 'managed'], a: 3 },
      { id: 'wf-e1-164', num: 164, section: 'Exercise 1', q: 'Dr. Maria Chilton told her patient to spend a minimum of thirty minutes ------- every day.', o: ['exerciser', 'exercise', 'exercising', 'exercised'], a: 2 },
      { id: 'wf-e1-165', num: 165, section: 'Exercise 1', q: "HB Research Center's extraordinary ideas and ------- achievements provided us with interesting topics for further discussions.", o: ['remark', 'remarks', 'remarkable', 'remarkably'], a: 2 },
      { id: 'wf-e1-166', num: 166, section: 'Exercise 1', q: 'We cannot start our project until the executive board has done a ------- review of the related documents, which may take some time.', o: ['complete', 'completing', 'completely', 'completion'], a: 0 },
      { id: 'wf-e1-167', num: 167, section: 'Exercise 1', q: 'Typical clerical support ------- perform many duties, including bookkeeping, typing, and maintaining records and files.', o: ['work', 'works', 'workers', 'working'], a: 2 },
      { id: 'wf-e1-168', num: 168, section: 'Exercise 1', q: 'On the first day of work, each new ------- must attend one of the mandatory orientation workshops.', o: ['employment', 'employee', 'employs', 'employ'], a: 1 },
      { id: 'wf-e1-169', num: 169, section: 'Exercise 1', q: 'This page contains Java Script routines to compute a ------- of descriptive statistics and create a stem and leaf display.', o: ['various', 'vary', 'variety', 'varied'], a: 2 },
      { id: 'wf-e1-170', num: 170, section: 'Exercise 1', q: 'National Life will investigate the billing errors only when ------- are submitted in writing.', o: ['complaints', 'complain', 'complaining', 'complains'], a: 0 },
      { id: 'wf-e1-171', num: 171, section: 'Exercise 1', q: 'Our company has over 200 workers who design, assemble and ------- our merchandise.', o: ['market', 'marketing', 'marketed', 'markets'], a: 0 },
      { id: 'wf-e1-172', num: 172, section: 'Exercise 1', q: 'In accordance with industry practice, we record revenues for music and book products when the products are ------- to retailers.', o: ['shipped', 'shipment', 'ships', 'shipping'], a: 0 },
      { id: 'wf-e1-173', num: 173, section: 'Exercise 1', q: 'The key to dressing for a job interview is to dress ------- for the company which you are applying, and to keep things simple.', o: ['appropriate', 'appropriates', 'appropriately', 'appropriation'], a: 2 },
      { id: 'wf-e1-174', num: 174, section: 'Exercise 1', q: 'The product design team began ------- the defects found in one of the prototypes as soon as they were brought to their attention.', o: ['investigated', 'investigate', 'investigating', 'investigates'], a: 2 },
      { id: 'wf-e1-175', num: 175, section: 'Exercise 1', q: 'We ------- share the photos of the World Trade Center disaster site in New York City with you.', o: ['recently', 'relatively', 'repeatedly', 'respectfully'], a: 3 },
      { id: 'wf-e1-176', num: 176, section: 'Exercise 1', q: 'Temperatures across the globe, on average, are getting warmer and global climate models predict a ------- rise.', o: ['continuation', 'continue', 'continues', 'continuing'], a: 3 },
      { id: 'wf-e1-177', num: 177, section: 'Exercise 1', q: 'The Budget Travel Guide for thrifty student travels focuses ------- on ways to save money while enjoying exotic locations around the country.', o: ['exclusively', 'exclude', 'excluding', 'exclusive'], a: 0 },
      { id: 'wf-e1-178', num: 178, section: 'Exercise 1', q: "According to a recent survey, many people who applied for the driver's license in the state of Massachusetts found the long waiting time at the Registry -------.", o: ['exhausted', 'exhaustion', 'exhausting', 'exhaustingly'], a: 2 },
      { id: 'wf-e1-179', num: 179, section: 'Exercise 1', q: 'The Columbian Ministry of the Interior decided to construct a water dam to act as an ------- barrier to reduce damage from flooding.', o: ['experimental', 'experiment', 'experimentally', 'experimented'], a: 0 },
      { id: 'wf-e1-180', num: 180, section: 'Exercise 1', q: 'In his first three months at Novotel, Mr. Peet has ------- impressed his colleagues with his diligence and positive attitude.', o: ['consist', 'consisted', 'consistent', 'consistently'], a: 3 },
      { id: 'wf-e1-181', num: 181, section: 'Exercise 1', q: 'A recent article on consumer trends claims that ------- is increasing in all areas of the electronics industry.', o: ['spender', 'spent', 'spend', 'spending'], a: 3 },
      { id: 'wf-e1-182', num: 182, section: 'Exercise 1', q: 'Ms. Brooker ------- offered to donate thirty of the office computers to a local elementary school.', o: ['generous', 'generously', 'generosity', 'more generous'], a: 1 },
      { id: 'wf-e1-183', num: 183, section: 'Exercise 1', q: 'One of the requirements for the position is a willingness to go on ------- business trips overseas.', o: ['frequently', 'frequent', 'frequency', 'frequents'], a: 1 },
      { id: 'wf-e1-184', num: 184, section: 'Exercise 1', q: "The director of tonight's play asks that theatergoers ------- refrain from taking pictures during the performance.", o: ['kinder', 'kindly', 'kindness', 'kind'], a: 1 },
      { id: 'wf-e1-185', num: 185, section: 'Exercise 1', q: "Customers of Dillon's Furniture can view an ------- delivery date on the checkout page when placing an order online.", o: ['estimated', 'estimating', 'estimation', 'estimate'], a: 0 },
      { id: 'wf-e1-186', num: 186, section: 'Exercise 1', q: "Under the ------- of Professor James Morton, Biosys Scotland's research team strives to develop cutting-edge health treatments.", o: ['directly', 'directed', 'direction', 'directs'], a: 2 },
      { id: 'wf-e1-187', num: 187, section: 'Exercise 1', q: 'Mr. Johnson is ------- to apply for the managerial position at MindTek, Inc., as he lacks experience in the field of robotics.', o: ['hesitation', 'hesitant', 'hesitated', 'hesitantly'], a: 1 },
      { id: 'wf-e1-188', num: 188, section: 'Exercise 1', q: 'The marketing director believes that the Burton Hotel and Willoughby Restaurant are ------- suitable venues for the year-end banquet.', o: ['equals', 'equally', 'equaled', 'equality'], a: 1 },
      { id: 'wf-e1-189', num: 189, section: 'Exercise 1', q: 'Employees at Tripoint Engineering are rewarded each year for perfect ------- and timekeeping.', o: ['attendants', 'attendance', 'attended', 'attends'], a: 1 },
      { id: 'wf-e1-190', num: 190, section: 'Exercise 1', q: 'Staff in the customer service department have reported that computer software errors are occurring with increasing -------.', o: ['regulated', 'regular', 'regularly', 'regularity'], a: 3 },
      { id: 'wf-e1-191', num: 191, section: 'Exercise 1', q: "Ms. Vardy's trip to China had to be canceled unexpectedly because her visa was issued -------.", o: ['lately', 'latest', 'lateness', 'late'], a: 3 },
      { id: 'wf-e1-192', num: 192, section: 'Exercise 1', q: 'Some market experts are able ------- which products are likely to be successful upon release.', o: ['to be determined', 'to determine', 'determines', 'determining'], a: 1 },
      { id: 'wf-e1-193', num: 193, section: 'Exercise 1', q: 'Due to its current financial problems, Onirus Software will not be releasing any new software in the ------- future.', o: ['foresee', 'foresaw', 'foresees', 'foreseeable'], a: 3 },
      { id: 'wf-e1-194', num: 194, section: 'Exercise 1', q: "Out of all of next year's -------, we should primarily focus on reducing our expenditures by 15 percent.", o: ['target', 'targets', 'being targeted', 'targeted'], a: 1 },
      { id: 'wf-e1-195', num: 195, section: 'Exercise 1', q: "As expected, Pistone Technology Group reported impressive quarterly figures, ------- surpassing the previous quarter's earnings.", o: ['easily', 'ease', 'easy', 'easing'], a: 0 },
      { id: 'wf-e1-196', num: 196, section: 'Exercise 1', q: 'A recent journal article indicates that conducting on-the-job training ------- helps to keep employees productive and alert.', o: ['repeat', 'repeated', 'repeatedly', 'repetition'], a: 2 },
      { id: 'wf-e1-197', num: 197, section: 'Exercise 1', q: "For ------- purposes, guests must allow the hotel's front desk staff to make a copy of their passports.", o: ['secured', 'secures', 'securely', 'security'], a: 3 },
      { id: 'wf-e1-198', num: 198, section: 'Exercise 1', q: 'Preliminary research says that language barriers will make it impossible to sell most of our ------- toys abroad.', o: ['educate', 'educated', 'educational', 'educationally'], a: 2 },
      { id: 'wf-e1-199', num: 199, section: 'Exercise 1', q: 'The board members will ------- decide how to spend the surplus funds.', o: ['privatize', 'privately', 'private', 'privacy'], a: 1 },
      { id: 'wf-e1-200', num: 200, section: 'Exercise 1', q: 'A delicate ------- between strength and generosity results in good negotiations.', o: ['balance', 'balances', 'balanced', 'to balance'], a: 0 },
      { id: 'wf-e1-201', num: 201, section: 'Exercise 1', q: 'Patrons of Rutland Bank may ------- up to $1,000 from this machine without paying a fee.', o: ['withdraw', 'withdrawing', 'withdrawal', 'withdrawn'], a: 0 },
      { id: 'wf-e1-202', num: 202, section: 'Exercise 1', q: 'There is a ------- difference in the quality of coffee between the two brands.', o: ['notice', 'noticeable', 'noticeably', 'noticing'], a: 1 },
      { id: 'wf-e1-203', num: 203, section: 'Exercise 1', q: 'The latest film from director Alan Coronado received high ratings from ------- in the film industry.', o: ['criticisms', 'criticism', 'critics', 'critical'], a: 2 },
      { id: 'wf-e1-204', num: 204, section: 'Exercise 1', q: 'All confidential information is kept in ------- stored files in the headquarters building.', o: ['securing', 'security', 'secure', 'securely'], a: 3 },
      { id: 'wf-e1-205', num: 205, section: 'Exercise 1', q: "In an effort to attract the most talented chemists in the field, generous ------- is offered to Goldex Pharmaceuticals' staff.", o: ['compensate', 'compensated', 'compensatory', 'compensation'], a: 3 },
      { id: 'wf-e1-206', num: 206, section: 'Exercise 1', q: 'Many patients in the drug trial reported that taking the medicine gave them ------- relief from pain.', o: ['signified', 'signifying', 'significant', 'significance'], a: 2 },
      { id: 'wf-e1-207', num: 207, section: 'Exercise 1', q: 'All funds raised by the charity go toward the ------- goal of supplying clean water to developing countries.', o: ['admirable', 'admiring', 'admiration', 'admirably'], a: 0 },
      { id: 'wf-e1-208', num: 208, section: 'Exercise 1', q: 'Our ------- efforts have optimized production and have made a noticeable difference in the number of overseas orders.', o: ['cooperatively', 'cooperate', 'cooperator', 'cooperative'], a: 3 },
      { id: 'wf-e1-209', num: 209, section: 'Exercise 1', q: 'The number of laws impacting the travel industry has been increasing ------- over the past decade, particularly in relation to safety.', o: ['dramatic', 'dramatize', 'dramatized', 'dramatically'], a: 3 },
      { id: 'wf-e1-210', num: 210, section: 'Exercise 1', q: 'At the New England campus, international student ------- has increased over the past few years.', o: ['enrollment', 'enrolls', 'enroll', 'enrolled'], a: 0 },
      { id: 'wf-e1-211', num: 211, section: 'Exercise 1', q: 'Our airline is pleased to offer a variety of amenities designed to ensure passenger -------.', o: ['comfort', 'comforted', 'comfortably', 'comfortable'], a: 0 },
      { id: 'wf-e1-212', num: 212, section: 'Exercise 1', q: 'Regardless of the problem, all customer complaints will be dealt with -------.', o: ['appropriates', 'appropriated', 'appropriating', 'appropriately'], a: 3 },
      { id: 'wf-e1-213', num: 213, section: 'Exercise 1', q: "Barb Salonen's speeches on world development often leave her audiences with strong -------.", o: ['impresses', 'impressed', 'impressions', 'impressive'], a: 2 },
      { id: 'wf-e1-214', num: 214, section: 'Exercise 1', q: 'The forested area bordering the airport has been designated as ------- land.', o: ['publicize', 'publicly', 'public', 'publicness'], a: 2 },
      { id: 'wf-e1-215', num: 215, section: 'Exercise 1', q: "Results of the company's sales for the previous quarter will be shared ------- with the public as per policy.", o: ['open', 'opens', 'openly', 'opened'], a: 2 },
      { id: 'wf-e1-216', num: 216, section: 'Exercise 1', q: "Teltoy's interactive wristwatch for kids became an ------- success after it aired on local home shopping networks.", o: ['instant', 'instantly', 'instance', 'instances'], a: 0 },
      { id: 'wf-e1-217', num: 217, section: 'Exercise 1', q: 'Since the implementation of the new fire protection standards, Wiltshire Towers has undergone ------- safety inspections.', o: ['randomly', 'random', 'randomness', 'randomize'], a: 1 },
      { id: 'wf-e1-218', num: 218, section: 'Exercise 1', q: 'The news that Valute Corp. is merging with Stanford Partners impacted the majority of investors -------.', o: ['positively', 'positive', 'positivity', 'more positive'], a: 0 },
      { id: 'wf-e1-219', num: 219, section: 'Exercise 1', q: "Recent tests of the vitamin formula conducted by an external laboratory align with Dr. Chan's original -------.", o: ['analytical', 'analyzes', 'analyzed', 'analysis'], a: 3 },
      { id: 'wf-e1-220', num: 220, section: 'Exercise 1', q: "Famous for its cosmetics, Rosalita's Necessaries ------- carries a complete inventory of medicinal and therapeutic skin care products.", o: ['actual', 'actually', 'actuality', 'actualize'], a: 1 },

      // EXERCISE 2 (101 - 140)
      { id: 'wf-e2-101', num: 101, section: 'Exercise 2', q: 'The government ordered that the experimental drug ------- to the laboratory for further study.', o: ['send', 'sent', 'sending', 'be sent'], a: 3 },
      { id: 'wf-e2-102', num: 102, section: 'Exercise 2', q: 'Ms. Jennifer Hong has been a ------- colleague of mine for seven years and it has been pleasure to work with her.', o: ['close', 'closely', 'closing', 'closure'], a: 0 },
      { id: 'wf-e2-103', num: 103, section: 'Exercise 2', q: 'This leather jacket should be cleaned only as ------- by the manufacturer.', o: ['to recommend', 'recommended', 'recommend', 'recommending'], a: 1 },
      { id: 'wf-e2-104', num: 104, section: 'Exercise 2', q: 'Moving away from the city and renting an apartment in the rural area does not always help ------- one’s living expenses.', o: ['limit', 'limited', 'limiting', 'limitation'], a: 0 },
      { id: 'wf-e2-105', num: 105, section: 'Exercise 2', q: 'In order to reach her full ------- as a translator, she traveled around the globe and met as many different kinds of people as she could.', o: ['potent', 'potential', 'potency', 'potentially'], a: 1 },
      { id: 'wf-e2-106', num: 106, section: 'Exercise 2', q: 'The department wishes to recruit a new accountant to play a leading role in the successful ------- of the strategy.', o: ['implementing', 'implement', 'implementation', 'implemented'], a: 2 },
      { id: 'wf-e2-107', num: 107, section: 'Exercise 2', q: 'The presidents of the ------- companies are planning to visit the joint conference.', o: ['participation', 'participated', 'participant', 'participating'], a: 3 },
      { id: 'wf-e2-108', num: 108, section: 'Exercise 2', q: "Discount ------- for Friday's morning movies are available in Ms. Cheddar's office.", o: ['ticket', 'tickets', 'ticketing', 'ticketed'], a: 1 },
      { id: 'wf-e2-109', num: 109, section: 'Exercise 2', q: 'When Sunlop Corporation moved its headquarters to Chicago, the director had a state-of-the-art security system -------.', o: ['installing', 'install', 'installed', 'installs'], a: 2 },
      { id: 'wf-e2-110', num: 110, section: 'Exercise 2', q: 'On May 6, Mr. Smith will discuss ------- approaches for the advancement of our new goods.', o: ['addition', 'additional', 'additionally', 'additions'], a: 1 },
      { id: 'wf-e2-112', num: 112, section: 'Exercise 2', q: 'The Progress Group facilitated the design of a set of incremental steps to ------- its objectives.', o: ['accelerate', 'accumulate', 'accentuate', 'accomplish'], a: 3 },
      { id: 'wf-e2-113', num: 113, section: 'Exercise 2', q: 'The market research report was full of ------- predictions about exchange rates that later proved completely wrong.', o: ['compel', 'compelled', 'the compelled', 'compelling'], a: 3 },
      { id: 'wf-e2-114', num: 114, section: 'Exercise 2', q: 'Ms. Yoon was involved in the preparation of a common set of principles for ------- productivity.', o: ['achieve', 'achiever', 'achieving', 'achievement'], a: 2 },
      { id: 'wf-e2-115', num: 115, section: 'Exercise 2', q: 'A temp agency is a practical place to look for short-term ------- if you already know that you will not be able to work permanently for a company.', o: ['employer', 'employed', 'employs', 'employment'], a: 3 },
      { id: 'wf-e2-116', num: 116, section: 'Exercise 2', q: 'In his first three months at Novotel, Mr. Peet has ------- impressed his colleagues with his diligence and positive attitude.', o: ['consist', 'consisted', 'consistent', 'consistently'], a: 3 },
      { id: 'wf-e2-117', num: 117, section: 'Exercise 2', q: 'The ------- may suspend the network access rights of employees if he considers it necessary in order to protect the integrity of the network.', o: ['manage', 'managing', 'manager', 'managed'], a: 2 },
      { id: 'wf-e2-118', num: 118, section: 'Exercise 2', q: 'Currently, BDH Corp. is looking at making additional changes in the management strategies that will continue to ------- its employees.', o: ['benefit', 'benefiting', 'beneficial', 'beneficiary'], a: 0 },
      { id: 'wf-e2-120', num: 120, section: 'Exercise 2', q: 'This program is intended to ------- an IT security management framework to address human-related IT security problems.', o: ['establishing', 'establish', 'establishment', 'established'], a: 1 },
      { id: 'wf-e2-121', num: 121, section: 'Exercise 2', q: 'She encouraged him to speak ------- by enunciating words carefully when she spoke to him.', o: ['clearness', 'clearly', 'clearing', 'cleared'], a: 1 },
      { id: 'wf-e2-122', num: 122, section: 'Exercise 2', q: 'The organization works to engage individuals to take greater responsibility for keeping their communities -------.', o: ['beauty', 'beautifier', 'beautiful', 'beautifully'], a: 2 },
      { id: 'wf-e2-123', num: 123, section: 'Exercise 2', q: 'They are set to go on a ------- this summer, a backpacking expedition through the Himalayas.', o: ['venture', 'ventured', 'venturing', 'venturesome'], a: 0 },
      { id: 'wf-e2-124', num: 124, section: 'Exercise 2', q: 'A good manager ------- an environment where ideas are heard and respected and everyone feels that they are contributing to the whole.', o: ['create', 'creates', 'is created', 'creating'], a: 1 },
      { id: 'wf-e2-125', num: 125, section: 'Exercise 2', q: "Negotiations between management and the union leaders broke off after the union rejected the company's ------- offer.", o: ['late', 'lately', 'later', 'latest'], a: 3 },
      { id: 'wf-e2-126', num: 126, section: 'Exercise 2', q: 'Without a clear focus on understanding of what issues you are addressing you cannot run the project -------.', o: ['successful', 'succeeding', 'successfully', 'succeed'], a: 2 },
      { id: 'wf-e2-127', num: 127, section: 'Exercise 2', q: 'Please visit the student center for the latest update on the up-to-date program of -------.', o: ['activeness', 'actively', 'active', 'activities'], a: 3 },
      { id: 'wf-e2-128', num: 128, section: 'Exercise 2', q: 'Under the new regulations, spending on office equipment and photocopier ------- will be strictly controlled.', o: ['used', 'using', 'user', 'usage'], a: 3 },
      { id: 'wf-e2-129', num: 129, section: 'Exercise 2', q: "The company's ad seeking a computer programmer gave no ------- of what salary to expect.", o: ['indication', 'indicate', 'indicating', 'indicator'], a: 0 },
      { id: 'wf-e2-130', num: 130, section: 'Exercise 2', q: 'Consignment shops have changed a lot in recent years and, in fact, they have become quite ------- ventures for some.', o: ['profitably', 'profitable', 'profiting', 'profits'], a: 1 },
      { id: 'wf-e2-131', num: 131, section: 'Exercise 2', q: 'We request that students edit their essays carefully before -------, or else they will receive major point reductions.', o: ['submit', 'submitting', 'submission', 'submitted'], a: 1 },
      { id: 'wf-e2-132', num: 132, section: 'Exercise 2', q: 'The County Commission is still waiting for word from the Kansas City Railroad Company concerning ------- repairs to be done at three crossings.', o: ['need', 'needs', 'needed', 'necessary'], a: 3 },
      { id: 'wf-e2-133', num: 133, section: 'Exercise 2', q: 'Ms. Hong agrees with the recommendations of the ------- and will begin putting them into practice shortly.', o: ['consult', 'consultant', 'consultation', 'consultative'], a: 1 },
      { id: 'wf-e2-134', num: 134, section: 'Exercise 2', q: 'The best way to keep parents ------- is to keep them informed and for their children to thrive.', o: ['satisfaction', 'satisfy', 'satisfyingly', 'satisfied'], a: 3 },
      { id: 'wf-e2-135', num: 135, section: 'Exercise 2', q: 'The steps that need to be carried out include ------- the problem and breaking it down into manageable segments.', o: ['local', 'localize', 'localizing', 'to localize'], a: 2 },
      { id: 'wf-e2-136', num: 136, section: 'Exercise 2', q: 'The Columbian Ministry of the Interior decided to construct a water dam to act as an ------- barrier to reduce damage from flooding.', o: ['experimental', 'experiment', 'experimentally', 'experimented'], a: 0 },
      { id: 'wf-e2-137', num: 137, section: 'Exercise 2', q: 'Wild black cherry is a large tree that is ------- distributed throughout the state in woodlands, old fields, and along fence rows.', o: ['widely', 'wider', 'wide', 'widest'], a: 0 },
      { id: 'wf-e2-138', num: 138, section: 'Exercise 2', q: 'Employment opportunities are ------- available in butcheries, meat processing plants and other meat establishments.', o: ['general', 'generality', 'generally', 'generalized'], a: 2 },
      { id: 'wf-e2-139', num: 139, section: 'Exercise 2', q: "In order to provide a better service to -------, Smallville's traveller information desk has been expanded.", o: ['visit', 'visitors', 'visiting', 'visitation'], a: 1 },
      { id: 'wf-e2-140', num: 140, section: 'Exercise 2', q: 'Her comments made on her dining experience suggested that she was more than ------- with the food and service.', o: ['satisfying', 'satisfactory', 'satisfied', 'satisfaction'], a: 2 },

      // EXERCISE 3 (Additional & Consolidated Questions from Pages 16-20)
      { id: 'wf-e3-101', num: 101, section: 'Exercise 3', q: 'National Life will investigate the billing errors only when ------- are submitted in writing.', o: ['complaints', 'complain', 'complaining', 'complains'], a: 0 },
      { id: 'wf-e3-102', num: 102, section: 'Exercise 3', q: 'Typical clerical support ------- perform many duties, including bookkeeping, typing, and maintaining records and files.', o: ['work', 'works', 'workers', 'working'], a: 2 },
      { id: 'wf-e3-103', num: 103, section: 'Exercise 3', q: 'In accordance with industry practice, we record revenues for music and book products when the products are ------- to retailers.', o: ['shipped', 'shipment', 'ships', 'shipping'], a: 0 },
      { id: 'wf-e3-104', num: 104, section: 'Exercise 3', q: 'Our company has over 200 workers who design, assemble and ------- our merchandise.', o: ['market', 'marketing', 'marketed', 'markets'], a: 0 },
      { id: 'wf-e3-105', num: 105, section: 'Exercise 3', q: 'The key to dressing for a job interview is to dress ------- for the company which you are applying, and to keep things simple.', o: ['appropriate', 'appropriates', 'appropriately', 'appropriation'], a: 2 },
      { id: 'wf-e3-106', num: 106, section: 'Exercise 3', q: 'This page contains Java Script routines to compute a ------- of descriptive statistics and create a stem and leaf display.', o: ['various', 'vary', 'variety', 'varied'], a: 2 },
      { id: 'wf-e3-107', num: 107, section: 'Exercise 3', q: 'The product design team began ------- the defects found in one of the prototypes as soon as they were brought to their attention.', o: ['investigated', 'investigate', 'investigating', 'investigates'], a: 2 },
      { id: 'wf-e3-108', num: 108, section: 'Exercise 3', q: 'Sign up for direct deposit and your payroll, government, pension or dividend funds will be ------- deposited into your City Bank account and will be available immediately.', o: ['automate', 'automatic', 'automated', 'automatically'], a: 3 },
      { id: 'wf-e3-109', num: 109, section: 'Exercise 3', q: 'Temperatures across the globe, on average, are getting warmer and global climate models predict a ------- rise.', o: ['continuation', 'continue', 'continues', 'continuing'], a: 3 },
      { id: 'wf-e3-110', num: 110, section: 'Exercise 3', q: 'Although working from home allows people to spend more time with their family, it can be difficult unless time is ------- effectively.', o: ['manage', 'manageable', 'manager', 'managed'], a: 3 },
      { id: 'wf-e3-111', num: 111, section: 'Exercise 3', q: 'For security reasons, please make sure that your internet passwords are not those that are ------- found in the company handbook.', o: ['ease', 'easy', 'easily', 'easier'], a: 2 },
      { id: 'wf-e3-112', num: 112, section: 'Exercise 3', q: 'Small business owners are regularly confronted by a ------- array of legal questions and problems.', o: ['bewilderment', 'bewildered', 'bewildering', 'bewilders'], a: 2 },
      { id: 'wf-e3-114', num: 114, section: 'Exercise 3', q: 'Many workers are taking advantage of the language study program which has been designed ------- for company employees.', o: ['specify', 'specific', 'specification', 'specifically'], a: 3 },
      { id: 'wf-e3-117', num: 117, section: 'Exercise 3', q: 'BIOSIS company provides the ------- collection of scientific findings and industry news ever to be made.', o: ['wide', 'widest', 'widely', 'more widely'], a: 1 },
      { id: 'wf-e3-118', num: 118, section: 'Exercise 3', q: 'Just as soon as the chairwoman finished her speech, her listeners ------- applauded.', o: ['enthusiastic', 'enthused', 'enthusiasm', 'enthusiastically'], a: 3 },
      { id: 'wf-e3-120', num: 120, section: 'Exercise 3', q: 'The ------- event of the Consortium was an excellent conference held by the University of Victoria from October 26-27, 2001.', o: ['culminate', 'culminating', 'culminated', 'culmination'], a: 1 },
      { id: 'wf-e3-120b', num: 120, section: 'Exercise 3', q: 'The company plans to purchase back-up generators to prevent the loss of information in case of a power -------.', o: ['fails', 'failure', 'to fail', 'failed'], a: 1 },
      { id: 'wf-e3-121', num: 121, section: 'Exercise 3', q: "As the floor manager, some of your most ------- tasks include ensuring the workers' safety and promoting a positive work atmosphere.", o: ['importance', 'import', 'important', 'importantly'], a: 2 },
      { id: 'wf-e3-122', num: 122, section: 'Exercise 3', q: 'The new online delivery service at Stop & Shop Supermarket has turned out to be ------- attractive to those who are too busy to shop for groceries on a regular basis.', o: ['extremely', 'extreme', 'extremes', 'extremity'], a: 0 },
      { id: 'wf-e3-123', num: 123, section: 'Exercise 3', q: 'The architectural firm is considering ------- the entire layout of the planned shopping complex to meet the new building codes as well as to appeal to a wider public.', o: ['redesign', 'redesigned', 'redesigning', 'redesigns'], a: 2 },
      { id: 'wf-e3-124', num: 124, section: 'Exercise 3', q: 'Realto restaurant warned that it would reconsider doing business with its suppliers if they do not adhere to the terms and conditions ------- agreed upon.', o: ['origin', 'original', 'origins', 'originally'], a: 3 },
      { id: 'wf-e3-125', num: 125, section: 'Exercise 3', q: 'Originally intended for notebook computers, this flash memory card is now widely used in many cellular phones and smart cards because of its ------- to climate changes.', o: ['resisted', 'resistant', 'resisting', 'resistance'], a: 3 },
      { id: 'wf-e3-126', num: 126, section: 'Exercise 3', q: 'The company management is planning to unveil its new plan to help increase ------- and generate more profits in the upcoming year.', o: ['produces', 'producers', 'productivity', 'productively'], a: 2 },
      { id: 'wf-e3-127', num: 127, section: 'Exercise 3', q: 'The real estate agent was ------- recruiting new tenants for the newly built office building to no success.', o: ['actively', 'active', 'activate', 'activity'], a: 0 },
      { id: 'wf-e3-128', num: 128, section: 'Exercise 3', q: 'Nutriform Foods is dedicated to providing its customers with ------- and more nutritious dietary products than ever before.', o: ['health', 'healthier', 'healthily', 'healthiest'], a: 1 },
      { id: 'wf-e3-129', num: 129, section: 'Exercise 3', q: 'Engineers may require ------- excavation to ensure a firm foundation for the pipe.', o: ['addition', 'additioning', 'additive', 'additional'], a: 3 },
      { id: 'wf-e3-131', num: 131, section: 'Exercise 3', q: 'The US government remains ------- to provide further assistance to the earthquake victims as more detailed assessments of the damage are available.', o: ['ready', 'readier', 'readily', 'readiness'], a: 0 },
      { id: 'wf-e3-132', num: 132, section: 'Exercise 3', q: 'Although previously predicted otherwise by many experts, Smithklime & Beecham has profited from investing in ------- markets.', o: ['expand', 'expanse', 'expanding', 'expansively'], a: 2 },
      { id: 'wf-e3-133', num: 133, section: 'Exercise 3', q: 'Even well-established publishing firms frequently experience an unexpected ------- in publication especially during the busy holiday seasons.', o: ['delays', 'delayed', 'delaying', 'delay'], a: 3 },
      { id: 'wf-e3-138', num: 138, section: 'Exercise 3', q: 'Proposals for the building ------- include a new staff lounge, a fitness facility and a state-of-the-art daycare center for single mothers.', o: ['expands', 'expansive', 'expanding', 'expansion'], a: 3 },
      { id: 'wf-e3-139', num: 139, section: 'Exercise 3', q: 'The familiar beauty therapy package is augmented with ------- aimed at giving women an insight into themselves.', o: ['guided', 'guided with', 'guidance', 'guide'], a: 2 }
    ]
  }
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

// Helper to sanitize email into a safe Firestore document ID
const emailToDocId = (email) =>
  email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_');

// Sample Google Apps Script code for Teacher to paste into Google Sheets if desired
const APPS_SCRIPT_SNIPPET = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Thời gian nộp", "Họ và tên", "Email học viên", "Chủ điểm", "Số câu đúng", "Tổng số câu", "Điểm (%)"]);
  }
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.submittedAt,
    data.studentName,
    data.studentEmail,
    data.topicTitle,
    data.correctCount,
    data.totalQuestions,
    data.scorePercent + "%"
  ]);
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export default function App() {
  // Firebase Auth User
  const [fbUser, setFbUser] = useState(null);

  // Student Profile State (Email Login Gate)
  const [studentProfile, setStudentProfile] = useState(null); // { name, email, classGroup }
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginClass, setLoginClass] = useState('');
  const [loginError, setLoginError] = useState('');

  // Teacher Dashboard & Google Sheets Webhook Config
  const [allStudentRecords, setAllStudentRecords] = useState([]);
  const [teacherTopicFilter, setTeacherTopicFilter] = useState('ALL');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [webhookInput, setWebhookInput] = useState('');
  const [showScriptModal, setShowScriptModal] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Active page state: 'home' | 'teacher' | topic id
  const [activePage, setActivePage] = useState('home');

  // Student answers stored per topic: { [topicId]: { [questionId]: optionIndex } }
  const [answersByTopic, setAnswersByTopic] = useState({});

  // Submission status per topic: { [topicId]: boolean }
  const [submittedByTopic, setSubmittedByTopic] = useState({});

  // Filter states inside topic view
  const [activeExerciseTab, setActiveExerciseTab] = useState('ALL');
  const [reviewFilter, setReviewFilter] = useState('ALL');

  // Custom non-blocking confirmation modal state
  const [confirmModal, setConfirmModal] = useState({
    open: false,
    type: null,
    title: '',
    message: ''
  });

  // Toast notification state
  const [toastMsg, setToastMsg] = useState('');

  // Question refs for smooth scrolling
  const questionRefs = useRef({});

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg('');
    }, 3500);
  };

  // ==========================================================================
  // 1. FIREBASE AUTHENTICATION INITIALIZATION (RULE 3)
  // ==========================================================================
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Firebase Auth error:', err);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFbUser(user);
    });
    return () => unsubscribe();
  }, []);

  // ==========================================================================
  // 2. LISTEN TO ALL STUDENT PROGRESS & SHARED GOOGLE SHEETS WEBHOOK CONFIG
  // ==========================================================================
  useEffect(() => {
    if (!fbUser) return;

    // Listen to all student records in public data collection (RULE 1 & RULE 2)
    const recordsCol = collection(db, 'artifacts', appId, 'public', 'data', 'student_progress');
    const unsubRecords = onSnapshot(
      recordsCol,
      (snapshot) => {
        const list = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() });
        });
        // Sort in memory by updatedAt descending
        list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        setAllStudentRecords(list);

        // If current student is logged in, sync their saved answers & submission status
        if (studentProfile?.email) {
          const myDocId = emailToDocId(studentProfile.email);
          const myRecord = list.find((r) => r.id === myDocId);
          if (myRecord) {
            if (myRecord.answersByTopic) {
              setAnswersByTopic(myRecord.answersByTopic);
            }
            if (myRecord.submittedByTopic) {
              setSubmittedByTopic(myRecord.submittedByTopic);
            }
          }
        }
      },
      (error) => {
        console.error('Error fetching student progress:', error);
      }
    );

    // Listen to teacher settings (Google Apps Script Webhook URL)
    const settingsDoc = doc(db, 'artifacts', appId, 'public', 'data', 'center_settings', 'sheets_config');
    const unsubSettings = onSnapshot(
      settingsDoc,
      (docSnap) => {
        if (docSnap.exists()) {
          const url = docSnap.data().webhookUrl || '';
          setWebhookUrl(url);
          setWebhookInput(url);
        }
      },
      (error) => {
        console.error('Error fetching settings:', error);
      }
    );

    return () => {
      unsubRecords();
      unsubSettings();
    };
  }, [fbUser, studentProfile?.email]);

  // ==========================================================================
  // 3. SYNC CURRENT STUDENT PROGRESS TO FIRESTORE
  // ==========================================================================
  const syncStudentToFirestore = async (
    profile,
    nextAnswersByTopic,
    nextSubmittedByTopic,
    latestSubmissionSummary = null
  ) => {
    if (!fbUser || !profile?.email) return;
    try {
      const docId = emailToDocId(profile.email);
      const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'student_progress', docId);

      // Compute summary per topic for easy teacher tracking
      const topicSummaries = {};
      GRAMMAR_TOPICS.forEach((t) => {
        const ansMap = nextAnswersByTopic[t.id] || {};
        const total = t.questions.length;
        const answeredCount = t.questions.filter((q) => ansMap[q.id] !== undefined).length;
        const isDone = !!nextSubmittedByTopic[t.id];
        let correctCount = 0;
        if (isDone) {
          t.questions.forEach((q) => {
            if (ansMap[q.id] === q.a) correctCount++;
          });
        }
        topicSummaries[t.id] = {
          topicTitle: `${t.title} (${t.viTitle})`,
          answeredCount,
          totalQuestions: total,
          progressPercent: Math.round((answeredCount / total) * 100),
          submitted: isDone,
          correctCount,
          scorePercent: isDone ? Math.round((correctCount / total) * 100) : null
        };
      });

      const payload = {
        studentName: profile.name,
        studentEmail: profile.email.toLowerCase(),
        classGroup: profile.classGroup || 'Lớp TOEIC Ms Ha',
        answersByTopic: nextAnswersByTopic,
        submittedByTopic: nextSubmittedByTopic,
        topicSummaries,
        updatedAt: Date.now(),
        updatedAtText: new Date().toLocaleString('vi-VN')
      };

      if (latestSubmissionSummary) {
        payload.lastSubmission = latestSubmissionSummary;
      }

      await setDoc(docRef, payload, { merge: true });
    } catch (err) {
      console.error('Error saving progress to Firestore:', err);
    }
  };

  // Handle Student Email Login Submit
  const handleStudentLogin = async (e) => {
    e.preventDefault();
    const cleanName = loginName.trim();
    const cleanEmail = loginEmail.trim().toLowerCase();
    const cleanClass = loginClass.trim() || 'Lớp TOEIC Ms Ha';

    if (!cleanName) {
      setLoginError('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setLoginError('Vui lòng nhập đúng định dạng địa chỉ Email (ví dụ: tenban@gmail.com).');
      return;
    }

    setLoginError('');
    const profile = { name: cleanName, email: cleanEmail, classGroup: cleanClass };
    setStudentProfile(profile);

    // Check if student already has saved progress in Firestore
    const existing = allStudentRecords.find((r) => r.id === emailToDocId(cleanEmail));
    if (existing) {
      setAnswersByTopic(existing.answersByTopic || {});
      setSubmittedByTopic(existing.submittedByTopic || {});
      showToast(`Chào mừng ${cleanName} quay trở lại! Hệ thống đã khôi phục tiến độ của bạn.`);
    } else {
      setAnswersByTopic({});
      setSubmittedByTopic({});
      await syncStudentToFirestore(profile, {}, {});
      showToast(`Đăng nhập thành công! Chào ${cleanName}.`);
    }
  };

  const handleLogout = () => {
    setStudentProfile(null);
    setAnswersByTopic({});
    setSubmittedByTopic({});
    setActivePage('home');
  };

  // Switch page handler
  const navigateToTopic = (topicId) => {
    setActivePage(topicId);
    setActiveExerciseTab('ALL');
    setReviewFilter('ALL');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTopic = useMemo(
    () => GRAMMAR_TOPICS.find((t) => t.id === activePage) || null,
    [activePage]
  );

  // Current topic answers & submission flag
  const currentAnswers = currentTopic ? answersByTopic[currentTopic.id] || {} : {};
  const isSubmitted = currentTopic ? !!submittedByTopic[currentTopic.id] : false;

  // Select an option (blocked once submitted) & auto-sync progress to teacher
  const handleSelectOption = (questionId, optionIdx) => {
    if (!currentTopic || isSubmitted) return;
    const nextAnswers = {
      ...answersByTopic,
      [currentTopic.id]: {
        ...(answersByTopic[currentTopic.id] || {}),
        [questionId]: optionIdx
      }
    };
    setAnswersByTopic(nextAnswers);
    if (studentProfile) {
      syncStudentToFirestore(studentProfile, nextAnswers, submittedByTopic);
    }
  };

  // Topic progress calculations
  const topicStats = useMemo(() => {
    if (!currentTopic) return null;
    const total = currentTopic.questions.length;
    const answeredCount = currentTopic.questions.filter(
      (q) => currentAnswers[q.id] !== undefined
    ).length;
    const percentage = total > 0 ? Math.round((answeredCount / total) * 1000) / 10 : 0;
    const rawRatio = total > 0 ? answeredCount / total : 0;
    const requiredCount = Math.ceil(total * 0.9);
    const remainingToUnlock = Math.max(0, requiredCount - answeredCount);
    const canSubmit = rawRatio >= 0.9;

    let correctCount = 0;
    let wrongCount = 0;
    if (isSubmitted) {
      currentTopic.questions.forEach((q) => {
        const chosen = currentAnswers[q.id];
        if (chosen === q.a) {
          correctCount++;
        } else if (chosen !== undefined) {
          wrongCount++;
        }
      });
    }

    const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    return {
      total,
      answeredCount,
      percentage,
      requiredCount,
      remainingToUnlock,
      canSubmit,
      correctCount,
      wrongCount,
      unansweredCount: total - answeredCount,
      scorePercent
    };
  }, [currentTopic, currentAnswers, isSubmitted]);

  // Available exercise sub-tabs for current topic
  const exerciseSections = useMemo(() => {
    if (!currentTopic || !currentTopic.hasExercises) return [];
    const set = new Set(currentTopic.questions.map((q) => q.section));
    return Array.from(set);
  }, [currentTopic]);

  // Filtered questions to display
  const displayedQuestions = useMemo(() => {
    if (!currentTopic) return [];
    return currentTopic.questions.filter((q) => {
      if (activeExerciseTab !== 'ALL' && q.section !== activeExerciseTab) {
        return false;
      }
      if (isSubmitted) {
        const chosen = currentAnswers[q.id];
        if (reviewFilter === 'WRONG') return chosen !== undefined && chosen !== q.a;
        if (reviewFilter === 'CORRECT') return chosen === q.a;
        if (reviewFilter === 'UNANSWERED') return chosen === undefined;
      }
      return true;
    });
  }, [currentTopic, activeExerciseTab, isSubmitted, reviewFilter, currentAnswers]);

  // Handle submit confirmation
  const triggerSubmit = () => {
    if (!topicStats?.canSubmit) return;
    setConfirmModal({
      open: true,
      type: 'submit',
      title: 'Xác nhận nộp bài & gửi kết quả',
      message: `Bạn đã hoàn thành ${topicStats.answeredCount}/${topicStats.total} câu (${topicStats.percentage}%). Sau khi nộp bài, hệ thống sẽ tự động chấm điểm, hiển thị đáp án chi tiết và gửi kết quả về bảng theo dõi của giáo viên.`
    });
  };

  const triggerReset = () => {
    setConfirmModal({
      open: true,
      type: 'reset',
      title: 'Làm lại chủ điểm này?',
      message: 'Toàn bộ đáp án bạn đã chọn ở chủ điểm này sẽ được xóa để bạn luyện tập lại từ đầu.'
    });
  };

  const handleConfirmAction = async () => {
    if (!currentTopic) return;
    if (confirmModal.type === 'submit') {
      const nextSubmitted = {
        ...submittedByTopic,
        [currentTopic.id]: true
      };
      setSubmittedByTopic(nextSubmitted);
      setActiveExerciseTab('ALL');
      setReviewFilter('ALL');
      setConfirmModal({ open: false, type: null, title: '', message: '' });
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Calculate final score to save & push to Google Sheets Webhook if configured
      let correctCount = 0;
      currentTopic.questions.forEach((q) => {
        if (currentAnswers[q.id] === q.a) correctCount++;
      });
      const totalQuestions = currentTopic.questions.length;
      const scorePercent = Math.round((correctCount / totalQuestions) * 100);
      const submittedAt = new Date().toLocaleString('vi-VN');

      const submissionData = {
        studentName: studentProfile?.name || 'Học viên',
        studentEmail: studentProfile?.email || '',
        classGroup: studentProfile?.classGroup || '',
        topicId: currentTopic.id,
        topicTitle: `${currentTopic.title} (${currentTopic.viTitle})`,
        correctCount,
        totalQuestions,
        scorePercent,
        submittedAt
      };

      if (studentProfile) {
        await syncStudentToFirestore(
          studentProfile,
          answersByTopic,
          nextSubmitted,
          submissionData
        );
      }

      // If teacher configured a Google Apps Script Webhook URL, send directly to Google Sheets
      if (webhookUrl) {
        try {
          await fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submissionData)
          });
        } catch (err) {
          console.error('Webhook push error:', err);
        }
      }

      showToast('Đã nộp bài thành công! Điểm số đã được gửi về cho giáo viên.');
    } else if (confirmModal.type === 'reset') {
      const nextAnswers = {
        ...answersByTopic,
        [currentTopic.id]: {}
      };
      const nextSubmitted = {
        ...submittedByTopic,
        [currentTopic.id]: false
      };
      setAnswersByTopic(nextAnswers);
      setSubmittedByTopic(nextSubmitted);
      setActiveExerciseTab('ALL');
      setReviewFilter('ALL');
      setConfirmModal({ open: false, type: null, title: '', message: '' });
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (studentProfile) {
        await syncStudentToFirestore(studentProfile, nextAnswers, nextSubmitted);
      }
      showToast('Đã đặt lại bài làm. Chúc bạn ôn tập tốt!');
    }
  };

  // Save Google Apps Script Webhook URL for Teacher
  const handleSaveWebhook = async (e) => {
    e.preventDefault();
    if (!fbUser) return;
    try {
      const settingsDoc = doc(db, 'artifacts', appId, 'public', 'data', 'center_settings', 'sheets_config');
      await setDoc(settingsDoc, { webhookUrl: webhookInput.trim() }, { merge: true });
      setWebhookUrl(webhookInput.trim());
      showToast('Đã lưu liên kết Google Sheets Webhook thành công!');
    } catch (err) {
      console.error('Error saving webhook:', err);
    }
  };

  // Export Teacher Progress Table to CSV (opens directly in Google Sheets / Excel)
  const handleExportCSV = () => {
    const headers = [
      'Họ và tên',
      'Email',
      'Lớp / Nhóm',
      'Chủ điểm 1: Thì & Bị động',
      'Chủ điểm 2: Danh động từ & Phân từ',
      'Chủ điểm 3: Liên từ - Giới từ - Đại từ',
      'Chủ điểm 4: Mệnh đề quan hệ',
      'Chủ điểm 5: Từ loại',
      'Cập nhật gần nhất'
    ];

    const rows = allStudentRecords.map((rec) => {
      const sums = rec.topicSummaries || {};
      const formatCell = (topicId) => {
        const s = sums[topicId];
        if (!s || s.answeredCount === 0) return 'Chưa làm';
        if (s.submitted) {
          return `Đã nộp: ${s.correctCount}/${s.totalQuestions} (${s.scorePercent}%)`;
        }
        return `Đang làm: ${s.answeredCount}/${s.totalQuestions} (${s.progressPercent}%)`;
      };

      return [
        `"${(rec.studentName || '').replace(/"/g, '""')}"`,
        `"${(rec.studentEmail || '').replace(/"/g, '""')}"`,
        `"${(rec.classGroup || '').replace(/"/g, '""')}"`,
        `"${formatCell('tense-passive')}"`,
        `"${formatCell('gerunds-participles')}"`,
        `"${formatCell('conj-prep-pron')}"`,
        `"${formatCell('relative-clause')}"`,
        `"${formatCell('word-form')}"`,
        `"${rec.updatedAtText || ''}"`
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `Bao_Cao_Tien_Do_MsHaTOEIC_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file báo cáo CSV! Bạn có thể mở trực tiếp bằng Google Sheets.');
  };

  const scrollToQuestion = (qId) => {
    const el = questionRefs.current[qId];
    if (el) {
      const yOffset = -150;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const getScoreFeedback = (pct) => {
    if (pct >= 90) {
      return {
        label: 'Xuất sắc! Đạt chuẩn mục tiêu 850+ TOEIC',
        sub: 'Bạn nắm cực kỳ chắc chắn cấu trúc ngữ pháp của chủ điểm này.',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
      };
    }
    if (pct >= 75) {
      return {
        label: 'Khá tốt! Nền tảng vững vàng',
        sub: 'Hãy rà soát lại các câu làm sai bên dưới để tối ưu điểm số Part 5 nhé.',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
      };
    }
    if (pct >= 50) {
      return {
        label: 'Đạt mức trung bình - Cần củng cố thêm',
        sub: 'Bạn đã hiểu cơ bản nhưng vẫn còn bẫy ngữ pháp chưa nhận diện được.',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
      };
    }
    return {
      label: 'Cần ôn tập kỹ lý thuyết chủ điểm này',
      sub: 'Đừng lo! Hãy xem kỹ từng đáp án đúng bên dưới và làm lại bài tập để ghi nhớ sâu hơn.',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200'
    };
  };

  // Filtered student list for Teacher Dashboard
  const filteredTeacherRecords = useMemo(() => {
    return allStudentRecords.filter((rec) => {
      const matchesSearch =
        !teacherSearch.trim() ||
        (rec.studentName || '').toLowerCase().includes(teacherSearch.toLowerCase()) ||
        (rec.studentEmail || '').toLowerCase().includes(teacherSearch.toLowerCase()) ||
        (rec.classGroup || '').toLowerCase().includes(teacherSearch.toLowerCase());

      if (!matchesSearch) return false;
      if (teacherTopicFilter === 'ALL') return true;
      const sum = rec.topicSummaries?.[teacherTopicFilter];
      return sum && sum.answeredCount > 0;
    });
  }, [allStudentRecords, teacherSearch, teacherTopicFilter]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* ====================================================================
          TOP HEADER / HEADLINE WITH MS HA TOEIC LOGO ON TOP LEFT
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            {/* Top-left Brand Logo */}
            <MsHaToeicLogo onClick={() => navigateToTopic('home')} />

            {/* Top Navigation Links for Desktop */}
            {studentProfile && (
              <nav className="hidden xl:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/70">
                <button
                  onClick={() => navigateToTopic('home')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                    activePage === 'home'
                      ? 'bg-white text-[#5B2C83] shadow-sm'
                      : 'text-slate-600 hover:text-[#5B2C83] hover:bg-white/60'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Trang chủ</span>
                </button>

                {GRAMMAR_TOPICS.map((topic, idx) => {
                  const isCurrent = activePage === topic.id;
                  const topicDone = !!submittedByTopic[topic.id];
                  const ansCount = Object.keys(answersByTopic[topic.id] || {}).length;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => navigateToTopic(topic.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold transition-all ${
                        isCurrent
                          ? 'bg-[#5B2C83] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#5B2C83] hover:bg-white/70'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-extrabold ${
                          isCurrent
                            ? 'bg-white/20 text-white'
                            : topicDone
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {topicDone ? '✓' : idx + 1}
                      </span>
                      <span className="truncate max-w-[110px]">{topic.viTitle}</span>
                      {!topicDone && ansCount > 0 && (
                        <span
                          className={`text-[10px] px-1 py-0.2 rounded-full ${
                            isCurrent
                              ? 'bg-orange-400 text-white'
                              : 'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {Math.round((ansCount / topic.questions.length) * 100)}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Right User Info & Teacher Dashboard Button */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateToTopic('teacher')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                  activePage === 'teacher'
                    ? 'bg-[#5B2C83] text-white border-[#5B2C83] shadow-sm'
                    : 'bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100'
                }`}
                title="Xem bảng tổng hợp tiến độ và điểm số của tất cả học viên"
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Theo dõi Giáo viên</span>
                <span className="sm:hidden">Giáo viên</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    activePage === 'teacher'
                      ? 'bg-white/20 text-white'
                      : 'bg-orange-200 text-orange-900'
                  }`}
                >
                  {allStudentRecords.length}
                </span>
              </button>

              {studentProfile && (
                <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 pl-3 pr-1.5 py-1 rounded-xl">
                  <div className="hidden md:flex flex-col text-right leading-tight">
                    <span className="text-xs font-extrabold text-[#5B2C83] truncate max-w-[130px]">
                      {studentProfile.name}
                    </span>
                    <span className="text-[10px] text-slate-500 truncate max-w-[130px]">
                      {studentProfile.email}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-1.5 rounded-lg bg-white text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors"
                    title="Đăng xuất / Đổi tài khoản học viên"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile / Tablet Horizontal Topic Switcher Bar */}
          {studentProfile && (
            <div className="flex xl:hidden items-center gap-2 overflow-x-auto py-2.5 border-t border-slate-100 no-scrollbar">
              <button
                onClick={() => navigateToTopic('home')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activePage === 'home'
                    ? 'bg-[#5B2C83] text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Trang chủ
              </button>
              {GRAMMAR_TOPICS.map((topic, idx) => {
                const isCurrent = activePage === topic.id;
                const topicDone = !!submittedByTopic[topic.id];
                return (
                  <button
                    key={topic.id}
                    onClick={() => navigateToTopic(topic.id)}
                    className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      isCurrent
                        ? 'bg-[#5B2C83] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <span>
                      {idx + 1}. {topic.viTitle}
                    </span>
                    {topicDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT AREA
      ==================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* ==================================================================
            VIEW A: TEACHER TRACKING DASHBOARD & GOOGLE SHEETS EXPORT
        ================================================================== */}
        {activePage === 'teacher' ? (
          <div className="space-y-6">
            {/* Teacher Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#5B2C83] text-xs font-bold">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Cổng Quản Lý Giáo Viên - Ms Ha TOEIC</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Theo Dõi Tiến Độ & Kết Quả Học Viên
                  </h1>
                  <p className="text-sm text-slate-600">
                    Hệ thống tự động cập nhật theo thời gian thực ngay khi học viên chọn đáp án và nộp bài.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {studentProfile && (
                    <button
                      onClick={() => navigateToTopic('home')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Quay lại bài tập</span>
                    </button>
                  )}

                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Xuất file Google Sheets (.CSV)</span>
                  </button>
                </div>
              </div>

              {/* Google Sheets Live Webhook Integration Box */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-[#5B2C83]" />
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Tự động gửi từng lượt nộp bài thẳng vào Google Sheet của bạn
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowScriptModal(true)}
                    className="text-xs font-bold text-[#F58220] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Xem hướng dẫn lấy link Google Sheet (3 bước đơn giản)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>

                <form onSubmit={handleSaveWebhook} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="url"
                    value={webhookInput}
                    onChange={(e) => setWebhookInput(e.target.value)}
                    placeholder="Dán link Google Apps Script Web App URL vào đây (https://script.google.com/macros/s/...)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#5B2C83]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#5B2C83] text-white text-sm font-bold hover:bg-[#49216b] transition-colors flex-shrink-0"
                  >
                    Lưu kết nối Sheet
                  </button>
                </form>
                {webhookUrl && (
                  <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      Đang kích hoạt tự động đẩy dữ liệu sang Google Sheets khi học viên nộp bài!
                    </span>
                  </p>
                )}
              </div>
            </div>

            {/* Filter & Search Bar for Student Records */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={teacherSearch}
                  onChange={(e) => setTeacherSearch(e.target.value)}
                  placeholder="Tìm học viên theo họ tên, email hoặc lớp..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:border-[#5B2C83]"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto">
                <select
                  value={teacherTopicFilter}
                  onChange={(e) => setTeacherTopicFilter(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#5B2C83]"
                >
                  <option value="ALL">Tất cả 5 chủ điểm ngữ pháp</option>
                  {GRAMMAR_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code}: {t.viTitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Student Progress Data Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {filteredTeacherRecords.length === 0 ? (
                <div className="p-12 text-center space-y-2">
                  <Users className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-base font-bold text-slate-700">
                    Chưa có dữ liệu học viên nào
                  </h3>
                  <p className="text-sm text-slate-500">
                    Khi học viên đăng nhập email và bắt đầu làm bài, tiến độ và điểm số sẽ tự động hiển thị tại đây.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold text-slate-600 uppercase">
                        <th className="py-3.5 px-4">Học viên</th>
                        {GRAMMAR_TOPICS.map((t, i) => (
                          <th key={t.id} className="py-3.5 px-3 min-w-[145px]">
                            <div>CĐ {i + 1}: {t.viTitle}</div>
                            <div className="text-[10px] font-normal text-slate-400">
                              ({t.questions.length} câu)
                            </div>
                          </th>
                        ))}
                        <th className="py-3.5 px-4 min-w-[140px]">Cập nhật lúc</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredTeacherRecords.map((rec) => {
                        const sums = rec.topicSummaries || {};
                        return (
                          <tr key={rec.id} className="hover:bg-purple-50/30 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="font-extrabold text-slate-900">
                                {rec.studentName}
                              </div>
                              <div className="text-xs text-slate-500">{rec.studentEmail}</div>
                              {rec.classGroup && (
                                <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-[#5B2C83]">
                                  {rec.classGroup}
                                </span>
                              )}
                            </td>

                            {GRAMMAR_TOPICS.map((t) => {
                              const s = sums[t.id];
                              if (!s || s.answeredCount === 0) {
                                return (
                                  <td key={t.id} className="py-3.5 px-3">
                                    <span className="text-xs text-slate-400 italic">
                                      Chưa làm
                                    </span>
                                  </td>
                                );
                              }
                              if (s.submitted) {
                                return (
                                  <td key={t.id} className="py-3.5 px-3">
                                    <div className="inline-flex flex-col px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
                                      <span className="text-xs font-extrabold text-emerald-800">
                                        {s.correctCount}/{s.totalQuestions} câu ({s.scorePercent}%)
                                      </span>
                                      <span className="text-[10px] font-semibold text-emerald-600">
                                        ✓ Đã nộp bài
                                      </span>
                                    </div>
                                  </td>
                                );
                              }
                              return (
                                <td key={t.id} className="py-3.5 px-3">
                                  <div className="inline-flex flex-col px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200">
                                    <span className="text-xs font-bold text-amber-800">
                                      {s.answeredCount}/{s.totalQuestions} câu ({s.progressPercent}%)
                                    </span>
                                    <span className="text-[10px] text-amber-600">
                                      Đang làm bài...
                                    </span>
                                  </div>
                                </td>
                              );
                            })}

                            <td className="py-3.5 px-4 text-xs text-slate-500">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                <span>{rec.updatedAtText || '-'}</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : !studentProfile ? (
          /* ==================================================================
             VIEW B: STUDENT EMAIL LOGIN GATE (REQUIRED BEFORE DOING EXERCISES)
          ================================================================== */
          <div className="max-w-lg mx-auto my-6 sm:my-12">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-br from-[#4A1D73] via-[#5B2C83] to-[#7C3AED] p-7 text-white text-center space-y-2">
                <div className="w-14 h-14 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-2 border border-white/20">
                  <GraduationCap className="w-8 h-8 text-orange-300" />
                </div>
                <h1 className="text-2xl font-extrabold">
                  Đăng Nhập Học Viên
                </h1>
                <p className="text-xs sm:text-sm text-purple-100">
                  Vui lòng nhập Họ tên và Email của bạn để hệ thống lưu tiến độ làm bài và gửi kết quả chấm điểm về cho giáo viên Ms Ha TOEIC.
                </p>
              </div>

              <form onSubmit={handleStudentLogin} className="p-6 sm:p-8 space-y-4">
                {loginError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-700">
                    {loginError}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Họ và tên học viên <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#5B2C83] focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Địa chỉ Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Ví dụ: nguyenvanan@gmail.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#5B2C83] focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Dùng đúng Email này ở lần sau để khôi phục bài đang làm dở.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Lớp học (Không bắt buộc)
                  </label>
                  <input
                    type="text"
                    value={loginClass}
                    onChange={(e) => setLoginClass(e.target.value)}
                    placeholder="Ví dụ: TOEIC Tối 2-4-6"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:border-[#5B2C83] focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-[#5B2C83] to-[#F58220] hover:opacity-95 shadow-lg shadow-purple-500/20 transition-all cursor-pointer mt-2"
                >
                  Vào Làm Bài Tập Ngữ Pháp
                </button>
              </form>
            </div>
          </div>
        ) : activePage === 'home' ? (
          /* ================================================================
             PAGE 0: TOPIC HUB / LANDING PAGE (LOGGED-IN STUDENT)
          ================================================================ */
          <div className="space-y-8">
            {/* Hero Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4A1D73] via-[#5B2C83] to-[#7C3AED] text-white p-6 sm:p-10 shadow-xl">
              <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#F58220]/20 blur-2xl pointer-events-none" />
              <div className="absolute right-10 bottom-0 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs sm:text-sm font-medium text-orange-200">
                  <Sparkles className="w-4 h-4 text-[#F58220]" />
                  <span>
                    Xin chào, <strong>{studentProfile.name}</strong> ({studentProfile.email})
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Luyện Tập Ngữ Pháp TOEIC Theo Chuyên Đề
                </h1>

                <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
                  Chọn một chủ điểm ngữ pháp bên dưới để mở trang làm bài tập trực tiếp. Bạn cần hoàn thành tối thiểu{' '}
                  <span className="font-bold text-orange-300 underline decoration-orange-400">
                    90% số câu hỏi
                  </span>{' '}
                  của mỗi chuyên đề để mở khóa nút <strong>Nộp bài</strong>. Kết quả chấm điểm sẽ tự động gửi về cho giáo viên.
                </p>

                <div className="pt-2 flex flex-wrap gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl">
                    <BookOpen className="w-4 h-4 text-orange-300" />
                    <span>5 Chuyên đề trọng tâm</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl">
                    <ListChecks className="w-4 h-4 text-orange-300" />
                    <span>
                      Tổng cộng{' '}
                      {GRAMMAR_TOPICS.reduce((acc, t) => acc + t.questions.length, 0)} câu hỏi chuẩn đề thi
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl">
                    <Lock className="w-4 h-4 text-orange-300" />
                    <span>Bảo mật đáp án trước khi nộp</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Grammar Topic Cards Grid */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Danh Sách 5 Chủ Điểm Ngữ Pháp
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Click vào từng chủ điểm để vào trang làm bài tập riêng biệt
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {GRAMMAR_TOPICS.map((topic) => {
                  const ansMap = answersByTopic[topic.id] || {};
                  const ansCount = topic.questions.filter((q) => ansMap[q.id] !== undefined).length;
                  const total = topic.questions.length;
                  const pct = Math.round((ansCount / total) * 100);
                  const done = !!submittedByTopic[topic.id];

                  let correctCount = 0;
                  if (done) {
                    topic.questions.forEach((q) => {
                      if (ansMap[q.id] === q.a) correctCount++;
                    });
                  }

                  return (
                    <div
                      key={topic.id}
                      onClick={() => navigateToTopic(topic.id)}
                      className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#5B2C83]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        <div className={`h-2 w-full bg-gradient-to-r ${topic.color}`} />

                        <div className="p-6">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${topic.badgeBg}`}>
                              {topic.code}
                            </span>
                            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                              {total} câu hỏi
                            </span>
                          </div>

                          <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#5B2C83] transition-colors">
                            {topic.title}
                          </h3>
                          <p className="text-sm font-semibold text-[#F58220] mt-0.5">
                            {topic.viTitle}
                          </p>

                          <p className="text-sm text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                            {topic.description}
                          </p>

                          {topic.hasExercises && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {Array.from(new Set(topic.questions.map((q) => q.section))).map((sec) => (
                                <span
                                  key={sec}
                                  className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200"
                                >
                                  {sec}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-2 space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-500">
                              {done ? 'Kết quả đã nộp:' : 'Tiến độ làm bài:'}
                            </span>
                            <span className={done ? 'text-emerald-600' : 'text-[#5B2C83]'}>
                              {done
                                ? `${correctCount}/${total} câu đúng (${Math.round(
                                    (correctCount / total) * 100
                                  )}%)`
                                : `${ansCount}/${total} câu (${pct}%)`}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                done
                                  ? 'bg-emerald-500'
                                  : pct >= 90
                                  ? 'bg-[#F58220]'
                                  : 'bg-[#5B2C83]'
                              }`}
                              style={{ width: `${done ? 100 : pct}%` }}
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                            done
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white'
                              : 'bg-purple-50 text-[#5B2C83] border border-purple-200 group-hover:bg-[#5B2C83] group-hover:text-white'
                          }`}
                        >
                          <span>
                            {done
                              ? 'Xem lại bài làm & đáp án'
                              : ansCount > 0
                              ? 'Tiếp tục làm bài'
                              : 'Bắt đầu làm bài'}
                          </span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* ================================================================
             DEDICATED GRAMMAR TOPIC PRACTICE PAGE
          ================================================================ */
          <div className="space-y-6">
            {/* Breadcrumb & Topic Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <button
                      onClick={() => navigateToTopic('home')}
                      className="hover:text-[#5B2C83] flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Danh sách chuyên đề</span>
                    </button>
                    <span>/</span>
                    <span className="text-[#5B2C83]">{currentTopic.code}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {currentTopic.title}{' '}
                    <span className="text-[#F58220] font-bold text-xl sm:text-2xl">
                      ({currentTopic.viTitle})
                    </span>
                  </h1>
                  <p className="text-sm text-slate-600 max-w-3xl">{currentTopic.description}</p>
                </div>

                {/* Topic Action / Reset Button */}
                <div className="flex items-center gap-2.5">
                  {isSubmitted && (
                    <button
                      onClick={triggerReset}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Làm lại chủ điểm này</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Exercise Sub-tabs (for Topic 3 & Topic 5 which have Exercise 1, 2, 3) */}
              {currentTopic.hasExercises && (
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Lọc phần bài tập:</span>
                  </span>
                  <button
                    onClick={() => setActiveExerciseTab('ALL')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                      activeExerciseTab === 'ALL'
                        ? 'bg-[#5B2C83] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Tất cả ({currentTopic.questions.length} câu)
                  </button>
                  {exerciseSections.map((sec) => {
                    const secQuestions = currentTopic.questions.filter((q) => q.section === sec);
                    const secDone = secQuestions.filter(
                      (q) => currentAnswers[q.id] !== undefined
                    ).length;
                    return (
                      <button
                        key={sec}
                        onClick={() => setActiveExerciseTab(sec)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                          activeExerciseTab === sec
                            ? 'bg-[#5B2C83] text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        <span>{sec}</span>
                        <span
                          className={`text-[11px] px-1.5 py-0.2 rounded ${
                            activeExerciseTab === sec
                              ? 'bg-white/20 text-white'
                              : 'bg-white text-slate-600'
                          }`}
                        >
                          {secDone}/{secQuestions.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* POST-SUBMISSION SCOREBOARD BANNER */}
            {isSubmitted && topicStats && (
              <div className="bg-white rounded-2xl border-2 border-[#5B2C83]/20 p-6 sm:p-8 shadow-md">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#5B2C83] to-[#F58220] text-white flex flex-col items-center justify-center flex-shrink-0 shadow-lg">
                      <Award className="w-7 h-7 sm:w-8 sm:h-8 mb-0.5" />
                      <span className="text-base sm:text-lg font-extrabold leading-none">
                        {topicStats.scorePercent}%
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${
                          getScoreFeedback(topicStats.scorePercent).badgeColor
                        }`}
                      >
                        {getScoreFeedback(topicStats.scorePercent).label}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        Kết quả của {studentProfile.name}: Đúng {topicStats.correctCount} / {topicStats.total} câu
                      </h2>
                      <p className="text-sm text-slate-600">
                        {getScoreFeedback(topicStats.scorePercent).sub}
                      </p>
                    </div>
                  </div>

                  {/* Score Breakdown Counters */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center min-w-[90px]">
                      <div className="text-xl sm:text-2xl font-extrabold text-emerald-700">
                        {topicStats.correctCount}
                      </div>
                      <div className="text-xs font-semibold text-emerald-600">Câu đúng</div>
                    </div>
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-center min-w-[90px]">
                      <div className="text-xl sm:text-2xl font-extrabold text-rose-700">
                        {topicStats.wrongCount}
                      </div>
                      <div className="text-xs font-semibold text-rose-600">Câu sai</div>
                    </div>
                    <div className="bg-slate-100 border border-slate-200 rounded-xl p-3 text-center min-w-[90px]">
                      <div className="text-xl sm:text-2xl font-extrabold text-slate-700">
                        {topicStats.unansweredCount}
                      </div>
                      <div className="text-xs font-semibold text-slate-500">Chưa làm</div>
                    </div>
                  </div>
                </div>

                {/* Review Filter Pills */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1 mr-1">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Xem chi tiết:</span>
                  </span>
                  {[
                    { id: 'ALL', label: `Tất cả (${topicStats.total})` },
                    { id: 'WRONG', label: `Câu làm sai (${topicStats.wrongCount})` },
                    { id: 'CORRECT', label: `Câu làm đúng (${topicStats.correctCount})` },
                    { id: 'UNANSWERED', label: `Câu bỏ trống (${topicStats.unansweredCount})` }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setReviewFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                        reviewFilter === tab.id
                          ? 'bg-[#5B2C83] text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STICKY PROGRESS BAR & 90% UNLOCK SUBMIT GATE */}
            {!isSubmitted && topicStats && (
              <div className="sticky top-[104px] xl:top-[81px] z-30 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-md p-4 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                      <span className="text-slate-700">
                        Tiến độ hoàn thành:{' '}
                        <span className="text-[#5B2C83]">
                          {topicStats.answeredCount} / {topicStats.total} câu
                        </span>{' '}
                        ({topicStats.percentage}%)
                      </span>
                      <span
                        className={
                          topicStats.canSubmit ? 'text-emerald-600' : 'text-[#F58220]'
                        }
                      >
                        {topicStats.canSubmit
                          ? '✓ Đã đạt mốc ≥ 90% - Sẵn sàng nộp bài!'
                          : `Mốc mở khóa: 90% (${topicStats.requiredCount} câu)`}
                      </span>
                    </div>

                    <div className="relative w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          topicStats.canSubmit
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                            : 'bg-gradient-to-r from-[#5B2C83] to-[#F58220]'
                        }`}
                        style={{ width: `${Math.min(100, topicStats.percentage)}%` }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-slate-900/40"
                        style={{ left: '90%' }}
                        title="Mốc 90% để mở khóa nút Nộp bài"
                      />
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    {topicStats.canSubmit ? (
                      <button
                        onClick={triggerSubmit}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-[#F58220] to-[#EA580C] hover:from-[#e07112] hover:to-[#d44a06] shadow-lg shadow-orange-500/25 transform hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        <Unlock className="w-4 h-4" />
                        <span>Nộp bài & Chấm điểm</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold select-none">
                        <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>
                          Làm thêm{' '}
                          <strong className="text-[#5B2C83]">
                            {topicStats.remainingToUnlock} câu
                          </strong>{' '}
                          nữa (đạt 90%) để mở khóa nút Nộp bài
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TWO-COLUMN WORKSPACE: QUESTIONS LIST + QUICK NAVIGATOR PALETTE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT COLUMN: QUESTION CARDS */}
              <div className="lg:col-span-8 space-y-4">
                {displayedQuestions.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
                    <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
                    <p className="text-slate-600 font-semibold">
                      Không có câu hỏi nào trong mục lọc này.
                    </p>
                  </div>
                ) : (
                  displayedQuestions.map((item) => {
                    const selectedIdx = currentAnswers[item.id];
                    const isAnswered = selectedIdx !== undefined;
                    const isCorrect = isSubmitted && selectedIdx === item.a;
                    const isWrong = isSubmitted && isAnswered && selectedIdx !== item.a;
                    const isUnansweredAfterSubmit = isSubmitted && !isAnswered;

                    let cardBorder = 'border-slate-200 hover:border-slate-300';
                    if (!isSubmitted && isAnswered) {
                      cardBorder = 'border-purple-300 bg-purple-50/15';
                    } else if (isCorrect) {
                      cardBorder = 'border-emerald-400 bg-emerald-50/20';
                    } else if (isWrong) {
                      cardBorder = 'border-rose-400 bg-rose-50/20';
                    } else if (isUnansweredAfterSubmit) {
                      cardBorder = 'border-amber-300 bg-amber-50/20';
                    }

                    return (
                      <div
                        key={item.id}
                        ref={(el) => (questionRefs.current[item.id] = el)}
                        className={`bg-white rounded-2xl border-2 p-5 sm:p-6 shadow-sm transition-all ${cardBorder}`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                                isCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : isWrong
                                  ? 'bg-rose-600 text-white'
                                  : isAnswered
                                  ? 'bg-[#5B2C83] text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              Câu {item.num}
                            </span>
                            {currentTopic.hasExercises && (
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                                {item.section}
                              </span>
                            )}
                          </div>

                          {isSubmitted ? (
                            isCorrect ? (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Chính xác</span>
                              </span>
                            ) : isWrong ? (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full">
                                <XCircle className="w-3.5 h-3.5" />
                                <span>
                                  Sai (Đáp án đúng: {OPTION_LETTERS[item.a]})
                                </span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full">
                                <span>
                                  Chưa làm (Đáp án đúng: {OPTION_LETTERS[item.a]})
                                </span>
                              </span>
                            )
                          ) : (
                            <span className="text-xs font-medium text-slate-400">
                              {isAnswered ? 'Đã chọn đáp án' : 'Chưa chọn'}
                            </span>
                          )}
                        </div>

                        <p className="text-base sm:text-[17px] font-semibold text-slate-900 leading-relaxed mb-4">
                          {item.q}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.o.map((optText, optIdx) => {
                            const isChosen = selectedIdx === optIdx;
                            const isRightAnswer = item.a === optIdx;

                            let optStyle =
                              'border-slate-200 bg-white hover:bg-slate-50 hover:border-purple-300 text-slate-700';
                            let badgeStyle = 'bg-slate-100 text-slate-600';

                            if (!isSubmitted) {
                              if (isChosen) {
                                optStyle =
                                  'border-[#5B2C83] bg-purple-50 text-[#5B2C83] font-semibold shadow-sm';
                                badgeStyle = 'bg-[#5B2C83] text-white';
                              }
                            } else {
                              if (isRightAnswer) {
                                optStyle =
                                  'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                                badgeStyle = 'bg-emerald-600 text-white';
                              } else if (isChosen && !isRightAnswer) {
                                optStyle =
                                  'border-rose-500 bg-rose-50 text-rose-900 font-semibold line-through decoration-rose-400';
                                badgeStyle = 'bg-rose-600 text-white';
                              } else {
                                optStyle =
                                  'border-slate-100 bg-slate-50/50 text-slate-400 opacity-75';
                                badgeStyle = 'bg-slate-100 text-slate-400';
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={isSubmitted}
                                onClick={() => handleSelectOption(item.id, optIdx)}
                                className={`flex items-center justify-between gap-3 p-3 rounded-xl border-2 text-left text-sm sm:text-[15px] transition-all ${optStyle} ${
                                  isSubmitted ? 'cursor-default' : 'cursor-pointer'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0 transition-colors ${badgeStyle}`}
                                  >
                                    {OPTION_LETTERS[optIdx]}
                                  </span>
                                  <span className="truncate">{optText}</span>
                                </div>

                                {!isSubmitted && isChosen && (
                                  <Check className="w-4 h-4 text-[#5B2C83] flex-shrink-0" />
                                )}
                                {isSubmitted && isRightAnswer && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                )}
                                {isSubmitted && isChosen && !isRightAnswer && (
                                  <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}

                {/* Bottom Submit Box at end of Question List */}
                {!isSubmitted && topicStats && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Hoàn thành bài tập chủ điểm {currentTopic.viTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        {topicStats.canSubmit
                          ? `Bạn đã hoàn thành ${topicStats.percentage}% bài tập. Bấm nút bên cạnh để hệ thống tự động chấm điểm.`
                          : `Bạn mới hoàn thành ${topicStats.answeredCount}/${topicStats.total} câu (${topicStats.percentage}%). Hãy làm thêm ít nhất ${topicStats.remainingToUnlock} câu nữa để mở khóa nút Nộp bài.`}
                      </p>
                    </div>
                    {topicStats.canSubmit ? (
                      <button
                        onClick={triggerSubmit}
                        className="w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-[#F58220] to-[#EA580C] hover:from-[#e07112] hover:to-[#d44a06] shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
                      >
                        <Unlock className="w-4 h-4" />
                        <span>Nộp bài & Chấm điểm</span>
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                      >
                        <Lock className="w-4 h-4" />
                        <span>Chưa đủ 90% để nộp bài</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: QUICK QUESTION NAVIGATOR PALETTE */}
              <aside className="lg:col-span-4 lg:sticky lg:top-[185px] space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#5B2C83]" />
                      <span>Bảng theo dõi câu hỏi</span>
                    </h3>
                    <span className="text-xs font-bold text-slate-500">
                      {topicStats?.answeredCount}/{topicStats?.total}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-slate-500 mb-3 pb-3 border-b border-slate-100">
                    {!isSubmitted ? (
                      <>
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded bg-[#5B2C83] inline-block" />
                          Đã làm
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block" />
                          Chưa làm
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
                          Đúng
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded bg-rose-500 inline-block" />
                          Sai
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 rounded bg-amber-300 inline-block" />
                          Bỏ trống
                        </span>
                      </>
                    )}
                  </div>

                  <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
                    {currentTopic.questions.map((q) => {
                      const chosen = currentAnswers[q.id];
                      const done = chosen !== undefined;
                      let btnClass =
                        'bg-slate-100 text-slate-600 hover:bg-purple-100 hover:text-[#5B2C83] border border-slate-200';

                      if (!isSubmitted) {
                        if (done) {
                          btnClass = 'bg-[#5B2C83] text-white border border-[#5B2C83] shadow-xs';
                        }
                      } else {
                        if (chosen === q.a) {
                          btnClass = 'bg-emerald-500 text-white border border-emerald-600';
                        } else if (done) {
                          btnClass = 'bg-rose-500 text-white border border-rose-600';
                        } else {
                          btnClass = 'bg-amber-200 text-amber-900 border border-amber-300';
                        }
                      }

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => {
                            setActiveExerciseTab('ALL');
                            setReviewFilter('ALL');
                            setTimeout(() => scrollToQuestion(q.id), 40);
                          }}
                          title={
                            currentTopic.hasExercises
                              ? `${q.section} - Câu ${q.num}`
                              : `Câu ${q.num}`
                          }
                          className={`h-8 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${btnClass}`}
                        >
                          {q.num}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      Click vào số câu để di chuyển nhanh
                    </span>
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5B2C83] hover:text-[#F58220] transition-colors"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                      <span>Lên đầu trang</span>
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#5B2C83]">Ms Ha TOEIC</span>
            <span>- English Language Center | Hệ thống luyện tập ngữ pháp trực tuyến</span>
          </div>
          <div>
            <span>Hoàn thành ≥ 90% mỗi chuyên đề để nộp bài & gửi điểm tự động</span>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          CUSTOM CONFIRMATION MODAL
      ==================================================================== */}
      {confirmModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  confirmModal.type === 'submit'
                    ? 'bg-orange-100 text-[#F58220]'
                    : 'bg-rose-100 text-rose-600'
                }`}
              >
                {confirmModal.type === 'submit' ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <RotateCcw className="w-6 h-6" />
                )}
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{confirmModal.title}</h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{confirmModal.message}</p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  setConfirmModal({ open: false, type: null, title: '', message: '' })
                }
                className="px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className={`px-5 py-2.5 rounded-xl text-sm font-extrabold text-white shadow-md transition-all ${
                  confirmModal.type === 'submit'
                    ? 'bg-gradient-to-r from-[#F58220] to-[#EA580C] hover:opacity-95'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {confirmModal.type === 'submit' ? 'Đồng ý nộp bài' : 'Đồng ý làm lại'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          GOOGLE APPS SCRIPT HELPER MODAL FOR TEACHER
      ==================================================================== */}
      {showScriptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                Hướng dẫn nối tự động vào Google Sheets (3 bước)
              </h3>
              <button
                onClick={() => setShowScriptModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                Đóng ✕
              </button>
            </div>

            <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                Mở <strong>Google Sheets</strong> tạo một trang tính mới → chọn menu{' '}
                <strong>Tiện ích mở rộng (Extensions) → Apps Script</strong>.
              </li>
              <li>
                Xóa toàn bộ chữ có sẵn và dán đoạn mã dưới đây vào, sau đó bấm{' '}
                <strong>Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment) → Ứng dụng web (Web app)</strong>{' '}
                (chọn quyền truy cập: <em>Bất kỳ ai / Anyone</em>).
              </li>
              <li>
                Copy đường link Web App được cấp và dán vào ô <strong>Lưu kết nối Sheet</strong> trên website này.
              </li>
            </ol>

            <div className="relative bg-slate-900 text-slate-100 rounded-xl p-4 text-xs font-mono overflow-x-auto">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET);
                  setCopiedScript(true);
                  setTimeout(() => setCopiedScript(false), 2000);
                }}
                className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-sans font-bold"
              >
                {copiedScript ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedScript ? 'Đã copy' : 'Copy mã'}</span>
              </button>
              <pre className="pt-4">{APPS_SCRIPT_SNIPPET}</pre>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TOAST MESSAGE
      ==================================================================== */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2.5 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
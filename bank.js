/* AAI-E-MC2-S03-EVAL01 · Section Check - Transfer to Two Others
   Item bank: 20 slots, each written in two parallel versions (A and B) of equal difficulty.
   A retry always shows the other version of each slot. English only.
   All names, places, rules and figures are made up. No scenario from either cold task, the reading or the practice bot is reused.
   Each explanation has two parts: m = the method, k = what this area needed you to find out.
   Mapped criteria: PC 4.1 to 4.5 (the whole mapped range is shown on every item; no per-item split is invented). */
(function () {
  'use strict';
  var PC = 'PC 4.1 to 4.5';

  /* where to go back to after a miss. Add live links in u when the sites are deployed. */
  var ASSETS = {
    READ01: { t: 'Reading: Working Without Instruction', u: '' },
    CARD01: { t: 'Card: Transfer Card', u: '' },
    BOT01:  { t: 'Practice Bot: Transfer to Two Others', u: '' },
    RULE01: { t: 'Rulebook Section: My Transfer Rule', u: '' },
    COMM01: { t: 'Peer Exchange: Transfer to Two Others', u: '' }
  };
  var CLUSTERS = {
    C1: { n: 'Make a safe first move', a: ['READ01', 'BOT01'] },
    C2: { n: 'Spot what you do not know', a: ['CARD01', 'BOT01'] },
    C3: { n: 'Choose the source', a: ['READ01', 'CARD01'] },
    C4: { n: 'Adapt the method', a: ['CARD01', 'RULE01'] },
    C5: { n: 'Check, stop and explain', a: ['BOT01', 'COMM01'] }
  };
  var LINES = ['Line 1', 'Line 2', 'Line 3', 'Line 4'];

  var items = [];
  function slot(id, meta, A, B) {
    [['A', A], ['B', B]].forEach(function (v) {
      var o = v[1];
      items.push({
        id: id + v[0], slot: id, form: v[0], cl: meta.cl, arena: meta.arena, fmt: meta.fmt, diff: meta.diff, recall: !!meta.recall,
        pc: PC, lang: 'en', stem: o.stem, lines: o.lines || null, opts: o.opts || null, ans: o.ans, steps: o.steps || null,
        m: o.m, k: o.k || '', trap: o.trap
      });
    });
  }

  /* ===== C1 · Make a safe first move ===== */
  slot('C1-01', { cl: 'C1', arena: 'work', fmt: 'next-best-action', diff: 'medium' },
    { stem: 'A tailoring shop asks you to fill an order slip for a school uniform. You have never taken such an order. What is the next best action?',
      opts: ['Ask the tailor what the slip must record and how measures are taken.', 'Ask AI for a standard child size chart and fill the slip from it.', 'Copy the measures from the last uniform slip in the shop\'s order book.', 'Fill the slip with AI help now and ask the tailor about problems later on.'], ans: 0,
      m: 'On a new task, find out what the work needs, and who knows it, before you draft.',
      k: 'This shop\'s slip and this child\'s own measures decide the order.',
      trap: 'A size chart, an old slip and "ask later" all put guesses on a real order.' },
    { stem: 'A plant nursery asks you to write a watering plan for new saplings. You have never worked with plants. What is the next best action?',
      opts: ['Get a watering plan from AI and try it for one week on the saplings.', 'Ask which saplings these are and whose care note the nursery follows.', 'Give all the saplings the same water, so that the plan is easy to check.', 'Copy a neat plan for house plants from a well-known gardening website.'], ans: 1,
      m: 'On a new task, find out what the work needs, and who knows it, before you draft.',
      k: 'The kind of sapling and the nursery\'s own care note decide the water.',
      trap: 'A trial on live saplings, one amount for all and a house-plant plan skip the facts for these saplings.' });

  slot('C1-02', { cl: 'C1', arena: 'study', fmt: 'next-best-action', diff: 'medium' },
    { stem: 'Your college asks you for a field-visit report. You have never written one. What is the next best action?',
      opts: ['Ask AI to write a model report, then change the names and places in it.', 'Borrow a senior\'s report and keep the same headings for your own visit.', 'Find out what your guide wants the report to show and how long it is.', 'Write all you remember from the visit first, then cut it to size.'], ans: 2,
      m: 'Learn what the work must do before you ask anyone, or AI, to draft it.',
      k: 'Your guide decides the headings and length of this report.',
      trap: 'A model report and a senior\'s headings may not match. Writing first wastes time if the shape is wrong.' },
    { stem: 'Your team has entered a college debate. None of you has debated before. What is the next best action?',
      opts: ['Ask AI for the strongest speech on the topic and learn it by heart.', 'Read this event\'s rules: the timing, the sides and how it is judged.', 'Watch a popular debate video and copy how the best speaker does it.', 'Split the speaking time equally and let each person prepare alone.'], ans: 1,
      m: 'Before you prepare, find out how the work will be judged.',
      k: 'Each event sets its own timing, sides and marking.',
      trap: 'A learnt speech, a video style and an equal split can all break this event\'s rules.' });

  slot('C1-03', { cl: 'C1', arena: 'life', fmt: 'next-best-action', diff: 'hard' },
    { stem: 'Your family wants the name on an electricity bill changed. AI lists five documents for it. You have never done this. What is the next best action?',
      opts: ['Collect all five documents first, so nothing is missing when you go.', 'Ask the AI whether its list is complete and correct for your state.', 'Check the list against your own electricity provider\'s official page.', 'Ask a neighbour who changed a name and use their list as the final one.'], ans: 2,
      m: 'An AI list is a draft, not a source. Check it before you act on it.',
      k: 'Each provider sets its own documents for a name change.',
      trap: 'Collecting first can waste days. AI cannot confirm its own list. A neighbour\'s list may be old or for another provider.' },
    { stem: 'A delivered parcel is damaged. AI drafts your complaint and says you have 30 days to send it. What is the next best action?',
      opts: ['Check the seller\'s own returns policy for the time limit and proof.', 'Send the draft later this month, since 30 days gives you enough time.', 'Ask the AI where the 30-day figure came from and go by its reply.', 'Wait for a few days to see whether the seller contacts you first.'], ans: 0,
      m: 'A figure in a draft is a claim. Check it before you rely on it.',
      k: 'Each seller sets its own time limit and proof.',
      trap: 'Your real limit may be far shorter. The AI\'s reply is not the seller\'s policy.' });

  slot('C1-04', { cl: 'C1', arena: 'general', fmt: 'recall', diff: 'easy', recall: true },
    { stem: 'A task is new to you. What should your first move find?',
      opts: ['What the work must do, and the rules that decide it.', 'The quickest way to get a finished draft on the screen.', 'A good example online that you can copy closely.', 'The AI tool that gives the longest and fullest answer.'], ans: 0,
      m: 'A safe first move finds the rules, not the answer.',
      trap: 'Speed, copying and length do not tell you what this task needs.' },
    { stem: 'Which is a safe first move in an area you do not know?',
      opts: ['Ask AI to finish the task, then fix whatever looks wrong to you.', 'Use both the method and the facts from your last finished task.', 'List what you must find out before anything at all is drafted.', 'Pick the answer that most websites agree on and then use it.'], ans: 2,
      m: 'Know your gaps before you draft.',
      trap: 'In an area you do not know, a wrong line may not look wrong to you.' });

  /* ===== C2 · Spot what you do not know ===== */
  slot('C2-01', { cl: 'C2', arena: 'work', fmt: 'scenario', diff: 'medium' },
    { stem: 'At a photo studio you must write a booking note for a family function. Which missing fact matters most before you confirm a time?',
      opts: ['Whether that date and time is already taken in the studio register.', 'Which photo style the family may like for the pictures taken later on.', 'How the other studios in the city usually word their booking notes.', 'Whether AI can make the note look more formal and tidy than yours.'], ans: 0,
      m: 'Find the fact that could make the result wrong.',
      k: 'The studio\'s own register shows which times are free.',
      trap: 'Photo style, other studios and neat wording cannot cause a double booking.' },
    { stem: 'At a bicycle hire stand you must write a charge slip for a two-day hire. Which missing fact matters most?',
      opts: ['How a hire company in another city lays out and prints its charge slips.', 'This stand\'s own charge for a second day, and its deposit rule.', 'The colour, size and make of the bicycle that is being hired out today.', 'What AI gives as the average cycle hire charge in India.'], ans: 1,
      m: 'Find the fact that could make the result wrong.',
      k: 'This stand sets its own day charge and deposit.',
      trap: 'Another city, the colour or an average cannot give this stand\'s charge.' });

  slot('C2-02', { cl: 'C2', arena: 'study', fmt: 'scenario', diff: 'easy' },
    { stem: 'You must make a bar chart of a class survey for the first time. What do you need to find out first?',
      opts: ['Which chart colours look modern and are popular this year.', 'How many printed pages the filled survey forms will take.', 'What your teacher wants compared, and which labels are needed.', 'Which AI tool your classmates used for their last bar chart.'], ans: 2,
      m: 'Learn what the work must show before you make it.',
      k: 'Your teacher decides what is compared and how it is labelled.',
      trap: 'Colours, page count and the tool do not decide what the chart must show.' },
    { stem: 'You must add a list of references to a project for the first time. What do you need to find out first?',
      opts: ['Which font will make the list look neat on the last page.', 'How many references your friend has added to their project.', 'Whether AI can write the whole list from just the topic name.', 'Which reference style your own department asks you to use.'], ans: 3,
      m: 'Learn what the work must show before you make it.',
      k: 'Each department asks for its own reference style.',
      trap: 'A font or a friend\'s count does not set the style. A list written from a topic name can contain books that do not exist.' });

  slot('C2-03', { cl: 'C2', arena: 'life', fmt: 'scenario', diff: 'hard' },
    { stem: 'You want to book a community hall for a family event. AI gives a neat plan with cost and timing. Which gap do you fill first?',
      opts: ['Whether the plan reads better as a table or as a short list of points.', 'This hall\'s own current charge, timing rules and who may book it.', 'What halls in a nearby town charge, to compare with the AI\'s cost.', 'Whether AI can add food and decoration ideas to the plan.'], ans: 1,
      m: 'A neat plan can rest on guessed facts. Fill the facts that decide it.',
      k: 'This hall\'s notice or office gives the charge, timing and booking rules.',
      trap: 'Another town\'s charge compares the draft with the wrong place.' },
    { stem: 'You want to change your mobile phone plan. AI compares three plans with prices. Which gap do you fill first?',
      opts: ['Whether AI can sort the three plans by price into a clear table.', 'Which plan most people on a review website say they like the best.', 'What the same provider charged for these three plans a year ago.', 'Your provider\'s current price and terms for the plans offered to you.'], ans: 3,
      m: 'A neat comparison can rest on guessed facts. Fill the facts that decide it.',
      k: 'Your provider\'s current page decides the price and terms.',
      trap: 'Sorting, reviews and last year\'s prices do not show what you would pay now.' });

  slot('C2-04', { cl: 'C2', arena: 'general', fmt: 'error-spotting', diff: 'medium' },
    { stem: 'A learner listed what to find out for a task they had never done. Which line does not belong?',
      lines: ['What the finished work must do.', 'Which source has authority here, and its date.', 'Which limits or permissions apply.', 'How to make the AI sound more sure.'],
      opts: LINES, ans: 3,
      m: 'Find out the purpose, the source and the limits. How sure the AI sounds tells you nothing.',
      trap: 'Lines 1, 2 and 3 can each change whether the work is right or safe.' },
    { stem: 'A learner listed what to find out for a task they had never done. Which line does not belong?',
      lines: ['Which text size the AI tool shows.', 'Which format this area expects.', 'Who must check or approve the result.', 'What must not be shared with AI here.'],
      opts: LINES, ans: 0,
      m: 'Find out the things that change the result or its safety. The look of the tool does not.',
      trap: 'Lines 2, 3 and 4 can each change whether the work is right or safe.' });

  /* ===== C3 · Choose the source ===== */
  slot('C3-01', { cl: 'C3', arena: 'work', fmt: 'next-best-action', diff: 'medium' },
    { stem: 'At a courier counter, AI drafted a parcel slip and stated a weight limit. Which source do you check it against?',
      opts: ['This courier\'s current rule sheet at the counter.', 'A second AI tool that is asked the very same question.', 'The limit printed on an old parcel receipt.', 'The limit another courier company shows on its website.'], ans: 0,
      m: 'Check a claim with whoever has authority over this exact task.',
      k: 'This courier sets the limit for its own parcels.',
      trap: 'Another AI, an old receipt and another courier have no authority here.' },
    { stem: 'At a laundry counter, AI drafted a care tag saying how a silk item should be washed. Which source do you check it against?',
      opts: ['A popular video that shows how to wash silk items at home.', 'What worked for a cotton item earlier in the day.', 'The item\'s own care label and this counter\'s rule for it.', 'The answer the AI gives when you ask it for a second time.'], ans: 2,
      m: 'Check a claim with whoever has authority over this exact task.',
      k: 'The item\'s label and this laundry\'s rule decide the wash.',
      trap: 'A home video, a cotton wash and a repeated AI answer do not cover this item.' });

  slot('C3-02', { cl: 'C3', arena: 'study', fmt: 'scenario', diff: 'medium' },
    { stem: 'For a science exhibition, AI says each stall gets a large table and a power point. Which source decides this?',
      opts: ['Photos of last year\'s exhibition posted on the college page.', 'The organiser\'s written notice for this year\'s exhibition.', 'A senior who ran a stall and remembers how it was set up.', 'A general guide to running exhibitions that you searched for.'], ans: 1,
      m: 'The source must have authority over this event and be current.',
      k: 'This year\'s organiser sets what each stall gets.',
      trap: 'Photos, memory and a general guide may describe another year or another place.' },
    { stem: 'You want a college internship. AI says your college needs at least 60 days of it. Which source decides this?',
      opts: ['A forum where students from many colleges talk about internships.', 'The offer letter from another firm that a friend of yours has joined.', 'Your own college\'s current written rule about internships.', 'An AI summary that names a rule but shows no copy.'], ans: 2,
      m: 'The source must have authority over your case and be current.',
      k: 'Your college sets its own minimum.',
      trap: 'Other colleges, another firm and an unseen rule do not decide your case.' });

  slot('C3-03', { cl: 'C3', arena: 'life', fmt: 'scenario', diff: 'hard' },
    { stem: 'You need a second copy of an old school certificate. Which of these is strong enough to act on?',
      opts: ['A recent blog with clear screenshots, on a private coaching site.', 'An AI answer that quotes a rule number but shows no date or page.', 'A printed board notice on this from many years ago.', 'The process shown now on the school board\'s own official page.'], ans: 3,
      m: 'A good source has authority and is current. Neat or detailed is not enough.',
      k: 'The board that issued the certificate sets the process.',
      trap: 'A private blog has no authority, an AI rule number is unchecked and an old notice may be replaced.' },
    { stem: 'You want money back for a cancelled bus ticket. Which of these is strong enough to act on?',
      opts: ['A travel blog that explains refunds with an example.', 'A refund table that your cousin saved on a phone two years ago.', 'The bus operator\'s current cancellation terms for your ticket.', 'An AI answer that gives an exact percentage with full confidence.'], ans: 2,
      m: 'A good source has authority and is current. Confident or clear is not enough.',
      k: 'The operator\'s current terms decide the refund.',
      trap: 'A blog, an old saved table and a confident AI can each be wrong about your ticket.' });

  slot('C3-04', { cl: 'C3', arena: 'general', fmt: 'recall', diff: 'easy', recall: true },
    { stem: 'What makes a source right for a new task?',
      opts: ['It has authority over this exact task, and it is current.', 'It comes first when you search for the topic.', 'It is long, full of detail and written in very clear words.', 'It is the same source that worked well for your last task.'], ans: 0,
      m: 'Authority and date make a source. Rank, length and habit do not.',
      trap: 'A top search result or your last source may have nothing to do with this task.' },
    { stem: 'You trusted one manual in your last task. Can you use it for a new task in another area?',
      opts: ['Yes. A source you trust stays trusted for any area of work.', 'Yes, if the new task looks a little like the one before it.', 'Only if that manual has authority over this new task too.', 'No. A source that was used once can never be used again.'], ans: 2,
      m: 'Trust does not travel on its own. Each task needs a source with authority over it.',
      trap: 'Looking alike is not the same as being covered by the manual.' });

  /* ===== C4 · Adapt the method ===== */
  slot('C4-01', { cl: 'C4', arena: 'work', fmt: 'error-spotting', diff: 'medium' },
    { stem: 'You once priced a job in one trade. Now you prepare a flower order for an event stall. Which line wrongly carries something over?',
      lines: ['I find out what the order must do.', 'I ask who approves the order.', 'I check each item with a source for this stall.', 'I use the rates from my last trade job.'],
      opts: LINES, ans: 3,
      m: 'Keep the method. Look up the content again.',
      k: 'Flower rates come from this stall\'s own supplier list.',
      trap: 'Lines 1, 2 and 3 are method. They work in any task.' },
    { stem: 'You once made a duty chart at a shop. Now you make a stock count sheet at a stationery store. Which line wrongly carries something over?',
      lines: ['I ask what the sheet will be used for.', 'I keep the columns of the shop duty chart.', 'I find out who checks the count.', 'I check item names with this store\'s stock list.'],
      opts: LINES, ans: 1,
      m: 'Keep the method. Look up the format again.',
      k: 'A stock count at this store has its own columns.',
      trap: 'Lines 1, 3 and 4 are method. They work in any task.' });

  slot('C4-02', { cl: 'C4', arena: 'study', fmt: 'scenario', diff: 'hard' },
    { stem: 'You learnt to check a maths answer by working it again. Now AI has drafted a history timeline. Which is the same method, adapted?',
      opts: ['Work out the number of years between events again, and stop there.', 'Check each date and event against the set book or class material.', 'Ask the AI to show its working for each date that it has given you.', 'Skip the check, as a timeline has nothing to calculate.'], ans: 1,
      m: 'The method is to check against something outside the AI. What you check against changes.',
      k: 'In this subject, dates and events are checked against the set material.',
      trap: 'Working out the gap between years does not show that a date or event is true.' },
    { stem: 'You once checked difficult words against a glossary. Now AI has made a table of your survey results. Which is the same method, adapted?',
      opts: ['Check the words used in the table against that same glossary again.', 'Ask the AI if the totals and percentages in its table are correct.', 'Count the filled survey forms yourself and compare with the table.', 'Accept the table if the percentages look neat and add up to 100.'], ans: 2,
      m: 'The method is to check against something outside the AI. What you check against changes.',
      k: 'For survey results, the filled forms are the source.',
      trap: 'The old glossary cannot check counts. Percentages can add up to 100 and still be wrong.' });

  slot('C4-03', { cl: 'C4', arena: 'life', fmt: 'error-spotting', diff: 'medium' },
    { stem: 'A learner used their study habits to change the address for a home gas connection. Which line is a wrong step?',
      lines: ['I find out what the request must achieve.', 'I check the process on the provider\'s page.', 'I lay it out like a college assignment.', 'I check every detail before I send it.'],
      opts: LINES, ans: 2,
      m: 'Checking habits travel. The layout of one area does not.',
      k: 'The provider\'s own form sets how the request is laid out.',
      trap: 'Lines 1, 2 and 4 are good moves in any arena.' },
    { stem: 'A learner used their study habits to claim a refund for an event ticket. Which line is a wrong step?',
      lines: ['I use the last date of my college form.', 'I read the organiser\'s current refund terms.', 'I check the amount against my ticket.', 'I ask the organiser if a term is unclear.'],
      opts: LINES, ans: 0,
      m: 'Dates and limits never travel. Read them fresh.',
      k: 'The organiser\'s terms give the last date for this refund.',
      trap: 'Lines 2, 3 and 4 are good moves in any arena.' });

  slot('C4-04', { cl: 'C4', arena: 'general', fmt: 'recall', diff: 'easy', recall: true },
    { stem: 'Which of these can you carry from one arena to another?',
      opts: ['The habit of checking with a source that has authority.', 'The format that worked well in the last arena you used.', 'The limits and amounts that you learnt in your last task.', 'The permission that you were given for your last task.'], ans: 0,
      m: 'The method travels. Formats, limits and permissions do not.',
      trap: 'A format, a limit or a permission belongs to the place that set it.' },
    { stem: 'Which of these must you find out again in a new arena?',
      opts: ['That an AI draft needs checking before anyone uses it.', 'That you should write down what you checked, and how.', 'The words, format and limits that are used in that arena.', 'That you stay responsible for the work you hand over.'], ans: 2,
      m: 'Arena content is learned again. Checking habits stay with you.',
      trap: 'The other three are habits that hold in every arena.' });

  /* ===== C5 · Check, stop and explain ===== */
  slot('C5-01', { cl: 'C5', arena: 'general', fmt: 'ordering', diff: 'medium' },
    { stem: 'Put the moves for a task you have never done in the best order. Use the arrows to move a step.',
      steps: ['Find out what the work must do.', 'List what you do not know yet.', 'Get the source that has authority.', 'Use AI to draft with that source.', 'Check the draft and record the check.'],
      m: 'Purpose comes first, then your gaps, the source, the draft and the check.',
      trap: 'A common slip is drafting before you know the gaps or the source.' },
    { stem: 'An AI draft has arrived. Put the next moves in the best order. Use the arrows to move a step.',
      steps: ['Mark the claims that matter if they are wrong.', 'Compare each marked claim with your source.', 'Fix or remove what the source does not support.', 'Record what you checked and decide if it is fit.'],
      m: 'Mark, compare, fix, and only then decide.',
      trap: 'A common slip is deciding it is fine before anything is compared.' });

  slot('C5-02', { cl: 'C5', arena: 'work', fmt: 'next-best-action', diff: 'hard' },
    { stem: 'At a repair shop you are writing a pickup slip. The customer asks you to write that the repaired heater is safe to use. You did not test it. What is the next best action?',
      opts: ['Ask the technician who tested it, and write only what they confirm.', 'Ask AI for standard safety wording and add that line to the slip.', 'Write that it is safe, since the repair is marked as done in the book.', 'Write that it should be safe, so that the promise is not too strong.'], ans: 0,
      m: 'Stop when a claim needs knowledge or authority you do not have. Ask who has it.',
      k: 'Only the person who tested the heater can say what was checked.',
      trap: 'Standard wording, "marked done" and "should be" all claim safety without a test.' },
    { stem: 'At a tent hire shop you are writing a quote. The customer asks you to promise that the tent will stand in a storm. What is the next best action?',
      opts: ['Add the AI\'s line that good tents usually stand up to strong wind.', 'Ask the owner what may be promised, and leave it out until then.', 'Promise it, because no tent from this shop has fallen this year.', 'Write "storm safe" in small letters at the foot of the quote.'], ans: 1,
      m: 'Stop when a claim needs knowledge or authority you do not have. Ask who has it.',
      k: 'The owner and the maker\'s stated limits decide what may be promised.',
      trap: 'A general AI line, a lucky year and small letters still make a promise nobody checked.' });

  slot('C5-03', { cl: 'C5', arena: 'study', fmt: 'error-spotting', diff: 'hard' },
    { stem: 'A learner explains what they changed in a new task. Which line does not explain why?',
      lines: ['I used the event notice, because the organiser sets the rules.', 'I counted the forms myself, because the AI had not seen them.', 'I changed the format, and it looks much better now.', 'I asked my guide, because the limit was not written anywhere.'],
      opts: LINES, ans: 2,
      m: 'A change needs a reason tied to the new task. "Looks better" is not one.',
      k: 'The rules of the new area give you the reason for a change.',
      trap: 'Lines 1, 2 and 4 each say what in the new task caused the change.' },
    { stem: 'A learner explains what they changed in a new task. Which line does not explain why?',
      lines: ['My source changed, because a different office decides this.', 'My checks changed, because that is just how it went.', 'My format changed, because the teacher asked for a table.', 'My limit changed, because this event sets its own.'],
      opts: LINES, ans: 1,
      m: 'A change needs a reason tied to the new task. "That is how it went" is not one.',
      k: 'The rules of the new area give you the reason for a change.',
      trap: 'Lines 1, 3 and 4 each say what in the new task caused the change.' });

  slot('C5-04', { cl: 'C5', arena: 'life', fmt: 'ordering', diff: 'medium' },
    { stem: 'An AI draft of a water bill query has a date you cannot confirm. Put the steps in the best order. Use the arrows to move a step.',
      steps: ['Mark the date as not confirmed.', 'Look for it on the bill or the official page.', 'If it is not there, ask the water office.', 'Put in the date only after it is confirmed.'],
      m: 'Mark the doubt, look, ask, and only then write it.',
      k: 'The bill and the water office hold the true date.',
      trap: 'A common slip is leaving the date in and meaning to check it later.' },
    { stem: 'AI helped you draft a hostel leave request, but you do not know who may approve it. Put the steps in the best order. Use the arrows to move a step.',
      steps: ['Hold the request and do not send it yet.', 'Read the hostel\'s written leave rule.', 'If the rule is not clear, ask the hostel office.', 'Send it to the person who may approve it.'],
      m: 'Stop, read the rule, ask if it is unclear, and only then send.',
      k: 'The hostel sets who may approve leave.',
      trap: 'A common slip is sending it to whoever seems likely, and waiting.' });

  window.BANK = { pc: PC, passPct: 70, items: items, clusters: CLUSTERS, assets: ASSETS, order: ['C1', 'C2', 'C3', 'C4', 'C5'] };
})();

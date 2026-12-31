/* Shared English <-> Hinglish toggle & persistence for all course pages (synced with Home via sessionStorage 'gradmy-lang'). */
(() => {
  const HI = {
    /* Header & nav */
    'What you build': 'Aap kya banayenge',
    'Tools': 'Tools',
    'Projects': 'Projects',
    'Careers': 'Careers',
    'Questions': 'Sawaal',
    'Book a free demo': 'Free demo lein',
    'Gradmy, home page': 'Gradmy, home page',
    'Language': 'Bhasha',

    /* Hero titles, ledes, tips & facts */
    'Social Media Marketing': 'Social Media Marketing',
    'Performance Marketing': 'Performance Marketing',
    'Advanced Digital Marketing': 'Advanced Digital Marketing',
    'Frontend Development': 'Frontend Development',
    'Backend Development': 'Backend Development',
    'Full Stack Development': 'Full Stack Development',
    'Python Development': 'Python Development',
    'AI Prompt Engineering': 'AI Prompt Engineering',
    'and AI Skill Development': 'aur AI Skill Development',

    'Anyone can post. This course teaches you to plan, create and grow a page that people come back to.':
      'Post to koi bhi kar sakta hai. Ye course aapko aisa page plan, create aur grow karna sikhata hai jahan log baar-baar aayein.',
    'Learn to spend a small ad budget carefully, read the results, and move the money to what works.':
      'Chhote ad budget ko samajhdari se kharch karna, results padhna, aur paisa sahi jagah lagana seekhein.',
    'Search, content, ads and follow-up, planned together for one goal. This is the complete marketing course.':
      'Search, content, ads aur follow-up — sab ek hi goal ke liye plan karein. Ye complete marketing course hai.',
    'Every website has a design that people see and code that they don’t. This course teaches you both.':
      'Har website mein ek design hota hai jo log dekhte hain aur code jo peeche chalta hai. Ye course aapko dono sikhata hai.',
    'When you tap a button in an app, a server and a database do the work. This course teaches you to build that part.':
      'Jab aap app mein button tap karte hain, to server aur database kaam karte hain. Ye course aapko wahi banana sikhata hai.',
    'Learn to build a complete web app on your own: the screen, the server, the database, and the AI inside it.':
      'Apne dam par poori web app banana seekhein: screen, server, database aur uske andar AI features.',
    'Give the boring work to a script. Learn Python by sorting files, cleaning data and building small apps.':
      'Boring kaam script ko dein. Files sort karke, data clean karke aur chhoti apps banakar Python seekhein.',
    'Learn how to use AI properly: ask clearly, check the answer, and turn it into a tool for daily work.':
      'AI ko sahi tarike se use karna seekhein: saaf sawaal poochein, jawaab check karein, aur roz ke kaam ka tool banayein.',

    'Move over the page to see the thinking behind it.': 'Page par cursor le jaayein aur peeche ki soch dekhein.',
    'Move over the website to see its code.': 'Website par cursor le jaayein aur uska code dekhein.',
    'Move over the parts to see their code.': 'Parts par cursor le jaayein aur unka code dekhein.',
    'Move over a floor to see its code. Press Order now to send an order down.':
      'Kisi floor par cursor le jaayein aur code dekhein. Order bhejne ke liye Order now dabayein.',
    'Press a block to switch it off and see the answer change.': 'Kisi block ko off karke dekhein jawaab kaise badalta hai.',
    'Press a channel to send visitors to the website.': 'Website par visitors bhejne ke liye kisi channel par click karein.',
    'Press an ad to send ₹100 to it.': '₹100 bhejne ke liye kisi ad par click karein.',
    'Press the code to run it.': 'Code run karne ke liye us par click karein.',
    'Touch an ad to send ₹100 to it.': '₹100 bhejne ke liye ad ko touch karein.',

    'Duration': 'Duration',
    'Practice': 'Practice',
    'AI tools': 'AI tools',
    'Support': 'Support',
    'At the end': 'Course ke ant mein',
    'Live projects': 'Live projects',
    'Part of the course': 'Course ka hissa',
    '1:1 mentorship': '1:1 mentorship',
    'Certificate': 'Certificate',
    '1 month': '1 mahina',
    '3 months': '3 mahine',
    '6 months': '6 mahine',
    '13 weeks': '13 hafte',
    '14 weeks': '14 hafte',
    '26 weeks': '26 hafte',

    /* Section headings & UI */
    'The tools you will use': 'Jo tools aap use karenge',
    'What you could build by the end': 'Ant tak aap kya bana sakte hain',
    'Try it in the playground': 'Playground mein try karein',
    'Sample projects, made to show the level at each stage.':
      'Har stage ka level dikhane ke liye banaye gaye sample projects.',
    'First class': 'Pehli class',
    'Last class': 'Aakhiri class',
    'Where this course can take you': 'Ye course aapko kahan le ja sakta hai',
    'Four roles to prepare for, and the work you would do in each.':
      'Chaar roles jinki aap taiyaari karenge, aur har role ka kaam.',
    'Before you join': 'Join karne se pehle',
    'Clear answers for students and parents.': 'Students aur parents ke liye seedhe jawaab.',
    'Next course': 'Agla course',

    /* Plan & syllabus labels */
    '1-month plan': '1 mahine ka plan',
    '3-month plan': '3 mahine ka plan',
    '6-month plan': '6 mahine ka plan',
    '13-week plan': '13 hafte ka plan',
    '14-week plan': '14 hafte ka plan',
    '26-week plan': '26 hafte ka plan',
    'Who it is for:': 'Ye course kiske liye hai:',
    'Tools:': 'Tools:',
    'Stack:': 'Stack:',
    'By the end, a student can:': 'Course ke ant tak student kar sakta hai:',
    'By the end, students can:': 'Course ke ant tak students kar sakte hain:',
    'Course map:': 'Course map:',
    'Assessment:': 'Assessment:',
    'Expected deliverables:': 'Expected deliverables:',
    'Deliverables': 'Deliverables',
    'Portfolio:': 'Portfolio:',
    'Capstone must include:': 'Capstone mein ye zaroor hoga:',
    'Capstone Project': 'Capstone Project',
    'Capstone, mock round and grading': 'Capstone, mock round aur grading',
    'Capstone, portfolio and assessment': 'Capstone, portfolio aur assessment',
    'Final project and assessment': 'Final project aur assessment',
    'Day': 'Din',
    'Week': 'Hafta',
    'Learn': 'Seekhein',
    'Practice': 'Practice',

    /* Plan intros */
    'This course takes a beginner to a job-ready frontend developer in 13 weeks, with a deployed capstone and a technical mock round.':
      'Ye course beginner ko 13 hafton mein job-ready frontend developer banata hai — deployed capstone aur technical mock round ke saath.',
    'This course takes a beginner to a job-ready backend developer in 14 weeks, with an industry-style capstone and a technical mock round.':
      'Ye course beginner ko 14 hafton mein job-ready backend developer banata hai — industry-style capstone aur technical mock round ke saath.',
    'This course takes a beginner to a job-ready full-stack developer in 26 weeks: 22 weeks of lessons and a 4-week capstone.':
      'Ye course beginner ko 26 hafton mein job-ready full-stack developer banata hai: 22 hafte classes aur 4 hafte capstone.',
    'This course teaches Python in one month (28–30 days), from a first program to automation, Flask web apps, web services and scraping.':
      'Ye course 1 mahine (28–30 din) mein Python sikhata hai — pehle program se automation, Flask web apps, web services aur scraping tak.',
    'This programme focuses on measurable digital advertising outcomes. Students learn campaign planning, Meta and Google Ads, audience targeting, lead generation, conversion tracking, budgeting and performance optimisation.':
      'Ye course measurable paid ads results par focus karta hai: campaign planning, Meta & Google Ads, audience targeting, lead generation, tracking, budgeting aur optimisation.',
    'This programme takes beginners towards professional digital marketing practice through structured learning and hands-on work in marketing strategy, SEO, content, social media, paid advertising, analytics and automation.':
      'Ye course beginners ko strategy, SEO, content, social media, paid ads, analytics aur automation ki hands-on practice se professional digital marketer banata hai.',
    'This programme teaches students to build, manage and grow business social media accounts through platform strategy, content planning, creative production, community engagement and performance analysis.':
      'Ye course strategy, content planning, creative design, engagement aur analytics se business social media accounts grow karna sikhata hai.',
    'This short practical programme introduces Generative AI and prompt engineering. Students learn to work with AI assistants, structure effective prompts, evaluate outputs and create useful AI-assisted workflows.':
      'Ye chhota practical course Generative AI aur prompt engineering sikhata hai: AI assistants, effective prompts, output checking aur kaam ke AI workflows.',

    /* FAQs (shared across all 8 courses) */
    'Do I need a computer science degree?': 'Kya computer science degree zaroori hai?',
    'Do I need experience or many followers?': 'Kya pehle se experience ya bahut followers chahiye?',
    'Do I need to be good at maths?': 'Kya maths mein tez hona zaroori hai?',
    'Do I need to know coding first?': 'Kya pehle se coding aani zaroori hai?',
    'Do I need to know marketing first?': 'Kya pehle se marketing aani zaroori hai?',
    'Do you guarantee a job?': 'Kya aap job ki guarantee dete hain?',
    'How long is the course, and what are the fees?': 'Course kitna lamba hai, aur fees kitni hai?',
    'What are the fees, and when is the next batch?': 'Fees kitni hai, aur next batch kab hai?',
    'Will I get a certificate?': 'Kya mujhe certificate milega?',
    'Attend the free demo and tell us about your education. We will advise you honestly on whether this course suits you, and where to begin.':
      'Free demo mein aaiye aur apni education batayein. Hum imaandari se batayenge ki ye course aapke liye sahi hai ya nahi, aur shuruaat kahan se karein.',
    'No institute can honestly guarantee employment. We prepare you with practical training, live projects, and work that you can show and explain in an interview.':
      'Koi bhi institute imaandari se job ki guarantee nahi de sakta. Hum aapko practical training, live projects aur aisa kaam dete hain jo aap interview mein dikha aur samjha sakein.',
    'Yes. You receive a certificate when you complete the course, along with the projects you have built.':
      'Haan. Course poora karne par aapko certificate aur aapke banaye hue projects milte hain.',
    'It helps, but it is not required. Attend the free demo and we will tell you whether to begin here or with Social Media Marketing.':
      'Madad milti hai, par zaroori nahi hai. Free demo mein aaiye, hum batayenge ki yahan se shuru karein ya Social Media Marketing se.',
    'No. Python reads almost like English, so many people begin with it. Attend the free demo and we will advise you honestly on where to start.':
      'Nahi. Python lagbhag English jaisi padhi jaati hai, isliye bahut log isi se shuru karte hain. Free demo mein aaiye, hum sahi starting point batayenge.',
    'No. This course is about clear thinking and clear language. It helps students, teachers, shop owners and office staff.':
      'Nahi. Ye course saaf soch aur saaf bhasha par based hai. Ye students, teachers, shop owners aur office staff sabke kaam aata hai.',
    'No. You practise on a sample page first. Attend the free demo and we will advise you honestly on where to begin.':
      'Nahi. Pehle aap ek sample page par practice karte hain. Free demo mein aaiye, hum imaandari se sahi shuruaat batayenge.',
    'You need simple addition and division. The tools do the rest, and we teach you what each number means.':
      'Bas simple jod-bhaag aani chahiye. Baaki tools karte hain, aur hum har number ka matlab sikhate hain.',
    'The course runs for 1 month (4 weeks), with daily practical exercises, weekly projects and a final capstone demonstration. We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 1 mahine (4 hafte) ka hai — daily practice, weekly projects aur final capstone demo ke saath. Fees, timing aur batch dates free demo class mein batayi jaati hain. Aap call bhi kar sakte hain:',
    'The course runs for 1 month (4 weeks, Days 1–30), ending with a working automation and Flask project on GitHub. We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 1 mahine (4 hafte, Din 1–30) ka hai — ant mein GitHub par working automation aur Flask project ke saath. Fees, timing aur batch dates free demo class mein batayi jaati hain. Call karein:',
    'The course runs for 13 weeks with weekly projects, a deployed Next.js capstone and a technical mock round. We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 13 hafton ka hai — weekly projects, deployed Next.js capstone aur technical mock round ke saath. Fees, timing aur batch dates free demo class mein batayi jaati hain. Call karein:',
    'The course runs for 14 weeks with weekly projects, a Docker-deployed capstone and a technical mock round. We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 14 hafton ka hai — weekly projects, Docker-deployed capstone aur technical mock round ke saath. Fees, timing aur batch dates free demo class mein batayi jaati hain. Call karein:',
    'The course runs for 26 weeks (22 weeks of lessons plus a 4-week capstone). We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 26 hafton ka hai (22 hafte classes + 4 hafte capstone). Fees, timing aur batch dates free demo class mein batayi jaati hain. Call karein:',
    'The course runs for 3 months (12 weeks), with daily practical exercises, weekly projects and a final capstone demonstration. We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 3 mahine (12 hafte) ka hai — daily practice, weekly projects aur final capstone demo ke saath. Fees, timing aur batch dates free demo class mein batayi jaati hain. Call karein:',
    'The course runs for 6 months (24 weeks), with daily practical exercises, weekly projects and a final capstone demonstration. We share the fees, timings and batch dates at the free demo class. You can also call us on':
      'Ye course 6 mahine (24 hafte) ka hai — daily practice, weekly projects aur final capstone demo ke saath. Fees, timing aur batch dates free demo class mein batayi jaati hain. Call karein:',

    /* Booking form */
    'Try a AI skills class for free': 'AI skills class free mein try karein',
    'Try a Backend class for free': 'Backend class free mein try karein',
    'Try a Frontend class for free': 'Frontend class free mein try karein',
    'Try a Full Stack class for free': 'Full Stack class free mein try karein',
    'Try a Python class for free': 'Python class free mein try karein',
    'Try a marketing class for free': 'Marketing class free mein try karein',
    'Attend one class in Anand, meet the mentors and see how we teach. Then decide whether to join.':
      'Anand mein ek class attend karein, mentors se milein aur dekhein hum kaise sikhate hain. Phir join karne ka faisla karein.',
    'Full name': 'Poora naam',
    'Phone number': 'Phone number',
    'Book my free demo class': 'Meri free demo class book karein',
    'We’ll call you to confirm your free demo class.':
      'Hum aapko free demo class confirm karne ke liye call karenge.',
    'Edit my details': 'Details badlein',
    'Please enter your full name.': 'Kripya apna poora naam likhein.',
    'Please enter a valid 10-digit mobile number.': 'Kripya sahi 10-digit mobile number likhein.',

    /* Footer */
    'Building Skills. Creating Confidence.': 'Building Skills. Creating Confidence.',
    'Visit': 'Yahan aaiye',
    'Talk to us': 'Baat kijiye',
    'Follow': 'Follow karein',
    'Gradmy, an initiative by': 'Gradmy — an initiative by',
    'All courses': 'Sabhi courses',
  };

  let LANG = 'en';
  const tr = (s) => (LANG === 'hi' && HI[s]) || s;
  const TX = [];
  const AT = [];
  const WORDS = 'main h1,main h2,.lede,.lead,#steps p';
  const SKIP = 'script,style,svg,symbol,canvas,#lang,.mob-lang,table,code,pre,input,select,textarea';

  const putText = ([h, en, a, b, w]) => {
    const t = tr(en);
    if (!w) {
      h.textContent = a + t + b;
      return;
    }
    h.textContent = '';
    if (a) h.append(a);
    t.split(/(\s+)/).forEach((x) => {
      if (!x.trim()) h.append(x);
      else {
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = x;
        h.append(s);
      }
    });
    if (b) h.append(b);
  };

  const gather = () => {
    for (const root of [
      document.querySelector('header'),
      document.querySelector('main'),
      document.getElementById('next'),
      document.getElementById('cfoot'),
    ]) {
      if (!root) continue;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const list = [];
      while (walker.nextNode()) list.push(walker.currentNode);
      list.forEach((n) => {
        const t = n.data.trim();
        const P = n.parentNode;
        if (!t || !P || P.closest?.(SKIP)) return;
        const big = !!P.closest?.(WORDS);
        if (!HI[t] && !big) return;
        const a = n.data.match(/^\s*/)[0];
        const b = n.data.match(/\s*$/)[0];
        const h = document.createElement('t-x');
        n.replaceWith(h);
        const r = [h, t, a, b, big];
        TX.push(r);
        putText(r);
      });
      root.querySelectorAll('[aria-label]').forEach((e) => {
        const lbl = e.getAttribute('aria-label');
        if (HI[lbl]) AT.push([e, lbl]);
      });
    }
  };

  const saveLang = (l) => {
    try {
      sessionStorage.setItem('gradmy-lang', l);
    } catch { }
  };

  const readLang = () => {
    try {
      const s = sessionStorage.getItem('gradmy-lang');
      return s === 'hi' || s === 'en' ? s : 'en';
    } catch {
      return 'en';
    }
  };

  const setLang = (l) => {
    LANG = l === 'hi' ? 'hi' : 'en';
    document.documentElement.lang = LANG === 'hi' ? 'hi-Latn' : 'en';
    TX.forEach((r) => r[0].isConnected && putText(r));
    AT.forEach(([e, t]) => e.setAttribute('aria-label', tr(t)));
    document.querySelectorAll('#lang button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.l === LANG));
    });
    dispatchEvent(new Event('lang'));
  };

  const bind = () => {
    document.querySelectorAll('#lang button').forEach((b) => {
      b.addEventListener('click', () => {
        const l = b.dataset.l === 'hi' ? 'hi' : 'en';
        saveLang(l);
        setLang(l);
      });
    });
  };

  const init = () => {
    gather();
    bind();
    setLang(readLang());
  };

  addEventListener('pageshow', () => {
    const saved = readLang();
    if (saved !== LANG) setLang(saved);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

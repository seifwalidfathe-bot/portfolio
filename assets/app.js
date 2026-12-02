(() => {
  const isAr = document.documentElement.lang === 'ar';

  // 1. Mobile Navigation Drawer
  window.toggleMobileDrawer = function toggleMobileDrawer() {
    const drawer = document.getElementById('mobileDrawer');
    if (!drawer) return;
    if (drawer.classList.contains('hidden')) {
      drawer.classList.remove('hidden');
      drawer.classList.add('flex');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.add('hidden');
      drawer.classList.remove('flex');
      document.body.style.overflow = '';
    }
  };

  // 2. Copy Email
  window.copyEmail = function copyEmail() {
    const email = 'seif.walid.fathe@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      window.showToast(isAr ? 'تم نسخ الإيميل: ' + email : 'Email copied: ' + email);
      const btn = document.getElementById('copyBtnText');
      if (btn) {
        const prev = btn.innerText;
        btn.innerText = isAr ? 'تم النسخ!' : 'Copied!';
        setTimeout(() => { btn.innerText = prev; }, 2000);
      }
    });
  };

  // 3. Toast Notification
  window.showToast = function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    if (!toast || !toastMsg) return;
    toastMsg.innerText = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('flex');
    }, 3000);
  };

  // 4. Command Palette (Cmd+K)
  window.toggleCmdPalette = function toggleCmdPalette() {
    const palette = document.getElementById('cmdPalette');
    if (!palette) return;
    if (palette.classList.contains('hidden')) {
      palette.classList.remove('hidden');
      palette.classList.add('flex');
      const input = document.getElementById('cmdInput');
      if (input) input.focus();
    } else {
      palette.classList.add('hidden');
      palette.classList.remove('flex');
    }
  };

  window.navigateTo = function navigateTo(target) {
    window.toggleCmdPalette();
    if (!target) return;
    if (target.startsWith('#')) {
      const el = document.querySelector(target);
      if (el) {
        window.location.hash = target;
      }
      return;
    }
    window.location.href = target;
  };

  window.launchCartDemoFromPalette = function launchCartDemoFromPalette() {
    window.toggleCmdPalette();
    if (document.getElementById('cartDrawerDemo')) {
      window.openCartDrawerDemo();
    } else {
      window.location.href = (isAr ? 'ar-lab.html' : 'lab.html') + '?demo=cart';
    }
  };

  const cmdInputEl = document.getElementById('cmdInput');
  if (cmdInputEl) {
    cmdInputEl.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const items = document.querySelectorAll('#cmdResults .cmd-item');
      items.forEach((item) => {
        const text = item.innerText.toLowerCase();
        item.style.display = (!q || text.includes(q)) ? 'flex' : 'none';
      });
    });
  }

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      window.toggleCmdPalette();
    }
    if (e.key === 'Escape') {
      const palette = document.getElementById('cmdPalette');
      const modal = document.getElementById('projectModal');
      const cartDrawer = document.getElementById('cartDrawerDemo');
      const mobileDrawer = document.getElementById('mobileDrawer');
      if (palette && !palette.classList.contains('hidden')) {
        palette.classList.add('hidden');
        palette.classList.remove('flex');
      }
      if (modal && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      if (cartDrawer && !cartDrawer.classList.contains('hidden')) {
        window.closeCartDrawerDemo();
      }
      if (mobileDrawer && !mobileDrawer.classList.contains('hidden')) {
        window.toggleMobileDrawer();
      }
    }
  });

  // 5. Project Filters (Work Page)
  window.filterProjects = function filterProjects(cat) {
    const items = document.querySelectorAll('.project-item');
    const buttons = document.querySelectorAll('.filter-btn');
    if (!items.length || !buttons.length) return;

    buttons.forEach((b) => {
      if (b.getAttribute('data-filter') === cat) {
        b.className = 'filter-btn whitespace-nowrap flex-shrink-0 px-3 py-2 rounded-lg border border-hairline bg-surface-2 text-ink min-h-[44px] flex items-center';
      } else {
        b.className = 'filter-btn whitespace-nowrap flex-shrink-0 px-3 py-2 rounded-lg border border-transparent text-ink-subtle hover:text-ink min-h-[44px] flex items-center';
      }
    });

    items.forEach((item) => {
      const itemCat = item.getAttribute('data-category') || '';
      if (cat === 'all' || itemCat.includes(cat)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  };

  // 6. Automation Pipeline Simulator (Lab Page)
  const workflowsEn = {
    scraper: {
      steps: [
        { title: 'Proxy Pool Warmup', desc: 'Rotating 4 residential nodes' },
        { title: 'Playwright Cluster', desc: 'Headless viewport extraction' },
        { title: 'Parser & Deduplication', desc: 'JSON schema validation' },
        { title: 'Postgres Ingestion', desc: 'Indexed insert + webhook dispatch' }
      ],
      logs: [
        '[00:00:01] Initializing rotating proxy pool (session hash: a8f912...)',
        '[00:00:02] Injecting randomized navigator properties: Chrome/124.0 (Linux x86_64)',
        "[00:00:03] Page query: 'Industrial machinery suppliers Cairo' -> 120 nodes found",
        '[00:00:04] Cleaned 120 raw cards -> validated against Pydantic model',
        '[00:00:05] Batch insert committed: 120 records written to postgres.leads (took 184ms)'
      ]
    },
    bot: {
      steps: [
        { title: 'Inbound Webhook', desc: 'HMAC signature verified' },
        { title: 'Intent Classifier', desc: 'LangChain router & token filter' },
        { title: 'Database Vector Search', desc: 'Retrieving clinic service catalog' },
        { title: 'WhatsApp API Dispatch', desc: 'Outbound payload delivery' }
      ],
      logs: [
        '[00:00:01] POST /webhooks/whatsapp HTTP/1.1 200 OK (verified via SHA-256)',
        "[00:00:02] Inbound text: 'Can I book a consultation with Dr. Aya tomorrow?'",
        '[00:00:03] Querying appointment slots in Supabase calendar view...',
        '[00:00:04] Found open slot: 14:00 UTC. Formatted WhatsApp reply message',
        '[00:00:05] Delivered message via Meta Cloud API (latency: 342ms)'
      ]
    },
    subpulse: {
      steps: [
        { title: 'Cron Trigger', desc: 'Daily midnight recurrence' },
        { title: 'Subscription Audit', desc: 'Check upcoming charge deadlines' },
        { title: 'Cash Burn Projection', desc: 'Aggregate 30-day runway impact' },
        { title: 'Alert Dispatch', desc: 'Notify admin via Slack & Email' }
      ],
      logs: [
        '[00:00:01] Scheduled cron trigger fired: audit_subscriptions()',
        '[00:00:02] Scanning 34 active SaaS accounts across 3 departments...',
        '[00:00:03] Flagged renewal: AWS reserved instances renew in 72 hours ($450.00)',
        '[00:00:04] Generated spend summary payload with Stripe invoice link',
        '[00:00:05] Dispatched webhook alert to operations channel (Status: 200 OK)'
      ]
    }
  };

  const workflowsAr = {
    scraper: {
      steps: [
        { title: 'تسخين البروكسيات', desc: 'تدوير 4 عقد سكنية' },
        { title: 'تشغيل متصفح Playwright', desc: 'سحب خفي بدون واجهة' },
        { title: 'فلترة وتأكيد الـ Schema', desc: 'تطابق مع موديل Pydantic' },
        { title: 'الحفظ في Postgres', desc: 'تسجيل سليم مع إشعار Webhook' }
      ],
      logs: workflowsEn.scraper.logs
    },
    bot: {
      steps: [
        { title: 'استقبال الـ Webhook', desc: 'تأكيد التوقيع الأمني HMAC' },
        { title: 'تحليل نية العميل', desc: 'توجيه ذكي بالـ LangChain' },
        { title: 'بحث قاعدة البيانات', desc: 'جلب خدمات ومواعيد العيادة' },
        { title: 'إرسال الرد ع الواتساب', desc: 'تسليم فوري عبر Meta API' }
      ],
      logs: workflowsEn.bot.logs
    },
    subpulse: {
      steps: [
        { title: 'تشغيل المجدول Cron', desc: 'تشغيل تلقائي يومي نص الليل' },
        { title: 'فحص الاشتراكات', desc: 'كشف مواعيد الخصم القريبة' },
        { title: 'حساب التكلفة المتوقعة', desc: 'تجميع مصاريف 30 يوم قادمة' },
        { title: 'إرسال تنبيه فوري', desc: 'إبلاغ الإدارة على Slack والإيميل' }
      ],
      logs: workflowsEn.subpulse.logs
    }
  };

  const workflows = isAr ? workflowsAr : workflowsEn;
  let activeWorkflow = 'scraper';

  function resetNode(i) {
    const node = document.getElementById(`node-${i}`);
    const dot = document.getElementById(`node-${i}-status`);
    if (node) node.className = 'p-3 rounded-lg border border-hairline bg-surface-2 transition duration-300';
    if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-ink-tertiary';
  }

  window.setSimWorkflow = function setSimWorkflow(wf) {
    activeWorkflow = wf;
    ['scraper', 'bot', 'subpulse'].forEach((k) => {
      const tab = document.getElementById('tab-' + k);
      if (!tab) return;
      if (k === wf) {
        tab.className = 'whitespace-nowrap flex-shrink-0 px-3 py-2 rounded-lg border border-hairline bg-surface-2 text-ink font-medium transition min-h-[44px] flex items-center';
      } else {
        tab.className = 'whitespace-nowrap flex-shrink-0 px-3 py-2 rounded-lg border border-transparent text-ink-subtle hover:text-ink transition min-h-[44px] flex items-center';
      }
    });

    const config = workflows[wf];
    if (!config) return;
    for (let i = 1; i <= 4; i++) {
      const t = document.getElementById(`node-${i}-title`);
      const d = document.getElementById(`node-${i}-desc`);
      if (t) t.innerText = config.steps[i - 1].title;
      if (d) d.innerText = config.steps[i - 1].desc;
      resetNode(i);
    }
    const consoleEl = document.getElementById('simLogConsole');
    const execEl = document.getElementById('simExecutionTime');
    if (consoleEl) {
      consoleEl.innerHTML = isAr
        ? `<p class="text-ink-subtle">// تم التحويل لمسار ${wf}. اضغط "شغّل البايبلاين" لتشغيل المحاكاة.</p>`
        : `<p class="text-ink-subtle">// Switched to ${wf} workflow. Click "Trigger Pipeline" to execute.</p>`;
    }
    if (execEl) execEl.innerText = 'Idle (Ready)';
  };

  window.runSimulation = function runSimulation() {
    const runBtn = document.getElementById('runSimBtn');
    const consoleEl = document.getElementById('simLogConsole');
    const execEl = document.getElementById('simExecutionTime');
    if (!runBtn || !consoleEl) return;

    runBtn.disabled = true;
    runBtn.innerHTML = isAr ? '<span>جاري التشغيل...</span>' : '<span>Processing...</span>';
    consoleEl.innerHTML = '';

    for (let i = 1; i <= 4; i++) resetNode(i);

    const config = workflows[activeWorkflow];
    let step = 0;
    const startTime = performance.now();

    function nextStep() {
      if (step < 4) {
        const nodeIdx = step + 1;
        const node = document.getElementById(`node-${nodeIdx}`);
        const dot = document.getElementById(`node-${nodeIdx}-status`);

        if (node) node.className = 'p-3 rounded-lg border border-linear bg-surface-3 transition duration-300 shadow-md shadow-linear/10';
        if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-status-online animate-ping';

        const logLine = document.createElement('p');
        logLine.className = 'text-ink-muted';
        logLine.innerText = config.logs[step];
        consoleEl.appendChild(logLine);

        step++;
        setTimeout(nextStep, 500);
      } else {
        const totalMs = Math.round(performance.now() - startTime);
        if (execEl) execEl.innerText = `Finished in ${totalMs}ms (Success)`;
        const finalLine = document.createElement('p');
        finalLine.className = 'text-status-online font-semibold pt-1';
        finalLine.innerText = '[SUCCESS] Pipeline executed with 0 errors across 4 micro-services.';
        consoleEl.appendChild(finalLine);

        runBtn.disabled = false;
        runBtn.innerHTML = `<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>${isAr ? 'شغّل البايبلاين' : 'Trigger Pipeline'}</span>`;
      }
    }

    nextStep();
  };

  // 7. Interactive Terminal Logic (Lab Page)
  const termInput = document.getElementById('termInput');
  const termOutput = document.getElementById('termOutput');

  const terminalCommandsEn = {
    help: () => `Available commands:
  • <span class="text-linear">services</span>   : Summary of core engineering offerings
  • <span class="text-linear">projects</span>   : List production engineering projects
  • <span class="text-linear">stack</span>      : Show active tools and production runtimes
  • <span class="text-linear">status</span>     : Query system health and availability
  • <span class="text-linear">contact</span>    : Print direct email and communication handles
  • <span class="text-linear">whoami</span>     : Summary of Seif Walid
  • <span class="text-linear">clear</span>      : Clear the terminal screen`,
    services: () => `Core Engineering Offerings:
  1. Shopify OS 2.0 Themes &amp; E-Commerce:
     Custom Liquid themes, zero-app bloat, sub-second LCP, instant slide-out cart drawer, and localized checkout (InstaPay, Vodafone Cash).
  2. Custom High-Performance Websites:
     Next.js &amp; Tailwind platforms, accessible mobile navigation, direct appointment/CRM routing, and 100% Core Web Vitals.
  3. Brand Portfolios &amp; Showcases:
     Linear/Stripe-tier design systems, interactive Three.js 3D WebGL scenes, and high-conversion client showcases.
  4. Resilient Automation &amp; Backends:
     Fault-tolerant n8n pipelines, stealth Playwright scrapers, and WhatsApp/Telegram CRM webhook bridges.`,
    projects: () => `Production Deployments:
  1. Shaghaf Store Egypt [Shopify OS 2.0 · Liquid · InstaPay &amp; Wallets]
  2. Stampee Loyalty Engine [React · TypeScript · Web Audio · Wallet Passes]
  3. Google Maps Lead Scraper Kit [Playwright · Python · Postgres]
  4. SubPulse SaaS Subscription Hub [Next.js · Supabase · Tailwind]
  5. Dr. Aya Dergham Clinic Platform [Medical CRM · WhatsApp Gateway]
  6. AETHER 3D Luxury Storefront [Three.js · WebGL · E-Commerce]
  7. Virtual Fitting Room AI [Diffusion · Pose Estimation]`,
    stack: () => `Runtimes &amp; Frameworks:
  - E-Commerce : Shopify Online Store 2.0, Pure Liquid, InstaPay &amp; Wallets
  - Web &amp; Apps  : Next.js, React, Tailwind CSS, TypeScript, HTML5
  - 3D &amp; Audio : Three.js WebGL, Web Audio API synthesis
  - Automation : n8n (Self-Hosted), Python Celery, Webhook brokers
  - Scraping   : Playwright, BeautifulSoup, Residential Proxy Pools
  - Backend    : Python FastAPI, Node.js, Express, PostgreSQL
  - DevOps     : Docker, Linux VPS, GitHub Actions, Supabase`,
    status: () => `System Telemetry:
  - Engineer   : Seif Walid
  - Location   : Cairo, Egypt (UTC+2)
  - Focus      : Websites, Shopify OS 2.0 Themes, Portfolios &amp; Automation
  - Contracts  : Open for high-impact web, e-commerce, and automation builds
  - Response   : Typically under 24 hours via email or WhatsApp`,
    contact: () => `Direct Communication:
  - WhatsApp   : <a href="https://wa.me/201096711601?text=Hello%20Seif,%20I%20saw%20your%20portfolio" target="_blank" class="text-linear underline">+20 109 671 1601</a>
  - Email      : <a href="mailto:seif.walid.fathe@gmail.com" class="text-linear underline">seif.walid.fathe@gmail.com</a>
  - GitHub     : <a href="https://github.com/seifwalidfathe-bot" target="_blank" class="text-linear underline">github.com/seifwalidfathe-bot</a>`,
    whoami: () => `Seif Walid · Full-Stack Web Developer &amp; Systems Builder.
Specializing in high-converting websites, custom Shopify OS 2.0 themes, and fault-tolerant automation pipelines.`
  };

  const terminalCommandsAr = {
    help: () => `الأوامر اللي تقدر تكتبها (أو تختارها من فوق):
  • <span class="text-linear">خدمات</span>  (أو <span class="text-linear">services</span>) : الخدمات البرمجية اللي بنقدمها
  • <span class="text-linear">مشاريع</span> (أو <span class="text-linear">projects</span>) : استعراض الأنظمة اللي بنيتها وشغالة في الإنتاج
  • <span class="text-linear">مهارات</span> (أو <span class="text-linear">stack</span>)    : العدة والتقنيات اللي بشتغل بيها في الشغل الحقيقي
  • <span class="text-linear">حالة</span>   (أو <span class="text-linear">status</span>)   : حالة النظام والتوفر للشغل
  • <span class="text-linear">تواصل</span>  (أو <span class="text-linear">contact</span>)  : إزاي توصلي (واتساب أو إيميل أو جيتهاب)
  • <span class="text-linear">من_أنا</span> (أو <span class="text-linear">whoami</span>)   : نبذة سريعة عن سيف وليد
  • <span class="text-linear">مسح</span>    (أو <span class="text-linear">clear</span>)    : مسح كلام الشاشة`,
    مساعدة: () => terminalCommandsAr.help(),
    خدمات: () => `الخدمات البرمجية اللي بنقدمها:
  1. ثيمات شوبيفاي OS 2.0 ومتاجر إلكترونية:
     ثيمات Liquid بيور سريعة بدون تطبيقات تبطأ المتجر، Cart Drawer فوري، ودفع محلي بـ InstaPay ومحافظ كاش.
  2. مواقع ويب وتطبيقات مخصصة:
     منصات بـ Next.js و Tailwind، متوافقة تماماً مع الموبايل، وبتفتح في أقل من ثانية وبتحول الزوار لمبيعات.
  3. بورتفوليو وهوية براند احترافية:
     أنظمة تصميم عالمية (Linear و Stripe)، ومشاهد 3D WebGL بتوضح شغلك وقيمتك الحقيقية.
  4. مسارات أوتوميشن وباك إند وسكرابرز:
     مسارات n8n وبايثون وسكرابرز ضد البلوك وبوتات واتساب وتيليجرام مربوطة بداتا شغلك 24/7.`,
    services: () => terminalCommandsAr.خدمات(),
    projects: () => `المشاريع المنشورة في السوق وشغالة لايف:
  1. متجر شغف مصر [Shopify OS 2.0 · Liquid · InstaPay ومحافظ كاش]
  2. منصة Stampee للولاء الرقمي [React · TypeScript · Web Audio · كروت Apple Wallet]
  3. المنصة الطبية والحجوزات لد. آية درغام [Medical CRM · WhatsApp Gateway]
  4. متجر AETHER ثلاثي الأبعاد الفاخر [Three.js · WebGL · E-Commerce]
  5. أداة كشط وسحب عملاء Google Maps [Playwright · Python · Postgres]
  6. منصة SubPulse لمصاريف واشتراكات SaaS [Next.js · Supabase · Tailwind]
  7. غرفة القياس الافتراضية بالـ AI [Diffusion · Pose Estimation]`,
    مشاريع: () => terminalCommandsAr.projects(),
    stack: () => `العدة والتقنيات اللي بشتغل بيها يومياً في الشغل الحقيقي:
  - التجارة الإلكترونية : Shopify Online Store 2.0، كود Liquid بيور، InstaPay ومحافظ كاش
  - واجهات ومواقع الويب : Next.js، React، Tailwind CSS، TypeScript
  - الجرافيكس والصوتيات : Three.js WebGL، Web Audio API synthesizer
  - الأوتوميشن والربط  : n8n (سيرفر خاص)، كتل Python Celery، وسطاء الـ Webhooks
  - الكشط والبيانات     : Playwright، BeautifulSoup، شبكات البروكسي السكنية
  - الباك إند          : Python FastAPI، Node.js، PostgreSQL، Supabase
  - السيرفرات          : خوادم Linux VPS، Docker، GitHub Actions، كروت Apple Wallet`,
    مهارات: () => terminalCommandsAr.stack(),
    status: () => `بيانات التوفر والجاهزية:
  - المهندس      : سيف وليد (Seif Walid)
  - المكان       : القاهرة، جمهورية مصر العربية (UTC+2)
  - التخصص       : مواقع ويب، ثيمات شوبيفاي، بورتفوليو، ومسارات أوتوميشن
  - الشغل والتعاقد : متاح لمشاريع ويب وإي-كوميرس وأوتوميشن
  - سرعة الرد    : في العادة برد في أقل من 24 ساعة ع الواتساب أو الإيميل`,
    حالة: () => terminalCommandsAr.status(),
    contact: () => `قنوات التواصل المباشرة:
  - واتساب   : <a href="https://wa.me/201096711601?text=Hello%20Seif,%20I%20saw%20your%20portfolio" target="_blank" class="text-linear underline">+20 109 671 1601</a>
  - الإيميل   : <a href="mailto:seif.walid.fathe@gmail.com" class="text-linear underline">seif.walid.fathe@gmail.com</a>
  - جيتهاب   : <a href="https://github.com/seifwalidfathe-bot" target="_blank" class="text-linear underline">github.com/seifwalidfathe-bot</a>`,
    تواصل: () => terminalCommandsAr.contact(),
    whoami: () => `سيف وليد · مبرمج مواقع ويب، ثيمات شوبيفاي، ومسارات أوتوميشن.
بركز ع بناء مواقع ومتاجر وأنظمة بتشتغل في الحقيقة ومبتضربش أول ما الضغط يعلى.`,
    من_أنا: () => terminalCommandsAr.whoami()
  };

  const terminalCommands = isAr ? terminalCommandsAr : terminalCommandsEn;

  window.runCommand = function runCommand(cmd) {
    if (!termOutput) return;
    const cleanCmd = String(cmd || '').trim().toLowerCase();
    if (!cleanCmd) return;

    const line = document.createElement('div');
    line.className = 'pt-1';
    const cmdSpan = document.createElement('span');
    cmdSpan.className = 'text-ink font-semibold';
    cmdSpan.textContent = cleanCmd;
    line.innerHTML = '<span class="text-linear font-bold">➜</span> ';
    line.appendChild(cmdSpan);
    termOutput.appendChild(line);

    if (cleanCmd === 'clear' || cleanCmd === 'مسح') {
      termOutput.innerHTML = '';
      return;
    }

    const handler = terminalCommands[cleanCmd];
    const resp = document.createElement('div');
    resp.className = 'text-ink-muted pl-4 whitespace-pre-wrap leading-relaxed';
    if (handler) {
      resp.innerHTML = handler();
    } else {
      const errSpan = document.createElement('span');
      errSpan.className = 'text-red-400';
      errSpan.textContent = isAr
        ? `الأمر ده مش موجود: '${cleanCmd}'. اكتب 'help' أو 'مساعدة' عشان تشوف الأوامر المتاحة.`
        : `Command not found: '${cleanCmd}'. Type 'help' for available commands.`;
      resp.appendChild(errSpan);
    }
    termOutput.appendChild(resp);
    termOutput.scrollTop = termOutput.scrollHeight;
  };

  if (termInput && termOutput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = termInput.value.trim().toLowerCase();
        if (!val) return;
        window.runCommand(val);
        termInput.value = '';
      }
    });
  }

  // 8. Project Architecture Modal (Work Page)
  const modalDetailsEn = {
    shaghaf: {
      title: 'Architecture & Performance: Shaghaf Store Shopify OS 2.0 Theme',
      body: `<p><strong>Core Challenge:</strong> Standard commercial themes bundle heavy scripts and apps, creating laggy checkout pages that drop conversion rates in Egyptian e-commerce.</p>
      <p><strong>Clean OS 2.0 Architecture:</strong></p>
      <ul class="list-disc pl-4 space-y-1">
        <li><strong>Zero App Dependency:</strong> Custom Liquid sections for cart drawer, size charts, countdown banners, and cross-sells with zero monthly app fees and zero third-party script bloat.</li>
        <li><strong>Egyptian Payment Integration:</strong> Slide-out AJAX cart drawer features dedicated 1-click payment triggers for InstaPay IPA accounts and Vodafone Cash/Smart Wallets.</li>
        <li><strong>Sub-Second Loading Performance:</strong> Scored 98/100 on Google Lighthouse mobile with preloaded fonts, inline critical CSS, and lazy-loaded image pipelines.</li>
        <li><strong>Automated E2E Testing Suite:</strong> Verified across 23 core features using a native Node.js offline test harness ensuring zero regression across all Shopify templates.</li>
      </ul>`
    },
    stampee: {
      title: 'Architecture & Defensive Model: Stampee Loyalty Platform',
      body: `<p><strong>Core Challenge:</strong> Traditional punch cards get lost or forged, while SaaS apps (like Stamp Me or Monaasba) add checkout friction and high monthly subscription lock-in.</p>
      <p><strong>Defensive Technical Architecture:</strong></p>
      <ul class="list-disc pl-4 space-y-1">
        <li><strong>Zero App Friction:</strong> Web PWA pass stored in client browser with Apple Wallet (.pkpass) and Google Wallet integration.</li>
        <li><strong>Physical Feel Engine:</strong> Custom Web Audio API synthesizer modeling mechanical rubber stamp impact and paper click friction with haptic vibration feedback.</li>
        <li><strong>Anti-Fraud Protection:</strong> Expiring HMAC signed QR tokens and cashier PIN protection preventing unauthorized stamp additions.</li>
        <li><strong>Digital Pager &amp; Gamification:</strong> Replaces expensive hardware pagers with web audio vibrating buzzers and interactive 'Fill The Cup' physics mini-game while brewing.</li>
        <li><strong>High-Speed POS:</strong> Sub-3-second counter terminal with one-tap +1 stamp and instant reward redemption.</li>
      </ul>`
    },
    scraper: {
      title: 'Architecture: Google Maps Lead Scraper Kit',
      body: `<p><strong>Core Challenge:</strong> Standard scraping libraries get detected within 50 requests due to browser canvas fingerprinting, TLS fingerprints, and aggressive IP rate limiting on Google Maps.</p>
      <p><strong>Technical Solution:</strong></p>
      <ul class="list-disc pl-4 space-y-1">
        <li>Playwright headless instances running with customized user-agent strings and randomized mouse trajectory curves.</li>
        <li>Residential proxy pool balancing queries with automatic exponential backoff retry logic.</li>
        <li>Stream parser converting raw DOM nodes into structured Pydantic schemas before bulk upsert into PostgreSQL.</li>
      </ul>
      <p><strong>Result:</strong> Able to crawl 10,000+ businesses per session with 0 IP bans.</p>`
    },
    subpulse: {
      title: 'Architecture: SubPulse SaaS Tracker',
      body: `<p><strong>Core Challenge:</strong> Teams regularly lose track of recurring annual software renewals, resulting in unexpected card charges.</p>
      <p><strong>Technical Solution:</strong></p>
      <ul class="list-disc pl-4 space-y-1">
        <li>Next.js App Router with Server-Side Rendering for fast data loads (&lt;150ms).</li>
        <li>Supabase database utilizing Row Level Security (RLS) policies to protect company subscription data.</li>
        <li>Asynchronous cron job querying renewals and dispatching formatted Telegram / Slack webhook alerts 3 days prior to charge date.</li>
      </ul>`
    },
    draya: {
      title: 'Case Study: Dr. Aya Dergham Platform',
      body: `<p><strong>Core Challenge:</strong> Clinic visitors need frictionless booking with direct WhatsApp communication without losing lead source attribution.</p>
      <p><strong>Technical Solution:</strong></p>
      <ul class="list-disc pl-4 space-y-1">
        <li>Custom client UI built with performance-first assets scoring 100 on Core Web Vitals.</li>
        <li>Client-side validation formatting patient inquiries and automatically injecting procedure tags into the WhatsApp conversation URL.</li>
        <li>Fallback webhook logging lead metadata to clinic tracking sheets in real time.</li>
      </ul>`
    },
    aether: {
      title: 'Technical Spec: AETHER™ 3D Storefront',
      body: `<p>Three.js WebGL canvas utilizing customized physically-based materials (PBR) and procedural studio lighting. Features optimized asset loading with progressive detail scaling to maintain steady 60fps frame rates across mobile devices.</p>`
    },
    fitting: {
      title: 'Pipeline Architecture: Virtual Fitting Room AI',
      body: `<p>Distributed inference pipeline integrating OpenPose body landmark estimation with an image-to-image diffusion model. Asynchronous Celery workers manage GPU compute queues, delivering realistic garment drape previews in under 4 seconds.</p>`
    }
  };

  const modalDetailsAr = {
    shaghaf: {
      title: 'المعمارية ونموذج الأداء: متجر شغف (ثيم شوبيفاي OS 2.0 للمجوهرات)',
      body: `<p><strong>التحدي الأساسي:</strong> الثيمات الجاهزة في متجر شوبيفاي مليانة تطبيقات تقيلة بتأخر تحميل المتجر وبتضيع العملاء، ومفيهاش توافق حقيقي مع عادات الدفع في مصر (InstaPay ومحافظ كاش وواتساب).</p>
      <p><strong>المعمارية ونموذج العمل:</strong></p>
      <ul class="list-disc pr-4 space-y-1">
        <li><strong>بدون تطبيقات تبطأ المتجر (Zero App Dependency):</strong> كود Liquid وسكاشن مخصصة بالكامل لدرج السلة (Cart Drawer)، دليل المقاسات، والـ Upsells من غير أي اشتراكات تطبيقات شهرية.</li>
        <li><strong>مداخل دفع مصرية فورية:</strong> Cart Drawer منزلق سريع فيه أزرار دفع بلمسة واحدة لحسابات InstaPay ومحافظ فودافون كاش واتصالات كاش.</li>
        <li><strong>سرعة تحميل أقل من ثانية:</strong> سكور 98/100 على Google Lighthouse Mobile بفضل الـ Preloaded fonts والـ Critical CSS وتخفيف الـ Assets.</li>
        <li><strong>حزمة اختبارات آلية E2E:</strong> اختبار وتغطية شاملة لـ 23 ميزة أساسية بنظام Node.js مستقل لضمان خلو المتجر من أي أخطاء.</li>
      </ul>`
    },
    stampee: {
      title: 'المعمارية ونموذج الحماية: منصة Stampee للولاء الرقمي',
      body: `<p><strong>التحدي الأساسي:</strong> كروت الورق بتضيع وبتتزور، وبرامج الولاء المعقدة (زي مناسبة و Stamp Me) بتجبر الزبون ينزل أبلكيشن وبتعطل طابور الكاشير باشتراكات شهرية غالية.</p>
      <p><strong>المعمارية الدفاعية والحل:</strong></p>
      <ul class="list-disc pr-4 space-y-1">
        <li><strong>بدون أي تطبيق (Zero Friction):</strong> كارت PWA مباشر في متصفح الموبايل مع إمكانية التثبيت في Apple Wallet و Google Wallet بلمسة واحدة.</li>
        <li><strong>محرك الإحساس الحركي (Web Audio API):</strong> سينثايزر ميكانيكي مدمج بيحاكي صوت خبطة ختم الرابر واحتكاك الورق مع اهتزاز الموبايل الحقيقي.</li>
        <li><strong>منع التلاعب والتحايل (Anti-Fraud):</strong> أكواد QR ديناميكية مشفرة بـ HMAC تتغير تلقائياً مع حماية PIN الكاشير لمنع الختم العشوائي.</li>
        <li><strong>بيجر رقمي ولعبة تسلية أثناء الانتظار:</strong> استبدال أجهزة البيجر البلاستيكية المكلفة برنين واهتزاز على هاتف العميل فور جاهزية الطلب مع لعبة املأ الكوب لتسلية الزبون.</li>
        <li><strong>محطة كاشير فائقة السرعة:</strong> ختم في أقل من 3 ثواني بضغطة زر واحدة واستبدال الهدايا فورياً.</li>
      </ul>`
    },
    scraper: {
      title: 'المخطط المعماري: أداة كشط عملاء Google Maps',
      body: `<p><strong>التحدي الأساسي:</strong> مكتبات الكشط العادية بتتبلك بعد أقل من 50 ريكويست عشان فحص الـ Canvas وبصمات الـ TLS وحماية Google Maps.</p>
      <p><strong>الحل الهندسي:</strong></p>
      <ul class="list-disc pr-4 space-y-1">
        <li>تشغيل متصفحات Playwright خفية بهيدرز متغيرة وحركات ماوس وسكرول بشرية عشوائية.</li>
        <li>توزيع الريكويستس على شبكة بروكسيات سكنية مع إعادة المحاولة بتأخير متصاعد ذكي.</li>
        <li>تحويل فوري للداتا لهياكل Pydantic قبل ما يتعملها Bulk Insert في PostgreSQL.</li>
      </ul>
      <p><strong>النتيجة:</strong> بنسحب أكتر من 10,000 شركة محلياً في كل جلسة مع 0 بلوك IP.</p>`
    },
    subpulse: {
      title: 'المعمارية التقنية: منصة SubPulse لمصاريف الـ SaaS',
      body: `<p><strong>التحدي الأساسي:</strong> التيمات بتنسى مواعيد تجديد اشتراكات السوفت وير وبيتفاجئوا بفلوس كتيرة اتخصمت فجأة من الكارت.</p>
      <p><strong>الحل الهندسي:</strong></p>
      <ul class="list-disc pr-4 space-y-1">
        <li>Next.js App Router مع سيرفرات SSR لسرعة تحميل عالية جداً (&lt;150ms).</li>
        <li>قاعدة بيانات Supabase محمية بسياسات أمان Row Level Security (RLS) لكل تيم.</li>
        <li>Cron Jobs يومية بتشيك على مواعيد التجديد وبتبعت إشعارات Webhook على Slack و Telegram قبلها بـ 3 أيام.</li>
      </ul>`
    },
    draya: {
      title: 'دراسة حالة: منصة د. آية درغام الطبية',
      body: `<p><strong>التحدي الأساسي:</strong> تسهيل حجز الاستشارات عبر واتساب من غير ما نخسر تتبع مصادر الإعلانات والحملات.</p>
      <p><strong>الحل الهندسي:</strong></p>
      <ul class="list-disc pr-4 space-y-1">
        <li>فرونت إند خفيف وسريع جداً جايب 100% في مقاييس Core Web Vitals.</li>
        <li>فورم بتحول الإجراء المختار أوتوماتيك لنص رسالة واتساب جاهزة.</li>
        <li>باك إند Webhook بيبعت نسخة فورية من بيانات الحجز لشيت العيادة والـ CRM لحظياً.</li>
      </ul>`
    },
    aether: {
      title: 'المواصفات التقنية: متجر AETHER 3D الفاخر',
      body: `<p>كانفاس WebGL معمول بـ Three.js بإضاءة واقعية وخامات PBR متطورة. بيحمل الموديلز 3D تدريجياً عشان يحافظ على سلاسة 60fps تامة حتى على الموبايلات العادية.</p>`
    },
    fitting: {
      title: 'معمارية البايبلاين: غرفة القياس الافتراضية بالـ AI',
      body: `<p>بايبلاين موزع بيدمج نموذج OpenPose لتحديد معالم الجسم مع نموذج Image-to-Image Diffusion. خوادم Celery بتدير طوابير الـ GPU عشان تسلمك بروفة اللبس في أقل من 4 ثواني.</p>`
    }
  };

  const modalDetails = isAr ? modalDetailsAr : modalDetailsEn;

  window.openProjectModal = function openProjectModal(key) {
    const data = modalDetails[key];
    const modal = document.getElementById('projectModal');
    if (!data || !modal) return;
    const titleEl = document.getElementById('modalTitle');
    const contentEl = document.getElementById('modalContent');
    if (titleEl) titleEl.innerText = data.title;
    if (contentEl) contentEl.innerHTML = data.body;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  window.closeProjectModal = function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  // 9. Cart Drawer Demo
  let cartQty = 1;
  let upsellAdded = false;

  window.openCartDrawerDemo = function openCartDrawerDemo() {
    window.resetCartDrawerDemo();
    const drawer = document.getElementById('cartDrawerDemo');
    if (drawer) {
      drawer.classList.remove('hidden');
      drawer.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeCartDrawerDemo = function closeCartDrawerDemo() {
    const drawer = document.getElementById('cartDrawerDemo');
    if (drawer) {
      drawer.classList.add('hidden');
      drawer.classList.remove('flex');
      document.body.style.overflow = '';
    }
  };

  function updateCartTotal() {
    const qtyEl = document.getElementById('cartDemoQty');
    const totalEl = document.getElementById('cartDemoTotal');
    const total = (cartQty * 1450) + (upsellAdded ? 120 : 0);
    if (qtyEl) qtyEl.innerText = String(cartQty);
    if (totalEl) totalEl.innerText = total.toLocaleString('en-US') + (isAr ? ' ج.م' : ' EGP');
  }

  window.updateCartQty = function updateCartQty(delta) {
    cartQty = Math.max(1, Math.min(10, cartQty + delta));
    updateCartTotal();
  };

  window.toggleUpsellDemo = function toggleUpsellDemo(btn) {
    upsellAdded = !upsellAdded;
    if (upsellAdded) {
      btn.innerText = isAr ? '✓ تمت الإضافة' : '✓ Added to Cart';
      btn.className = 'px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800 text-[10px] font-medium flex-shrink-0';
    } else {
      btn.innerText = isAr ? '+ إضافة للسلة' : '+ Add to Cart';
      btn.className = 'px-2.5 py-1 rounded bg-surface-3 hover:bg-surface-4 text-ink text-[10px] font-medium border border-hairline flex-shrink-0 transition';
    }
    updateCartTotal();
  };

  window.triggerDemoSuccess = function triggerDemoSuccess(method) {
    const itemsBody = document.getElementById('cartDemoItemsBody');
    const footer = document.getElementById('cartDemoFooter');
    const successState = document.getElementById('cartDemoSuccessState');
    const title = document.getElementById('cartSuccessTitle');

    if (itemsBody) itemsBody.classList.add('hidden');
    if (footer) footer.classList.add('hidden');
    if (successState) {
      successState.classList.remove('hidden');
      successState.classList.add('flex');
    }
    if (title) {
      title.innerText = isAr
        ? `تم تجربة الطلب بنجاح عبر ${method}!`
        : `Order Simulated via ${method}!`;
    }
  };

  window.resetCartDrawerDemo = function resetCartDrawerDemo() {
    const itemsBody = document.getElementById('cartDemoItemsBody');
    const footer = document.getElementById('cartDemoFooter');
    const successState = document.getElementById('cartDemoSuccessState');
    if (itemsBody) itemsBody.classList.remove('hidden');
    if (footer) footer.classList.remove('hidden');
    if (successState) {
      successState.classList.add('hidden');
      successState.classList.remove('flex');
    }
  };

  // 10. Project Scope Estimator (Contact Page)
  let currentEstType = 'shopify';
  const estTypeConfigs = isAr
    ? {
        shopify: { name: 'متجر شوبيفاي OS 2.0', baseDays: 5 },
        website: { name: 'موقع ويب مخصص (Next.js)', baseDays: 4 },
        portfolio: { name: 'بورتفوليو وهوية براند', baseDays: 3 },
        automation: { name: 'أوتوميشن وسكرابرز', baseDays: 3 }
      }
    : {
        shopify: { name: 'Shopify OS 2.0 Theme', baseDays: 5 },
        website: { name: 'Custom Web App (Next.js)', baseDays: 4 },
        portfolio: { name: 'High-Craft Brand Portfolio', baseDays: 3 },
        automation: { name: 'Automation & Scrapers', baseDays: 3 }
      };

  window.setEstimatorType = function setEstimatorType(type, btn) {
    currentEstType = type;
    const alignClass = isAr ? 'text-right' : 'text-left';
    document.querySelectorAll('.est-type-btn').forEach((b) => {
      b.className = `est-type-btn p-3 rounded-lg border border-hairline bg-surface-1 text-ink-muted ${alignClass} min-h-[44px] transition`;
    });
    if (btn) {
      btn.className = `est-type-btn p-3 rounded-lg border border-linear bg-linear/10 text-white font-medium ${alignClass} min-h-[44px] transition`;
    }
    window.updateEstimatorSummary();
  };

  window.updateEstimatorSummary = function updateEstimatorSummary() {
    const summaryEl = document.getElementById('estSummaryText');
    const btnEl = document.getElementById('estWhatsappBtn');
    if (!summaryEl && !btnEl) return;

    const cfg = estTypeConfigs[currentEstType] || estTypeConfigs.shopify;
    let days = cfg.baseDays;
    const selectedFeats = [];

    if (document.getElementById('feat-cart')?.checked) selectedFeats.push('Cart Drawer');
    if (document.getElementById('feat-instapay')?.checked) selectedFeats.push('InstaPay');
    if (document.getElementById('feat-whatsapp')?.checked) selectedFeats.push(isAr ? 'ربط واتساب' : 'WhatsApp Sync');
    if (document.getElementById('feat-bilingual')?.checked) {
      selectedFeats.push(isAr ? 'نسختين عربي/إنجليزي' : 'Bilingual (LTR/RTL)');
      days += 2;
    }
    if (document.getElementById('feat-speed')?.checked) selectedFeats.push(isAr ? 'سرعة 95+' : '95+ Mobile Speed');
    if (document.getElementById('feat-urgent')?.checked) days = Math.max(2, Math.round(days * 0.65));

    const summary = isAr
      ? `${cfg.name} (${selectedFeats.slice(0, 3).join(' + ')}${selectedFeats.length > 3 ? '...' : ''}) · تسليم خلال ${days} إلى ${days + 2} أيام عمل`
      : `${cfg.name} (${selectedFeats.slice(0, 3).join(' + ')}${selectedFeats.length > 3 ? '...' : ''}) · Delivery in ${days} to ${days + 2} business days`;

    if (summaryEl) summaryEl.innerText = summary;

    const rawText = isAr
      ? `مساء الخير يا سيف، حسبت مواصفات مشروعي على موقعك:\n- النوع: ${cfg.name}\n- الإضافات: ${selectedFeats.join('، ')}\n- التسليم المطلوب: خلال ${days}-${days + 2} أيام عمل.\nعاوزين نعرف تفاصيل التعاقد وميعاد البدء.${window.__adTrackerTag || ''}`
      : `Hello Seif, I calculated my project scope on your portfolio:\n- Type: ${cfg.name}\n- Additions: ${selectedFeats.join(', ')}\n- Timeline: ${days}-${days + 2} business days.\nI'd like to discuss contract details and timeline to start.${window.__adTrackerTag || ''}`;

    if (btnEl) {
      btnEl.href = `https://wa.me/201096711601?text=${encodeURIComponent(rawText)}`;
    }
  };

  // 11. Auto UTM & Ad Campaign Tracker (persisted across multi-page navigation)
  window.__adTrackerTag = '';
  function initAdTracker() {
    try {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get('utm_source');
      const utmCampaign = params.get('utm_campaign');
      const fbclid = params.get('fbclid');
      const gclid = params.get('gclid');

      let tag = '';
      if (utmSource || utmCampaign || fbclid || gclid) {
        const leadSource = utmSource || (fbclid ? 'facebook-ad' : (gclid ? 'google-ad' : 'ad-traffic'));
        tag = isAr
          ? ` [المصدر: ${leadSource}${utmCampaign ? ' | حملة: ' + utmCampaign : ''}]`
          : ` [Source: ${leadSource}${utmCampaign ? ' | Campaign: ' + utmCampaign : ''}]`;
        sessionStorage.setItem('sw_ad_tracker_tag', tag);
      } else {
        tag = sessionStorage.getItem('sw_ad_tracker_tag') || '';
      }

      if (!tag && document.referrer) {
        const refHost = new URL(document.referrer).hostname;
        if (refHost && refHost !== window.location.hostname) {
          tag = isAr ? ` [المصدر: ${refHost}]` : ` [Source: ${refHost}]`;
          sessionStorage.setItem('sw_ad_tracker_tag', tag);
        }
      }

      if (tag) {
        window.__adTrackerTag = tag;
        document.querySelectorAll('a[href*="wa.me/201096711601"]').forEach((link) => {
          if (link.id === 'estWhatsappBtn') return;
          const href = link.getAttribute('href');
          if (href && !href.includes('Source:') && !href.includes('المصدر:')) {
            link.setAttribute('href', href + encodeURIComponent(tag));
          }
        });
      }

      window.updateEstimatorSummary();

      if (params.get('demo') === 'cart' && document.getElementById('cartDrawerDemo')) {
        window.openCartDrawerDemo();
      }
    } catch (_e) {
      // Graceful degradation
    }
  }

  window.addEventListener('DOMContentLoaded', initAdTracker);
})();

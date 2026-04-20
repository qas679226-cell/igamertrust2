const reviews = {
  bcgame: {
    id: 'bcgame',
    name: "BC.Game",
    h1: "BC.Game Review (2026) – The #1 Rated Community Casino",
    rating: 4.9,
    referralUrl: "https://bc.game/",
    overview:
      "BC.Game is the current industry leader, recognized for its massive variety of supported cryptocurrencies, active social community, and high-performance original games.",
    keyInfo: {
      type: "Community Crypto",
      payments: "90+ Cryptocurrencies",
      games: "BC Originals, Slots, Live Dealer"
    },
    pros: [
      "Industry-leading crypto support",
      "Highest rated VIP club",
      "24/7 active community chat"
    ],
    cons: [
      "Wagering terms require attention",
      "Extensive feature set can be complex"
    ],
    feedback:
      "The community favorite for 2026, praised for its transparency and daily rewards.",
    verdict:
      "The definitive choice for crypto enthusiasts seeking a feature-rich social experience."
  },
  luckyblock: {
    id: 'luckyblock',
    name: "Lucky Block",
    h1: "Lucky Block Review (2026) – Top Rated Crypto Casino",
    rating: 4.8,
    referralUrl: "https://www.luckyblock.com/",
    overview:
      "Lucky Block has rapidly ascended as a premier crypto-native platform, offering an expansive sportsbook and thousands of high-RTP slots with no KYC requirements for most users.",
    keyInfo: {
      type: "Crypto Native",
      payments: "Instant Crypto Payouts",
      games: "Slots, Live Casino, Sportsbook"
    },
    pros: [
      "No KYC required",
      "200% Welcome Bonus",
      "Instant withdrawals"
    ],
    cons: [
      "VPN needed in some regions",
      "Limited fiat options"
    ],
    feedback:
      "Users consistently praise the rapid registration process and the immediate access to winnings.",
    verdict:
      "The top choice for players prioritizing privacy and speed of execution."
  },
  megadice: {
    id: 'megadice',
    name: "Mega Dice",
    h1: "Mega Dice Review (2026) – World's First Telegram Casino",
    rating: 4.7,
    referralUrl: "https://www.megadice.com/",
    overview:
      "Mega Dice made waves as the first licensed casino to integrate fully with Telegram, providing a seamless, bot-driven betting experience alongside its standard web platform.",
    keyInfo: {
      type: "Telegram Integrated",
      payments: "Crypto & Cards",
      games: "6000+ Titles"
    },
    pros: [
      "Telegram bot betting",
      "Lightning fast UI",
      "Licensed in Curacao"
    ],
    cons: [
      "Minimalist desktop site",
      "Support can be busy"
    ],
    feedback:
      "Users love the ability to play instantly through messaging apps without account friction.",
    verdict:
      "Innovation leader best suited for mobile-first users."
  },
  betpanda: {
    id: 'betpanda',
    name: "Betpanda.io",
    h1: "Betpanda Review (2026) – Bitcoin Lightning Excellence",
    rating: 4.6,
    referralUrl: "https://betpanda.io/",
    overview:
      "Betpanda stands out for its deep integration with the Bitcoin Lightning Network, ensuring that deposits and withdrawals happen in milliseconds.",
    keyInfo: {
      type: "Speed Focused",
      payments: "BTC Lightning Network",
      games: "Exclusive Slots & Live Tables"
    },
    pros: [
      "Lightning Network support",
      "Anonymity focused",
      "Clean, dark-mode UI"
    ],
    cons: [
      "Fewer promotions than peers",
      "Mainly BTC focused"
    ],
    feedback:
      "Highly rated by technical users who value the efficiency of the Lightning Network.",
    verdict:
      "The 'purist' choice for Bitcoin maximalists who value speed above all else."
  },
  jackbit: {
    id: 'jackbit',
    name: "Jackbit",
    h1: "Jackbit Review (2026) – Sports & Crypto Hybrid",
    rating: 4.5,
    referralUrl: "https://jackbit.com/",
    overview:
      "Jackbit focuses on providing a wager-free experience on many of its promotions, appealing to players tired of complex terms and conditions.",
    keyInfo: {
      type: "Wager-Free Focus",
      payments: "Multi-Crypto",
      games: "Sportsbook & 7000+ Slots"
    },
    pros: [
      "Wager-free bonuses",
      "Excellent sportsbook",
      "24/7 technical support"
    ],
    cons: [
      "UI is slightly cluttered",
      "Higher minimum deposits"
    ],
    feedback:
      "Positive reception regarding the honesty of their bonus terms and sports odds.",
    verdict:
      "Best for sports bettors seeking transparent bonus structures."
  },
  stake: {
    id: 'stake',
    name: "Stake.com",
    h1: "Stake.com Review (2026) – The Global Standard",
    rating: 4.8,
    referralUrl: "https://stake.com/",
    overview:
      "Stake remains a gold standard for crypto gambling, backed by massive partnerships and a battle-tested platform that handles millions of bets daily.",
    keyInfo: {
      type: "Established Hybrid",
      payments: "Crypto & Fiat (Local)",
      games: "Stake Originals & Top Slots"
    },
    pros: [
      "Elite VIP program",
      "Highest betting limits",
      "Provably fair games"
    ],
    cons: [
      "Strict regional blocking",
      "Heavy verification for fiat"
    ],
    feedback:
      "The default choice for professional streamers and high-volume players.",
    verdict:
      "Reliable, massive, and best for those who play frequently."
  }
};

let view = 'home';
let selectedBrandId = null;
let scrolled = false;
let isMobileMenuOpen = false;

function setView(nextView) {
  view = nextView;
  renderApp();
  window.scrollTo(0, 0);
}

function handleNavigateToReview(id) {
  selectedBrandId = id;
  view = 'review';
  renderApp();
  window.scrollTo(0, 0);
}

function toggleMobileMenu() {
  isMobileMenuOpen = !isMobileMenuOpen;
  renderApp();
}

function renderLogo() {
  return `
    <div class="flex items-center gap-2 group cursor-pointer" onclick="setView('home')">
      <div class="flex flex-col leading-none">
        <span class="text-xl font-black tracking-tighter text-slate-900 uppercase italic">
          iGamer<span class="text-indigo-600 not-italic">Trust</span>
        </span>
        <span class="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mt-0.5">Audited Directory</span>
      </div>
    </div>
  `;
}

function renderNavigation() {
  return `
    <nav class="fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-slate-100' : 'bg-white py-5'}">
      <div class="max-w-7xl mx-auto px-4 flex justify-between items-center">
        ${renderLogo()}

        <div class="hidden md:flex items-center gap-8 text-[12px] font-black uppercase tracking-widest text-slate-600">
          <button onclick="setView('home')" class="hover:text-indigo-600 transition-colors ${view === 'home' ? 'text-indigo-600' : ''}">Casinos</button>
          <a
            href="https://www.gamstop.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all shadow-lg shadow-red-200"
          >
            <i data-lucide="shield-check" class="w-4 h-4"></i>
            <span>Safe Play</span>
          </a>
        </div>

        <button class="md:hidden p-2 bg-slate-100 rounded-lg" onclick="toggleMobileMenu()">
          <i data-lucide="${isMobileMenuOpen ? 'x' : 'menu'}" class="w-5 h-5"></i>
        </button>
      </div>

      ${isMobileMenuOpen ? `
        <div class="md:hidden px-4 pt-4 pb-5 border-t border-slate-100 bg-white">
          <div class="flex flex-col gap-3 text-sm font-black uppercase tracking-widest text-slate-600">
            <button onclick="setView('home'); isMobileMenuOpen=false; renderApp();" class="text-left hover:text-indigo-600 ${view === 'home' ? 'text-indigo-600' : ''}">
              Casinos
            </button>
            <a
              href="https://www.gamstop.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-2xl w-fit"
            >
              <i data-lucide="shield-check" class="w-4 h-4"></i>
              <span>Safe Play</span>
            </a>
          </div>
        </div>
      ` : ''}
    </nav>
  `;
}

function renderHomePage() {
  const cards = Object.values(reviews).map((brand, idx) => `
    <div class="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:border-indigo-200 transition-all duration-500 group">
      <div class="p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
        <div class="relative shrink-0">
          <div class="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-2xl font-black text-indigo-600 shadow-inner">
            ${idx + 1}
          </div>
        </div>

        <div class="flex-1 text-center md:text-left">
          <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-3">
            <h2 class="text-3xl font-black text-slate-900 tracking-tight">${brand.name}</h2>
            <div class="flex items-center gap-1.5 px-3 py-1 bg-yellow-50 text-yellow-700 rounded-lg font-bold text-sm border border-yellow-100">
              <i data-lucide="star" class="w-4 h-4 fill-current"></i> ${brand.rating}
            </div>
            ${idx === 0 ? `
              <span class="bg-indigo-600 text-white text-[9px] font-black uppercase px-2 py-1 rounded-md tracking-widest animate-pulse">Top Pick</span>
            ` : ''}
          </div>
          <p class="text-slate-500 font-medium leading-relaxed max-w-xl">${brand.overview}</p>
        </div>

        <div class="flex flex-col gap-2 w-full md:w-auto min-w-[200px] items-center md:items-end">
          <a
            href="${brand.referralUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full md:w-56 bg-slate-900 text-white font-black px-8 py-4 rounded-2xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-200 group-hover:bg-indigo-600 text-center"
          >
            Play Now <i data-lucide="arrow-right" class="w-[18px] h-[18px]"></i>
          </a>
          <button
            onclick="handleNavigateToReview('${brand.id}')"
            class="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] hover:text-indigo-600 flex items-center justify-center gap-2 transition-colors py-2"
          >
            Audit Report <i data-lucide="file-text" class="w-3 h-3"></i>
          </button>
        </div>
      </div>

      <div class="bg-slate-50 px-6 md:px-10 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-t border-slate-100">
        <div class="flex flex-wrap gap-6">
          <div class="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <i data-lucide="zap" class="w-[14px] h-[14px] text-indigo-500"></i> Fast Payouts
          </div>
          <div class="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <i data-lucide="lock" class="w-[14px] h-[14px] text-green-500"></i> Audited SSL
          </div>
        </div>
        <p class="text-[9px] font-bold text-slate-400 italic">ID: ${brand.id.toUpperCase()}-26</p>
      </div>
    </div>
  `).join('');

  return `
    <div class="pt-24">
      <section class="py-12 max-w-7xl mx-auto px-4">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div class="max-w-4xl">
            <h1 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6 italic uppercase">
              Best Online Casinos 2026 – Ranked & Reviewed
            </h1>
            <p class="text-slate-600 font-medium text-lg md:text-xl leading-relaxed">
              Our specialists have audited the leading crypto and hybrid platforms for 2026. Below are the top-ranked casinos based on payout speed, security protocols, and game variety.
            </p>
          </div>
        </div>

        <div class="grid gap-6">
          ${cards}
        </div>
      </section>
    </div>
  `;
}

function renderReviewPage() {
  const data = reviews[selectedBrandId];
  if (!data) return '';

  return `
    <div class="pt-32 pb-24">
      <div class="max-w-4xl mx-auto px-4">
        <button
          onclick="setView('home')"
          class="flex items-center gap-2 text-slate-400 font-bold mb-8 hover:text-indigo-600 transition-colors group"
        >
          <i data-lucide="chevron-left" class="w-5 h-5"></i>
          Back to Directory
        </button>

        <div class="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden p-8 md:p-16">
          <header class="mb-12 text-center md:text-left border-b border-slate-100 pb-12">
            <div class="inline-block px-6 py-2 bg-indigo-600 text-white rounded-full text-xs font-black uppercase tracking-[0.3em] mb-8">
              ${data.name} Audit
            </div>
            <h1 class="text-3xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-8">
              ${data.h1}
            </h1>

            <div class="flex flex-wrap justify-center md:justify-start gap-6">
              <div class="flex items-center gap-2">
                <div class="flex text-yellow-500">
                  <i data-lucide="star" class="w-6 h-6 fill-current"></i>
                </div>
                <span class="text-2xl font-black">${data.rating}/5.0</span>
              </div>

              <div class="px-6 py-2 bg-green-50 text-green-700 text-xs font-black uppercase tracking-widest rounded-full border border-green-100 flex items-center gap-2">
                <i data-lucide="shield-check" class="w-4 h-4"></i>
                Technical Audit Verified
              </div>
            </div>
          </header>

          <div class="max-w-none">
            <section class="mb-12">
              <h2 class="text-2xl font-black mb-4 flex items-center gap-3">
                <div class="w-1.5 h-8 bg-indigo-600 rounded-full"></div> Deep Dive
              </h2>
              <p class="text-xl text-slate-600 leading-relaxed font-medium">
                ${data.overview}
              </p>
            </section>

            <section class="mb-12 bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
              <h2 class="text-xl font-black mb-8 uppercase tracking-widest flex items-center gap-2 text-slate-400">
                <i data-lucide="trophy" class="w-5 h-5 text-indigo-600"></i>
                Technical Profile
              </h2>

              <div class="grid md:grid-cols-3 gap-10">
                <div>
                  <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">Category</p>
                  <p class="font-black text-lg text-slate-800 uppercase tracking-tighter">${data.keyInfo.type}</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">Payout Speed</p>
                  <p class="font-black text-lg text-slate-800 uppercase tracking-tighter">${data.keyInfo.payments}</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">Library Depth</p>
                  <p class="font-black text-lg text-slate-800 uppercase tracking-tighter">${data.keyInfo.games}</p>
                </div>
              </div>
            </section>

            <div class="grid md:grid-cols-2 gap-8 mb-12">
              <div class="bg-green-50/30 p-8 rounded-[2.5rem] border border-green-100">
                <h3 class="text-lg font-black text-green-800 mb-6 flex items-center gap-2 uppercase tracking-wider">
                  <i data-lucide="check-circle-2" class="w-5 h-5"></i>
                  Strengths
                </h3>
                <ul class="space-y-4">
                  ${data.pros.map(p => `
                    <li class="text-slate-700 font-bold flex items-start gap-3">
                      <div class="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0"></div> ${p}
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="bg-red-50/30 p-8 rounded-[2.5rem] border border-red-100">
                <h3 class="text-lg font-black text-red-800 mb-6 flex items-center gap-2 uppercase tracking-wider">
                  <i data-lucide="x-circle" class="w-5 h-5"></i>
                  Limitations
                </h3>
                <ul class="space-y-4">
                  ${data.cons.map(c => `
                    <li class="text-slate-700 font-bold flex items-start gap-3">
                      <div class="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0"></div> ${c}
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>

            <section class="mb-12">
              <h2 class="text-2xl font-black mb-4 flex items-center gap-3">
                <div class="w-1.5 h-8 bg-indigo-600 rounded-full"></div> Analyst Notes
              </h2>
              <div class="p-8 bg-slate-900 text-indigo-100 rounded-[2rem] font-medium leading-relaxed italic relative text-lg">
                "${data.feedback}"
                <div class="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl shadow-lg">
                  <i data-lucide="info" class="w-[18px] h-[18px]"></i>
                </div>
              </div>
            </section>

            <section class="bg-indigo-600 p-12 rounded-[3.5rem] text-white shadow-2xl shadow-indigo-200">
              <h2 class="text-3xl font-black mb-4 uppercase tracking-tighter italic">Ranking Verdict</h2>
              <p class="text-indigo-100 text-xl font-bold leading-relaxed mb-10">
                ${data.verdict}
              </p>
              <a
                href="${data.referralUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full bg-white text-indigo-600 font-black py-6 rounded-2xl text-2xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-3 shadow-xl"
              >
                Access ${data.name} Now <i data-lucide="arrow-right" class="w-7 h-7"></i>
              </a>
            </section>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFooter() {
  return `
    <footer class="bg-slate-950 text-slate-400 pt-24 pb-12">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div class="col-span-1">
            ${renderLogo()}
            <p class="mt-6 text-sm leading-relaxed font-medium text-slate-500">
              Technical review platform for modern gaming operators. Data driven, performance verified and updated daily for the 2026 directory.
            </p>
          </div>

          <div>
            <h4 class="text-white font-black text-sm uppercase tracking-widest mb-8">Resources</h4>
            <ul class="space-y-4 text-xs font-black uppercase tracking-wider">
              <li>
                <a href="https://www.gamcare.org.uk" target="_blank" class="hover:text-indigo-400 flex items-center gap-2">
                  <i data-lucide="arrow-right" class="w-3 h-3 text-indigo-500"></i> GamCare
                </a>
              </li>
              <li>
                <a href="https://www.begambleaware.org" target="_blank" class="hover:text-indigo-400 flex items-center gap-2">
                  <i data-lucide="arrow-right" class="w-3 h-3 text-indigo-500"></i> BeGambleAware
                </a>
              </li>
              <li>
                <a href="https://www.gamstop.co.uk" target="_blank" class="hover:text-indigo-400 flex items-center gap-2">
                  <i data-lucide="arrow-right" class="w-3 h-3 text-indigo-500"></i> GamStop
                </a>
              </li>
            </ul>
          </div>

          <div class="bg-white/5 p-8 rounded-[2rem] border border-white/5">
            <h4 class="text-white font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
              <i data-lucide="alert-circle" class="w-[18px] h-[18px] text-red-500"></i>
              Legal Notice
            </h4>
            <div class="space-y-3 text-[10px] font-bold text-slate-500 leading-relaxed uppercase tracking-tighter">
              <p>• 18+ only. Play responsibly.</p>
              <p>• Affiliate disclosure: Earnings via referrals.</p>
              <p>• Check local laws before playing.</p>
              <p>• All ratings subject to periodic audit.</p>
            </div>
          </div>
        </div>

        <div class="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p class="text-[10px] font-black uppercase tracking-[0.4em] text-slate-700">
            © 2026 iGamerTrust Network
          </p>
          <div class="flex gap-6">
            <div class="bg-red-500/10 text-red-500 text-[10px] font-black px-3 py-1 rounded-md border border-red-500/20">18+</div>
            <div class="bg-indigo-500/10 text-indigo-400 text-[10px] font-black px-3 py-1 rounded-md border border-indigo-500/20">VERIFIED</div>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    ${renderNavigation()}
    <main>
      ${view === 'home' ? renderHomePage() : renderReviewPage()}
    </main>
    ${renderFooter()}
  `;

  if (window.lucide) {
    lucide.createIcons();
  }
}

window.addEventListener('scroll', () => {
  const nextScrolled = window.scrollY > 50;
  if (nextScrolled !== scrolled) {
    scrolled = nextScrolled;
    renderApp();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Article — Veridica News</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Sans+3:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/main.css">
</head>
<body>

<header class="site-header">
  <div class="header-top">
    <div class="header-date" id="header-date"></div>
    <div class="header-trust">
      <span class="trust-dot"></span>
      All articles independently verified
    </div>
  </div>
  <div class="header-main">
    <a href="index.html" class="logo-block" style="text-decoration:none">
      <div class="logo-wordmark">VERIDICA</div>
      <div class="logo-tagline">News you can trust — or we don't publish it</div>
    </a>
    <div class="header-search">
      <input type="text" id="search-input" placeholder="Search verified news…" autocomplete="off">
      <button onclick="performSearch()">&#9906;</button>
    </div>
  </div>
  <nav class="main-nav">
    <a href="index.html" class="nav-item">Home</a>
    <a href="category.html?cat=politics" class="nav-item">Politics</a>
    <a href="category.html?cat=technology" class="nav-item">Technology</a>
    <a href="category.html?cat=health" class="nav-item">Health</a>
    <a href="category.html?cat=science" class="nav-item">Science</a>
    <a href="category.html?cat=world" class="nav-item">World</a>
    <a href="category.html?cat=business" class="nav-item">Business</a>
    <a href="about.html" class="nav-item">Our Standards</a>
  </nav>
</header>

<div id="article-content">
  <div style="max-width:780px;margin:80px auto;text-align:center;font-style:italic;color:#888">
    Loading article…
  </div>
</div>

<section class="verify-section" style="margin-top:0">
  <div class="verify-inner">
    <h2 class="verify-heading">Our verification promise</h2>
    <div class="verify-steps">
      <div class="verify-step">
        <div class="step-num">01</div>
        <div class="step-title">Primary Source</div>
        <div class="step-desc">Every claim traces to official documents or on-record statements.</div>
      </div>
      <div class="verify-step">
        <div class="step-num">02</div>
        <div class="step-title">Cross-Reference</div>
        <div class="step-desc">Matched against at least two independent sources.</div>
      </div>
      <div class="verify-step">
        <div class="step-num">03</div>
        <div class="step-title">AI Fact-Check</div>
        <div class="step-desc">Automated flag of unverified claims before review.</div>
      </div>
      <div class="verify-step">
        <div class="step-num">04</div>
        <div class="step-title">Editor Approval</div>
        <div class="step-desc">Human sign-off on every article before publication.</div>
      </div>
    </div>
  </div>
</section>

<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <div class="footer-wordmark">VERIDICA</div>
      <p>Zero tolerance for inaccurate information.</p>
    </div>
    <div class="footer-links">
      <div class="footer-col">
        <h4>Categories</h4>
        <a href="category.html?cat=politics">Politics</a>
        <a href="category.html?cat=technology">Technology</a>
        <a href="category.html?cat=health">Health</a>
        <a href="category.html?cat=science">Science</a>
        <a href="category.html?cat=world">World</a>
        <a href="category.html?cat=business">Business</a>
      </div>
      <div class="footer-col">
        <h4>About</h4>
        <a href="about.html">Our Standards</a>
        <a href="about.html#corrections">Corrections</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Veridica News</span>
    <span>Built on truth</span>
  </div>
</footer>

<script src="js/db.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  const dateEl = document.getElementById('header-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).toUpperCase();
  }

  const si = document.getElementById('search-input');
  if (si) si.addEventListener('keydown', e => { if(e.key==='Enter') performSearch(); });

  if (!id) {
    document.getElementById('article-content').innerHTML = '<div style="max-width:780px;margin:80px auto;text-align:center"><h2>Article not found</h2><a href="index.html">← Back to home</a></div>';
    return;
  }

  const art = VeridicaDB.getById(id);
  if (!art || art.status !== 'published') {
    document.getElementById('article-content').innerHTML = '<div style="max-width:780px;margin:80px auto;text-align:center"><h2>Article not found or not yet published.</h2><a href="index.html" style="color:#C41E1E">← Back to home</a></div>';
    return;
  }

  document.title = `${art.title} — Veridica News`;

  const CAT_COLORS = { politics:'tag-politics',technology:'tag-technology',health:'tag-health',science:'tag-science',world:'tag-world',business:'tag-business' };

  const sourcesHTML = (art.sources || []).map(s => `
    <div class="source-item">
      <span class="source-type">${s.type || 'Source'}</span>
      <div>
        <strong>${s.name}</strong><br>
        ${s.url ? `<a href="${s.url}" target="_blank" rel="noopener" style="color:#1a6b3c;font-size:12px">${s.url}</a>` : ''}
      </div>
    </div>
  `).join('');

  const pubDate = new Date(art.publishedAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});

  document.getElementById('article-content').innerHTML = `
    <div class="article-page-header">
      <span class="article-tag ${CAT_COLORS[art.category]||''}">${capitalize(art.category)}</span>
      <h1 class="article-page-title">${art.title}</h1>
      <div class="article-page-meta">
        <span class="verified-badge">Verified</span>
        <span>${pubDate}</span>
        <span>${art.sources ? art.sources.length : 0} verified sources</span>
        <span style="color:#888">${art.readTime || '5'} min read</span>
      </div>
    </div>

    <div class="share-bar">
      <span class="share-label">Share</span>
      <button class="share-btn x-btn" onclick="shareX('${art.title}')">X / Twitter</button>
      <button class="share-btn fb-btn" onclick="shareFB()">Facebook</button>
      <button class="share-btn li-btn" onclick="shareLI('${art.title}')">LinkedIn</button>
      <button class="share-btn" onclick="copyLink()">Copy Link</button>
    </div>

    <div class="article-body">${art.body}</div>

    <div class="sources-panel">
      <div class="sources-panel-inner">
        <h3>✓ Verified Sources & Methods</h3>
        ${sourcesHTML || '<div style="color:#888;font-size:13px">Sources archived at time of publication.</div>'}
      </div>
    </div>

    <div class="share-bar">
      <span class="share-label">Share this story</span>
      <button class="share-btn x-btn" onclick="shareX('${art.title}')">X / Twitter</button>
      <button class="share-btn fb-btn" onclick="shareFB()">Facebook</button>
      <button class="share-btn li-btn" onclick="shareLI('${art.title}')">LinkedIn</button>
      <button class="share-btn" onclick="copyLink()">Copy Link</button>
    </div>
  `;
});

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function performSearch() {
  const q = document.getElementById('search-input')?.value?.trim();
  if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
}

function shareX(title) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`"${title}" — verified by @VeridicaNews`);
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
}
function shareFB() {
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
}
function shareLI(title) {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
}
function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => alert('Link copied!'));
}
</script>
</body>
</html>

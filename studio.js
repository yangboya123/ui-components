const studio = {
  "selected": [
    "Button",
    "Split button",
    "Icon toolbar",
    "Loading button",
    "Hold to confirm",
    "Undo action",
    "Reaction bar",
    "Quantity control",
    "Copy button",
    "Speed dial",
    "Media controls",
    "Gradient CTA",
    "Magnetic button",
    "Destructive confirm",
    "Sticky CTA bar",
    "Text field",
    "Select",
    "Combobox",
    "Switch",
    "Checkbox group",
    "Radio cards",
    "Range slider",
    "OTP input",
    "Password strength",
    "Date range",
    "Time picker",
    "Transfer list",
    "Tag input",
    "File drop zone",
    "Color picker",
    "Rating",
    "Inline edit",
    "Form validation",
    "Markdown editor",
    "Mention input",
    "Address form",
    "Login form",
    "Tabs",
    "Breadcrumbs",
    "Pagination",
    "Sidebar nav",
    "Mega menu",
    "Command palette",
    "Tree navigation",
    "Stepper navigation",
    "Dock",
    "Bottom navigation",
    "Workspace switcher",
    "User menu",
    "Table of contents",
    "Context menu",
    "Modal dialog",
    "Drawer",
    "Toast",
    "Tooltip",
    "Popover",
    "Action sheet",
    "Confirm dialog",
    "Undo toast",
    "Notification bell",
    "Progress modal",
    "Skeleton card",
    "Spinner set",
    "No results",
    "Cookie consent",
    "Lightbox",
    "Upload progress",
    "Data table",
    "Selectable table",
    "Sortable list",
    "Bar chart",
    "Area chart",
    "Multi line chart",
    "Pie with legend",
    "Radar chart",
    "Scatter plot",
    "Heatmap",
    "Calendar heatmap",
    "Calendar",
    "Kanban column",
    "Audit log",
    "Timeline",
    "Metric trend",
    "Progress ring",
    "Treemap",
    "File explorer",
    "Pricing card",
    "Commerce card",
    "Blog card",
    "Video card",
    "Podcast card",
    "Gallery wall",
    "Before / after",
    "Member card",
    "Integration card",
    "Invoice card",
    "Order summary",
    "Course card",
    "Property listing",
    "Feed post",
    "Audio player",
    "Carousel",
    "Forecast card",
    "Task card",
    "Wallet balance",
    "Cover card",
    "Hero section",
    "Dashboard",
    "Bento grid",
    "Feature grid",
    "Pricing section",
    "FAQ accordion",
    "Checkout",
    "Settings page",
    "Onboarding checklist",
    "Roadmap",
    "Changelog",
    "Search results",
    "Auth split panel",
    "Docs shell",
    "Footer",
    "Team section",
    "Aurora ribbon",
    "Animated border",
    "Holographic surface",
    "3D tilt",
    "Spotlight text",
    "Pixel dissolve",
    "Parallax layers",
    "Ripple field",
    "Animated mesh",
    "Noise texture",
    "Orbiting icons",
    "Infinite ticker",
    "Starfield",
    "Typewriter",
    "Confetti burst",
    "Shine sweep",
    "Text scramble",
    "Liquid blob",
    "Skeleton shimmer"
  ],
  "recipes": [
    {
      "name": "Button",
      "zh": "按钮",
      "category": "Buttons & actions",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-button{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-button *{box-sizing:border-box}.studio-button button,.studio-button input{font:inherit;color:inherit}.studio-button button{cursor:pointer}.studio-button button:focus-visible,.studio-button input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-button .muted{color:var(--muted)}.studio-button .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-button .row{display:flex;align-items:center;gap:12px}.studio-button .spacer{flex:1}.studio-button .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-button .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-button h3,.studio-button p{margin:0}.studio-button .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-button .small{font-size:12px}.studio-button .ghost{border:0;background:transparent;padding:10px}.studio-button .outline{border:1px solid #c4c1fb;color:#5145dd;border-radius:9px;background:#f6f5ff;padding:9px 13px}.studio-button .icon{border:1px solid var(--line);border-radius:9px;width:40px;height:40px;background:#fff;font-size:21px}.studio-button output{display:block;min-height:18px;margin-top:8px}.studio-button button:hover{filter:brightness(.95)}\n</style>\n<div class=\"studio-button\">\n<div class=\"panel\"><div class=\"eyebrow\">Project actions</div><div class=\"row\" style=\"margin-top:14px;flex-wrap:wrap\"><button class=\"primary\">Create project ＋</button><button class=\"plain\">Save draft</button><button class=\"ghost\">Cancel</button></div><div class=\"row\" style=\"margin-top:16px\"><button class=\"outline\">↗ Open preview</button><button class=\"icon\" aria-label=\"Bookmark\">♡</button></div><output aria-live=\"polite\" class=\"small muted\"></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;root.querySelectorAll('button').forEach(b=>b.onclick=()=>{root.querySelector('output').textContent=b.textContent.trim()+' selected'})})();\n</script>"
        }
      ]
    },
    {
      "name": "Switch",
      "zh": "开关设置",
      "category": "Inputs & forms",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-switch{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-switch *{box-sizing:border-box}.studio-switch button,.studio-switch input{font:inherit;color:inherit}.studio-switch button{cursor:pointer}.studio-switch button:focus-visible,.studio-switch input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-switch .muted{color:var(--muted)}.studio-switch .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-switch .row{display:flex;align-items:center;gap:12px}.studio-switch .spacer{flex:1}.studio-switch .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-switch .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-switch h3,.studio-switch p{margin:0}.studio-switch .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-switch .small{font-size:12px}.studio-switch .setting{display:flex;align-items:center;justify-content:space-between;padding:14px 0 0;margin-top:10px;border-top:1px solid var(--line)}.studio-switch small{display:block;color:var(--muted);font-size:11px}.studio-switch .toggle{width:44px;height:25px;position:relative;cursor:pointer}.studio-switch .toggle input{position:absolute;opacity:0;width:100%;height:100%;margin:0;z-index:1;cursor:pointer}.studio-switch .toggle i{position:absolute;inset:0;border-radius:50px;background:#d8dbe3;transition:.2s}.studio-switch .toggle i::after{content:'';position:absolute;width:19px;height:19px;border-radius:50%;background:white;top:3px;left:3px;box-shadow:0 1px 4px #0002;transition:.2s}.studio-switch input:checked+i{background:var(--accent)}.studio-switch input:checked+i::after{transform:translateX(19px)}.studio-switch input:focus-visible+i{outline:3px solid #b9b2ff}\n</style>\n<div class=\"studio-switch\">\n<div class=\"panel\"><h3>Preferences</h3><p class=\"small muted\">Manage notifications</p><div class=\"setting\"><span><b>Product updates</b><small>New releases</small></span><label class=\"toggle\"><input type=\"checkbox\" checked aria-label=\"Product updates\"><i></i></label></div><div class=\"setting\"><span><b>Weekly digest</b><small>Every Monday</small></span><label class=\"toggle\"><input type=\"checkbox\" aria-label=\"Weekly digest\"><i></i></label></div><div class=\"setting\"><span><b>Sound effects</b><small>In-app feedback</small></span><label class=\"toggle\"><input type=\"checkbox\" checked aria-label=\"Sound effects\"><i></i></label></div></div>\n</div>"
        }
      ]
    },
    {
      "name": "Command palette",
      "zh": "命令面板",
      "category": "Navigation",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-command-palette{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-command-palette *{box-sizing:border-box}.studio-command-palette button,.studio-command-palette input{font:inherit;color:inherit}.studio-command-palette button{cursor:pointer}.studio-command-palette button:focus-visible,.studio-command-palette input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-command-palette .muted{color:var(--muted)}.studio-command-palette .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-command-palette .row{display:flex;align-items:center;gap:12px}.studio-command-palette .spacer{flex:1}.studio-command-palette .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-command-palette .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-command-palette h3,.studio-command-palette p{margin:0}.studio-command-palette .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-command-palette .small{font-size:12px}.studio-command-palette .panel{padding:13px}.studio-command-palette hr{border:0;border-top:1px solid var(--line);margin:12px 0}.studio-command-palette .eyebrow{padding:0 9px 8px}.studio-command-palette .results{display:grid;gap:3px}.studio-command-palette .results button{display:flex;align-items:center;gap:10px;text-align:left;border:0;background:transparent;padding:9px;border-radius:8px}.studio-command-palette .results button[hidden]{display:none!important}.studio-command-palette .results button:hover,.studio-command-palette .results button:focus{background:#eeedff;color:#4d43cd}.studio-command-palette kbd{border:1px solid var(--line);padding:2px 5px;border-radius:5px;font-size:11px;color:var(--muted);margin-left:auto}.studio-command-palette .glyph{width:23px;text-align:center;color:var(--muted)}.studio-command-palette output{display:block;margin:6px 9px}\n</style>\n<div class=\"studio-command-palette\">\n<div class=\"panel\"><div class=\"row\"><span style=\"font-size:22px\">⌕</span><input type=\"search\" placeholder=\"Find a command…\" aria-label=\"Find command\" style=\"border:0;outline:none;flex:1;min-width:0;background:transparent\"><kbd>ESC</kbd></div><hr><div class=\"eyebrow\">Quick actions</div><div class=\"results\"><button><span class=\"glyph\">＋</span><span>New document</span><kbd>N</kbd></button><button><span class=\"glyph\">↗</span><span>Open project</span><kbd>O</kbd></button><button><span class=\"glyph\">◉</span><span>Switch workspace</span><kbd>W</kbd></button><button><span class=\"glyph\">⚙</span><span>Settings</span><kbd>S</kbd></button></div><output class=\"small muted\" aria-live=\"polite\"></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const input=root.querySelector('input'),items=[...root.querySelectorAll('.results button')],out=root.querySelector('output');input.oninput=()=>items.forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(input.value.toLowerCase()));items.forEach(b=>b.onclick=()=>out.textContent=b.innerText.split(String.fromCharCode(10)).join(' ')+' selected');input.onkeydown=e=>{if(e.key==='Escape'){input.value='';input.oninput()}if(e.key==='ArrowDown'){e.preventDefault();items.find(b=>!b.hidden)?.focus()}}})();\n</script>"
        }
      ]
    },
    {
      "name": "Data table",
      "zh": "数据表格",
      "category": "Data display",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-data-table{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-data-table *{box-sizing:border-box}.studio-data-table button,.studio-data-table input{font:inherit;color:inherit}.studio-data-table button{cursor:pointer}.studio-data-table button:focus-visible,.studio-data-table input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-data-table .muted{color:var(--muted)}.studio-data-table .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-data-table .row{display:flex;align-items:center;gap:12px}.studio-data-table .spacer{flex:1}.studio-data-table .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-data-table .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-data-table h3,.studio-data-table p{margin:0}.studio-data-table .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-data-table .small{font-size:12px}.studio-data-table .panel{padding:16px}.studio-data-table .search{margin:14px 0 8px;border:1px solid var(--line);padding:9px 12px;width:100%;border-radius:8px;background:#fafafa}.studio-data-table table{border-collapse:collapse;width:100%;text-align:left;font-size:12px}.studio-data-table th{font-weight:550;color:var(--muted);padding:8px 0}.studio-data-table td{padding:11px 0;border-top:1px solid var(--line);white-space:nowrap}.studio-data-table .avatar{display:inline-grid;place-items:center;width:27px;height:27px;background:#eeedff;color:#5d52d6;border-radius:50%;font-size:10px;margin-right:7px}.studio-data-table .status{font-size:10px;padding:4px 7px;border-radius:30px;background:#f1f1f4;color:#6b6b76}.studio-data-table .paid{color:#0e7956;background:#e5f8ef}.studio-data-table .pending{color:#9b6b08;background:#fff2c9}.studio-data-table th:last-child,.studio-data-table td:last-child{text-align:right}\n</style>\n<div class=\"studio-data-table\">\n<div class=\"panel\"><div class=\"row\"><div><h3>Orders</h3><p class=\"small muted\">Recent transactions</p></div><div class=\"spacer\"></div><button class=\"plain\" data-sort>Amount ↕</button></div><input class=\"search\" placeholder=\"Search orders\" aria-label=\"Search orders\"><table><thead><tr><th>Customer</th><th>Status</th><th>Amount</th></tr></thead><tbody><tr data-price=\"128\"><td><span class=\"avatar\">AL</span>Alex Lee</td><td><span class=\"status paid\">Paid</span></td><td>$128.00</td></tr><tr data-price=\"84\"><td><span class=\"avatar\">MC</span>Maya Chen</td><td><span class=\"status pending\">Pending</span></td><td>$84.00</td></tr><tr data-price=\"216\"><td><span class=\"avatar\">JR</span>Jordan Ray</td><td><span class=\"status paid\">Paid</span></td><td>$216.00</td></tr><tr data-price=\"42\"><td><span class=\"avatar\">SK</span>Sam Kim</td><td><span class=\"status refunded\">Refunded</span></td><td>$42.00</td></tr></tbody></table></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const body=root.querySelector('tbody');let asc=false;root.querySelector('[data-sort]').onclick=()=>{asc=!asc;[...body.rows].sort((a,b)=>(+a.dataset.price-+b.dataset.price)*(asc?1:-1)).forEach(r=>body.append(r))};root.querySelector('input').oninput=e=>[...body.rows].forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(e.target.value.toLowerCase()))})();\n</script>"
        }
      ]
    },
    {
      "name": "Pricing card",
      "zh": "订阅定价卡",
      "category": "Cards & media",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-pricing-card{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-pricing-card *{box-sizing:border-box}.studio-pricing-card button,.studio-pricing-card input{font:inherit;color:inherit}.studio-pricing-card button{cursor:pointer}.studio-pricing-card button:focus-visible,.studio-pricing-card input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-pricing-card .muted{color:var(--muted)}.studio-pricing-card .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-pricing-card .row{display:flex;align-items:center;gap:12px}.studio-pricing-card .spacer{flex:1}.studio-pricing-card .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-pricing-card .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-pricing-card h3,.studio-pricing-card p{margin:0}.studio-pricing-card .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-pricing-card .small{font-size:12px}.studio-pricing-card .panel{max-width:340px;margin:auto;position:relative;overflow:hidden;border:1px solid #d9d4ff;background:linear-gradient(145deg,#fff,#f7f5ff)}.studio-pricing-card .badge{margin-left:auto;color:#5949d7;background:#e9e4ff;padding:4px 9px;border-radius:20px;font-size:11px}.studio-pricing-card .price{margin:14px 0 6px}.studio-pricing-card .price b{font-size:38px;letter-spacing:-2px}.studio-pricing-card .billing{display:flex;margin-top:15px;border-radius:9px;padding:3px;background:#eae8f4;gap:3px}.studio-pricing-card .billing button{flex:1;border:0;border-radius:7px;background:transparent;padding:7px;font-size:12px}.studio-pricing-card .billing button[aria-pressed=true]{background:white;box-shadow:0 2px 5px #12123412}.studio-pricing-card ul{list-style:none;display:grid;gap:7px;padding:0;margin:16px 0;font-size:12px}.studio-pricing-card output{display:block;text-align:center;margin-top:8px}\n</style>\n<div class=\"studio-pricing-card\">\n<div class=\"panel\"><div class=\"row\"><div class=\"eyebrow\">Studio Pro</div><span class=\"badge\">Popular</span></div><div class=\"price\"><b>$19</b><span class=\"muted\"> / month</span></div><p class=\"muted small\">For teams building exceptional products.</p><div class=\"billing\"><button aria-pressed=\"true\">Monthly</button><button aria-pressed=\"false\">Yearly −20%</button></div><ul><li>✓ Unlimited projects</li><li>✓ Shared component library</li><li>✓ Priority support</li></ul><button class=\"primary\" style=\"width:100%\">Start free trial →</button><output class=\"muted small\"></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;let b=[...root.querySelectorAll('.billing button')];b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));root.querySelector('.price b').textContent=i?'$15':'$19'});root.querySelector('.primary').onclick=()=>root.querySelector('output').textContent='Trial plan selected'})();\n</script>"
        }
      ]
    },
    {
      "name": "Bento grid",
      "zh": "便当布局",
      "category": "Page sections",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-bento-grid{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-bento-grid *{box-sizing:border-box}.studio-bento-grid button,.studio-bento-grid input{font:inherit;color:inherit}.studio-bento-grid button{cursor:pointer}.studio-bento-grid button:focus-visible,.studio-bento-grid input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-bento-grid .muted{color:var(--muted)}.studio-bento-grid .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-bento-grid .row{display:flex;align-items:center;gap:12px}.studio-bento-grid .spacer{flex:1}.studio-bento-grid .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-bento-grid .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-bento-grid h3,.studio-bento-grid p{margin:0}.studio-bento-grid .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-bento-grid .small{font-size:12px}.studio-bento-grid .bento{display:grid;grid-template-columns:1.25fr 1fr;gap:8px}.studio-bento-grid .tile{padding:14px;border:1px solid #e3e5ec;border-radius:15px;background:#fff;overflow:hidden}.studio-bento-grid .main{grid-row:span 2;display:flex;flex-direction:column}.studio-bento-grid h3{font-size:21px;letter-spacing:-1px;margin:8px 0 14px}.studio-bento-grid .bars{height:105px;display:flex;gap:5px;align-items:flex-end;flex:1}.studio-bento-grid .bars i{flex:1;border-radius:5px 5px 2px 2px;background:linear-gradient(#8e83fc,#5749dc)}.studio-bento-grid .accent{background:#eae7ff;color:#483ac7}.studio-bento-grid strong{font-size:32px;display:block;letter-spacing:-2px}.studio-bento-grid .dark{background:#171a29;color:#fff}.studio-bento-grid .dark .eyebrow{color:#b5b5d1}.studio-bento-grid .wave{white-space:nowrap;color:#8c82ff;margin:8px 0}.studio-bento-grid .bottom{grid-column:1/-1}.studio-bento-grid .person{display:grid;place-items:center;background:#e8e7fa;border-radius:50%;height:28px;width:28px;font-size:10px;font-weight:600}.studio-bento-grid small{font-size:10px}\n</style>\n<div class=\"studio-bento-grid\">\n<div class=\"bento\"><div class=\"tile main\"><div class=\"eyebrow\">Overview</div><h3>Design without limits.</h3><div class=\"bars\"><i style=\"height:38%\"></i><i style=\"height:65%\"></i><i style=\"height:50%\"></i><i style=\"height:82%\"></i><i style=\"height:68%\"></i><i style=\"height:96%\"></i><i style=\"height:80%\"></i></div></div><div class=\"tile accent\"><div class=\"eyebrow\">Components</div><strong>128</strong><small>↗ 24 this month</small></div><div class=\"tile dark\"><div class=\"eyebrow\">Live activity</div><div class=\"wave\">● ━━━ ● ━━━ ●</div><small>All systems operational</small></div><div class=\"tile bottom\"><div class=\"eyebrow\">Team</div><div class=\"row\"><span class=\"person\">AD</span><span class=\"person\">MK</span><span class=\"person\">JL</span><small>+ 8 more</small></div></div></div>\n</div>"
        }
      ]
    },
    {
      "name": "Aurora ribbon",
      "zh": "极光动态背景",
      "category": "Visual effects",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#101322",
          "code": "<style>\n.studio-aurora-ribbon{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-aurora-ribbon *{box-sizing:border-box}.studio-aurora-ribbon button,.studio-aurora-ribbon input{font:inherit;color:inherit}.studio-aurora-ribbon button{cursor:pointer}.studio-aurora-ribbon button:focus-visible,.studio-aurora-ribbon input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-aurora-ribbon .muted{color:var(--muted)}.studio-aurora-ribbon .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-aurora-ribbon .row{display:flex;align-items:center;gap:12px}.studio-aurora-ribbon .spacer{flex:1}.studio-aurora-ribbon .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-aurora-ribbon .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-aurora-ribbon h3,.studio-aurora-ribbon p{margin:0}.studio-aurora-ribbon .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-aurora-ribbon .small{font-size:12px}.studio-aurora-ribbon .aurora{height:230px;border-radius:18px;background:#101322;position:relative;display:grid;place-content:center;text-align:center;overflow:hidden;color:#fff;isolation:isolate}.studio-aurora-ribbon .glow{position:absolute;width:75%;height:85%;border-radius:50%;filter:blur(45px);opacity:.75;mix-blend-mode:screen;animation:studio-drift 8s ease-in-out infinite alternate;z-index:-1}.studio-aurora-ribbon .a{background:#0cb9a0;left:-15%;top:36%}.studio-aurora-ribbon .b{background:#6755e6;right:-5%;top:0;animation-delay:-4s}.studio-aurora-ribbon .c{background:#c94d93;left:15%;top:-70%;animation-delay:-2s}.studio-aurora-ribbon .grids{position:absolute;inset:0;background-image:linear-gradient(#fff1 1px,transparent 1px),linear-gradient(90deg,#fff1 1px,transparent 1px);background-size:36px 36px;mask-image:linear-gradient(transparent,#000)}.studio-aurora-ribbon span{font-size:30px;font-weight:650;letter-spacing:-1px}.studio-aurora-ribbon .caption{font-size:11px;color:#d7d9e8}@keyframes studio-drift{to{transform:translate(22%,-24%) scale(1.35)}}@media(prefers-reduced-motion:reduce){.studio-aurora-ribbon .glow{animation:none}}\n</style>\n<div class=\"studio-aurora-ribbon\">\n<div class=\"aurora\"><div class=\"glow a\"></div><div class=\"glow b\"></div><div class=\"glow c\"></div><div class=\"grids\"></div><span>Ambient</span><div class=\"caption\">An animated light field</div></div>\n</div>"
        }
      ]
    },
    {
      "name": "Toast",
      "zh": "通知提示",
      "category": "Overlays & feedback",
      "desc": "Original studio implementation with scoped CSS and native interactions.",
      "variants": [
        {
          "name": "Studio",
          "style": "Studio",
          "bg": "#f2f3f5",
          "code": "<style>\n.studio-toast{--accent:#6156ed;--bg:#fff;--ink:#1a1c25;--muted:#717480;--line:#e5e6ec;font:14px/1.45 system-ui,sans-serif;color:var(--ink);width:100%;max-width:460px;box-sizing:border-box;position:relative}.studio-toast *{box-sizing:border-box}.studio-toast button,.studio-toast input{font:inherit;color:inherit}.studio-toast button{cursor:pointer}.studio-toast button:focus-visible,.studio-toast input:focus-visible{outline:3px solid #a6a0ff;outline-offset:3px}.studio-toast .muted{color:var(--muted)}.studio-toast .panel{padding:20px;background:var(--bg);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 32px #1523410d}.studio-toast .row{display:flex;align-items:center;gap:12px}.studio-toast .spacer{flex:1}.studio-toast .primary{background:var(--accent);color:white;border:0;border-radius:9px;padding:10px 16px;font-weight:650}.studio-toast .plain{background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.studio-toast h3,.studio-toast p{margin:0}.studio-toast .eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:650;color:var(--muted)}.studio-toast .small{font-size:12px}.studio-toast .toast{display:flex;gap:11px;align-items:center;border:1px solid #e3e5eb;border-radius:11px;margin-top:16px;padding:13px;background:#fff;box-shadow:0 6px 18px #1010200a}.studio-toast .toast[hidden]{display:none}.studio-toast .check{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#e2f7ed;color:#16795a;font-weight:bold}.studio-toast [data-close]{background:transparent;border:0;color:var(--muted);font-size:22px}\n</style>\n<div class=\"studio-toast\">\n<div class=\"panel\"><div class=\"row\"><h3>Notifications</h3><div class=\"spacer\"></div><button class=\"plain\" data-show>Show toast</button></div><div class=\"toast\"><span class=\"check\">✓</span><div><b>Changes saved</b><p class=\"small muted\">Your updates are ready.</p></div><div class=\"spacer\"></div><button aria-label=\"Dismiss\" data-close>×</button></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const t=root.querySelector('.toast');root.querySelector('[data-close]').onclick=()=>t.hidden=true;root.querySelector('[data-show]').onclick=()=>t.hidden=false})();\n</script>"
        }
      ]
    }
  ]
};

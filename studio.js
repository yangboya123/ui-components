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
    "Skeleton shimmer",
    "Accordion",
    "Multi-select tags",
    "Modal",
    "Sortable table",
    "Seat picker",
    "Pointer spotlight"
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
    },
    {
      "name": "Tabs",
      "zh": "内容选项卡",
      "category": "Navigation",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-tabs{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-tabs *{box-sizing:border-box}.ux-tabs button,.ux-tabs input,.ux-tabs select{font:inherit;color:inherit}.ux-tabs button{cursor:pointer}.ux-tabs [hidden]{display:none!important}.ux-tabs button:focus-visible,.ux-tabs input:focus-visible,.ux-tabs summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-tabs .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-tabs h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-tabs p{margin:0;color:var(--muted);font-size:12px}.ux-tabs .row{display:flex;align-items:center;gap:9px}.ux-tabs .grow{flex:1}.ux-tabs .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-tabs .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-tabs .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-tabs .small{font-size:11px;color:var(--muted)}.ux-tabs output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-tabs .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-tabs button:disabled{opacity:.45;cursor:not-allowed}.ux-tabs .tabs{display:flex;background:#f2f2f7;border-radius:10px;padding:4px;gap:3px}.ux-tabs .tabs button{flex:1;border:0;background:none;padding:9px;border-radius:7px;font-weight:600;color:var(--muted)}.ux-tabs .tabs button[aria-selected=true]{background:white;color:var(--ink);box-shadow:0 1px 5px #15152a16}.ux-tabs .content{padding:18px 4px 2px}.ux-tabs .meter{background:#efeff6;height:8px;border-radius:5px;margin:14px 0 8px}.ux-tabs .meter i{display:block;height:100%;width:72%;border-radius:5px;background:var(--accent);transition:width .3s}\n</style>\n<div class=\"ux-tabs\">\n<div class=\"panel\"><div aria-label=\"Project tabs\" role=\"tablist\" class=\"tabs\"><button role=\"tab\" aria-selected=\"true\">Overview</button><button role=\"tab\" aria-selected=\"false\">Activity</button><button role=\"tab\" aria-selected=\"false\">Files</button></div><div class=\"content\"><h3>Project overview</h3><p>Keep work moving forward.</p><div class=\"meter\"><i></i></div><div class=\"row\"><span>Design complete</span><b class=\"grow\" style=\"text-align:right\">72%</b></div></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const tabs=[...root.querySelectorAll('[role=tab]')],data=[['Project overview','Keep work moving forward.','Design complete',72],['Recent activity','Updates this week.','Tasks shipped',48],['Shared files','Assets available to your team.','Storage used',31]];function pick(i){tabs.forEach((t,j)=>t.setAttribute('aria-selected',i===j));const p=root.querySelector('.content');p.querySelector('h3').textContent=data[i][0];p.querySelector('p').textContent=data[i][1];p.querySelector('.row span').textContent=data[i][2];p.querySelector('b').textContent=data[i][3]+'%';p.querySelector('i').style.width=data[i][3]+'%'}tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();let j=(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;tabs[j].focus();pick(j)}}})})();\n</script>"
        }
      ]
    },
    {
      "name": "Accordion",
      "zh": "手风琴",
      "category": "Navigation",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-accordion{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-accordion *{box-sizing:border-box}.ux-accordion button,.ux-accordion input,.ux-accordion select{font:inherit;color:inherit}.ux-accordion button{cursor:pointer}.ux-accordion [hidden]{display:none!important}.ux-accordion button:focus-visible,.ux-accordion input:focus-visible,.ux-accordion summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-accordion .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-accordion h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-accordion p{margin:0;color:var(--muted);font-size:12px}.ux-accordion .row{display:flex;align-items:center;gap:9px}.ux-accordion .grow{flex:1}.ux-accordion .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-accordion .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-accordion .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-accordion .small{font-size:11px;color:var(--muted)}.ux-accordion output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-accordion .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-accordion button:disabled{opacity:.45;cursor:not-allowed}.ux-accordion details{border-top:1px solid var(--line);margin-top:9px;padding:11px 0 0}.ux-accordion summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;font-weight:650}.ux-accordion summary::-webkit-details-marker{display:none}.ux-accordion summary span{color:var(--accent);font-size:17px;transition:.2s}.ux-accordion details[open] span{transform:rotate(45deg)}.ux-accordion details p{padding:8px 8px 3px 0}\n</style>\n<div class=\"ux-accordion\">\n<div class=\"panel\"><h3>Frequently asked</h3><details open><summary>What is included?<span>＋</span></summary><p>HTML, CSS and optional JavaScript.</p></details><details ><summary>Can I customize it?<span>＋</span></summary><p>Yes. Change the variables and text in the snippet.</p></details><details ><summary>Does it require a framework?<span>＋</span></summary><p>No, this example uses native browser elements.</p></details></div>\n</div>"
        }
      ]
    },
    {
      "name": "Range slider",
      "zh": "双端范围滑块",
      "category": "Inputs & forms",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-range-slider{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-range-slider *{box-sizing:border-box}.ux-range-slider button,.ux-range-slider input,.ux-range-slider select{font:inherit;color:inherit}.ux-range-slider button{cursor:pointer}.ux-range-slider [hidden]{display:none!important}.ux-range-slider button:focus-visible,.ux-range-slider input:focus-visible,.ux-range-slider summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-range-slider .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-range-slider h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-range-slider p{margin:0;color:var(--muted);font-size:12px}.ux-range-slider .row{display:flex;align-items:center;gap:9px}.ux-range-slider .grow{flex:1}.ux-range-slider .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-range-slider .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-range-slider .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-range-slider .small{font-size:11px;color:var(--muted)}.ux-range-slider output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-range-slider .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-range-slider button:disabled{opacity:.45;cursor:not-allowed}.ux-range-slider .range{position:relative;height:50px;margin:7px 6px}.ux-range-slider .track{position:absolute;top:23px;height:6px;background:#e8e8f1;width:100%;border-radius:10px}.ux-range-slider .track i{position:absolute;height:100%;background:var(--accent);border-radius:10px;left:18%;right:36%}.ux-range-slider input[type=range]{appearance:none;background:none;position:absolute;top:12px;left:0;width:100%;height:28px;margin:0;pointer-events:none}.ux-range-slider input[type=range]::-webkit-slider-thumb{appearance:none;width:21px;height:21px;background:white;border:2px solid var(--accent);border-radius:50%;pointer-events:auto;cursor:ew-resize;box-shadow:0 2px 6px #0002}.ux-range-slider label{font-size:11px;color:var(--muted)}.ux-range-slider label input{margin-top:4px}\n</style>\n<div class=\"ux-range-slider\">\n<div class=\"panel\"><div class=\"row\"><h3>Price range</h3><span class=\"grow\"></span><b data-value>$180 – $640</b></div><div class=\"range\"><div class=\"track\"><i></i></div><input type=\"range\" min=\"0\" max=\"1000\" step=\"10\" value=\"180\" aria-label=\"Minimum price\"><input type=\"range\" min=\"0\" max=\"1000\" step=\"10\" value=\"640\" aria-label=\"Maximum price\"></div><div class=\"row\"><label class=\"grow\">Minimum<input class=\"input\" type=\"number\" min=\"0\" max=\"1000\" value=\"180\" aria-label=\"Minimum value\"></label><label class=\"grow\">Maximum<input class=\"input\" type=\"number\" min=\"0\" max=\"1000\" value=\"640\" aria-label=\"Maximum value\"></label></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const ranges=[...root.querySelectorAll('[type=range]')],nums=[...root.querySelectorAll('[type=number]')];function update(i,val){let v=Math.min(1000,Math.max(0,Number(val)||0)),other=+ranges[1-i].value;v=i?Math.max(other,v):Math.min(other,v);ranges[i].value=v;nums[i].value=v;const a=+ranges[0].value,b=+ranges[1].value;root.querySelector('.track i').style.cssText='left:'+a/10+'%;right:'+(100-b/10)+'%';root.querySelector('[data-value]').textContent='$'+a+' – $'+b}ranges.forEach((r,i)=>r.oninput=()=>update(i,r.value));nums.forEach((r,i)=>r.onchange=()=>update(i,r.value))})();\n</script>"
        }
      ]
    },
    {
      "name": "Password strength",
      "zh": "密码强度检查",
      "category": "Inputs & forms",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-password-strength{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-password-strength *{box-sizing:border-box}.ux-password-strength button,.ux-password-strength input,.ux-password-strength select{font:inherit;color:inherit}.ux-password-strength button{cursor:pointer}.ux-password-strength [hidden]{display:none!important}.ux-password-strength button:focus-visible,.ux-password-strength input:focus-visible,.ux-password-strength summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-password-strength .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-password-strength h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-password-strength p{margin:0;color:var(--muted);font-size:12px}.ux-password-strength .row{display:flex;align-items:center;gap:9px}.ux-password-strength .grow{flex:1}.ux-password-strength .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-password-strength .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-password-strength .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-password-strength .small{font-size:11px;color:var(--muted)}.ux-password-strength output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-password-strength .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-password-strength button:disabled{opacity:.45;cursor:not-allowed}.ux-password-strength .meter{display:flex;gap:5px;margin-bottom:8px}.ux-password-strength .meter i{flex:1;background:#e4e6ec;height:5px;border-radius:3px}.ux-password-strength .meter i.on{background:var(--accent)}.ux-password-strength .rules{display:grid;gap:6px;margin-top:10px;font-size:12px;color:var(--muted)}.ux-password-strength .rules .yes{color:#168259}\n</style>\n<div class=\"ux-password-strength\">\n<div class=\"panel\"><div class=\"row\"><h3>Create password</h3><span class=\"grow\"></span><button class=\"plain\" data-show>Show</button></div><input class=\"input\" style=\"margin:12px 0\" type=\"password\" autocomplete=\"new-password\" placeholder=\"Enter a password\" aria-label=\"Password\"><div class=\"meter\"><i></i><i></i><i></i><i></i></div><output>Enter a password</output><div class=\"rules\"><span>○ At least 8 characters</span><span>○ Upper and lowercase</span><span>○ A number</span><span>○ A symbol</span></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const input=root.querySelector('input'),rules=[...root.querySelectorAll('.rules span')],bars=[...root.querySelectorAll('.meter i')];const labels=['At least 8 characters','Upper and lowercase','A number','A symbol'];input.oninput=()=>{let s=input.value,a=[s.length>=8,/[A-Z]/.test(s)&&/[a-z]/.test(s),/[0-9]/.test(s),/[^A-Za-z0-9]/.test(s)],n=a.filter(Boolean).length;rules.forEach((x,i)=>{x.textContent=(a[i]?'✓ ':'○ ')+labels[i];x.classList.toggle('yes',a[i])});bars.forEach((x,i)=>x.classList.toggle('on',i<n));root.querySelector('output').textContent=s?['Very weak','Weak','Fair','Good','Strong'][n]:'Enter a password'};root.querySelector('[data-show]').onclick=e=>{input.type=input.type==='password'?'text':'password';e.target.textContent=input.type==='password'?'Show':'Hide'}})();\n</script>"
        }
      ]
    },
    {
      "name": "OTP input",
      "zh": "验证码输入",
      "category": "Inputs & forms",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-otp-input{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-otp-input *{box-sizing:border-box}.ux-otp-input button,.ux-otp-input input,.ux-otp-input select{font:inherit;color:inherit}.ux-otp-input button{cursor:pointer}.ux-otp-input [hidden]{display:none!important}.ux-otp-input button:focus-visible,.ux-otp-input input:focus-visible,.ux-otp-input summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-otp-input .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-otp-input h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-otp-input p{margin:0;color:var(--muted);font-size:12px}.ux-otp-input .row{display:flex;align-items:center;gap:9px}.ux-otp-input .grow{flex:1}.ux-otp-input .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-otp-input .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-otp-input .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-otp-input .small{font-size:11px;color:var(--muted)}.ux-otp-input output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-otp-input .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-otp-input button:disabled{opacity:.45;cursor:not-allowed}.ux-otp-input .otp{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}.ux-otp-input .otp input{width:100%;height:47px;border:1px solid var(--line);border-radius:9px;text-align:center;font-size:22px;font-weight:650;background:#fafafe}.ux-otp-input .otp input:focus{border-color:var(--accent)}\n</style>\n<div class=\"ux-otp-input\">\n<div class=\"panel\" style=\"text-align:center\"><h3>Verification code</h3><p style=\"margin:6px 0 16px\">Enter the six-digit demo code.</p><div class=\"otp\"><input maxlength=\"1\" inputmode=\"numeric\" aria-label=\"Digit 1\"><input maxlength=\"1\" inputmode=\"numeric\" aria-label=\"Digit 2\"><input maxlength=\"1\" inputmode=\"numeric\" aria-label=\"Digit 3\"><input maxlength=\"1\" inputmode=\"numeric\" aria-label=\"Digit 4\"><input maxlength=\"1\" inputmode=\"numeric\" aria-label=\"Digit 5\"><input maxlength=\"1\" inputmode=\"numeric\" aria-label=\"Digit 6\"></div><button class=\"primary\" style=\"width:100%;margin:16px 0 8px\" disabled>Verify</button><output aria-live=\"polite\">Waiting for code</output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const input=[...root.querySelectorAll('input')],b=root.querySelector('button'),out=root.querySelector('output');function check(){b.disabled=input.some(x=>!x.value);out.textContent=b.disabled?'Waiting for code':'Ready to verify'}input.forEach((x,i)=>{x.oninput=()=>{x.value=x.value.replace(/[^0-9]/g,'').slice(-1);if(x.value&&i<5)input[i+1].focus();check()};x.onkeydown=e=>{if(e.key==='Backspace'&&!x.value&&i>0)input[i-1].focus()};x.onpaste=e=>{let a=e.clipboardData.getData('text').replace(/[^0-9]/g,'').slice(0,6);if(a){e.preventDefault();input.forEach((q,j)=>q.value=a[j]||'');input[Math.min(a.length,5)].focus();check()}}});b.onclick=()=>out.textContent='Demo code entered (no verification service)'})();\n</script>"
        }
      ]
    },
    {
      "name": "Calendar",
      "zh": "日历",
      "category": "Data display",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-calendar{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-calendar *{box-sizing:border-box}.ux-calendar button,.ux-calendar input,.ux-calendar select{font:inherit;color:inherit}.ux-calendar button{cursor:pointer}.ux-calendar [hidden]{display:none!important}.ux-calendar button:focus-visible,.ux-calendar input:focus-visible,.ux-calendar summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-calendar .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-calendar h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-calendar p{margin:0;color:var(--muted);font-size:12px}.ux-calendar .row{display:flex;align-items:center;gap:9px}.ux-calendar .grow{flex:1}.ux-calendar .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-calendar .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-calendar .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-calendar .small{font-size:11px;color:var(--muted)}.ux-calendar output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-calendar .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-calendar button:disabled{opacity:.45;cursor:not-allowed}.ux-calendar .week,.ux-calendar .days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}.ux-calendar .week{color:var(--muted);padding:12px 0 5px;font-size:11px}.ux-calendar .days button{aspect-ratio:1;border:0;background:white;border-radius:8px;min-width:0;padding:2px}.ux-calendar .days button:hover{background:#efedff}.ux-calendar .days button[aria-pressed=true]{background:var(--accent);color:white}.ux-calendar .days button.today{border:1px solid var(--accent)}\n</style>\n<div class=\"ux-calendar\">\n<div class=\"panel\"><div class=\"row\"><h3 data-month></h3><span class=\"grow\"></span><button class=\"plain\" data-prev aria-label=\"Previous month\">‹</button><button class=\"plain\" data-next aria-label=\"Next month\">›</button></div><div class=\"week\"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div><div class=\"days\"></div><hr class=\"sep\"><output>Choose a date</output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const now=new Date(),fmt=new Intl.DateTimeFormat('en',{month:'long',year:'numeric'});let y=now.getFullYear(),m=now.getMonth(),selected='';function render(){const first=new Date(y,m,1);root.querySelector('[data-month]').textContent=fmt.format(first);const box=root.querySelector('.days');box.replaceChildren();for(let i=0;i<(first.getDay()+6)%7;i++)box.append(document.createElement('span'));for(let d=1;d<=new Date(y,m+1,0).getDate();d++){let date=new Date(y,m,d),id=date.toDateString(),b=document.createElement('button');b.textContent=d;b.setAttribute('aria-label',id);b.setAttribute('aria-pressed',selected===id);b.classList.toggle('today',id===now.toDateString());b.onclick=()=>{selected=id;root.querySelector('output').textContent=id;render()};box.append(b)}}function move(n){let x=new Date(y,m+n,1);y=x.getFullYear();m=x.getMonth();render()}root.querySelector('[data-prev]').onclick=()=>move(-1);root.querySelector('[data-next]').onclick=()=>move(1);render()})();\n</script>"
        }
      ]
    },
    {
      "name": "Combobox",
      "zh": "可搜索下拉",
      "category": "Inputs & forms",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-combobox{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-combobox *{box-sizing:border-box}.ux-combobox button,.ux-combobox input,.ux-combobox select{font:inherit;color:inherit}.ux-combobox button{cursor:pointer}.ux-combobox [hidden]{display:none!important}.ux-combobox button:focus-visible,.ux-combobox input:focus-visible,.ux-combobox summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-combobox .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-combobox h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-combobox p{margin:0;color:var(--muted);font-size:12px}.ux-combobox .row{display:flex;align-items:center;gap:9px}.ux-combobox .grow{flex:1}.ux-combobox .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-combobox .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-combobox .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-combobox .small{font-size:11px;color:var(--muted)}.ux-combobox output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-combobox .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-combobox button:disabled{opacity:.45;cursor:not-allowed}.ux-combobox .opts{border:1px solid var(--line);border-radius:9px;padding:4px;display:grid;gap:3px;max-height:160px;overflow:auto}.ux-combobox .opts button{padding:8px 11px;border:0;background:white;border-radius:6px;text-align:left}.ux-combobox .opts button:hover,.ux-combobox .opts button:focus{background:#efedff;color:#5446d3}.ux-combobox output{margin-top:8px}\n</style>\n<div class=\"ux-combobox\">\n<div class=\"panel\"><h3>Choose a framework</h3><div class=\"row\" style=\"margin:12px 0 6px\"><input class=\"input grow\" role=\"combobox\" aria-expanded=\"true\" aria-label=\"Framework\" placeholder=\"Search frameworks…\"><button class=\"plain\" data-open aria-label=\"Open options\">⌄</button></div><div class=\"opts\" role=\"listbox\"></div><output>Choose an option</output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const options=['React','Vue','Svelte','Angular','Solid','Vanilla JavaScript'],input=root.querySelector('input'),box=root.querySelector('.opts');function render(q=''){box.replaceChildren();const items=options.filter(x=>x.toLowerCase().includes(q.toLowerCase()));for(const s of items){const b=document.createElement('button');b.setAttribute('role','option');b.textContent=s;b.onclick=()=>{input.value=s;box.hidden=true;input.setAttribute('aria-expanded','false');root.querySelector('output').textContent=s+' selected'};box.append(b)}if(!items.length)box.textContent='No matches';box.hidden=false;input.setAttribute('aria-expanded','true')}input.oninput=()=>render(input.value);input.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();box.querySelector('button')?.focus()}if(e.key==='Escape'){box.hidden=true;input.setAttribute('aria-expanded','false')}};root.querySelector('[data-open]').onclick=()=>{if(box.hidden)render();else{box.hidden=true;input.setAttribute('aria-expanded','false')}};render()})();\n</script>"
        }
      ]
    },
    {
      "name": "Multi-select tags",
      "zh": "多选标签",
      "category": "Inputs & forms",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-multi-select-tags{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-multi-select-tags *{box-sizing:border-box}.ux-multi-select-tags button,.ux-multi-select-tags input,.ux-multi-select-tags select{font:inherit;color:inherit}.ux-multi-select-tags button{cursor:pointer}.ux-multi-select-tags [hidden]{display:none!important}.ux-multi-select-tags button:focus-visible,.ux-multi-select-tags input:focus-visible,.ux-multi-select-tags summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-multi-select-tags .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-multi-select-tags h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-multi-select-tags p{margin:0;color:var(--muted);font-size:12px}.ux-multi-select-tags .row{display:flex;align-items:center;gap:9px}.ux-multi-select-tags .grow{flex:1}.ux-multi-select-tags .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-multi-select-tags .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-multi-select-tags .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-multi-select-tags .small{font-size:11px;color:var(--muted)}.ux-multi-select-tags output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-multi-select-tags .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-multi-select-tags button:disabled{opacity:.45;cursor:not-allowed}.ux-multi-select-tags .chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 0;min-height:48px}.ux-multi-select-tags .chips button{border:1px solid #dcd5ff;border-radius:20px;background:#efedff;color:#5144d9;padding:6px 10px}.ux-multi-select-tags .options{display:flex;gap:6px;flex-wrap:wrap}.ux-multi-select-tags .options button{border:1px solid var(--line);padding:6px 10px;border-radius:20px;background:white}.ux-multi-select-tags .options button[aria-pressed=true]{background:var(--accent);color:white}.ux-multi-select-tags output{margin-top:12px}\n</style>\n<div class=\"ux-multi-select-tags\">\n<div class=\"panel\"><h3>Project tags</h3><p>Choose or remove tags.</p><div class=\"chips\" aria-live=\"polite\"></div><div class=\"options\"><button aria-pressed=\"false\">Design</button><button aria-pressed=\"false\">Research</button><button aria-pressed=\"false\">Frontend</button><button aria-pressed=\"false\">Backend</button><button aria-pressed=\"false\">Marketing</button><button aria-pressed=\"false\">QA</button></div><output></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;let selected=new Set(['Design','Frontend']),opts=[...root.querySelectorAll('.options button')];function draw(){const box=root.querySelector('.chips');box.replaceChildren();selected.forEach(s=>{let b=document.createElement('button');b.textContent=s+' ×';b.setAttribute('aria-label','Remove '+s);b.onclick=()=>{selected.delete(s);draw()};box.append(b)});opts.forEach(b=>b.setAttribute('aria-pressed',selected.has(b.textContent)));root.querySelector('output').textContent=selected.size+' selected'}opts.forEach(b=>b.onclick=()=>{let s=b.textContent;selected.has(s)?selected.delete(s):selected.add(s);draw()});draw()})();\n</script>"
        }
      ]
    },
    {
      "name": "Modal",
      "zh": "模态弹窗",
      "category": "Overlays & feedback",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-modal{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-modal *{box-sizing:border-box}.ux-modal button,.ux-modal input,.ux-modal select{font:inherit;color:inherit}.ux-modal button{cursor:pointer}.ux-modal [hidden]{display:none!important}.ux-modal button:focus-visible,.ux-modal input:focus-visible,.ux-modal summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-modal .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-modal h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-modal p{margin:0;color:var(--muted);font-size:12px}.ux-modal .row{display:flex;align-items:center;gap:9px}.ux-modal .grow{flex:1}.ux-modal .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-modal .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-modal .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-modal .small{font-size:11px;color:var(--muted)}.ux-modal output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-modal .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-modal button:disabled{opacity:.45;cursor:not-allowed}.ux-modal .stage{position:relative;min-height:215px;display:grid;place-items:center;border-radius:15px;background:radial-gradient(circle at 20% 20%,#e0ddff,#f0f1f6)}.ux-modal dialog{position:absolute;inset:12px;margin:auto;padding:17px;width:calc(100% - 26px);max-width:360px;height:max-content;border:1px solid var(--line);border-radius:14px;box-shadow:0 17px 46px #22254a33;background:white}.ux-modal .x{border:0;background:none;font-size:23px;color:var(--muted)}.ux-modal output{position:absolute;bottom:9px;text-align:center;width:100%}\n</style>\n<div class=\"ux-modal\">\n<div class=\"stage\"><button class=\"primary\" data-open>Invite teammate ＋</button><dialog open><div class=\"row\"><h3>Invite teammate</h3><span class=\"grow\"></span><button class=\"x\" data-close aria-label=\"Close\">×</button></div><p style=\"margin:8px 0 14px\">Choose an email address for your demo invitation.</p><form><input class=\"input\" type=\"email\" required placeholder=\"name@example.com\" aria-label=\"Email\"><div class=\"row\" style=\"justify-content:flex-end;margin-top:14px\"><button type=\"button\" class=\"plain\" data-close>Cancel</button><button class=\"primary\">Invite</button></div></form></dialog><output></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const d=root.querySelector('dialog'),out=root.querySelector('output');const close=()=>d.close();root.querySelector('[data-open]').onclick=()=>{out.textContent='';d.show()};root.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);root.querySelector('form').onsubmit=e=>{e.preventDefault();out.textContent='Demo invitation prepared (not sent)';close()};d.onkeydown=e=>{if(e.key==='Escape')close()}})();\n</script>"
        }
      ]
    },
    {
      "name": "Drawer",
      "zh": "侧边抽屉",
      "category": "Overlays & feedback",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-drawer{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-drawer *{box-sizing:border-box}.ux-drawer button,.ux-drawer input,.ux-drawer select{font:inherit;color:inherit}.ux-drawer button{cursor:pointer}.ux-drawer [hidden]{display:none!important}.ux-drawer button:focus-visible,.ux-drawer input:focus-visible,.ux-drawer summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-drawer .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-drawer h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-drawer p{margin:0;color:var(--muted);font-size:12px}.ux-drawer .row{display:flex;align-items:center;gap:9px}.ux-drawer .grow{flex:1}.ux-drawer .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-drawer .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-drawer .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-drawer .small{font-size:11px;color:var(--muted)}.ux-drawer output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-drawer .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-drawer button:disabled{opacity:.45;cursor:not-allowed}.ux-drawer .stage{height:245px;position:relative;background:linear-gradient(145deg,#e9ebf5,#f6f6f9);border-radius:15px;overflow:hidden;display:grid;place-items:center}.ux-drawer .drawer{position:absolute;right:0;top:0;bottom:0;width:min(85%,240px);background:white;box-shadow:-10px 0 35px #2020301b;padding:14px;transition:transform .25s}.ux-drawer .drawer.closed{transform:translateX(105%);visibility:hidden}.ux-drawer label{display:flex;gap:8px;margin:7px 0;align-items:center}.ux-drawer input{accent-color:var(--accent)}.ux-drawer output{position:absolute;bottom:8px}\n</style>\n<div class=\"ux-drawer\">\n<div class=\"stage\"><button class=\"plain\" data-open>Open filters ☷</button><div class=\"drawer\"><div class=\"row\"><h3>Filters</h3><span class=\"grow\"></span><button class=\"plain\" data-close aria-label=\"Close\">×</button></div><hr class=\"sep\"><b>Project status</b><label><input type=\"checkbox\" checked> Active</label><label><input type=\"checkbox\"> Draft</label><label><input type=\"checkbox\"> Archived</label><hr class=\"sep\"><button class=\"primary\" style=\"width:100%\" data-apply>Apply filters</button></div><output></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const drawer=root.querySelector('.drawer'),out=root.querySelector('output');const close=()=>drawer.classList.add('closed');root.querySelector('[data-close]').onclick=close;root.querySelector('[data-open]').onclick=()=>drawer.classList.remove('closed');root.querySelector('[data-apply]').onclick=()=>{out.textContent=root.querySelectorAll(':checked').length+' filters selected';close()};root.onkeydown=e=>{if(e.key==='Escape')close()}})();\n</script>"
        }
      ]
    },
    {
      "name": "Selectable table",
      "zh": "多选表格",
      "category": "Data display",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-selectable-table{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-selectable-table *{box-sizing:border-box}.ux-selectable-table button,.ux-selectable-table input,.ux-selectable-table select{font:inherit;color:inherit}.ux-selectable-table button{cursor:pointer}.ux-selectable-table [hidden]{display:none!important}.ux-selectable-table button:focus-visible,.ux-selectable-table input:focus-visible,.ux-selectable-table summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-selectable-table .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-selectable-table h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-selectable-table p{margin:0;color:var(--muted);font-size:12px}.ux-selectable-table .row{display:flex;align-items:center;gap:9px}.ux-selectable-table .grow{flex:1}.ux-selectable-table .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-selectable-table .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-selectable-table .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-selectable-table .small{font-size:11px;color:var(--muted)}.ux-selectable-table output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-selectable-table .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-selectable-table button:disabled{opacity:.45;cursor:not-allowed}.ux-selectable-table table{width:100%;border-collapse:collapse;margin-top:10px;text-align:left;font-size:12px}.ux-selectable-table th{color:var(--muted);font-weight:550;padding:9px}.ux-selectable-table td{border-top:1px solid var(--line);padding:10px 7px}.ux-selectable-table td:last-child{text-align:right;color:var(--muted)}.ux-selectable-table tr:has(:checked){background:#f3f1ff}.ux-selectable-table input{accent-color:var(--accent);width:16px;height:16px;cursor:pointer}\n</style>\n<div class=\"ux-selectable-table\">\n<div class=\"panel\"><div class=\"row\"><h3>Assets</h3><span class=\"grow\"></span><output>0 selected</output></div><table><thead><tr><th><input type=\"checkbox\" aria-label=\"Select all\"></th><th>File name</th><th>Size</th></tr></thead><tbody><tr><td><input type=\"checkbox\" aria-label=\"Select Design tokens.json\"></td><td>Design tokens.json</td><td>12 KB</td></tr><tr><td><input type=\"checkbox\" aria-label=\"Select Components.css\"></td><td>Components.css</td><td>88 KB</td></tr><tr><td><input type=\"checkbox\" aria-label=\"Select README.md\"></td><td>README.md</td><td>4 KB</td></tr><tr><td><input type=\"checkbox\" aria-label=\"Select Icon set.zip\"></td><td>Icon set.zip</td><td>234 KB</td></tr></tbody></table></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const head=root.querySelector('thead input'),rows=[...root.querySelectorAll('tbody input')];function update(){let n=rows.filter(x=>x.checked).length;head.checked=n===rows.length;head.indeterminate=n>0&&n<rows.length;root.querySelector('output').textContent=n+' selected'}head.onchange=()=>{rows.forEach(x=>x.checked=head.checked);update()};rows.forEach(x=>x.onchange=update)})();\n</script>"
        }
      ]
    },
    {
      "name": "Sortable table",
      "zh": "可排序表格",
      "category": "Data display",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-sortable-table{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-sortable-table *{box-sizing:border-box}.ux-sortable-table button,.ux-sortable-table input,.ux-sortable-table select{font:inherit;color:inherit}.ux-sortable-table button{cursor:pointer}.ux-sortable-table [hidden]{display:none!important}.ux-sortable-table button:focus-visible,.ux-sortable-table input:focus-visible,.ux-sortable-table summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-sortable-table .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-sortable-table h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-sortable-table p{margin:0;color:var(--muted);font-size:12px}.ux-sortable-table .row{display:flex;align-items:center;gap:9px}.ux-sortable-table .grow{flex:1}.ux-sortable-table .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-sortable-table .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-sortable-table .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-sortable-table .small{font-size:11px;color:var(--muted)}.ux-sortable-table output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-sortable-table .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-sortable-table button:disabled{opacity:.45;cursor:not-allowed}.ux-sortable-table table{border-collapse:collapse;width:100%;text-align:left;margin-top:10px;font-size:12px}.ux-sortable-table td,.ux-sortable-table th{padding:11px 8px;border-bottom:1px solid var(--line)}.ux-sortable-table th{color:var(--muted);font-weight:550;background:#f5f5f8}.ux-sortable-table th button{border:0;background:transparent;padding:0;color:var(--accent);font-weight:650}.ux-sortable-table td:first-child{font-weight:630}.ux-sortable-table td:last-child{color:var(--muted)}\n</style>\n<div class=\"ux-sortable-table\">\n<div class=\"panel\"><h3>Repositories</h3><table><thead><tr><th><button data-sort=\"name\">Project ↕</button></th><th><button data-sort=\"stars\">Stars ↕</button></th><th>Updated</th></tr></thead><tbody><tr data-name=\"atlas-ui\" data-stars=\"2400\"><td>atlas-ui</td><td>2,400</td><td>2h</td></tr><tr data-name=\"chart-kit\" data-stars=\"1800\"><td>chart-kit</td><td>1,800</td><td>1d</td></tr><tr data-name=\"token-sync\" data-stars=\"912\"><td>token-sync</td><td>912</td><td>3d</td></tr><tr data-name=\"iconset\" data-stars=\"604\"><td>iconset</td><td>604</td><td>1w</td></tr></tbody></table></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;let field='',asc=true;const body=root.querySelector('tbody');root.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{let k=b.dataset.sort;asc=field===k?!asc:true;field=k;[...body.rows].sort((a,d)=>(k==='stars'?+a.dataset.stars-+d.dataset.stars:a.dataset.name.localeCompare(d.dataset.name))*(asc?1:-1)).forEach(r=>body.append(r));root.querySelectorAll('th').forEach(x=>x.removeAttribute('aria-sort'));b.parentElement.setAttribute('aria-sort',asc?'ascending':'descending')})})();\n</script>"
        }
      ]
    },
    {
      "name": "Seat picker",
      "zh": "座位选择器",
      "category": "Cards & media",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-seat-picker{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-seat-picker *{box-sizing:border-box}.ux-seat-picker button,.ux-seat-picker input,.ux-seat-picker select{font:inherit;color:inherit}.ux-seat-picker button{cursor:pointer}.ux-seat-picker [hidden]{display:none!important}.ux-seat-picker button:focus-visible,.ux-seat-picker input:focus-visible,.ux-seat-picker summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-seat-picker .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-seat-picker h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-seat-picker p{margin:0;color:var(--muted);font-size:12px}.ux-seat-picker .row{display:flex;align-items:center;gap:9px}.ux-seat-picker .grow{flex:1}.ux-seat-picker .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-seat-picker .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-seat-picker .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-seat-picker .small{font-size:11px;color:var(--muted)}.ux-seat-picker output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-seat-picker .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-seat-picker button:disabled{opacity:.45;cursor:not-allowed}.ux-seat-picker .screen{margin:13px 0;color:#9a9ba6;text-align:center;font-size:10px;letter-spacing:.12em;border-top:3px solid #ccc8f8;padding:6px;border-radius:50%}.ux-seat-picker .seats{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}.ux-seat-picker .seats button{aspect-ratio:1;border:1px solid #dedfe8;border-radius:5px 5px 9px 9px;background:#f7f7fa;padding:0;font-size:10px}.ux-seat-picker .seats button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:white}.ux-seat-picker .seats button:disabled{background:#d9dbe4;color:#8a8d9b}\n</style>\n<div class=\"ux-seat-picker\">\n<div class=\"panel\"><h3>Select seats</h3><div class=\"screen\">SCREEN</div><div class=\"seats\"><button aria-label=\"Seat 1\"  aria-pressed=\"false\">1</button><button aria-label=\"Seat 2\"  aria-pressed=\"false\">2</button><button aria-label=\"Seat 3\"  aria-pressed=\"false\">3</button><button aria-label=\"Seat 4\" disabled aria-pressed=\"false\">4</button><button aria-label=\"Seat 5\"  aria-pressed=\"false\">5</button><button aria-label=\"Seat 6\"  aria-pressed=\"false\">6</button><button aria-label=\"Seat 7\"  aria-pressed=\"false\">7</button><button aria-label=\"Seat 8\"  aria-pressed=\"false\">8</button><button aria-label=\"Seat 9\"  aria-pressed=\"false\">9</button><button aria-label=\"Seat 10\"  aria-pressed=\"false\">10</button><button aria-label=\"Seat 11\" disabled aria-pressed=\"false\">11</button><button aria-label=\"Seat 12\"  aria-pressed=\"false\">12</button><button aria-label=\"Seat 13\"  aria-pressed=\"false\">13</button><button aria-label=\"Seat 14\" disabled aria-pressed=\"false\">14</button><button aria-label=\"Seat 15\"  aria-pressed=\"false\">15</button><button aria-label=\"Seat 16\"  aria-pressed=\"false\">16</button><button aria-label=\"Seat 17\"  aria-pressed=\"false\">17</button><button aria-label=\"Seat 18\"  aria-pressed=\"false\">18</button><button aria-label=\"Seat 19\"  aria-pressed=\"false\">19</button><button aria-label=\"Seat 20\"  aria-pressed=\"false\">20</button><button aria-label=\"Seat 21\"  aria-pressed=\"false\">21</button><button aria-label=\"Seat 22\"  aria-pressed=\"false\">22</button><button aria-label=\"Seat 23\"  aria-pressed=\"false\">23</button><button aria-label=\"Seat 24\" disabled aria-pressed=\"false\">24</button><button aria-label=\"Seat 25\"  aria-pressed=\"false\">25</button><button aria-label=\"Seat 26\"  aria-pressed=\"false\">26</button><button aria-label=\"Seat 27\"  aria-pressed=\"false\">27</button><button aria-label=\"Seat 28\"  aria-pressed=\"false\">28</button><button aria-label=\"Seat 29\"  aria-pressed=\"false\">29</button><button aria-label=\"Seat 30\"  aria-pressed=\"false\">30</button><button aria-label=\"Seat 31\"  aria-pressed=\"false\">31</button><button aria-label=\"Seat 32\" disabled aria-pressed=\"false\">32</button></div><div class=\"row\" style=\"margin-top:14px\"><output>0 seats · $0</output><span class=\"grow\"></span><button class=\"primary\" disabled>Confirm</button></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const seats=[...root.querySelectorAll('.seats button')],out=root.querySelector('output'),confirm=root.querySelector('.primary');function calc(){let n=seats.filter(x=>x.getAttribute('aria-pressed')==='true').length;out.textContent=n+' seats · $'+(n*12);confirm.disabled=!n}seats.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');calc()});confirm.onclick=()=>out.textContent='Demo selection confirmed (no booking made)'})();\n</script>"
        }
      ]
    },
    {
      "name": "Before / after",
      "zh": "前后效果对比",
      "category": "Cards & media",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-before-after{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-before-after *{box-sizing:border-box}.ux-before-after button,.ux-before-after input,.ux-before-after select{font:inherit;color:inherit}.ux-before-after button{cursor:pointer}.ux-before-after [hidden]{display:none!important}.ux-before-after button:focus-visible,.ux-before-after input:focus-visible,.ux-before-after summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-before-after .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-before-after h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-before-after p{margin:0;color:var(--muted);font-size:12px}.ux-before-after .row{display:flex;align-items:center;gap:9px}.ux-before-after .grow{flex:1}.ux-before-after .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-before-after .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-before-after .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-before-after .small{font-size:11px;color:var(--muted)}.ux-before-after output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-before-after .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-before-after button:disabled{opacity:.45;cursor:not-allowed}.ux-before-after .compare{position:relative;height:170px;background:#d5d6e9;border-radius:12px;overflow:hidden;margin:10px 0;--pos:50%}.ux-before-after .photo{position:absolute;inset:0;background:linear-gradient(#8fadd8 0%,#edc3c1 100%);overflow:hidden}.ux-before-after .sun{position:absolute;left:60%;top:20%;width:44px;height:44px;background:#fff0b6;border-radius:50%}.ux-before-after .hill{position:absolute;background:#557087;width:105%;height:85%;transform:rotate(19deg);top:50%;left:-20%;border-radius:50%}.ux-before-after .h2{background:#34576d;left:30%;top:52%;transform:rotate(-18deg)}.ux-before-after .graded{filter:saturate(1.7) contrast(1.18);clip-path:inset(0 0 0 var(--pos))}.ux-before-after .line{position:absolute;left:var(--pos);top:0;bottom:0;width:2px;background:white}.ux-before-after .handle{position:absolute;left:var(--pos);top:50%;transform:translate(-50%,-50%);background:white;box-shadow:0 2px 10px #0003;border-radius:50%;width:35px;height:35px;display:grid;place-items:center}.ux-before-after input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}\n</style>\n<div class=\"ux-before-after\">\n<div class=\"panel\"><h3>Image grading preview</h3><div class=\"compare\"><div class=\"photo\"><div class=\"sun\"></div><div class=\"hill\"></div><div class=\"hill h2\"></div></div><div class=\"photo graded\"><div class=\"sun\"></div><div class=\"hill\"></div><div class=\"hill h2\"></div></div><span class=\"line\"></span><span class=\"handle\">↔</span><input type=\"range\" min=\"0\" max=\"100\" value=\"50\" aria-label=\"Comparison position\"></div><div class=\"row small\"><span>Original</span><span class=\"grow\"></span><span>Graded</span></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const range=root.querySelector('input');range.oninput=()=>root.querySelector('.compare').style.setProperty('--pos',range.value+'%')})();\n</script>"
        }
      ]
    },
    {
      "name": "Loading button",
      "zh": "异步加载按钮",
      "category": "Buttons & actions",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-loading-button{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-loading-button *{box-sizing:border-box}.ux-loading-button button,.ux-loading-button input,.ux-loading-button select{font:inherit;color:inherit}.ux-loading-button button{cursor:pointer}.ux-loading-button [hidden]{display:none!important}.ux-loading-button button:focus-visible,.ux-loading-button input:focus-visible,.ux-loading-button summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-loading-button .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-loading-button h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-loading-button p{margin:0;color:var(--muted);font-size:12px}.ux-loading-button .row{display:flex;align-items:center;gap:9px}.ux-loading-button .grow{flex:1}.ux-loading-button .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-loading-button .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-loading-button .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-loading-button .small{font-size:11px;color:var(--muted)}.ux-loading-button output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-loading-button .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-loading-button button:disabled{opacity:.45;cursor:not-allowed}.ux-loading-button .load{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:180px;transition:background .2s}.ux-loading-button .load.done{background:#16845b}.ux-loading-button .spin{width:15px;height:15px;border:2px solid #fff7;border-top-color:white;border-radius:50%;animation:uxspin .7s linear infinite}@keyframes uxspin{to{transform:rotate(360deg)}}\n</style>\n<div class=\"ux-loading-button\">\n<div class=\"panel\" style=\"text-align:center\"><h3>Publish project</h3><p style=\"margin:5px 0 18px\">Try the loading state.</p><button class=\"primary load\"><span class=\"spin\" hidden></span><span data-text>Publish changes →</span></button><output style=\"margin-top:10px\">Ready</output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const b=root.querySelector('button'),label=root.querySelector('[data-text]'),spin=root.querySelector('.spin'),out=root.querySelector('output');b.onclick=()=>{b.disabled=true;spin.hidden=false;label.textContent='Publishing…';out.textContent='Simulating a request';setTimeout(()=>{spin.hidden=true;b.classList.add('done');label.textContent='✓ Published';out.textContent='Demo request completed';setTimeout(()=>{b.disabled=false;b.classList.remove('done');label.textContent='Publish changes →';out.textContent='Ready'},1500)},800)}})();\n</script>"
        }
      ]
    },
    {
      "name": "Copy button",
      "zh": "复制按钮",
      "category": "Buttons & actions",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-copy-button{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-copy-button *{box-sizing:border-box}.ux-copy-button button,.ux-copy-button input,.ux-copy-button select{font:inherit;color:inherit}.ux-copy-button button{cursor:pointer}.ux-copy-button [hidden]{display:none!important}.ux-copy-button button:focus-visible,.ux-copy-button input:focus-visible,.ux-copy-button summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-copy-button .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-copy-button h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-copy-button p{margin:0;color:var(--muted);font-size:12px}.ux-copy-button .row{display:flex;align-items:center;gap:9px}.ux-copy-button .grow{flex:1}.ux-copy-button .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-copy-button .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-copy-button .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-copy-button .small{font-size:11px;color:var(--muted)}.ux-copy-button output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-copy-button .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-copy-button button:disabled{opacity:.45;cursor:not-allowed}.ux-copy-button .cmd{display:flex;align-items:center;gap:8px;padding:10px;border:1px solid var(--line);background:#f6f6fa;border-radius:11px;margin-top:12px}.ux-copy-button code{flex:1;min-width:0;overflow-wrap:anywhere;font-size:12px;font-family:monospace}.ux-copy-button output{margin-top:9px}\n</style>\n<div class=\"ux-copy-button\">\n<div class=\"panel\"><h3>Install with npm</h3><div class=\"cmd\"><code>npm install ui-kit</code><button class=\"plain\" data-copy aria-label=\"Copy command\">Copy</button></div><output aria-live=\"polite\"></output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const b=root.querySelector('[data-copy]'),out=root.querySelector('output'),code=root.querySelector('code');b.onclick=async()=>{try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(code.textContent);b.textContent='✓ Copied';out.textContent='Copied to clipboard'}catch{const r=document.createRange();r.selectNodeContents(code);const selection=getSelection();selection.removeAllRanges();selection.addRange(r);out.textContent='Command selected. Press Ctrl+C or ⌘C to copy.'}}})();\n</script>"
        }
      ]
    },
    {
      "name": "Kanban column",
      "zh": "可移动看板",
      "category": "Data display",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-kanban-column{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-kanban-column *{box-sizing:border-box}.ux-kanban-column button,.ux-kanban-column input,.ux-kanban-column select{font:inherit;color:inherit}.ux-kanban-column button{cursor:pointer}.ux-kanban-column [hidden]{display:none!important}.ux-kanban-column button:focus-visible,.ux-kanban-column input:focus-visible,.ux-kanban-column summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-kanban-column .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-kanban-column h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-kanban-column p{margin:0;color:var(--muted);font-size:12px}.ux-kanban-column .row{display:flex;align-items:center;gap:9px}.ux-kanban-column .grow{flex:1}.ux-kanban-column .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-kanban-column .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-kanban-column .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-kanban-column .small{font-size:11px;color:var(--muted)}.ux-kanban-column output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-kanban-column .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-kanban-column button:disabled{opacity:.45;cursor:not-allowed}.ux-kanban-column .board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}.ux-kanban-column .lane{border:1px solid var(--line);border-radius:10px;background:#f5f5f9;padding:8px;min-height:145px}.ux-kanban-column .lane>b{font-size:11px;color:var(--muted)}.ux-kanban-column .task{background:white;box-shadow:0 2px 4px #0001;border:1px solid var(--line);border-radius:7px;padding:8px;margin-top:7px;font-size:11px;display:flex;align-items:center;gap:4px;cursor:grab}.ux-kanban-column .task span{flex:1;min-width:0;overflow-wrap:anywhere}.ux-kanban-column .move{border:0;background:#efedff;color:var(--accent);border-radius:4px;padding:2px 5px}\n</style>\n<div class=\"ux-kanban-column\">\n<div class=\"panel\"><h3>Project board</h3><div class=\"board\"><div class=\"lane\"><b>To do</b><div class=\"task\" draggable=\"true\"><span>Design tokens</span><button class=\"move\" aria-label=\"Move task\">→</button></div><div class=\"task\" draggable=\"true\"><span>Audit components</span><button class=\"move\" aria-label=\"Move task\">→</button></div></div><div class=\"lane\"><b>In progress</b><div class=\"task\" draggable=\"true\"><span>Build gallery</span><button class=\"move\" aria-label=\"Move task\">→</button></div></div><div class=\"lane\"><b>Done</b><div class=\"task\" draggable=\"true\"><span>Set up project</span><button class=\"move\" aria-label=\"Move task\">→</button></div></div></div><output>Drag a task or use its arrow.</output></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const lanes=[...root.querySelectorAll('.lane')],out=root.querySelector('output');let dragged=null;function move(x,l){if(x&&l){l.append(x);out.textContent='Moved '+x.querySelector('span').textContent+' to '+l.querySelector('b').textContent}}root.querySelectorAll('.task').forEach(x=>{x.ondragstart=e=>{dragged=x;e.dataTransfer.setData('text/plain',x.textContent)};x.ondragend=()=>dragged=null;x.querySelector('button').onclick=()=>move(x,lanes[(lanes.indexOf(x.parentElement)+1)%lanes.length])});lanes.forEach(l=>{l.ondragover=e=>e.preventDefault();l.ondrop=e=>{e.preventDefault();move(dragged,l);dragged=null}})})();\n</script>"
        }
      ]
    },
    {
      "name": "File drop zone",
      "zh": "拖拽上传",
      "category": "Inputs & forms",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#f2f3f7",
          "code": "<style>\n.ux-file-drop-zone{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-file-drop-zone *{box-sizing:border-box}.ux-file-drop-zone button,.ux-file-drop-zone input,.ux-file-drop-zone select{font:inherit;color:inherit}.ux-file-drop-zone button{cursor:pointer}.ux-file-drop-zone [hidden]{display:none!important}.ux-file-drop-zone button:focus-visible,.ux-file-drop-zone input:focus-visible,.ux-file-drop-zone summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-file-drop-zone .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-file-drop-zone h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-file-drop-zone p{margin:0;color:var(--muted);font-size:12px}.ux-file-drop-zone .row{display:flex;align-items:center;gap:9px}.ux-file-drop-zone .grow{flex:1}.ux-file-drop-zone .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-file-drop-zone .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-file-drop-zone .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-file-drop-zone .small{font-size:11px;color:var(--muted)}.ux-file-drop-zone output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-file-drop-zone .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-file-drop-zone button:disabled{opacity:.45;cursor:not-allowed}.ux-file-drop-zone .drop{position:relative;display:grid;place-items:center;gap:7px;border:1px dashed #aa9ef2;background:#f5f3ff;border-radius:12px;padding:21px 9px;margin-top:12px;cursor:pointer}.ux-file-drop-zone .drop span{background:#e3dcff;color:var(--accent);width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-size:21px}.ux-file-drop-zone .drop small{color:var(--muted);font-size:10px}.ux-file-drop-zone .drop input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}.ux-file-drop-zone .drop.over{background:#e8e3ff;border-style:solid}.ux-file-drop-zone .files{display:grid;gap:5px;margin-top:8px}.ux-file-drop-zone .file{display:flex;align-items:center;gap:8px;border:1px solid var(--line);padding:8px;border-radius:7px;font-size:11px}.ux-file-drop-zone .file span{flex:1;overflow-wrap:anywhere}.ux-file-drop-zone .file button{border:0;background:none;font-size:17px}\n</style>\n<div class=\"ux-file-drop-zone\">\n<div class=\"panel\"><h3>Upload files</h3><label class=\"drop\"><span>↑</span><b>Drop files here or browse</b><small>Local preview only · no upload server</small><input type=\"file\" multiple></label><div class=\"files\"></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const area=root.querySelector('.drop'),input=root.querySelector('input'),list=root.querySelector('.files');function put(files){for(const file of files){const row=document.createElement('div');row.className='file';const name=document.createElement('span');name.textContent=file.name;const size=document.createElement('small');size.textContent=Math.ceil(file.size/1024)+' KB';const b=document.createElement('button');b.setAttribute('aria-label','Remove '+file.name);b.textContent='×';b.onclick=()=>row.remove();row.append(name,size,b);list.append(row)}}input.onchange=()=>{put(input.files);input.value=''};area.ondragover=e=>{e.preventDefault();area.classList.add('over')};area.ondragleave=()=>area.classList.remove('over');area.ondrop=e=>{e.preventDefault();area.classList.remove('over');put(e.dataTransfer.files)}})();\n</script>"
        }
      ]
    },
    {
      "name": "Holographic surface",
      "zh": "全息折射面板",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#0a0b14",
          "code": "<style>\n.ux-holographic-surface{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-holographic-surface *{box-sizing:border-box}.ux-holographic-surface button,.ux-holographic-surface input,.ux-holographic-surface select{font:inherit;color:inherit}.ux-holographic-surface button{cursor:pointer}.ux-holographic-surface [hidden]{display:none!important}.ux-holographic-surface button:focus-visible,.ux-holographic-surface input:focus-visible,.ux-holographic-surface summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-holographic-surface .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-holographic-surface h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-holographic-surface p{margin:0;color:var(--muted);font-size:12px}.ux-holographic-surface .row{display:flex;align-items:center;gap:9px}.ux-holographic-surface .grow{flex:1}.ux-holographic-surface .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-holographic-surface .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-holographic-surface .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-holographic-surface .small{font-size:11px;color:var(--muted)}.ux-holographic-surface output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-holographic-surface .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-holographic-surface button:disabled{opacity:.45;cursor:not-allowed}.ux-holographic-surface .holo{--x:50%;--y:50%;height:230px;border-radius:18px;position:relative;overflow:hidden;isolation:isolate;color:#fff;background:radial-gradient(circle at var(--x) var(--y),#f2b8e6 0%,#6b8ce5 28%,#13162c 70%);box-shadow:inset 0 0 0 1px #ffffff38;transform:perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .13s linear}.ux-holographic-surface .holo:before{content:'';position:absolute;inset:-30%;background:repeating-linear-gradient(115deg,#ffffff22 0px,#ffffff00 1px,#ffffff00 6px);mix-blend-mode:overlay;pointer-events:none}.ux-holographic-surface .orb{position:absolute;width:145px;height:145px;left:50%;top:45%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 28% 23%,#fff,#cfd5f3 13%,#7489d7 24%,#431e72 50%,#182349 74%,#cbd6ff);box-shadow:inset -8px -8px 30px #15133c80,0 25px 50px #05051950}.ux-holographic-surface .serial{position:absolute;left:16px;top:13px;font:10px monospace;letter-spacing:.12em}.ux-holographic-surface .foot{position:absolute;left:16px;right:16px;bottom:14px}.ux-holographic-surface .foot b{font-size:22px;line-height:1.05;letter-spacing:-.8px}.ux-holographic-surface .foot span:last-child{font-size:27px}@media(prefers-reduced-motion:reduce){.ux-holographic-surface .holo{transform:none!important}}\n</style>\n<div class=\"ux-holographic-surface\">\n<div class=\"holo\"><span class=\"serial\">SPECTRUM / 01</span><div class=\"orb\"></div><div class=\"row foot\"><b>Prismatic<br>surface</b><span class=\"grow\"></span><span>◈</span></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const c=root.querySelector('.holo');c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--x',100*x+'%');c.style.setProperty('--y',100*y+'%');c.style.setProperty('--rx',(0.5-y)*15+'deg');c.style.setProperty('--ry',(x-0.5)*15+'deg')};c.onpointerleave=()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg');c.style.setProperty('--x','50%');c.style.setProperty('--y','50%')}})();\n</script>"
        }
      ]
    },
    {
      "name": "Animated border",
      "zh": "流光动态边框",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#0d0f17",
          "code": "<style>\n.ux-animated-border{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-animated-border *{box-sizing:border-box}.ux-animated-border button,.ux-animated-border input,.ux-animated-border select{font:inherit;color:inherit}.ux-animated-border button{cursor:pointer}.ux-animated-border [hidden]{display:none!important}.ux-animated-border button:focus-visible,.ux-animated-border input:focus-visible,.ux-animated-border summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-animated-border .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-animated-border h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-animated-border p{margin:0;color:var(--muted);font-size:12px}.ux-animated-border .row{display:flex;align-items:center;gap:9px}.ux-animated-border .grow{flex:1}.ux-animated-border .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-animated-border .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-animated-border .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-animated-border .small{font-size:11px;color:var(--muted)}.ux-animated-border output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-animated-border .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-animated-border button:disabled{opacity:.45;cursor:not-allowed}.ux-animated-border .outer{max-width:360px;margin:auto;border-radius:20px;padding:2px;background:#242739;position:relative;isolation:isolate;overflow:hidden}.ux-animated-border .outer:before{content:'';position:absolute;inset:-90%;background:conic-gradient(transparent 0deg,#8e7bff 80deg,#24e1c9 145deg,transparent 230deg,transparent 360deg);animation:uxorbit 4s linear infinite;z-index:-1}.ux-animated-border .outer.paused:before{animation-play-state:paused}.ux-animated-border .inner{padding:24px 17px;text-align:center;border-radius:18px;background:radial-gradient(circle at top,#252648,#141623);color:white}.ux-animated-border .spark{font-size:34px;color:#c4bcff;text-shadow:0 0 25px #a18dff}.ux-animated-border h3{font-size:24px;margin-top:5px}.ux-animated-border p{color:#aeb0cb;margin:6px 0 15px}.ux-animated-border .act{padding:7px 13px;border:1px solid #ffffff29;background:#ffffff0f;color:#fff;border-radius:8px}@keyframes uxorbit{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.ux-animated-border .outer:before{animation:none}}\n</style>\n<div class=\"ux-animated-border\">\n<div class=\"outer\"><div class=\"inner\"><div class=\"spark\">✦</div><h3>Orbit</h3><p>Continuous light around the edge.</p><button class=\"act\">Pause animation</button></div></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const b=root.querySelector('button'),x=root.querySelector('.outer');b.onclick=()=>{let pause=x.classList.toggle('paused');b.textContent=pause?'Resume animation':'Pause animation'}})();\n</script>"
        }
      ]
    },
    {
      "name": "Pointer spotlight",
      "zh": "指针光场",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#0d0f17",
          "code": "<style>\n.ux-pointer-spotlight{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-pointer-spotlight *{box-sizing:border-box}.ux-pointer-spotlight button,.ux-pointer-spotlight input,.ux-pointer-spotlight select{font:inherit;color:inherit}.ux-pointer-spotlight button{cursor:pointer}.ux-pointer-spotlight [hidden]{display:none!important}.ux-pointer-spotlight button:focus-visible,.ux-pointer-spotlight input:focus-visible,.ux-pointer-spotlight summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-pointer-spotlight .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-pointer-spotlight h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-pointer-spotlight p{margin:0;color:var(--muted);font-size:12px}.ux-pointer-spotlight .row{display:flex;align-items:center;gap:9px}.ux-pointer-spotlight .grow{flex:1}.ux-pointer-spotlight .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-pointer-spotlight .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-pointer-spotlight .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-pointer-spotlight .small{font-size:11px;color:var(--muted)}.ux-pointer-spotlight output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-pointer-spotlight .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-pointer-spotlight button:disabled{opacity:.45;cursor:not-allowed}.ux-pointer-spotlight .spot{--x:50%;--y:50%;height:220px;border:1px solid #303445;border-radius:18px;background:radial-gradient(180px circle at var(--x) var(--y),#6959b760,transparent 80%),#141721;color:white;position:relative;overflow:hidden;display:grid;place-content:center;text-align:center;isolation:isolate}.ux-pointer-spotlight .grid{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#ffffff11 1px,transparent 1px),linear-gradient(#ffffff11 1px,transparent 1px);background-size:23px 23px;mask-image:radial-gradient(140px circle at var(--x) var(--y),#000,transparent)}.ux-pointer-spotlight .mark{font-size:30px;color:#c6bdff;text-shadow:0 0 25px #b49bff}.ux-pointer-spotlight h3{font-size:22px;letter-spacing:-.7px}.ux-pointer-spotlight p{color:#9f9eaf;margin-top:7px}\n</style>\n<div class=\"ux-pointer-spotlight\">\n<div class=\"spot\"><div class=\"grid\"></div><span class=\"mark\">◈</span><h3>Light follows you.</h3><p>Move across the surface.</p></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const x=root.querySelector('.spot');x.onpointermove=e=>{let r=x.getBoundingClientRect();x.style.setProperty('--x',(e.clientX-r.left)/r.width*100+'%');x.style.setProperty('--y',(e.clientY-r.top)/r.height*100+'%')};x.onpointerleave=()=>{x.style.setProperty('--x','50%');x.style.setProperty('--y','50%')}})();\n</script>"
        }
      ]
    },
    {
      "name": "3D tilt",
      "zh": "立体悬浮卡片",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#111522",
          "code": "<style>\n.ux-3d-tilt{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-3d-tilt *{box-sizing:border-box}.ux-3d-tilt button,.ux-3d-tilt input,.ux-3d-tilt select{font:inherit;color:inherit}.ux-3d-tilt button{cursor:pointer}.ux-3d-tilt [hidden]{display:none!important}.ux-3d-tilt button:focus-visible,.ux-3d-tilt input:focus-visible,.ux-3d-tilt summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-3d-tilt .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-3d-tilt h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-3d-tilt p{margin:0;color:var(--muted);font-size:12px}.ux-3d-tilt .row{display:flex;align-items:center;gap:9px}.ux-3d-tilt .grow{flex:1}.ux-3d-tilt .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-3d-tilt .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-3d-tilt .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-3d-tilt .small{font-size:11px;color:var(--muted)}.ux-3d-tilt output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-3d-tilt .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-3d-tilt button:disabled{opacity:.45;cursor:not-allowed}.ux-3d-tilt .tilt{height:225px;border-radius:18px;background:linear-gradient(130deg,#1d2744,#27213f);border:1px solid #ffffff22;position:relative;padding:19px;color:white;transform:perspective(650px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .14s;transform-style:preserve-3d;box-shadow:0 20px 35px -25px #0009}.ux-3d-tilt .badge{font-size:10px;letter-spacing:.2em;color:#b8bbd4}.ux-3d-tilt .shape{position:absolute;left:50%;top:45%;transform:translate3d(-50%,-50%,25px);width:120px;height:80px}.ux-3d-tilt .shape i{position:absolute;inset:0;border-radius:20px;background:linear-gradient(135deg,#9c8cff80,#5fc8f955);border:1px solid #ffffff66;transform:rotate(-20deg) translate(-25px,-15px)}.ux-3d-tilt .shape i:nth-child(2){transform:rotate(12deg);background:linear-gradient(135deg,#a8a1ff80,#4b7dff55)}.ux-3d-tilt .shape i:nth-child(3){transform:rotate(40deg) translate(23px,12px);background:linear-gradient(135deg,#f89eff99,#875af455)}.ux-3d-tilt h3{position:absolute;bottom:32px;font-size:21px;letter-spacing:-.6px;transform:translateZ(20px)}.ux-3d-tilt p{position:absolute;bottom:13px;color:#aeb4d3}@media(prefers-reduced-motion:reduce){.ux-3d-tilt .tilt{transform:none!important}}\n</style>\n<div class=\"ux-3d-tilt\">\n<div class=\"tilt\"><div class=\"badge\">EDITION 003</div><div class=\"shape\"><i></i><i></i><i></i></div><h3>Depth in motion</h3><p>Move your cursor.</p></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const t=root.querySelector('.tilt');t.onpointermove=e=>{let r=t.getBoundingClientRect();t.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*20+'deg');t.style.setProperty('--ry',((e.clientX-r.left)/r.width-0.5)*20+'deg')};t.onpointerleave=()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}})();\n</script>"
        }
      ]
    },
    {
      "name": "Animated mesh",
      "zh": "动态渐变网格",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#151728",
          "code": "<style>\n.ux-animated-mesh{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-animated-mesh *{box-sizing:border-box}.ux-animated-mesh button,.ux-animated-mesh input,.ux-animated-mesh select{font:inherit;color:inherit}.ux-animated-mesh button{cursor:pointer}.ux-animated-mesh [hidden]{display:none!important}.ux-animated-mesh button:focus-visible,.ux-animated-mesh input:focus-visible,.ux-animated-mesh summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-animated-mesh .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-animated-mesh h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-animated-mesh p{margin:0;color:var(--muted);font-size:12px}.ux-animated-mesh .row{display:flex;align-items:center;gap:9px}.ux-animated-mesh .grow{flex:1}.ux-animated-mesh .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-animated-mesh .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-animated-mesh .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-animated-mesh .small{font-size:11px;color:var(--muted)}.ux-animated-mesh output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-animated-mesh .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-animated-mesh button:disabled{opacity:.45;cursor:not-allowed}.ux-animated-mesh .mesh{height:230px;border-radius:18px;position:relative;overflow:hidden;background:#171828;display:grid;place-content:center;isolation:isolate;text-align:center;color:white}.ux-animated-mesh .cloud{position:absolute;width:85%;height:95%;border-radius:50%;filter:blur(45px);mix-blend-mode:screen;animation:uxmesh 9s ease-in-out infinite alternate;z-index:-1}.ux-animated-mesh .a{background:#e3689a;top:-25%;left:-15%}.ux-animated-mesh .b{background:#5552f4;top:20%;right:-10%;animation-delay:-3s}.ux-animated-mesh .c{background:#28d6bf;top:60%;left:20%;animation-delay:-5s}.ux-animated-mesh .grain{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#fff1 0px,#ffffff00 1px,#ffffff00 3px);opacity:.25;pointer-events:none}.ux-animated-mesh h3{font-size:29px;letter-spacing:-1px;text-shadow:0 2px 16px #0004}.ux-animated-mesh .control{justify-self:center;margin-top:12px;border:1px solid #ffffff50;background:#ffffff19;border-radius:20px;color:#fff;padding:6px 14px;backdrop-filter:blur(9px)}.ux-animated-mesh .paused .cloud{animation-play-state:paused}@keyframes uxmesh{to{transform:translate(18%,-24%) scale(1.3) rotate(40deg)}}@media(prefers-reduced-motion:reduce){.ux-animated-mesh .cloud{animation:none}}\n</style>\n<div class=\"ux-animated-mesh\">\n<div class=\"mesh\"><div class=\"cloud a\"></div><div class=\"cloud b\"></div><div class=\"cloud c\"></div><div class=\"grain\"></div><h3>Living color.</h3><button class=\"control\">Pause</button></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const b=root.querySelector('button'),m=root.querySelector('.mesh');b.onclick=()=>b.textContent=m.classList.toggle('paused')?'Resume':'Pause'})();\n</script>"
        }
      ]
    },
    {
      "name": "Ripple field",
      "zh": "涟漪交互场",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#101522",
          "code": "<style>\n.ux-ripple-field{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-ripple-field *{box-sizing:border-box}.ux-ripple-field button,.ux-ripple-field input,.ux-ripple-field select{font:inherit;color:inherit}.ux-ripple-field button{cursor:pointer}.ux-ripple-field [hidden]{display:none!important}.ux-ripple-field button:focus-visible,.ux-ripple-field input:focus-visible,.ux-ripple-field summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-ripple-field .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-ripple-field h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-ripple-field p{margin:0;color:var(--muted);font-size:12px}.ux-ripple-field .row{display:flex;align-items:center;gap:9px}.ux-ripple-field .grow{flex:1}.ux-ripple-field .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-ripple-field .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-ripple-field .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-ripple-field .small{font-size:11px;color:var(--muted)}.ux-ripple-field output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-ripple-field .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-ripple-field button:disabled{opacity:.45;cursor:not-allowed}.ux-ripple-field .field{height:230px;border-radius:18px;background:radial-gradient(circle,#253347,#101522);position:relative;overflow:hidden;display:grid;place-items:center;color:#d4e5f9;cursor:crosshair;isolation:isolate}.ux-ripple-field .field:before{content:'';position:absolute;inset:0;background:radial-gradient(#9edbff35 1px,transparent 1px);background-size:18px 18px;mask-image:radial-gradient(ellipse,#000,transparent)}.ux-ripple-field span{z-index:1;font-weight:650;pointer-events:none}.ux-ripple-field .ripple{position:absolute;width:14px;height:14px;border:2px solid #91e5ff;border-radius:50%;transform:translate(-50%,-50%);animation:uxripple 1s ease-out forwards;pointer-events:none}@keyframes uxripple{to{width:400px;height:400px;opacity:0}}@media(prefers-reduced-motion:reduce){.ux-ripple-field .ripple{animation-duration:.15s}}\n</style>\n<div class=\"ux-ripple-field\">\n<div class=\"field\" tabindex=\"0\" role=\"button\" aria-label=\"Create a ripple\"><span>Touch the field</span></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const f=root.querySelector('.field');function wave(x,y){const i=document.createElement('i');i.className='ripple';i.style.left=x+'%';i.style.top=y+'%';f.append(i);i.onanimationend=()=>i.remove()}f.onclick=e=>{let r=f.getBoundingClientRect();wave((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();wave(50,50)}}})();\n</script>"
        }
      ]
    },
    {
      "name": "Pixel dissolve",
      "zh": "像素粒子拆解",
      "category": "Visual effects",
      "desc": "Original interactive component with isolated styles.",
      "variants": [
        {
          "name": "Interactive Studio",
          "style": "Studio",
          "bg": "#0d0f17",
          "code": "<style>\n.ux-pixel-dissolve{--accent:#6558eb;--ink:#171923;--muted:#737682;--line:#e2e4eb;--surface:#fff;width:100%;max-width:520px;font:13px/1.5 system-ui,sans-serif;color:var(--ink);box-sizing:border-box}.ux-pixel-dissolve *{box-sizing:border-box}.ux-pixel-dissolve button,.ux-pixel-dissolve input,.ux-pixel-dissolve select{font:inherit;color:inherit}.ux-pixel-dissolve button{cursor:pointer}.ux-pixel-dissolve [hidden]{display:none!important}.ux-pixel-dissolve button:focus-visible,.ux-pixel-dissolve input:focus-visible,.ux-pixel-dissolve summary:focus-visible{outline:3px solid #a69eff;outline-offset:2px}.ux-pixel-dissolve .panel{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 28px -18px #26345c40}.ux-pixel-dissolve h3{margin:0;font-size:16px;letter-spacing:-.4px}.ux-pixel-dissolve p{margin:0;color:var(--muted);font-size:12px}.ux-pixel-dissolve .row{display:flex;align-items:center;gap:9px}.ux-pixel-dissolve .grow{flex:1}.ux-pixel-dissolve .primary{background:var(--accent);color:white;border:0;padding:10px 14px;border-radius:9px;font-weight:650}.ux-pixel-dissolve .plain{background:white;border:1px solid var(--line);padding:9px 12px;border-radius:9px}.ux-pixel-dissolve .input{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;background:#fcfcfe}.ux-pixel-dissolve .small{font-size:11px;color:var(--muted)}.ux-pixel-dissolve output{display:block;font-size:11px;color:var(--muted);min-height:16px}.ux-pixel-dissolve .sep{border:0;border-top:1px solid var(--line);margin:13px 0}.ux-pixel-dissolve button:disabled{opacity:.45;cursor:not-allowed}.ux-pixel-dissolve .pixel{height:235px;background:#121525;border-radius:18px;display:grid;place-items:center;position:relative;overflow:hidden;padding:20px}.ux-pixel-dissolve .pixels{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;width:min(220px,80%);transition:transform .4s}.ux-pixel-dissolve .pixels i{aspect-ratio:1;border-radius:3px;background:hsl(var(--h) 85% 68%);box-shadow:0 0 10px hsl(var(--h) 90% 50% / .4);transition:opacity .35s,transform .7s;transition-delay:calc(mod(var(--i),13)*25ms)}.ux-pixel-dissolve .pixel.out .pixels i{opacity:0;transform:translateY(calc((var(--i) - 48)*1px)) rotate(45deg) scale(.3)}.ux-pixel-dissolve .control{position:absolute;bottom:14px;border:1px solid #ffffff33;border-radius:9px;background:#ffffff11;color:white;padding:7px 14px}@media(prefers-reduced-motion:reduce){.ux-pixel-dissolve .pixels i{transition:none}}\n</style>\n<div class=\"ux-pixel-dissolve\">\n<div class=\"pixel\"><div class=\"pixels\"><i style=\"--i:0;--h:200\"></i><i style=\"--i:1;--h:205\"></i><i style=\"--i:2;--h:210\"></i><i style=\"--i:3;--h:215\"></i><i style=\"--i:4;--h:220\"></i><i style=\"--i:5;--h:225\"></i><i style=\"--i:6;--h:230\"></i><i style=\"--i:7;--h:235\"></i><i style=\"--i:8;--h:240\"></i><i style=\"--i:9;--h:245\"></i><i style=\"--i:10;--h:250\"></i><i style=\"--i:11;--h:255\"></i><i style=\"--i:12;--h:260\"></i><i style=\"--i:13;--h:265\"></i><i style=\"--i:14;--h:270\"></i><i style=\"--i:15;--h:275\"></i><i style=\"--i:16;--h:280\"></i><i style=\"--i:17;--h:285\"></i><i style=\"--i:18;--h:290\"></i><i style=\"--i:19;--h:295\"></i><i style=\"--i:20;--h:300\"></i><i style=\"--i:21;--h:305\"></i><i style=\"--i:22;--h:310\"></i><i style=\"--i:23;--h:315\"></i><i style=\"--i:24;--h:200\"></i><i style=\"--i:25;--h:205\"></i><i style=\"--i:26;--h:210\"></i><i style=\"--i:27;--h:215\"></i><i style=\"--i:28;--h:220\"></i><i style=\"--i:29;--h:225\"></i><i style=\"--i:30;--h:230\"></i><i style=\"--i:31;--h:235\"></i><i style=\"--i:32;--h:240\"></i><i style=\"--i:33;--h:245\"></i><i style=\"--i:34;--h:250\"></i><i style=\"--i:35;--h:255\"></i><i style=\"--i:36;--h:260\"></i><i style=\"--i:37;--h:265\"></i><i style=\"--i:38;--h:270\"></i><i style=\"--i:39;--h:275\"></i><i style=\"--i:40;--h:280\"></i><i style=\"--i:41;--h:285\"></i><i style=\"--i:42;--h:290\"></i><i style=\"--i:43;--h:295\"></i><i style=\"--i:44;--h:300\"></i><i style=\"--i:45;--h:305\"></i><i style=\"--i:46;--h:310\"></i><i style=\"--i:47;--h:315\"></i><i style=\"--i:48;--h:200\"></i><i style=\"--i:49;--h:205\"></i><i style=\"--i:50;--h:210\"></i><i style=\"--i:51;--h:215\"></i><i style=\"--i:52;--h:220\"></i><i style=\"--i:53;--h:225\"></i><i style=\"--i:54;--h:230\"></i><i style=\"--i:55;--h:235\"></i><i style=\"--i:56;--h:240\"></i><i style=\"--i:57;--h:245\"></i><i style=\"--i:58;--h:250\"></i><i style=\"--i:59;--h:255\"></i><i style=\"--i:60;--h:260\"></i><i style=\"--i:61;--h:265\"></i><i style=\"--i:62;--h:270\"></i><i style=\"--i:63;--h:275\"></i><i style=\"--i:64;--h:280\"></i><i style=\"--i:65;--h:285\"></i><i style=\"--i:66;--h:290\"></i><i style=\"--i:67;--h:295\"></i><i style=\"--i:68;--h:300\"></i><i style=\"--i:69;--h:305\"></i><i style=\"--i:70;--h:310\"></i><i style=\"--i:71;--h:315\"></i><i style=\"--i:72;--h:200\"></i><i style=\"--i:73;--h:205\"></i><i style=\"--i:74;--h:210\"></i><i style=\"--i:75;--h:215\"></i><i style=\"--i:76;--h:220\"></i><i style=\"--i:77;--h:225\"></i><i style=\"--i:78;--h:230\"></i><i style=\"--i:79;--h:235\"></i><i style=\"--i:80;--h:240\"></i><i style=\"--i:81;--h:245\"></i><i style=\"--i:82;--h:250\"></i><i style=\"--i:83;--h:255\"></i><i style=\"--i:84;--h:260\"></i><i style=\"--i:85;--h:265\"></i><i style=\"--i:86;--h:270\"></i><i style=\"--i:87;--h:275\"></i><i style=\"--i:88;--h:280\"></i><i style=\"--i:89;--h:285\"></i><i style=\"--i:90;--h:290\"></i><i style=\"--i:91;--h:295\"></i><i style=\"--i:92;--h:300\"></i><i style=\"--i:93;--h:305\"></i><i style=\"--i:94;--h:310\"></i><i style=\"--i:95;--h:315\"></i></div><button class=\"control\">Dissolve</button></div>\n</div>\n<script>\n(()=>{const root=document.currentScript.previousElementSibling;const b=root.querySelector('button'),p=root.querySelector('.pixel');b.onclick=()=>b.textContent=p.classList.toggle('out')?'Reassemble':'Dissolve'})();\n</script>"
        }
      ]
    }
  ],
  "aliases": {
    "Underline tabs": "Tabs",
    "Pill tabs": "Tabs",
    "Icon tabs": "Tabs",
    "Vertical tabs": "Tabs",
    "Tabs · with icons": "Tabs",
    "Tabs · pill": "Tabs",
    "Tabs · vertical": "Tabs",
    "Tabs · scrollable": "Tabs",
    "Tabs · underline": "Tabs",
    "Filter tabs": "Tabs",
    "FAQ accordion": "Accordion",
    "Accordion expand": "Accordion",
    "FAQ accordion · page": "Accordion",
    "Dual range": "Range slider",
    "Password · strength": "Password strength",
    "Input · OTP code": "OTP input",
    "Mobile · OTP screen": "OTP input",
    "Month calendar": "Calendar",
    "Mini calendar": "Calendar",
    "Widget · calendar": "Calendar",
    "Combobox · kit": "Combobox",
    "Multi select": "Multi-select tags",
    "Multi-select": "Multi-select tags",
    "Form modal": "Modal",
    "Modal dialog": "Modal",
    "Modal · centred": "Modal",
    "Modal · glass": "Modal",
    "Side drawer": "Drawer",
    "Filter drawer": "Drawer",
    "Filter drawer · kit": "Drawer",
    "Drawer · detail panel": "Drawer",
    "Selectable table · kit": "Selectable table",
    "Table · sortable header": "Sortable table",
    "Before / after slider": "Before / after",
    "Compare slider": "Before / after",
    "Loading button · kit": "Loading button",
    "Copy success": "Copy button",
    "Upload list": "File drop zone",
    "Upload queue": "File drop zone",
    "Aurora ribbon · kit": "Aurora ribbon",
    "Tilt card": "3D tilt",
    "Tilt card · kit": "3D tilt",
    "Holographic card": "Holographic surface",
    "Holographic card · kit": "Holographic surface",
    "Beam border": "Animated border",
    "Beam border · kit": "Animated border",
    "Cursor spotlight": "Pointer spotlight",
    "Spotlight card": "Pointer spotlight",
    "Spotlight card · kit": "Pointer spotlight",
    "Gradient mesh": "Animated mesh"
  },
  "priority": [
    "Tabs",
    "Accordion",
    "Range slider",
    "Password strength",
    "OTP input",
    "Calendar",
    "Combobox",
    "Multi-select tags",
    "Modal",
    "Drawer",
    "Selectable table",
    "Sortable table",
    "Seat picker",
    "Before / after",
    "Loading button",
    "Copy button",
    "Kanban column",
    "File drop zone",
    "Holographic surface",
    "Animated border",
    "Pointer spotlight",
    "3D tilt",
    "Animated mesh",
    "Ripple field",
    "Pixel dissolve"
  ]
};

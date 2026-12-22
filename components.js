const components = [
  {
    "name": "Action buttons",
    "category": "Actions",
    "desc": "Primary, secondary and destructive actions.",
    "code": "<style>\n.bui-1 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-1 {display:flex; flex-wrap:wrap; gap:8px} .bui-1 button{border:1px solid transparent;border-radius:9px;background:#1d6257;color:white;font:inherit;font-weight:600;padding:10px 16px;cursor:pointer} .bui-1 button:hover{filter:brightness(.9)} .bui-1 .outline{border-color:#b5c7c3;background:white;color:#1d6257} .bui-1 .danger{background:#fff0ee;color:#a8252a}\n</style>\n<div class=\"bui-1\">\n<button>Get started ↗</button> <button class=\"outline\">Learn more</button> <button class=\"danger\">Delete</button>\n</div>"
  },
  {
    "name": "Segmented control",
    "category": "Actions",
    "desc": "Switch between mutually exclusive choices.",
    "code": "<style>\n.bui-2 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-2 fieldset{display:flex;border:0;padding:5px;background:#e8efee;border-radius:12px;gap:4px} .bui-2 legend{font-weight:600;margin-bottom:8px} .bui-2 label{padding:8px 12px;border-radius:8px;cursor:pointer} .bui-2 label:has(:checked){background:white;box-shadow:0 1px 4px #15392f22;color:#175d50} .bui-2 input{accent-color:#1d6257}\n</style>\n<div class=\"bui-2\">\n<fieldset><legend>View</legend><label><input type=\"radio\" name=\"bui-view\" checked> Day</label><label><input type=\"radio\" name=\"bui-view\"> Week</label><label><input type=\"radio\" name=\"bui-view\"> Month</label></fieldset>\n</div>"
  },
  {
    "name": "Text field",
    "category": "Forms",
    "desc": "A clear label, input and helper text.",
    "code": "<style>\n.bui-3 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-3 {width:min(310px,100%)} .bui-3 label,.bui-3 small{display:block} .bui-3 label{font-weight:650;margin-bottom:7px} .bui-3 input{box-sizing:border-box;width:100%;font:inherit;padding:12px;border:1px solid #b7c8c4;border-radius:9px} .bui-3 input:focus{outline:2px solid #2a9b83;outline-offset:2px} .bui-3 small{margin-top:7px;color:#536963}\n</style>\n<div class=\"bui-3\">\n<label for=\"bui-email\">Email address</label><input id=\"bui-email\" type=\"email\" placeholder=\"you@example.com\"><small>We’ll only use this to contact you.</small>\n</div>"
  },
  {
    "name": "Select field",
    "category": "Forms",
    "desc": "Native accessible dropdown.",
    "code": "<style>\n.bui-4 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-4 label{font-weight:600;display:grid;gap:8px;width:min(280px,100%)} .bui-4 select{font:inherit;background:white;color:#17293b;padding:12px;border:1px solid #b7c8c4;border-radius:9px}\n</style>\n<div class=\"bui-4\">\n<label>Project type <select><option>Website</option><option>Mobile app</option><option>Dashboard</option></select></label>\n</div>"
  },
  {
    "name": "Toggle switch",
    "category": "Forms",
    "desc": "A checkbox styled as a toggle.",
    "code": "<style>\n.bui-5 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-5 label{display:flex;align-items:center;justify-content:space-between;gap:30px;cursor:pointer} .bui-5 small{display:block;color:#60766f} .bui-5 input{appearance:none;width:46px;height:26px;border-radius:30px;background:#b9c9c5;position:relative;cursor:pointer;flex:none} .bui-5 input:before{content:\"\";position:absolute;inset:3px auto 3px 3px;width:20px;background:white;border-radius:50%;transition:transform .18s} .bui-5 input:checked{background:#1d6257} .bui-5 input:checked:before{transform:translateX(20px)}\n</style>\n<div class=\"bui-5\">\n<label><span><strong>Notifications</strong><small>Receive product updates</small></span><input type=\"checkbox\" role=\"switch\" checked></label>\n</div>"
  },
  {
    "name": "Checkbox group",
    "category": "Forms",
    "desc": "Choose multiple preferences.",
    "code": "<style>\n.bui-6 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-6 fieldset{border:1px solid #c8d7d3;border-radius:12px;padding:12px 18px} .bui-6 legend{font-weight:650} .bui-6 label{display:flex;gap:8px;align-items:center;margin:9px 0} .bui-6 input{accent-color:#1d6257;width:16px;height:16px}\n</style>\n<div class=\"bui-6\">\n<fieldset><legend>Preferences</legend><label><input type=\"checkbox\" checked> Weekly digest</label><label><input type=\"checkbox\"> Release notes</label><label><input type=\"checkbox\" checked> Security updates</label></fieldset>\n</div>"
  },
  {
    "name": "Range slider",
    "category": "Forms",
    "desc": "Adjust a numeric value with your keyboard or pointer.",
    "code": "<style>\n.bui-7 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-7 {width:min(280px,100%)} .bui-7 label{display:flex;justify-content:space-between;font-weight:600} .bui-7 output{color:#1d6257} .bui-7 input{width:100%;accent-color:#1d6257}\n</style>\n<div class=\"bui-7\">\n<label for=\"bui-range\">Volume <output id=\"bui-volume\">65%</output></label><input id=\"bui-range\" type=\"range\" min=\"0\" max=\"100\" value=\"65\" oninput=\"this.previousElementSibling.lastElementChild.value=this.value+'%'\">\n</div>"
  },
  {
    "name": "Search input",
    "category": "Forms",
    "desc": "Search with a native clear control.",
    "code": "<style>\n.bui-8 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-8 label{display:block;font-weight:600;margin-bottom:8px} .bui-8 input{font:inherit;width:100%;padding:12px 16px;border:1px solid #bad0c9;border-radius:22px;background:#f7faf9}\n</style>\n<div class=\"bui-8\">\n<label for=\"bui-search\">Search projects</label><input id=\"bui-search\" type=\"search\" placeholder=\"Search anything…\">\n</div>"
  },
  {
    "name": "Textarea",
    "category": "Forms",
    "desc": "Multi-line input for longer content.",
    "code": "<style>\n.bui-9 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-9 {width:min(300px,100%)} .bui-9 label{display:block;margin-bottom:8px;font-weight:600} .bui-9 textarea{box-sizing:border-box;width:100%;resize:vertical;border:1px solid #b7c8c4;border-radius:10px;padding:12px;font:inherit} .bui-9 textarea:focus{outline:2px solid #2a9b83}\n</style>\n<div class=\"bui-9\">\n<label for=\"bui-message\">Your feedback</label><textarea id=\"bui-message\" rows=\"3\" placeholder=\"Tell us what you think…\"></textarea>\n</div>"
  },
  {
    "name": "Status badges",
    "category": "Data display",
    "desc": "Communicate state at a glance.",
    "code": "<style>\n.bui-10 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-10 {display:flex;flex-wrap:wrap;gap:8px} .bui-10 span{background:#d7f1e8;color:#116b4d;font-weight:650;border-radius:99px;padding:5px 11px;font-size:12px} .bui-10 span:nth-child(2){background:#fff0cc;color:#925d00} .bui-10 span:nth-child(3){background:#e8edee;color:#485f63}\n</style>\n<div class=\"bui-10\">\n<span>● Active</span><span>◷ Pending</span><span>○ Draft</span>\n</div>"
  },
  {
    "name": "Avatar stack",
    "category": "Data display",
    "desc": "Show collaborators using initials.",
    "code": "<style>\n.bui-11 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-11 {display:flex;align-items:center;gap:12px} .bui-11 .faces{display:flex;padding-left:8px} .bui-11 span{margin-left:-8px;border:2px solid white;width:36px;height:36px;display:grid;place-items:center;background:#d9e5a6;color:#394219;border-radius:50%;font-weight:700;font-size:12px} .bui-11 span:nth-child(2){background:#d8dbf4;color:#38447d} .bui-11 span:nth-child(3){background:#ffd9c1;color:#894725}\n</style>\n<div class=\"bui-11\">\n<div class=\"faces\" aria-label=\"3 collaborators\"><span>AK</span><span>JS</span><span>LM</span></div><strong>Project team</strong>\n</div>"
  },
  {
    "name": "Metric card",
    "category": "Data display",
    "desc": "A compact KPI with trend context.",
    "code": "<style>\n.bui-12 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-12 article{border:1px solid #d5e3de;background:white;border-radius:16px;padding:20px;min-width:180px} .bui-12 small{color:#58716a} .bui-12 strong{display:block;font-size:30px;letter-spacing:-1.5px;margin:8px 0} .bui-12 span{font-size:12px;color:#167451;background:#e6f6ec;border-radius:5px;padding:4px 6px}\n</style>\n<div class=\"bui-12\">\n<article><small>Monthly revenue</small><strong>$12,480</strong><span>↗ 12.8% vs last month</span></article>\n</div>"
  },
  {
    "name": "Progress bar",
    "category": "Feedback",
    "desc": "Show task completion.",
    "code": "<style>\n.bui-13 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-13 {width:min(300px,100%)} .bui-13 label{display:flex;justify-content:space-between;margin-bottom:9px} .bui-13 progress{width:100%;height:12px;accent-color:#1d6257;border:0;border-radius:20px;overflow:hidden} .bui-13 progress::-webkit-progress-bar{background:#dde8e4} .bui-13 progress::-webkit-progress-value{background:#1d6257;border-radius:20px}\n</style>\n<div class=\"bui-13\">\n<label for=\"bui-progress\">Project progress <strong>72%</strong></label><progress id=\"bui-progress\" max=\"100\" value=\"72\">72%</progress>\n</div>"
  },
  {
    "name": "Success alert",
    "category": "Feedback",
    "desc": "A dismissible confirmation message.",
    "code": "<style>\n.bui-14 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-14 div{display:flex;align-items:center;gap:12px;background:#e3f5e9;border:1px solid #b6dfc7;padding:12px;border-radius:12px;color:#17633e} .bui-14 div[hidden]{display:none} .bui-14 b{font-size:21px} .bui-14 button{margin-left:auto;background:none;border:0;font-size:22px;color:inherit;cursor:pointer}\n</style>\n<div class=\"bui-14\">\n<div role=\"status\"><b>✓</b><span><strong>Changes saved</strong><br><small>Your settings are up to date.</small></span><button aria-label=\"Dismiss\" onclick=\"this.parentElement.hidden=true\">×</button></div>\n</div>"
  },
  {
    "name": "Loading spinner",
    "category": "Feedback",
    "desc": "A reduced-motion friendly loading indicator.",
    "code": "<style>\n.bui-15 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-15 div{display:flex;align-items:center;gap:12px} .bui-15 i{height:26px;width:26px;border:3px solid #d5e4df;border-top-color:#1d6257;border-radius:50%;animation:bui-spin .8s linear infinite} @keyframes bui-spin{to{transform:rotate(360deg)}} @media(prefers-reduced-motion:reduce){.bui-15 i{animation:none}}\n</style>\n<div class=\"bui-15\">\n<div role=\"status\"><i aria-hidden=\"true\"></i> Loading…</div>\n</div>"
  },
  {
    "name": "Skeleton card",
    "category": "Feedback",
    "desc": "Show placeholder shapes while content loads.",
    "code": "<style>\n.bui-16 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-16 article{padding:15px;background:white;border:1px solid #dce7e2;border-radius:14px;width:210px} .bui-16 div,.bui-16 span{display:block;background:#e4ece8;border-radius:7px;height:11px;margin-bottom:10px} .bui-16 div{height:65px} .bui-16 span:last-child{width:65%;margin-bottom:0}\n</style>\n<div class=\"bui-16\">\n<article aria-label=\"Loading content\" aria-busy=\"true\"><div></div><span></span><span></span></article>\n</div>"
  },
  {
    "name": "Accordion",
    "category": "Navigation",
    "desc": "Expandable content using native details.",
    "code": "<style>\n.bui-17 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-17 {width:min(310px,100%)} .bui-17 details{border-bottom:1px solid #cbd9d4;padding:12px 0} .bui-17 summary{cursor:pointer;font-weight:650} .bui-17 p{color:#526963;margin:10px 0 0;font-size:13px}\n</style>\n<div class=\"bui-17\">\n<details open><summary>How do I get started?</summary><p>Choose a component and copy its source into your project.</p></details><details><summary>Can I customize styles?</summary><p>Yes. Edit the CSS to match your design tokens.</p></details>\n</div>"
  },
  {
    "name": "Breadcrumbs",
    "category": "Navigation",
    "desc": "Provide orientation within a page hierarchy.",
    "code": "<style>\n.bui-18 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-18 nav{display:flex;gap:10px;align-items:center;flex-wrap:wrap} .bui-18 a{color:#416e64;text-decoration:none} .bui-18 a:hover{text-decoration:underline} .bui-18 span{color:#82948e} .bui-18 strong{font-weight:650}\n</style>\n<div class=\"bui-18\">\n<nav aria-label=\"Breadcrumb\"><a href=\"#home\">Home</a><span>›</span><a href=\"#projects\">Projects</a><span>›</span><strong aria-current=\"page\">Overview</strong></nav>\n</div>"
  },
  {
    "name": "Tabs",
    "category": "Navigation",
    "desc": "Keyboard-operable native radio-based tab panels.",
    "code": "<style>\n.bui-19 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-19 fieldset{border:0;padding:0;width:min(300px,100%)} .bui-19 legend{font-weight:600;margin-bottom:9px} .bui-19 label{display:inline-block;padding:8px 12px;cursor:pointer;border-radius:7px} .bui-19 input{accent-color:#1d6257} .bui-19 input:checked+label{background:#d9eee6;color:#125d49;font-weight:650} .bui-19 section{margin-top:12px;border:1px solid #d0dfd9;border-radius:10px;padding:14px;display:none} .bui-19 #bui-tab-1:checked~.p1,.bui-19 #bui-tab-2:checked~.p2{display:block}\n</style>\n<div class=\"bui-19\">\n<fieldset><legend>Account details</legend><input type=\"radio\" name=\"bui-tab\" id=\"bui-tab-1\" checked><label for=\"bui-tab-1\">Profile</label><input type=\"radio\" name=\"bui-tab\" id=\"bui-tab-2\"><label for=\"bui-tab-2\">Security</label><section class=\"p1\">Manage your public profile.</section><section class=\"p2\">Manage password and sign-in.</section></fieldset>\n</div>"
  },
  {
    "name": "Pagination",
    "category": "Navigation",
    "desc": "Page links for browsing results.",
    "code": "<style>\n.bui-20 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-20 nav{display:flex;gap:5px} .bui-20 a{text-align:center;min-width:20px;padding:8px;border:1px solid #cfddd8;border-radius:8px;text-decoration:none;color:#27564b;background:white} .bui-20 a[aria-current]{background:#1d6257;color:white} .bui-20 a:hover{border-color:#1d6257}\n</style>\n<div class=\"bui-20\">\n<nav aria-label=\"Pagination\"><a href=\"#page-1\" aria-current=\"page\">1</a><a href=\"#page-2\">2</a><a href=\"#page-3\">3</a><a href=\"#page-2\" aria-label=\"Next page\">→</a></nav>\n</div>"
  },
  {
    "name": "Pricing card",
    "category": "Cards",
    "desc": "Present a plan with price and features.",
    "code": "<style>\n.bui-21 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-21 article{padding:20px;border:1px solid #ccdcd4;border-radius:16px;background:white;min-width:190px} .bui-21 small{color:#1d6257;font-weight:700;letter-spacing:1px} .bui-21 h3{font-size:30px;margin:6px 0} .bui-21 h3 span{font-size:12px;font-weight:400;color:#657971} .bui-21 p{line-height:1.9;margin:8px 0 15px} .bui-21 a{display:block;text-align:center;background:#1d6257;color:white;padding:9px;border-radius:8px;text-decoration:none}\n</style>\n<div class=\"bui-21\">\n<article><small>PRO PLAN</small><h3>$19 <span>/ month</span></h3><p>✓ Unlimited projects<br>✓ Priority support<br>✓ Team collaboration</p><a href=\"#subscribe\">Choose plan →</a></article>\n</div>"
  },
  {
    "name": "Empty state",
    "category": "Cards",
    "desc": "Offer a next step when a list is empty.",
    "code": "<style>\n.bui-22 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-22 section{border:1px dashed #b9d0c6;border-radius:14px;padding:18px;text-align:center} .bui-22 span{display:grid;place-items:center;background:#e5f1eb;color:#175d50;border-radius:12px;width:40px;height:40px;margin:0 auto 10px;font-size:25px} .bui-22 strong{display:block} .bui-22 p{color:#5e736a;font-size:12px;margin:6px 0 14px} .bui-22 a{display:inline-block;padding:8px 13px;color:white;background:#1d6257;text-decoration:none;border-radius:7px}\n</style>\n<div class=\"bui-22\">\n<section><span aria-hidden=\"true\">＋</span><strong>No projects yet</strong><p>Create your first project to get started.</p><a href=\"#new\">Create project</a></section>\n</div>"
  },
  {
    "name": "Profile card",
    "category": "Cards",
    "desc": "A simple identity card with user initials.",
    "code": "<style>\n.bui-23 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-23 article{display:grid;justify-items:center;gap:5px;border:1px solid #d1dfda;border-radius:14px;padding:20px;background:white;width:180px} .bui-23 div{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#d9e5a6;color:#40501e;font-size:20px;font-weight:750;margin-bottom:8px} .bui-23 small{color:#5c7168} .bui-23 a{border:1px solid #b8cec5;border-radius:7px;text-decoration:none;color:#1d6257;padding:7px 26px;margin-top:10px}\n</style>\n<div class=\"bui-23\">\n<article><div>AR</div><strong>Alex Rivera</strong><small>Product designer</small><a href=\"mailto:alex@example.com\">Contact</a></article>\n</div>"
  },
  {
    "name": "Data table",
    "category": "Data display",
    "desc": "A compact semantic table with status.",
    "code": "<style>\n.bui-24 {font: 14px/1.5 system-ui,sans-serif; color: #17293b;}\n.bui-24 table{border-collapse:collapse;background:white;width:100%;font-size:12px} .bui-24 caption{text-align:left;font-weight:700;font-size:14px;margin-bottom:8px} .bui-24 th,.bui-24 td{text-align:left;padding:9px 13px;border-bottom:1px solid #dae4e0} .bui-24 th{background:#e8f0ec;color:#315e51}\n</style>\n<div class=\"bui-24\">\n<table><caption>Recent orders</caption><thead><tr><th>Order</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>#1024</td><td>$84</td><td>Paid</td></tr><tr><td>#1025</td><td>$129</td><td>Pending</td></tr><tr><td>#1026</td><td>$52</td><td>Paid</td></tr></tbody></table>\n</div>"
  }
];


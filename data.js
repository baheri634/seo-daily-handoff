const handoffs = [{
  date: '2026-12-16', captured: '15 December 2026',
  reviewed: '16 Dec, 5:25 PM IST',
  followUps: [
    {"subject": "Product Selection for Office Perfumes Collection", "owner": "Akanksha Gupta", "summary": "Asked which men’s perfumes to include in the Office Perfumes collection.", "date": "2026-12-15"},
    {"subject": "MPU Website Pages by Category", "owner": "Abhishek Sharma", "summary": "Requested a yes or no decision on which pages to hide from Google.", "date": "2026-12-15"},
    {"subject": "Re: Website Content - Blogs", "owner": "Abhishek Sharma", "summary": "Sent three education blogs for review and requested feedback.", "date": "2026-12-15"},
    {"subject": "Re: MPU Admissions 2027–2028: Strategy and Action Items", "owner": "Yash Wadhwani", "summary": "Added Bobby and Abhishek to the admissions planning thread.", "date": "2026-12-14", "tagged": "Bobby Mathew, Abhishek Sharma"},
    {"subject": "Keyword Cannibalisation Analysis – Winter, Wedding, Christmas & New Year Pages", "owner": "Sanchi Jain", "summary": "Requested feedback on pages competing for the same seasonal keywords.", "date": "2026-12-11"},
    {"subject": "Re: Blog Topics for Neochem", "owner": "Bobby Mathew", "summary": "Added Akanksha to the December blog approval request.", "date": "2026-12-10", "tagged": "Akanksha Gupta"},
    {"subject": "MPU GA4 – 3 Fixes Needed After 5 Dec Update (1 Urgent)", "owner": "Abhishek Sharma", "summary": "Requested confirmation once the analytics fixes are ready for testing.", "date": "2026-12-07"}
  ],
  submissions: [
    {"owner": "Sanchi Jain", "tag": "Keemti · Submission", "count": 3},
    {"owner": "Sherebanu Abedanwala", "tag": "Keemti · Submission", "count": 2},
    {"owner": "Mansi Jain", "tag": "Keemti · Submission", "count": 2},
    {"owner": "Bobby Mathew", "tag": "Keemti · Submission", "count": 1},
    {"owner": "Bobby Mathew", "tag": "Warm-up", "count": 2},
    {"owner": "Sherebanu Abedanwala", "tag": "Warm-up", "count": 2},
    {"owner": "Mansi Jain", "tag": "Warm-up", "count": 2},
    {"owner": "Mansi Jain", "tag": "Tune · Submission", "count": 1, "check": true},
    {"owner": "Sanchi Jain", "tag": "Tune · Submission", "count": 1, "check": true},
    {"owner": "Sherebanu Abedanwala", "tag": "Keemti · Submission", "count": 1, "check": true},
    {"owner": "Sherebanu Abedanwala", "tag": "Warm-up", "count": 4, "check": true},
    {"owner": "Anfal", "tag": "Warm-up", "count": 2, "check": true},
    {"owner": "Kratika Jharbade", "tag": "Warm-up", "count": 1, "check": true},
    {"owner": "Swati Lohia", "tag": "Warm-up", "count": 1, "check": true},
    {"owner": "Shweta", "tag": "Keemti · Submission", "count": 1, "check": true},
    {"owner": "Bobby Mathew", "tag": "Greenpark · Review", "count": 5, "check": true}
  ],
  meetings: [
    {name:'Meera Plus Size · Weekly call', url:'https://fathom.video/calls/935068430', note:'Recording reviewed. Open SEO work is matched to the 15 December Slack checklist.'},
    {name:'Weekly Performance Review · P2 & P3', url:'https://fathom.video/calls/935068427', note:'Report review should connect work to business outcomes. Keemti revenue verification is in Bobby’s notes.'},
    {name:'360 Intelligence · Weekly call', url:'https://fathom.video/calls/936868598', note:'LinkedIn delivery. Its checklist is separate from this SEO handoff.'},
    {name:'Ecotorie · Fortnightly', url:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CSK9L6PGB', note:'Today’s Slack list is available. No matching Fathom recording appeared in today’s accessible recordings.'}
  ],
  tasks: [
    {id:'solitaire', account:'Keemti', owner:'Akanksha Gupta', priority:true, due:'2026-12-16', title:'Finalise the Solitaire landing page design', detail:'Refine the existing Claude preview to match the Keemti design system. Add a slider showcasing bestsellers and finalise the design.', artifact:'https://claude.ai/artifact/CzHb5ZkfHPr4gXemWcy2JK?sk=ghnQbQP_5bkgTyjkM0jJcg#page-dcb81aee8d83', source:'Bobby’s note · 15 Dec'},
    {id:'jfm', priority:true, multiDay:true, account:'All accounts', owner:'SEO team', title:'Complete January–March content requirements', detail:'Update each account tracker for January, February and March. Create any missing client Google Sheets and share the links in a Slack thread so Bobby can email each client.', source:'Bobby’s note · 15 Dec'},
    {id:'blog-check', account:'Keemti', owner:'Akanksha Gupta', title:'Check the client blog sheet and follow up', detail:'Check whether Anvesha has reviewed the new blogs. If not, nudge her on WhatsApp.', source:'Bobby’s note · 15 Dec'},
    {id:'revenue', account:'Keemti', owner:'Abhishek Sharma', title:'Verify weekly report revenue', detail:'Check the Keemti weekly report revenue data and update Bobby with the result.', source:'Bobby’s note · 15 Dec'},
    {id:'sizing', account:'Meera Plus Size', owner:'Sanchi Jain', title:'Improve the custom-sizing keyword brief', detail:'Research search volume, relevance and intent for custom size, custom-made, made-to-order and made-to-measure keywords. Create and share a one- or two-page deck explaining where relevant terms can be woven into content, even when volume is low. Limit research and preparation to 30 minutes.', source:'Bobby’s note · 15 Dec', due:'2026-12-16', link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'calendar', account:'Meera Plus Size', owner:'Sanchi Jain', title:'Share January–March content calendar', detail:'Share the quarterly calendar for client review.',source:'Open Slack checklist · 15 Dec',due:'2026-12-22',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'valentine', multiDay:true, account:'Meera Plus Size', owner:'Sanchi Jain', title:'Build Valentine’s keyword cluster and update pages',detail:'Prepare the cluster and update the relevant pages.',source:'Open Slack checklist · 15 Dec',due:'2026-12-31',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'cannibalisation', account:'Meera Plus Size', owner:'Bobby Mathew', title:'Close the cannibalisation fix with Deepanshu',detail:'Follow up once Deepanshu returns.',source:'Open Slack checklist · 15 Dec',due:'2026-12-22',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'size-chart', account:'Meera Plus Size', owner:'Sanchi Jain', title:'Close the size-chart page and share its preview',detail:'Coordinate product tags and share the preview link.',source:'Open Slack checklist · 15 Dec',due:'2026-12-18',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'chatbot', account:'Meera Plus Size', owner:'Sanchi Jain', title:'Explain the chatbot options and share preview',detail:'Email the client the differences between AI-powered and team-controlled options, with the preview link.',source:'Open Slack checklist · 15 Dec',due:'2026-12-15',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'figma', account:'Meera Plus Size', owner:'Bobby Mathew', title:'Review redesign Figma files',detail:'Review the client’s files and send feedback.',source:'Open Slack checklist · 15 Dec',due:'2026-12-15',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'weekly-report', account:'Meera Plus Size', owner:'Bobby Mathew', title:'Share the weekly report',detail:'The Slack checklist still shows this as open; verify whether it has already been sent.',source:'Open Slack checklist · 15 Dec',due:'2026-12-15',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CTN9K537S'},
    {id:'queries', account:'Ecotorie', owner:'Bobby Mathew', title:'Track broader AI and traditional search queries',detail:'Continue tracking broader queries.',source:'Open Slack checklist · 15 Dec',due:'2026-12-22',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CSK9L6PGB'},
    {id:'cluster-pages', multiDay:true, account:'Ecotorie', owner:'Mansi', title:'Build the B2B cluster pages',detail:'Build cluster pages around the hub and add the CRO elements from the strategy deck.',source:'Open Slack checklist · 15 Dec',due:'2026-12-31',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CSK9L6PGB'},
    {id:'b2b-launch', account:'Ecotorie', owner:'Mansi', priority:true, title:'Fix the B2B design and confirm header placement',detail:'The page is live. Resolve the design mismatch, then email Shaaz a design preview or screenshot to confirm where the B2B link should sit in the header.',source:'Open Slack checklist · 15 Dec',due:'2026-12-18',link:'https://baherimedia.slack.com/lists/T09QRKPKB6Y/F0CSK9L6PGB'},
    {id:'greenpark-blog-upload', account:'Greenpark', owner:'Sherebanu Abedanwala', title:'Share SEO-optimised Greenpark blogs for upload', detail:'Share the SEO-optimised versions of the Greenpark blogs with the developer for upload.', source:'Bobby’s note · 16 Dec'},
    {id:'nilkamal-report', account:'Nilkamal', owner:'SEO team', priority:true, title:'Get the Nilkamal report approved and share it with the client', detail:'Obtain approval for the report, then send the approved report and the monthly leads analysis together to the client.', source:'Bobby’s note · 15 Dec'}
  ]
}];

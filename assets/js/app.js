const pageData={
home:{eyebrow:"SINGAPORE AIRLINES VIRTUAL · ROBLOX PTFS",title:"Fly Better.<br><span>Fly Together.</span>",intro:"A more considered way to experience virtual aviation. Discover new destinations, join organised departures and be part of a crew that shares your passion for flight.",cards:[["Discover","A world of destinations","Explore the places that inspire our virtual network.","destinations.html"],["Take part","Flights worth looking forward to","Find community departures, events and shared journeys.","flights.html"],["Belong","Your place in the crew","Discover the people and departments behind every flight.","careers.html"]]},
flights:{eyebrow:"FLIGHT OPERATIONS",title:"Every flight has a story.",intro:"Explore the virtual flight programme, prepare for upcoming departures and discover how our community flies together.",cards:[["Operations","Upcoming departures","Flight schedules will appear when operations data is connected.","booking.html"],["Preparation","Before you fly","Review event notices, aircraft assignments and crew guidance.","experience.html"],["Community","Fly together","Follow community updates and join organised virtual flights.","experience.html"]]},
destinations:{eyebrow:"OUR NETWORK",title:"The world, one route at a time.",intro:"From the energy of Singapore to the skylines of the world, explore destinations planned for our virtual network.",cards:[["Home hub","Singapore Changi","The starting point for journeys across our virtual route network.","flights.html"],["City escapes","International destinations","Discover destination inspiration from across the globe.","flights.html"],["Your suggestion","Where next?","Share a destination idea and help shape future virtual routes.","reviews.html"]]},
fleet:{eyebrow:"THE FLEET",title:"Aircraft made for the journey.",intro:"Discover the aircraft families planned for virtual operations. Final aircraft assignments and availability will be confirmed by the operations team.",cards:[["Long haul","Airbus A350","A modern widebody planned for selected international routes.","flights.html"],["Widebody","Airbus A330","A versatile aircraft for medium and long-haul virtual operations.","flights.html"],["Narrowbody","Airbus A320","Aircraft information and route assignments are to be confirmed.","flights.html"],["Narrowbody","Boeing 737","Aircraft information and route assignments are to be confirmed.","flights.html"],["Widebody","Boeing 777","A long-range aircraft planned for selected virtual services.","flights.html"],["Widebody","Boeing 787","A modern long-range aircraft planned for selected virtual services.","flights.html"]]},
experience:{eyebrow:"THE SIA VIRTUAL EXPERIENCE",title:"One community. Shared horizons.",intro:"A virtual airline experience shaped by organised flights, thoughtful teamwork, learning and memorable moments.",cards:[["Community flights","Fly together","Meet fellow aviation enthusiasts on organised virtual departures.","flights.html"],["Learning","Grow your skills","Build confidence through guidance, practice and shared knowledge.","careers.html"],["Events","Make every event count","Join special operations and community activities.","reviews.html"]]},
careers:{eyebrow:"CAREERS AND DEPARTMENTS",title:"Find your place in the crew.",intro:"Bring your enthusiasm, develop new skills and help create a welcoming, well-organised virtual airline.",cards:[["Flight operations","Pilot","Take part in virtual flight operations and follow crew procedures.","experience.html"],["Cabin services","Cabin crew","Help create a welcoming passenger experience during community flights.","experience.html"],["Community","Ground and support teams","Support coordination, events, training and communications.","experience.html"]]}
};
const nav=[["Home","index.html","home"],["Flights","flights.html","flights"],["Destinations","destinations.html","destinations"],["Fleet","fleet.html","fleet"],["Experience","experience.html","experience"],["Careers","careers.html","careers"]];
const photos=[
["Singapore","https://raw.githubusercontent.com/djblessingm-crypto/SOUT-IMAGE/main/Singapore%20Marina%20Bay%20Sands%20Luxury%20Travel%20Inspiration.jfif","The city where our virtual journey begins."],
["Hong Kong","https://raw.githubusercontent.com/djblessingm-crypto/SOUT-IMAGE/main/Hong%20Kong%20Skyline%20from%20the%20Peak.jfif","A striking skyline and a memorable city escape."],
["Sydney","https://raw.githubusercontent.com/djblessingm-crypto/SOUT-IMAGE/main/Sydney%20beauty%20(1).jfif","A harbour city made for a picture-perfect arrival."],
["Dubai","https://raw.githubusercontent.com/djblessingm-crypto/SOUT-IMAGE/main/Burj%20Khalifa%20%26%20Dubai%20Fountain%20at%20Night.jfif","A luminous skyline after dark."],
["New York","https://raw.githubusercontent.com/djblessingm-crypto/SOUT-IMAGE/main/new%20York%20night%20view%20_%20new%20York%20_%20California%20_%20river%20view.jfif","A city that never feels ordinary."]
];
const sectionSets={
home:[
["A more thoughtful way to fly","Virtual aviation, with a little more intention.","From the first announcement to the final group photograph, every detail should make the experience feel connected."],
["A world of possibility","Find inspiration for your next departure.","Explore destination ideas, discover routes and imagine where the community could travel next."],
["The journey begins in Singapore","Our virtual home hub.","Singapore is the starting point for our virtual network and the place that brings our journeys together."],
["Discover the network","Five city inspirations. Countless possibilities.","Explore a selection of destination photography from the SOUT-IMAGE collection."],
["Made for the community","The people make every departure.","Meet, learn and fly alongside a community built around a shared interest in aviation."],
["Your next departure","A simple way to get involved.","Explore the flight programme and send a virtual booking request when you are ready."],
["The aircraft experience","A fleet built around variety.","Discover the aircraft families planned for our virtual operations."],
["A place for every passion","More than the flight deck.","From operations to community support, there are different ways to contribute."],
["Learn as you go","Build confidence together.","Share knowledge, practise procedures and keep improving with the crew."],
["Special moments","Make every event memorable.","Community flights and special activities create the moments people remember."],
["A welcoming experience","Respectful, organised and inclusive.","We want every member to feel welcome, informed and part of the journey."],
["Stay connected","Keep up with the latest updates.","Follow official community announcements for event details and operational news."],
["Your ideas matter","Help shape what comes next.","Share suggestions for routes, events and improvements to the virtual airline."],
["A clear path forward","Explore. Prepare. Take part.","Find the information you need before joining your next community flight."],
["Ready when you are","Your next chapter starts here.","Explore the site, discover the community and plan your next virtual journey."]
],
flights:[
["The flight programme","A clearer view of virtual operations.","Discover how departures, events and crew coordination fit together."],
["Upcoming departures","Schedules will be published when confirmed.","Check official announcements for confirmed times, routes and aircraft."],
["Before you book","Know what to expect.","Review event information and make sure your Roblox details are correct."],
["Departure preparation","Arrive informed and ready.","Read the crew instructions and follow the event organiser's guidance."],
["Route inspiration","Every route connects a story.","Explore destination ideas and suggest where the community should fly."],
["Our virtual hub","Start from Singapore.","Singapore Changi is the planned starting point for our virtual network."],
["Aircraft assignments","The right aircraft for the route.","Aircraft assignments will be confirmed by the operations team for each event."],
["Crew coordination","A smooth flight is a team effort.","Pilots, cabin crew and support teams work together during organised events."],
["Community departures","Fly alongside the community.","Join shared flights and meet other aviation enthusiasts."],
["Special operations","A different kind of departure.","Watch for themed events and special virtual operations."],
["Flight etiquette","Respect the shared experience.","Follow organiser instructions and treat fellow participants respectfully."],
["After landing","The journey continues.","Share feedback and help the team improve future events."],
["Flight updates","Stay informed.","Confirmed details will be shared through official community channels."],
["Request a place","Send a virtual booking request.","The current request form is a local prototype and does not reserve a seat."],
["Ready for departure","Explore the experience.","Discover the community and prepare for a future virtual flight."]
],
destinations:[
["A world to discover","Destination inspiration from around the globe.","Explore city imagery and imagine future virtual routes."],
["Singapore","Our virtual home hub.","Singapore Changi is the planned starting point for the network."],
["Hong Kong","A dramatic harbour skyline.","A destination inspiration from the image collection."],
["Sydney","A harbour-side arrival.","Discover the atmosphere of one of the world's best-known waterfront cities."],
["Dubai","A skyline after dark.","A striking cityscape for future destination inspiration."],
["New York","A city of endless energy.","Explore a night-time city view from the image collection."],
["Route planning","Connect the places that matter.","Routes and airport details will be published as the network is confirmed."],
["Airport information","The details behind each destination.","Airport codes, route notes and destination information will be added over time."],
["Long-haul inspiration","Imagine journeys across continents.","Explore the possibilities of longer virtual routes."],
["Shorter journeys","Every route has its own appeal.","A mix of route lengths can create variety across community events."],
["Community suggestions","Where should we go next?","Share destination ideas and help shape future virtual operations."],
["Destination photography","See the world through images.","The destination gallery uses suitable travel imagery from the image repository."],
["Network updates","Routes will grow over time.","Confirmed network changes will be shared by the operations team."],
["Explore the flight programme","Turn inspiration into a departure.","Visit the flight page for virtual operations information."],
["Choose your next horizon","The world is waiting.","Discover the community and suggest the next destination."]
],
fleet:[
["A fleet with purpose","Aircraft families for different journeys.","Explore the types planned for our virtual operations."],
["Airbus A350","Modern long-haul capability.","Planned for selected international virtual routes."],
["Airbus A330","A versatile widebody.","Planned for medium and long-haul virtual operations."],
["Airbus A320","Narrowbody operations.","Aircraft details and assignments are still to be confirmed."],
["Boeing 737","A narrowbody family.","Aircraft details and assignments are still to be confirmed."],
["Boeing 777","Long-range operations.","Planned for selected long-haul virtual services."],
["Boeing 787","A modern Dreamliner family.","Planned for selected long-range virtual services."],
["Aircraft assignments","Confirmed per event.","The operations team will publish aircraft assignments with each event."],
["Cabin experience","The journey beyond the flight deck.","A welcoming experience depends on every crew role."],
["Flight preparation","Know your aircraft and route.","Follow the organiser's aircraft and procedure briefings."],
["Fleet variety","Different aircraft, different missions.","A varied fleet can support a broad virtual route experience."],
["Training and learning","Build familiarity over time.","Learn through guidance, practice and shared experience."],
["Fleet updates","Keep information current.","Aircraft availability and assignments may change as operations develop."],
["Explore flight operations","See how aircraft are used.","Visit the flight programme for event and route information."],
["Take your place","Be part of the crew.","Explore the available pathways and join the community."]
],
experience:[
["A community built around aviation","Shared interests bring people together.","Connect through organised virtual flights, learning and events."],
["Community flights","The best journeys are shared.","Join organised departures and meet fellow aviation enthusiasts."],
["Learn together","Knowledge makes the experience stronger.","Share tips, ask questions and develop your aviation skills."],
["Events and activities","Create memorable moments.","Look out for special operations and community activities."],
["A welcoming space","Everyone deserves respect.","Help keep the community friendly, inclusive and organised."],
["Meet the crew","Different roles, one shared goal.","Pilots, cabin crew and support teams all contribute."],
["Discover destinations","Explore the world together.","Find inspiration for future community routes."],
["The fleet experience","Explore aircraft families.","Learn about the aircraft planned for virtual operations."],
["Preparation and guidance","Know before you go.","Read event announcements and follow organiser instructions."],
["Share your ideas","Help improve the experience.","Suggestions and feedback help the community grow."],
["Stay in touch","Follow official updates.","Community channels will carry confirmed announcements and event information."],
["Celebrate the moments","Every landing is a shared achievement.","Capture memories and recognise the people who make events happen."],
["Find your pathway","There is more than one way to help.","Explore opportunities across our virtual airline departments."],
["Feedback matters","Help us keep improving.","Share constructive feedback through the website prototype."],
["Join the next journey","Discover what comes next.","Explore the flight programme and plan to take part."]
],
careers:[
["A place for your skills","Many roles support one experience.","Discover ways to contribute to a growing virtual airline community."],
["Flight operations","Help coordinate virtual departures.","Pilots and operations volunteers support organised flight events."],
["Cabin services","Help welcome every passenger.","Cabin crew contribute to a friendly and organised journey."],
["Ground support","Support the work behind the scenes.","Help with coordination, event preparation and community assistance."],
["Training and development","Learn through experience.","Build skills with guidance, practice and constructive feedback."],
["Community team","Help people feel included.","Support members and encourage a respectful community environment."],
["Events team","Bring special activities to life.","Help plan and coordinate community events."],
["Communications","Keep information clear.","Support announcements and share confirmed updates."],
["Teamwork","Every role matters.","Good communication helps the whole team work together."],
["Standards and conduct","Set a positive example.","Be respectful, reliable and supportive when representing the community."],
["Getting involved","Start by learning about the team.","Explore the experience and follow official recruitment announcements."],
["Opportunities","Roles may change over time.","The leadership team will announce available positions and requirements."],
["Share your interest","Let the team know what you enjoy.","Recruitment details and application routes will be announced separately."],
["Grow with the community","Develop skills at your pace.","Learn, contribute and help improve the virtual airline."],
["Find your place","One crew. Many ways to contribute.","Explore the community and stay informed about future opportunities."]
]
};
const imageForSection=i=>photos[[0,1,2,3,4][i%5]];
const page=document.body.dataset.page||"home";
const header=document.getElementById("site-header");
if(header){header.className="site-header";header.innerHTML='<div class="container nav-wrap"><a class="brand" href="index.html"><span class="sia-logo" aria-hidden="true"><svg viewBox="0 0 64 64" role="img"><path d="M8 37c12-2 19-9 24-22 5 13 12 20 24 22-8 2-16 1-24-4-8 5-16 6-24 4Z" fill="currentColor"/><path d="M13 43c8 2 14 1 19-3 5 4 11 5 19 3-7 7-14 9-19 9s-12-2-19-9Z" fill="currentColor" opacity=".55"/></svg></span><span class="brand-wordmark">SINGAPORE AIRLINES<br><small>VIRTUAL</small></span></a><button class="menu-toggle" id="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="nav-links" aria-expanded="false"><span class="menu-label">Menu</span><span class="menu-lines" aria-hidden="true"><i></i><i></i><i></i></span></button><nav class="nav-links" id="nav-links">'+nav.map(n=>'<a '+(n[2]===page?'class="active" aria-current="page"':'')+' href="'+n[1]+'">'+n[0]+'</a>').join("")+'</nav><a class="nav-cta" href="booking.html">Book a flight <span aria-hidden="true">↗</span></a></div>';document.getElementById("menu-toggle").addEventListener("click",()=>{const n=document.getElementById("nav-links");const open=n.classList.toggle("open");document.getElementById("menu-toggle").setAttribute("aria-expanded",String(open));});}
const main=document.getElementById("page-content");
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sectionMarkup=(item,i)=>{
 const p=photos[i%photos.length], number=String(i+1).padStart(2,"0");
 const title=escapeHTML(item[0]), lead=escapeHTML(item[1]), body=escapeHTML(item[2]);
 const photo='<figure class="section-photo"><img src="'+p[1]+'" alt="'+escapeHTML(p[0])+' — '+title+'" loading="lazy"><figcaption>'+escapeHTML(p[0])+' · SIA VIRTUAL</figcaption></figure>';
 const stamp='<div class="eyebrow">SIA VIRTUAL · '+number+' / 15</div>';
 const link='<a class="text-link" href="'+(page==="destinations"?"flights.html":page==="careers"?"experience.html":page==="fleet"?"flights.html":"destinations.html")+'">Explore more <span aria-hidden="true">↗</span></a>';
 const panel=(n,h,t)=>'<article class="glass-panel"><span class="panel-index">'+n+'</span><h3>'+h+'</h3><p>'+t+'</p></article>';
 const layouts=[
  '<section class="section editorial-section layout-01"><div class="container editorial-grid"><div class="editorial-copy">'+stamp+'<span class="section-brand-stamp"><span class="stamp-symbol">S</span><span>SIA VIRTUAL <small>FLY BETTER · FLY TOGETHER</small></span></span><h2>'+title+'</h2><p class="story-lead">'+lead+'</p><p>'+body+'</p>'+link+'</div>'+photo+'</div></section>',
  '<section class="section soft-section layout-02"><div class="container"><header class="section-heading"><div class="eyebrow">A CLOSER LOOK · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p></header><div class="feature-banner">'+photo+'<div class="feature-banner-copy"><span class="pill">THE SIA VIRTUAL JOURNEY</span><p>'+body+'</p>'+link+'</div></div></div></section>',
  '<section class="section layout-03"><div class="container"><div class="split-heading"><div>'+stamp+'<h2>'+title+'</h2></div><p>'+lead+'</p></div><div class="image-quote-grid">'+photo+'<blockquote class="luxury-quote"><span>“</span><p>'+body+'</p><cite>SINGAPORE AIRLINES VIRTUAL</cite></blockquote></div></div></section>',
  '<section class="section soft-section layout-04"><div class="container"><header class="section-heading"><div class="eyebrow">THE DETAILS · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p></header><div class="three-glass-grid">'+panel("01","Discover",body)+panel("02","Prepare","Clear information helps every member feel ready for the next community departure.")+panel("03","Take part","Follow confirmed updates and take part when the community announces its next event.")+'</div></div></section>',
  '<section class="section layout-05"><div class="container magazine-layout"><div class="magazine-number">'+number+'</div><div class="magazine-copy"><div class="eyebrow">SIA JOURNAL</div><h2>'+title+'</h2><p class="magazine-lead">'+lead+'</p><p>'+body+'</p>'+link+'</div>'+photo+'</div></section>',
  '<section class="section soft-section layout-06"><div class="container"><div class="photo-first">'+photo+'<div class="photo-first-copy"><div class="eyebrow">BEYOND THE ORDINARY · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p><p>'+body+'</p></div></div></div></section>',
  '<section class="section layout-07"><div class="container"><header class="section-heading"><div class="eyebrow">OUR PERSPECTIVE · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p></header><div class="horizontal-story"><div class="horizontal-story-copy"><span class="large-index">'+number+'</span><p>'+body+'</p>'+link+'</div>'+photo+'</div></div></section>',
  '<section class="section soft-section layout-08"><div class="container"><div class="glass-feature-layout"><div class="glass-feature-intro">'+stamp+'<h2>'+title+'</h2><p>'+lead+'</p></div><div class="glass-feature-detail"><span class="pill">MADE FOR THE COMMUNITY</span><p>'+body+'</p>'+link+'</div></div>'+photo+'</div></section>',
  '<section class="section layout-09"><div class="container"><div class="overlap-story">'+photo+'<article class="overlap-card"><div class="eyebrow">A SIGNATURE EXPERIENCE · '+number+'</div><h2>'+title+'</h2><p class="story-lead">'+lead+'</p><p>'+body+'</p>'+link+'</article></div></div></section>',
  '<section class="section soft-section layout-10"><div class="container"><div class="centerpiece"><div class="eyebrow">THE BIGGER PICTURE · '+number+'</div><h2>'+title+'</h2><p class="centerpiece-lead">'+lead+'</p><div class="centerpiece-image">'+photo+'</div><p class="centerpiece-note">'+body+'</p></div></div></section>',
  '<section class="section layout-11"><div class="container"><div class="story-columns"><div><div class="eyebrow">INSIDE SIA VIRTUAL · '+number+'</div><h2>'+title+'</h2><p class="story-lead">'+lead+'</p></div><div class="story-aside"><p>'+body+'</p>'+link+'</div></div>'+photo+'</div></section>',
  '<section class="section soft-section layout-12"><div class="container"><div class="immersive-card"><div class="immersive-card-image">'+photo+'</div><div class="immersive-card-content"><div class="eyebrow">A MOMENT TO DISCOVER · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p><p>'+body+'</p>'+link+'</div></div></div></section>',
  '<section class="section layout-13"><div class="container"><header class="section-heading"><div class="eyebrow">OUR COMMUNITY · '+number+'</div><h2>'+title+'</h2></header><div class="editorial-grid reverse"><div class="editorial-copy"><p class="story-lead">'+lead+'</p><p>'+body+'</p>'+link+'</div>'+photo+'</div></div></section>',
  '<section class="section soft-section layout-14"><div class="container"><div class="wide-feature"><div class="wide-feature-copy"><div class="eyebrow">A NEW PERSPECTIVE · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p><p>'+body+'</p>'+link+'</div>'+photo+'</div></div></section>',
  '<section class="section final-cta layout-15"><div class="container"><div class="cta-glass"><div class="eyebrow">YOUR JOURNEY · '+number+'</div><h2>'+title+'</h2><p>'+lead+'</p><p class="cta-support">'+body+'</p><div class="hero-actions"><a class="button" href="booking.html">Plan a virtual flight ↗</a><a class="button secondary" href="experience.html">Discover the community</a></div></div></div></section>'
 ];
 return layouts[i]||layouts[0];
};
if(main&&page==="booking"){main.innerHTML='<section class="page-hero"><div class="container"><div class="eyebrow">VIRTUAL RESERVATIONS</div><h1>Your journey begins here.</h1><p>Send a request for a place on a Singapore Airlines Virtual community flight.</p></div></section><section class="section"><div class="container"><form class="card form-card glass-card" id="booking-form"><div class="form-grid"><div class="field"><label for="booking-passenger">Passenger display name</label><input id="booking-passenger" name="passenger" autocomplete="name" maxlength="60" required></div><div class="field"><label for="booking-roblox">Roblox username</label><input id="booking-roblox" name="roblox" maxlength="30" required></div><div class="field"><label for="booking-departure">Departure airport / city</label><input id="booking-departure" name="departure" placeholder="e.g. Singapore (WSSS)" required></div><div class="field"><label for="booking-destination">Destination airport / city</label><input id="booking-destination" name="destination" required></div><div class="field"><label for="booking-date">Preferred date</label><input id="booking-date" name="date" type="date" required></div><div class="field"><label for="booking-flight">Flight number (optional)</label><input id="booking-flight" name="flightNumber" maxlength="12" placeholder="e.g. SQ001"></div><div class="field full"><label for="booking-notes">Additional information</label><textarea id="booking-notes" name="notes" maxlength="800"></textarea></div></div><div class="notice">Prototype only: this form saves a request in this browser. It does not reserve a seat, notify staff or send data to the airline. Never enter passwords or private information.</div><button class="button">Save booking request</button><div class="success-message" id="booking-success" role="status">Saved in this browser preview only. No real booking has been made.</div></form></div></section>';}
else if(main&&page==="reviews"){main.innerHTML='<section class="page-hero"><div class="container"><div class="eyebrow">COMMUNITY VOICE</div><h1>Your experience matters.</h1><p>Share feedback, ideas and suggestions to help improve Singapore Airlines Virtual.</p></div></section><section class="section"><div class="container"><form class="card form-card glass-card" id="review-form"><div class="form-grid"><div class="field"><label for="review-name">Display name</label><input id="review-name" name="name" maxlength="50" required></div><div class="field"><label for="review-type">Feedback type</label><select id="review-type" name="type"><option>General feedback</option><option>Flight experience</option><option>Website suggestion</option><option>Community event</option></select></div><div class="field full"><label for="review-message">Your feedback</label><textarea id="review-message" name="message" maxlength="1200" required></textarea></div></div><div class="notice">Prototype only: feedback is stored in this browser and is not sent to staff.</div><button class="button">Submit feedback</button><div class="success-message" id="review-success" role="status">Feedback saved in this browser preview.</div></form></div></section>';}
else if(main&&pageData[page]){const d=pageData[page];const sections=sectionSets[page];main.innerHTML='<section class="hero"><div class="hero-backdrop" aria-hidden="true"></div><div class="container"><div class="hero-content"><div class="eyebrow">'+d.eyebrow+'</div><h1>'+d.title+'</h1><p>'+d.intro+'</p><div class="hero-actions"><a class="button" href="booking.html">Plan a flight <span>↗</span></a><a class="button secondary" href="experience.html">Discover our experience</a></div>'+(page==="home"?'<div class="hero-meta"><div><strong>PTFS</strong>Virtual aviation</div><div><strong>Global</strong>Community network</div><div><strong>One crew</strong>Many destinations</div></div>':'')+'</div><div class="hero-glass-card"><img class="hero-card-image" src="https://raw.githubusercontent.com/djblessingm-crypto/SOUT-IMAGE/main/Singapore%20Marina%20Bay%20Sands%20Luxury%20Travel%20Inspiration.jfif" alt="Singapore Marina Bay destination view"><span class="glass-label">THE SIA VIRTUAL EXPERIENCE</span><strong>Fly beyond<br>the ordinary.</strong><span class="glass-card-line"></span><small>FLY BETTER · FLY TOGETHER</small></div></div></section><section class="section intro-section"><div class="container"><div class="section-heading"><div class="eyebrow">THE JOURNEY STARTS HERE</div><h2>'+(page==="home"?"More than a virtual flight.":"Explore "+(page==="fleet"?"the fleet":page==="destinations"?"our world":page==="careers"?"your opportunities":page==="flights"?"flight operations":"the experience")+".")+'</h2><p>A welcoming aviation community where every departure brings people together.</p></div><div class="grid">'+d.cards.map((c,i)=>'<article class="card glass-card"><div class="card-kicker">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+'</p><a class="pill" href="'+c[3]+'">Discover more</a></article>').join("")+'</div></div></section>'+sections.map((item,i)=>sectionMarkup(item,i)).join("");}

/* A little movement: cinematic ticker, scroll reveals and reading progress */
if(main&&pageData[page]){
 const heroNode=main.querySelector(".hero");
 if(heroNode)heroNode.insertAdjacentHTML("afterend",'<div class="flight-ribbon" aria-label="SIA Virtual — Fly Better, Fly Together"><div class="flight-ribbon-track"><span>SIA VIRTUAL</span><i>✧</i><span>EXPLORE THE WORLD</span><i>✧</i><span>FLY BETTER · FLY TOGETHER</span><i>✧</i><span>YOUR NEXT JOURNEY STARTS HERE</span><i>✧</i><span>SIA VIRTUAL</span><i>✧</i><span>EXPLORE THE WORLD</span><i>✧</i></div></div>');
}
const progress=document.createElement("div");progress.className="reading-progress";progress.innerHTML='<span></span>';document.body.appendChild(progress);
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.firstElementChild.style.width=(max>0?(window.scrollY/max)*100:0)+"%";};
window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();
const revealTargets=document.querySelectorAll("#page-content .section, #page-content .intro-section .card");
revealTargets.forEach((el,i)=>{el.classList.add("motion-reveal");el.style.setProperty("--reveal-delay",(i%3)*90+"ms");});
if("IntersectionObserver" in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});revealTargets.forEach(el=>revealObserver.observe(el));}
else{revealTargets.forEach(el=>el.classList.add("is-visible"));}

document.querySelectorAll("#nav-links a").forEach(a=>a.addEventListener("click",()=>{const n=document.getElementById("nav-links");if(n){n.classList.remove("open");document.getElementById("menu-toggle").setAttribute("aria-expanded","false");}}));
const dateField=document.querySelector('input[name="date"]');const localToday=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10);};if(dateField)dateField.min=localToday();
const footer=document.getElementById("site-footer");if(footer){footer.className="footer";footer.innerHTML='<div class="container footer-inner"><div><strong>Singapore Airlines Virtual</strong><br>Fly Better. Fly Together.<br>© '+new Date().getFullYear()+' Singapore Airlines Virtual. All rights reserved.<br>Independent Roblox PTFS virtual airline community. Not affiliated with Singapore Airlines Limited or Roblox Corporation.</div><div class="footer-links"><a href="booking.html">Bookings</a><a href="reviews.html">Feedback</a><a href="experience.html">Community</a><a href="admin/">Staff</a></div></div>';}
function saveLocal(key,value){try{const list=JSON.parse(localStorage.getItem(key)||"[]");list.push(value);localStorage.setItem(key,JSON.stringify(list));return true;}catch(e){return false;}}
const bf=document.getElementById("booking-form");if(bf)bf.addEventListener("submit",e=>{e.preventDefault();const v=Object.fromEntries(new FormData(bf));v.reference="SIA-"+Date.now().toString(36).toUpperCase();v.createdAt=new Date().toISOString();if(saveLocal("siaVirtualBookings",v)){document.getElementById("booking-success").style.display="block";bf.reset();if(dateField)dateField.min=localToday();}else{document.getElementById("booking-success").textContent="Could not save this request in this browser. Please try again.";document.getElementById("booking-success").style.display="block";}});
const rf=document.getElementById("review-form");if(rf)rf.addEventListener("submit",e=>{e.preventDefault();const v=Object.fromEntries(new FormData(rf));v.createdAt=new Date().toISOString();if(saveLocal("siaVirtualReviews",v)){document.getElementById("review-success").style.display="block";rf.reset();}else{document.getElementById("review-success").textContent="Could not save feedback in this browser. Please try again.";document.getElementById("review-success").style.display="block";}});
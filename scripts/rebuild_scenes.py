"""One-off: rebuild several board scenes in index.html with case-study visuals."""
p = 'index.html'
s = open(p, encoding='utf-8').read()


def section(start_marker, end_marker, new):
    global s
    a = s.index(start_marker)
    b = s.index(end_marker, a)
    s = s[:a] + new + s[b:]


section("  <!-- 3. Are we really safe? -->", "  <!-- 4. Data", """  <!-- 3. Are we really safe? -->
  <section class="scene" id="safe">
    <div class="safe-l">
      <p class="kicker">01 / The question</p>
      <h2>Are we really safe?</h2>
      <p>Are we aware of what is happening around us?</p>
      <p>Are we really living in urban areas?</p>
      <p class="go">How does it really begin? &rarr;</p>
    </div>
    <img class="safe-r rimg" src="images/news-pile-hero.jpg" alt="A pile of reconstructed newspaper clippings of real incidents" style="box-shadow:var(--shadow)">
  </section>

""")

section("  <!-- People (from the board sketch + case study) -->", "  <!-- The journey today -->", """  <!-- People: illustration from the case study (06_people_and_journeys) -->
  <section class="scene" id="people">
    <div class="band"><div class="lab">02 / People</div><h2>One city, different experiences</h2>
      <p>The personas and journeys make differences in needs and circumstances visible before features are considered.</p></div>
    <div class="people-body">
      <img src="images/site/people-crowd.jpg" alt="Line illustration of Bengaluru residents: vendor, student, older adult, commuter, delivery worker, shopkeeper, office worker, parent, sanitation worker" style="width:1260px;display:block">
      <div>
        <h3>A city is shared, but lived <span class="indigo">differently</span></h3>
        <p class="tr"><b>The traveller:</b> late-night shifts, lives on the outskirts, no last mile.</p>
        <p>And on the other side, the official who has to reach someone fast.</p>
      </div>
    </div>
  </section>

  <!-- Research: methodology + field interviews (07, 08 of the case study) -->
  <section class="scene" id="research">
    <div class="band"><div class="lab">03 / Research</div><h2>Built a view from several sources</h2>
      <p>Secondary research, observations, interviews and spatial mapping, each adding a different kind of evidence.</p></div>
    <div class="res-body">
      <div>
        <div class="phase"><div class="n">01</div><div><b>Discover &amp; context</b><span>Competitive audit &middot; crime data analysis</span></div></div>
        <div class="phase"><div class="n">02</div><div><b>Ground truth</b><span>Contextual walkthroughs &middot; stakeholder interviews</span></div></div>
        <div class="phase"><div class="n">03</div><div><b>Mapping &amp; theory</b><span>Spatial mindmap &middot; CPTED + Broken Windows</span></div></div>
        <div class="phase"><div class="n">04</div><div><b>Iteration</b><span>Re-interviews &middot; civic neglect &rarr; unreported risk &rarr; accidents</span></div></div>
        <div class="phase"><div class="n">05</div><div><b>Validation</b><span>Survey &middot; 3 personas &rarr; 1 core persona</span></div></div>
      </div>
      <div>
        <div class="photos">
          <img class="rimg" src="images/site/interview-metro.jpg" alt="Interviewing commuters on a metro platform">
          <img class="rimg" src="images/site/interview-busstop.jpg" alt="Interview at a bus stop">
          <img class="rimg" src="images/site/interview-guard.jpg" alt="Interview with a security guard">
        </div>
        <div class="stats">
          <div class="stat"><b>24</b><span>people interviewed</span></div>
          <div class="stat"><b>07</b><span>stationary stakeholders along the path</span></div>
          <div class="stat"><b>18</b><span>have felt unsafe on the streets</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Insight from the interviews -->
  <section class="scene" id="insight">
    <p class="kicker">What the interviews said</p>
    <h2>Recognised risk. <span style="color:var(--red)">Unreported places.</span></h2>
    <p class="sub">People noticed the hazards, but did not report them.</p>
    <div class="rings">
      <div class="ring" data-n="0" data-d="23" data-hot="1"><b>Reported the spot</b><span>to the authorities</span></div>
      <div class="ring" data-n="18" data-d="24"><b>Felt unsafe</b><span>or wanted to leave a place</span></div>
      <div class="ring" data-n="12" data-d="18"><b>After 9 PM</b><span>time of the unsafe experience</span></div>
      <div class="ring" data-n="11" data-d="18"><b>Working, but dim</b><span>light during the incident</span></div>
      <div class="ring" data-n="8" data-d="17"><b>Lonely road</b><span>main reason for feeling unsafe</span></div>
    </div>
    <p class="src" style="margin-top:50px">Source: Sajag field interviews, Bengaluru (from the case study).</p>
  </section>

""")

section("  <!-- The journey today -->", "  <!-- Options considered -->", """  <!-- The journey today: persona journeys from the case study -->
  <section class="scene" id="journey">
    <p class="kicker">What is the journey now?</p>
    <h2 class="h-l">Every journey ends the same way: unreported</h2>
    <div class="jrow">
      <figure><img src="images/site/journey-student.jpg" alt="Student journey map"><figcaption><b>Student</b>Stops using the lane after dark.</figcaption></figure>
      <figure><img src="images/site/journey-commuter.jpg" alt="Woman commuter journey map"><figcaption><b>Woman commuter</b>Decides not to make a report.</figcaption></figure>
      <figure><img src="images/site/journey-vendor.jpg" alt="Street vendor journey map"><figcaption><b>Street vendor</b>Returns to the same spot tomorrow.</figcaption></figure>
    </div>
  </section>

""")

section("  <!-- Options considered -->", "  <!-- Decision -->", """  <!-- Options considered -->
  <section class="scene" id="options">
    <p class="kicker">04 / Ideation</p>
    <h2 class="h-l">The paths I could have taken</h2>
    <div class="opts">
      <div class="opt"><div class="lbl">Option A</div><h3>Fix one service</h3>
        <div class="eg">A better complaint form for one civic body.</div>
        <div class="pro">Quick, one clear owner.</div>
        <div class="con">Solves one slice; the problems sit at the overlaps.</div></div>
      <div class="opt"><div class="lbl">Option B</div><h3>An app for each need</h3>
        <div class="eg">Transit app, SOS app, complaints app.</div>
        <div class="pro">Each one stays simple.</div>
        <div class="con">That is the city today: disconnected systems.</div></div>
      <div class="opt chosen"><div class="stamp">chosen</div><div class="lbl">Option C</div><h3>One connected companion</h3>
        <div class="eg">Transit, safety, civic reporting and parking, one pass.</div>
        <div class="pro">Works across the overlaps.</div>
        <div class="pro">Many reports on one spot are seen together.</div>
        <div class="con">Bigger scope; agencies must take part.</div></div>
    </div>
  </section>

""")

section("  <!-- Decision -->", "  <!-- The destination: live prototype -->", """  <!-- Decision -->
  <section class="scene" id="decision">
    <p class="kicker">Why I chose this one</p>
    <h2 class="h-l">One companion, built around confidence</h2>
    <ol class="why">
      <li><b>Problems live at the overlaps.</b>So the answer sits across them.</li>
      <li><b>No reply, no next report.</b>So every report shows what happens next.</li>
      <li><b>The last mile is part of the trip.</b>So one ticket covers it.</li>
    </ol>
    <div class="fixes">
      <div class="fix"><img src="images/clip-swargate.jpg" alt=""><span>Parked bus</span><b>Mark an unsafe spot</b></div>
      <div class="fix"><img src="images/clip-pothole.jpg" alt=""><span>Pothole</span><b>Photo + pin, follow the fix</b></div>
      <div class="fix"><img src="images/clip-pit.jpg" alt=""><span>Open pit</span><b>Many reports, higher priority</b></div>
      <div class="fix"><img src="images/clip-dark-road.jpg" alt=""><span>Dark stretch</span><b>Report dim lights, stay anonymous</b></div>
      <div class="fix"><img src="images/clip-last-mile.jpg" alt=""><span>Last mile</span><b>One ticket to the doorstep</b></div>
      <div class="fix"><img src="images/clip-moshi.jpg" alt=""><span>Waste</span><b>City Makers: report and clean up</b></div>
    </div>
  </section>

  <!-- User flows (from the case study journeys 20, 21, 23) -->
  <section class="scene" id="flows">
    <div class="band"><div class="lab">05 / Design</div><h2>How Sajag works</h2>
      <p>Three user flows in one app: travel, ask for help, and report.</p></div>
    <div class="cols3" style="grid-template-columns:1.15fr 1.45fr .75fr">
      <div><h3>Transit, simplified</h3><p>Plan &rarr; choose &rarr; pay &rarr; travel, with one ticket.</p><img class="diag" src="images/site/flow-transit.jpg" alt="Transit user flow"></div>
      <div><h3>Safety, simplified</h3><p>Get help, mark hazards, stay informed.</p><img class="diag" src="images/site/flow-safety.jpg" alt="Safety user flow"></div>
      <div><h3>Civic reporting</h3><p>Report &rarr; track &rarr; verify.</p><img class="diag" src="images/site/flow-civic.jpg" alt="Civic reporting user flow"></div>
    </div>
  </section>

  <!-- App screens -->
  <section class="scene" id="screens">
    <p class="kicker">The screens</p>
    <h2 class="h-l">What the citizen actually sees</h2>
    <div class="cols3" style="grid-template-columns:repeat(3,auto);justify-content:space-between">
      <div><h3>Travel</h3><p>One pass, one ticket, boarding steps.</p><div class="phones"><img src="images/site/screen-transit-home.jpg" alt="Sajag home screen"><img src="images/site/screen-transit-route.jpg" alt="Route map"></div></div>
      <div><h3>Safety</h3><p>Mark a spot; help is one tap away.</p><div class="phones"><img src="images/site/screen-safety-map.jpg" alt="Safety map"><img src="images/site/screen-safety-sos.jpg" alt="Emergency help" style="height:330px"></div></div>
      <div><h3>Report</h3><p>Category, photo, location, then a visible timeline.</p><div class="phones"><img src="images/site/screen-civic-report.jpg" alt="Report issue screen"><img src="images/site/screen-civic-details.jpg" alt="Issue details with status timeline"></div></div>
    </div>
  </section>

""")

a = s.index('<table class="etab">')
b = s.index('</table>', a) + len('</table>')
s = s[:a] + """<table class="etab">
      <tr><th>What happens</th><th>How Sajag handles it</th></tr>
      <tr><td>Fifty people report one pothole</td><td>Duplicate check; repeat reports add weight.<span class="src-tag">case study</span></td></tr>
      <tr><td>A false or malicious report</td><td>Officers alerted only when several people report it.<span class="src-tag">case study</span></td></tr>
      <tr><td>Afraid of being identified</td><td>Choose your anonymity; see who receives it.<span class="src-tag">case study</span></td></tr>
      <tr><td>The report goes into a void</td><td>Visible status: received, assigned, updated.<span class="src-tag">case study</span></td></tr>
      <tr><td>No network at the stop</td><td>Offline tickets; save and resume reports.<span class="src-tag">case study</span></td></tr>
      <tr><td>No time to type</td><td>Voice reporting, silent shortcuts, SOS.<span class="src-tag">case study</span></td></tr>
      <tr><td>Not comfortable in English</td><td>Kannada, Hindi and English.<span class="src-tag">case study</span></td></tr>
      <tr class="open"><td>A leg of the combined trip fails</td><td>Re-route live; refund the unused leg.<span class="src-tag">open question</span></td></tr>
      <tr class="open"><td>The phone dies mid-journey</td><td>SMS ticket or a ticket ID to check.<span class="src-tag">open question</span></td></tr>
    </table>""" + s[b:]

open(p, 'w', encoding='utf-8').write(s)
print('html ok')
